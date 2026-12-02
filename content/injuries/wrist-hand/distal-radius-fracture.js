export default {
  id: "distal-radius-fracture",
  name: "Distal radius fracture",
  shortName: "Distal radius fracture",
  aka: ["wrist fracture", "Colles fracture", "Colles' fracture", "broken wrist", "Smith fracture", "distal forearm fracture", "FOOSH fracture", "dinner-fork deformity"],
  region: "wrist-hand",
  tissues: ["bone"],
  onset: "acute",
  mechanismType: ["fall"],
  populations: ["older women with osteoporosis", "older adults", "children and adolescents", "snow, skate and roller sport participants", "people after a fall on an outstretched hand"],
  sports: ["snowboarding", "skateboarding", "inline skating", "football", "gymnastics", "cycling", "horse riding"],
  urgency: "urgent",
  summary: "A break of the distal radius, most often from a fall on an outstretched hand; the classic Colles pattern is dorsally displaced. Common in older women and children; needs same-day imaging and a neurovascular check.",
  keyFacts: [
    { label: "Typical recovery", value: "Cast or fixation then rehabilitation; most trial outcomes are measured at 12 months" },
    { label: "Key test", value: "Radiographs (PA and lateral); the Lafontaine criteria flag fractures at risk of secondary displacement" },
    { label: "Older adults", value: "In adults over 60 with unstable fractures, casting and surgery involve trade-offs: casting gave less pain and better appearance, surgery gave better grip strength and range (WRIST analyses)" },
    { label: "Prevention (CRPS)", value: "Vitamin C 500 mg daily for 50 days: CRPS RR 0.54 (95% CI 0.33–0.91) in a 3-trial meta-analysis" },
    { label: "Peak age", value: "Children and older adults carry the greatest risk; 87% of the older-adult WRIST trial participants were women" },
    { label: "Children", value: "Torus (buckle) fractures: a soft bandage was equivalent to rigid immobilisation for pain at 3 days (FORCE)" }
  ],
  overview: "A distal radius fracture is a break of the radius within a few centimetres of the wrist joint, most often after a fall on an outstretched hand (FOOSH). It is one of the most common fractures: children and older adults carry the greatest risk, and its prevalence has risen in both groups over about 40 years [r1]. The classic Colles pattern is a dorsally displaced and angulated metaphyseal fracture. A volar-displaced (Smith) fracture and articular-rim (Barton) fractures are less common patterns (clinical classification).\n\nTreatment depends on age, displacement, fracture stability, the patient's activity level and preference. In older adults (WRIST trial, adults over 60 with unstable fractures), casting is often chosen; the introduction to one secondary analysis states that long-term outcomes are similar regardless of treatment [r2], although that was background rather than a finding of that analysis. Casting gives less pain and better appearance, while surgery gave better grip strength and range of motion in another WRIST analysis [r3], and exact restoration of anatomy was not associated with better 12-month outcomes in older adults [r4]. In younger adults and those with displaced fractures that need fixation, K-wires and volar locking plates gave similar wrist function at 12 months in the DRAFFT trial [r5]. Physiotherapists lead hand, wrist and function rehabilitation, screen for complications such as acute carpal tunnel syndrome and complex regional pain syndrome, and address falls and bone health.",

  epidemiology: {
    text: "Distal radius fractures are among the most common fractures. The paediatric and elderly populations are at greatest risk, and data over the past 40 years show a rising prevalence in both [r1]. The WRIST trial, which enrolled adults over 60 years with unstable distal radius fractures, had a mean age of about 71 years and 87% of participants were women [r2]. In a Singapore cohort of 572 patients aged 60 or over with a hip fracture, 29 (5%) had a distal radius fracture in the preceding 10 years, and the authors concluded that screening for osteoporosis at a distal radius fracture might benefit only a small fraction of patients [r6]. Population incidence figures by age and sex were not retrieved for this page, so none are quoted.\n\nInstability predicts who will lose alignment in a cast. In a 167-case series, secondary displacement after satisfactory reduction in conservatively treated fractures correlated strongly with the sum of five anatomical criteria on the first radiograph (dorsal tilt over 20 degrees, dorsal comminution, intra-articular radiocarpal involvement, an associated ulnar fracture and comminution of the distal radius); age over 60 years was also considered a factor in severity [r7].",
    riskFactors: {
      intrinsic: [
        "Older age and female sex: 87% of the older-adult WRIST participants were women [r2]",
        "Osteoporosis and low bone density (a fragility mechanism; individual risk is not quantified in the retrieved sources) (clinical)",
        "Childhood and adolescence: the paediatric peak includes torus (buckle) fractures, the most common wrist fracture in children [r1,r10]",
        "Poor balance, slowed protective reactions and neuromuscular impairment that raise fall risk (clinical)",
        "Fracture-specific instability markers: dorsal tilt over 20 degrees, dorsal comminution, intra-articular extension, associated ulnar fracture, distal radial comminution, with age over 60 also considered [r7]"
      ],
      extrinsic: [
        "Falls on an outstretched hand from standing height, particularly on wet, icy or uneven surfaces (clinical)",
        "Wheeled and board sports (skating, snowboarding, skateboarding, cycling) that cause falls forward on to the hands (clinical)",
        "Higher-energy trauma in younger adults (road accidents, falls from height) that produce comminuted or intra-articular fractures (clinical)"
      ]
    }
  },

  mechanism: {
    summary: "The classic distal radius fracture follows a fall forward on to an outstretched hand with the wrist forced into extension. The ground reaction force travels up the hand and through the carpus into the distal radius, loading the metaphysis. The volar cortex fails in tension and the fracture line runs dorsally, where compression crushes the dorsal cortex. The distal fragment is displaced and tilted dorsally with radial shortening, which gives the 'dinner-fork' deformity of the Colles pattern (clinical biomechanics).",
    sequence: [
      "The person trips or slips and falls forward, reaching out to protect the head and trunk.",
      "The arm is extended and the palm strikes the ground with the wrist in marked extension (about 60–90 degrees; clinical estimate).",
      "The ground reaction force passes through the carpus, mainly the scaphoid and lunate, into the articular surface of the distal radius.",
      "The volar cortex fails in tension and the fracture line crosses the distal radial metaphysis close to the radiocarpal joint (clinical biomechanics).",
      "Dorsal compression crushes cancellous bone, especially in osteoporotic metaphysis, so the distal fragment tilts dorsally and shortens (clinical biomechanics).",
      "The distal fragment, with the hand, displaces dorsally and radially, and the ulnar styloid may avulse or the TFCC may be strained.",
      "Swelling and haematoma fill the volar and dorsal soft tissues. The median nerve and carpal tunnel are close to the fracture and are at risk (see red flags)."
    ],
    variants: [
      { name: "Smith (reverse Colles) fracture", description: "A fall on the back of a flexed wrist or a direct blow to the dorsum causes a volarly displaced distal fragment. It is usually less stable and often needs fixation (clinical)." },
      { name: "Intra-articular and Barton fractures", description: "Higher-energy axial load splits the joint surface. A volar or dorsal rim shear fracture of the radius (Barton) is unstable and typically needs surgery (clinical)." },
      { name: "Paediatric torus (buckle) and greenstick fractures", description: "In children the metaphysis buckles (torus) or breaks on one side (greenstick). A soft bandage was equivalent to rigid immobilisation for torus fractures [r10]." },
      { name: "Physeal (Salter–Harris) injuries", description: "In skeletally immature wrists the distal radial physis can separate. A growth plate injury needs orthopaedic review (see related: physeal fracture)." },
      { name: "Associated ulnar styloid and carpal injuries", description: "Fractures of the ulnar styloid, scaphoid or injuries to the TFCC and scapholunate ligament can accompany the fracture; look for them clinically and radiologically (clinical)." }
    ]
  },

  anatomy: {
    text: "The distal radius forms the proximal articular surface of the wrist, with the scaphoid and lunate fossae. Its metaphysis is thin-walled cancellous bone, which is why it fails first in a fall and why osteoporosis makes it fragile. The articular surface normally tilts slightly toward the palm and radially. In the WRIST analysis, radial inclination of 22 degrees and an ulnar variance of 0 mm were taken as the normal reference values [r4]. The ulna joins the radius at the distal radioulnar joint, and the TFCC stabilises that joint. The median nerve, flexor tendons and radial artery run on the palmar side, and the extensor tendons lie in compartments on the dorsal side.",
    structures: [
      { name: "Distal radius metaphysis", role: "Thin cortical shell with cancellous core. It transfers load from the hand to the forearm and is the usual fracture site" },
      { name: "Radial styloid and radiocarpal articular surface", role: "Articulates with the scaphoid and lunate; intra-articular extension changes the prognosis and stability" },
      { name: "Distal radioulnar joint, TFCC and ulnar styloid", role: "Stabilise forearm rotation; may be injured with the fracture" },
      { name: "Median nerve and carpal tunnel", role: "Lie close to the volar surface; swelling or displacement can compress the nerve" },
      { name: "Wrist extensor and flexor tendons", role: "Dorsal tendons (especially extensor pollicis longus) can be damaged by displaced fragments or fixation hardware; flexors lie beneath the volar plate" },
      { name: "Distal radial physis", role: "In children, the growth plate is a zone of relative weakness and may be involved" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Bone fails when the load applied exceeds its capacity. In the distal radius the bending and compressive load of a fall on an outstretched hand exceeds the strength of the thin metaphyseal cortex. Osteoporotic bone has a lower failure load, so low-energy falls can break it (fragility fracture; standard bone biology). The fracture disrupts the cortex and trabeculae, tears the periosteum and marrow vessels, and creates a haematoma. The pattern of failure (extra-articular, partial or complete articular) determines stability and, with age, the risk of secondary displacement [r7].\n\nHealing follows the usual sequence of fracture haematoma, inflammation, soft callus, hard callus and remodelling (see the micro animation). In older adults, anatomic restoration was not clearly associated with better 12-month patient-reported outcomes, which is why treatment is individualised [r4].",
    structures: [
      { name: "Distal radius metaphysis", effect: "Extra-articular or intra-articular fracture with dorsal tilt, shortening and radial deviation of the distal fragment (Colles pattern)" },
      { name: "Ulnar styloid and distal radioulnar joint", effect: "Avulsion fracture of the ulnar styloid or TFCC and DRUJ injury may accompany the fracture" },
      { name: "Median nerve", effect: "Acute compression from swelling, haematoma or displaced bone. Median nerve compression was reported in 18.5% (12 of 65) of the volar plate group in the WRIST complications analysis [r8]" },
      { name: "Wrist ligaments and scaphoid", effect: "Scapholunate ligament injury and scaphoid fracture can accompany the injury (clinical)" },
      { name: "Soft tissues and tendons", effect: "Swelling, bruising and later adhesions limit finger and wrist motion; extensor tendon injury is a recognised late problem (clinical)" }
    ],
    muscles: [
      { name: "Forearm flexors and extensors", effect: "Immobilisation causes disuse weakness and stiffness. Grip strength and range of motion differed by treatment, and surgery maximised both in one analysis [r3]." },
      { name: "Finger and thumb intrinsic muscles", effect: "Swelling and a long period without finger motion lead to stiffness and weakness; early finger movement is a core rehabilitation target (clinical; the Cochrane evidence for specific interventions is very low quality [r12])." },
      { name: "Shoulder and elbow muscles", effect: "Sling use and guarding can lead to shoulder stiffness, particularly in older adults (clinical)." }
    ],
    cellular: [
      { phase: "Haematoma and inflammation", timing: "Hours to about 1 week", description: "Bleeding fills the fracture gap. Inflammatory cells clear debris and release growth factors that recruit osteoprogenitor cells (standard fracture biology)." },
      { phase: "Soft callus", timing: "About 1–3 weeks", description: "Chondrocytes and fibroblasts form a cartilage-rich callus that bridges the gap and gives early stability (standard fracture biology)." },
      { phase: "Hard callus", timing: "About 3–12 weeks", description: "The callus mineralises to woven bone. Union is slower in osteoporotic bone (standard fracture biology)." },
      { phase: "Remodelling", timing: "Months to years", description: "Woven bone is replaced by lamellar bone and the cortex remodels along lines of load (standard fracture biology)." }
    ],
    systems: [
      { system: "Skeletal and endocrine", effect: "In older adults a distal radius fracture can signal low bone density. In one cohort 5% of hip-fracture patients had a preceding distal radius fracture, and the authors questioned routine osteoporosis screening on this basis [r6]. Local policy for bone-health assessment applies." },
      { system: "Nervous system and pain", effect: "Nerve compression (median nerve) can occur acutely [r8]. Complex regional pain syndrome (CRPS) can follow wrist fracture; vitamin C reduced CRPS risk in a meta-analysis (see management) [r11]." },
      { system: "Vascular and inflammatory", effect: "Haematoma and oedema raise soft-tissue pressure; tight casts or severe swelling can compromise perfusion (red flags)." },
      { system: "Musculoskeletal chain", effect: "Immobilisation affects the elbow, shoulder and hand, so early mobilisation of all uninjured joints is important (clinical convention; the Cochrane review found only low or very low quality evidence on rehabilitation [r12])." },
      { system: "Psychological and functional", effect: "Fear of falling, loss of independence and fear of loading the wrist can limit recovery, particularly in older adults (clinical)." }
    ]
  },

  grading: {
    system: "Descriptive classification (clinical convention) and AO/OTA groups",
    grades: [
      { grade: "Colles pattern (dorsal displacement)", description: "Extra-articular metaphyseal fracture with dorsal angulation, dorsal displacement and radial shortening after a fall on an extended wrist.", prognosis: "Stability depends on comminution, dorsal tilt and age [r7]" },
      { grade: "Smith pattern (volar displacement)", description: "Volarly displaced distal fragment, usually from a fall on a flexed wrist or a blow to the dorsum.", prognosis: "Often unstable; surgical fixation is commonly needed (clinical)" },
      { grade: "Barton and intra-articular fractures (AO/OTA B and C)", description: "Rim shear or complete articular disruption from higher-energy axial load.", prognosis: "Operative fixation to restore the joint surface is common (clinical)" },
      { grade: "Paediatric torus, greenstick and physeal fractures", description: "Buckle of the cortex, a one-sided break, or a growth plate injury.", prognosis: "Torus fractures recover well with a soft bandage and discharge [r10]; physeal injuries need orthopaedic review" }
    ]
  },

  timeframes: {
    summary: "Bone union usually takes about 6–12 weeks in adults (typical), while recovery of grip and range of motion continues to about 12 months, the usual follow-up point in trials [r3,r5]. Immobilisation lasts about 4–6 weeks in most adults (a common clinical convention) and is shorter in children with torus fractures (clinical convention; FORCE compared a soft bandage with rigid immobilisation [r10]).",
    healing: [
      { phase: "Haematoma and inflammation", startDay: 0, endDay: 7, description: "Fracture haematoma, pain, swelling and bruising; reduce and immobilise" },
      { phase: "Soft callus", startDay: 7, endDay: 28, description: "Cartilaginous bridging; cast or fixation protects alignment (4–6 weeks typical)" },
      { phase: "Hard callus", startDay: 21, endDay: 84, description: "Mineralised bridging callus; clinical and radiographic union; progressive loading" },
      { phase: "Remodelling and functional recovery", startDay: 84, endDay: 365, description: "Bone remodels; grip, range and function continue to improve through 12 months [r3]" }
    ],
    milestones: [
      { label: "Fingers, elbow and shoulder moving", day: 1, note: "Begin on day 1; there is no need to wait for the cast to come off (clinical convention)" },
      { label: "Cast removal or transition to a removable splint", day: 42, note: "Typical clinical timing; follow the surgeon and radiographic review" },
      { label: "Wrist and forearm range of motion regained", day: 70, note: "Most functional range returns in the weeks after immobilisation (typical)" },
      { label: "Weight-bearing through the hand (wall push-up, later floor press-up)", day: 84, note: "Only once union is confirmed and pain allows; starts with wall push-up from about week 10 (clinical convention)" },
      { label: "Patient-reported function plateau", day: 365, note: "Trials report outcomes at 12 months [r3,r5]" }
    ],
    returnToSport: "Criteria-based, usually about 3–4 months for impact or fall-risk activity and longer for heavy manual work (a common clinical convention). Return requires radiographic union, near-full range, grip within about 80–90% of the other side and confident, pain-free loading. Protective equipment (wrist guards in board sports) is advisable."
  },

  clinicalPresentation: {
    symptoms: [
      "Immediate wrist pain after a fall on an outstretched hand",
      "Swelling and bruising around the wrist and distal forearm",
      "Visible wrist deformity in displaced fractures (dinner-fork deformity in Colles pattern)",
      "Inability to grip, load or rotate the forearm because of pain",
      "Numbness or tingling in the thumb, index and middle fingers (median nerve)"
    ],
    signs: [
      "Tenderness over the distal radius and sometimes the ulnar styloid",
      "Swelling and ecchymosis of the wrist and dorsum of the hand",
      "Deformity with dorsal prominence of the distal fragment and a hollow volarly (Colles)",
      "Reduced and painful wrist and forearm movement",
      "Altered sensation or capillary refill that needs urgent attention"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: fall on an outstretched hand, height of fall, or higher-energy trauma",
      "Hand dominance, occupation, hobbies and the function the patient needs to return to",
      "Previous fractures, falls, osteoporosis and medications that affect bone or healing",
      "Numbness, tingling, increasing pain or tight swelling (neurovascular status)",
      "Pre-injury function, living situation and support, particularly in older adults",
      "Anticoagulants and other factors that affect surgical or casting plans"
    ],
    observation: ["Wrist deformity and skin integrity (open wound or tenting)", "Swelling, bruising and colour of the hand and fingers", "Finger posture and ability to flex and extend them"],
    palpation: ["Distal radius and ulnar styloid tenderness", "Anatomical snuffbox and scaphoid tubercle (to screen for associated scaphoid fracture)", "Elbow and forearm tenderness (proximal radius or ulna injury)"],
    rangeOfMotion: ["Finger, thumb, elbow and shoulder movement (mobilise uninjured joints)", "Wrist and forearm range only when the fracture and its protection allow", "Compare with the opposite side after union"],
    strength: ["Grip dynamometry compared with the other side after immobilisation", "Pinch strength and thumb opposition", "Shoulder and scapular strength in older adults who used a sling"],
    neuro: ["Median nerve: thumb, index and middle finger sensation and thumb opposition", "Ulnar and radial nerve sensation and motor function", "Capillary refill, radial pulse and finger perfusion", "Repeat neurovascular checks, especially after casting or surgery"],
    functional: ["PRWE or QuickDASH items on daily tasks", "Observed use of the hand for dressing, eating and toileting", "Fall-risk screen: balance, gait and footwear"],
    specialTests: [
      { name: "Radiographic assessment of reduction and alignment (PA and lateral views)", purpose: "Describe displacement, comminution, joint involvement and instability", procedure: "Review the PA and lateral radiographs for dorsal tilt, radial inclination, ulnar variance, articular step or gap, and ulnar styloid or DRUJ injury.", positive: "Displacement or angulation beyond local thresholds. In the WRIST analysis, 22 degrees of radial inclination and 0 mm of ulnar variance served as normal references [r4].", refs: [] },
      { name: "Lafontaine instability criteria", purpose: "Estimate the risk of secondary displacement in a cast", procedure: "Count the findings on the first radiograph: dorsal tilt over 20 degrees, dorsal comminution, intra-articular involvement, associated ulnar fracture and distal radial comminution (age over 60 years was also considered a severity factor).", positive: "Secondary displacement risk rises with the number of findings present [r7].", refs: [] },
      { name: "Snuffbox and scaphoid tubercle palpation", purpose: "Screen for an associated or missed scaphoid fracture", procedure: "Palpate the anatomical snuffbox and the scaphoid tubercle, and apply axial thumb compression.", positive: "Focal tenderness suggests a scaphoid injury; arrange scaphoid-specific imaging if radiographs are normal.", refs: [] },
      { name: "Neurovascular examination", purpose: "Detect acute carpal tunnel syndrome, compartment syndrome or vascular injury", procedure: "Test median, ulnar and radial sensation and motor function, finger perfusion and pain on passive finger stretch, and repeat after each treatment step.", positive: "New numbness, increasing pain, pallor or pain on passive finger stretch: escalate urgently (median nerve compression occurred in 18.5% of one plated group [r8]).", refs: [] }
    ],
    clinicalRules: [
      { name: "Lafontaine criteria for instability", description: "Dorsal tilt over 20 degrees, dorsal comminution, intra-articular radiocarpal involvement, an associated ulnar fracture and distal radial comminution (with age over 60 years also considered) were summed; the sum correlated strongly with secondary displacement after satisfactory initial reduction in conservatively treated fractures in a 167-case series [r7]." }
    ],
    outcomeMeasures: [
      { name: "Patient-Rated Wrist Evaluation (PRWE)", use: "Primary outcome in the DRAFFT trial (score out of 100) [r5]" },
      { name: "Michigan Hand Outcomes Questionnaire (MHQ)", use: "Primary outcome in the WRIST trial analyses [r2,r3]" },
      { name: "DASH or QuickDASH", use: "Upper-limb disability across rehabilitation" },
      { name: "Grip strength and wrist and forearm range of motion", use: "Objective recovery measures; surgery maximised grip and range in one analysis [r3]" }
    ],
    imaging: [
      { modality: "Plain radiographs (PA, lateral, oblique)", indication: "All suspected distal radius fractures", findings: "Fracture line, displacement, dorsal tilt, shortening, intra-articular extension, ulnar styloid fracture" },
      { modality: "CT", indication: "Intra-articular fractures or when joint surface congruity is unclear before surgery", findings: "Articular step or gap, comminution and fragment position" },
      { modality: "MRI or CT for suspected occult carpal injury", indication: "Persistent snuffbox tenderness or pain with normal radiographs", findings: "Occult scaphoid or other carpal fracture, ligament injury" }
    ]
  },

  differentials: [
    { name: "Scaphoid fracture", id: "scaphoid-fracture", distinguishing: "Snuffbox tenderness and pain with axial thumb compression; may coexist with a distal radius fracture and be missed on initial radiographs." },
    { name: "TFCC injury", id: "tfcc-injury", distinguishing: "Ulnar-sided wrist pain and clicking with rotation; the fovea and ulnar styloid are tender, and radiographs of the radius may be normal." },
    { name: "Scapholunate ligament injury", id: "scapholunate-ligament-injury", distinguishing: "Dorsal wrist pain after extension injury with a positive scaphoid shift test and widened scapholunate interval on radiographs." },
    { name: "Paediatric physeal fracture", id: "physeal-fracture", distinguishing: "Distal radial physeal tenderness in a child; a Salter–Harris pattern on radiographs." },
    { name: "Wrist sprain", distinguishing: "Pain without bony tenderness and normal radiographs. Diagnosis only after fracture is excluded." },
    { name: "Distal radioulnar joint injury or Galeazzi pattern", distinguishing: "Forearm fracture with distal radioulnar joint instability; tenderness over the ulnar head and pain on forearm rotation." },
    { name: "Carpal dislocation (lunate or perilunate)", distinguishing: "High-energy mechanism, severe swelling and pain, median nerve symptoms and a characteristic carpal alignment change on the lateral radiograph." }
  ],
  redFlags: [
    "Increasing numbness or pain in the median distribution after the injury, a cast or surgery: suspect acute carpal tunnel syndrome. Release a tight cast or dressing, elevate, and arrange same-day emergency review (median nerve compression was reported in 18.5% of one plated group [r8]).",
    "Severe pain out of proportion, pain on passive finger stretch, tense forearm swelling or pallor: suspect compartment syndrome or vascular compromise. Refer to emergency immediately.",
    "Open wound, skin tenting, gross deformity, or loss of finger perfusion: suspect an open or irreducible fracture. Refer to emergency immediately.",
    "Snuffbox tenderness or pain with normal radiographs: suspect a scaphoid fracture. Immobilise and arrange further imaging or review.",
    "Disproportionate burning pain, swelling, colour or temperature change, allodynia and stiffness out of keeping with the injury: suspect complex regional pain syndrome. Refer early.",
    "Sudden inability to extend the thumb after fracture or fixation: suspect extensor pollicis longus rupture. Refer to a hand surgeon.",
    "Low-trauma fracture in an older adult with no prior bone health assessment: arrange a medical review for bone health and falls risk."
  ],

  management: {
    principles: "Treatment is individualised using age, activity level, fracture pattern and stability, and the patient's preferences. An AAOS clinical practice guideline exists and cites 35 randomised trials, although adverse events are incompletely reported in them [r9]; its individual recommendations were not retrievable for this page, so the treatment labels below rest on the trials and reviews cited. In adults over 60 years with unstable fractures, WRIST analyses show trade-offs between pain and appearance (better with casting) and grip strength and range of motion (better with surgery) [r3]; one analysis states in its introduction that long-term outcomes are similar regardless of treatment [r2]. In the WRIST trial the casting group chose not to have surgery and was not randomised, so comparisons with it are non-randomised [r8]. In children, soft-bandage treatment of torus fractures was equivalent to rigid immobilisation for pain at 3 days [r10]. Whatever the treatment, early finger, elbow and shoulder movement, oedema control and screening for complications are standard practice (clinical convention; Cochrane evidence for specific rehabilitation is low or very low quality [r12]).",
    medical: [
      { name: "Closed reduction and cast immobilisation", description: "Reduction under local or regional anaesthetic where displaced, then a cast or splint for about 4–6 weeks (clinical convention). One WRIST analysis states in its introduction that casting is recommended for adults over 65 because long-term outcomes are similar to surgery [r2]; the evidence label here is limited and the recommendation is only 'consider' because the casting group was not randomised and that statement was background, not a result. Use it for low-demand older adults with stable or acceptable alignment. Casting gave less pain and better appearance than surgery, whereas surgery gave more grip strength and range of motion [r3]. The WRIST casting group was non-randomised [r8].", evidence: "limited", recommendation: "consider", refs: ["r2", "r3", "r8"] },
      { name: "Surgical fixation (K-wires, volar locking plate, external fixator)", description: "Considered for unstable, displaced, intra-articular or high-demand cases. In DRAFFT (461 adults with dorsally displaced fractures needing fixation) K-wires and volar locking plates gave no clinically relevant difference in PRWE at 12 months [r5]. Complications differ: median nerve compression was reported in 18.5% of plated cases and pin-site infection in 23.2% of pinned cases in the WRIST analysis [r8].", evidence: "moderate", recommendation: "consider", refs: ["r5", "r8"] },
      { name: "Vitamin C after fracture (CRPS prevention)", description: "A meta-analysis of 3 placebo-controlled trials (875 patients) found that 500 mg of vitamin C daily for 50 days from the day of injury reduced CRPS-I risk (RR 0.54, 95% CI 0.33–0.91); heterogeneity was 65% [r11].", evidence: "limited", recommendation: "consider", refs: ["r11"] },
      { name: "Soft bandage for paediatric torus fractures", description: "In 965 children aged 4–15 years, offer of a soft bandage with immediate discharge was equivalent to rigid immobilisation for pain at 3 days (adjusted difference −0.10, 95% CI −0.37 to 0.17), with no difference in function over 6 weeks [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r10"] },
      { name: "Analgesia and elevation", description: "Simple analgesia, elevation above heart level and early finger movement to control pain and oedema (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Bone health and falls assessment", description: "Review for osteoporosis and falls risk in older adults with a low-trauma fracture. The value of routine screening after an isolated distal radius fracture is debated, since only 5% of one hip-fracture cohort had one in the prior decade [r6].", evidence: "limited", recommendation: "consider", refs: ["r6"] }
    ],
    physio: [
      { name: "Early mobilisation of fingers, thumb, elbow and shoulder with oedema control", description: "Start on day 1 during immobilisation: full finger flexion and extension, thumb opposition, forearm elevation, elbow and shoulder range. Cochrane evidence on specific hand-therapy interventions during immobilisation is of very low quality, but the approach is low risk (clinical convention) [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Structured home exercise program with initial instruction", description: "After immobilisation, a supervised initial session with a written progressive home program. After volar plate fixation, two small trials gave low-quality evidence in favour of a structured home exercise program preceded by instruction or coaching over physiotherapy or occupational therapy [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Supervised physiotherapy or occupational therapy", description: "Routine therapy in addition to home exercise instructions made no clinically important difference in four heterogeneous trials (low-quality evidence). Reserve for people who cannot self-manage, have complications, or have high-demand goals [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Strengthening and graded loading", description: "Progressive grip, wrist and forearm loading and weight-bearing after union. No specific protocol is supported by high-quality evidence; progress by clinical criteria [r12].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Falls prevention and balance training", description: "Balance, strength and gait training in older adults at risk of falls, addressing home hazards and footwear (clinical).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Passive modalities (ultrasound, ice, whirlpool, passive mobilisation, pulsed electromagnetic field)", description: "Single-intervention trials showed no clinically significant differences compared with no intervention in very low quality evidence; some showed short-term benefit in single small trials. Not shown to help, so give low priority relative to exercise [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] }
    ],
    education: [
      "Most wrist fractures heal well, but recovery of grip and range of motion continues for up to a year.",
      "Move your fingers, elbow and shoulder every day, and keep the hand elevated while swelling settles.",
      "Seek urgent help if numbness, tingling, severe pain or colour change develop in the hand, especially under a cast.",
      "In older adults, casting and surgery involve trade-offs (casting: less pain and better appearance; surgery: more grip strength and movement), so the choice depends on your priorities.",
      "A fall that breaks a wrist is a reason to review bone health and falls risk with your doctor."
    ]
  },

  rehab: {
    overview: "Rehabilitation is staged by fracture healing and fixation stability: mobilise uninjured joints and control oedema during immobilisation, restore wrist and forearm range once allowed, rebuild grip and wrist strength, and return to load and function with falls prevention. The Cochrane evidence for specific rehabilitation interventions is of low or very low quality and insufficient to define the best program [r12], so dosages below are common clinical conventions. Always confirm the surgeon's or doctor's restrictions, particularly after fixation.",
    stages: [
      {
        name: "Protect & mobilise adjacent joints",
        timeframe: "Weeks 0–6 (in cast or splint)",
        goals: ["Control oedema", "Full finger, thumb, elbow and shoulder movement", "Protect alignment", "Recognise complications early"],
        precautions: ["Do not remove the cast or splint yourself; if numbness, colour change or increasing pain develop, seek urgent same-day review so a clinician can split or loosen it", "Check for numbness, colour change, increasing pain and pin-site problems", "Report signs of acute carpal tunnel syndrome or CRPS immediately"],
        exercises: [
          { name: "Finger and thumb flexion, extension and opposition", dosage: "10 repetitions each, every waking hour", cues: "Make a full fist, then open fully; touch each fingertip with the thumb" },
          { name: "Elevation and gentle oedema pumping", dosage: "Hand above the heart, with 20 finger pumps, 3–4 times daily", cues: "Elbow supported, hand higher than elbow" },
          { name: "Shoulder flexion and elevation range", dosage: "2 × 10, 2–3 times daily", cues: "Lift the arm overhead without gripping the cast", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Elbow flexion and extension", dosage: "2 × 15, 3 times daily", cues: "Full range; avoid forearm rotation if restricted" },
          { name: "Contralateral grip training (cross-education)", dosage: "3 × 10 with the uninjured hand, daily", cues: "Controlled effort; keep the injured arm relaxed" }
        ],
        progressionCriteria: ["Oedema controlled and fingers fully mobile", "No signs of neurovascular compromise or CRPS", "Surgeon or doctor cleared cast or splint removal", "Pain controlled at rest"]
      },
      {
        name: "Restore wrist & forearm range",
        timeframe: "Weeks 6–10 (or earlier after stable fixation)",
        goals: ["Full wrist flexion and extension", "Pronation and supination", "Reduce stiffness and oedema", "Return to light daily tasks"],
        precautions: ["No forceful loading or weight-bearing through the wrist yet", "After fixation, follow the surgeon's range and weight limits", "Avoid heavy passive stretching into pain (CRPS risk)"],
        exercises: [
          { name: "Active wrist flexion and extension", dosage: "3 × 15, 3–4 times daily", cues: "Forearm supported on a table; move to comfortable end range", figure: { pose: "ex-wrist-extension", view: "lateral", props: ["chair"] } },
          { name: "Active forearm pronation and supination", dosage: "3 × 15, 3 times daily", cues: "Elbow tucked to the side, slow and controlled" },
          { name: "Radial and ulnar deviation", dosage: "2 × 15, 3 times daily", cues: "Keep the forearm still and move only the wrist" },
          { name: "Wrist flexor and extensor stretches", dosage: "3 × 30 s, twice daily", cues: "Gentle, pain-free stretch; no overpressure", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["chair"] } },
          { name: "Tendon gliding series", dosage: "10 repetitions per position, 3 times daily", cues: "Straight, hook, full fist, table-top, straight fist" }
        ],
        progressionCriteria: ["At least 75% of the other wrist range in flexion and extension", "Pain at 3/10 or less with daily use", "Oedema settled", "Radiographic or clinical union confirmed by the treating doctor"]
      },
      {
        name: "Strength & graded loading",
        timeframe: "Weeks 10–16",
        goals: ["Restore grip and wrist strength", "Tolerate weight-bearing through the wrist", "Resume work and domestic tasks", "Build forearm endurance"],
        precautions: ["Begin weight-bearing only after union is confirmed", "Progress load if there is no increase in pain or swelling in the next 24 hours", "Treat persistent swelling, stiffness or burning pain as a possible CRPS sign and refer"],
        exercises: [
          { name: "Wrist extension with dumbbell", dosage: "3 × 10–15, light load, 3 times weekly", cues: "Forearm supported; slow lowering", figure: { pose: "ex-wrist-extension", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Wrist flexion with dumbbell", dosage: "3 × 10–15, light load, 3 times weekly", cues: "Control the movement through full range", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Grip strengthening (putty, gripper or towel wring)", dosage: "3 × 8–10 with 5 s holds, 3 times weekly", cues: "Squeeze firmly with the wrist in neutral", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Hammer or weighted-bar forearm rotation", dosage: "3 × 10 each direction, light load", cues: "Slow and controlled; keep the elbow at the side", figure: { pose: "grip-tool", view: "lateral", props: ["hammer"] } },
          { name: "Wall or incline push-up", dosage: "3 × 8–12, progressing to the floor as tolerated", cues: "Wrists under shoulders, even weight through both hands", figure: { pose: "ex-press-up", view: "lateral", props: ["bench"] } }
        ],
        progressionCriteria: ["Grip strength at least 80% of the other side", "Tolerates body-weight loading through the wrist with minimal pain", "Wrist range within about 10% of the other side", "Completes usual daily tasks without a flare"]
      },
      {
        name: "Function, power & falls prevention",
        timeframe: "Weeks 16+ (to 12 months)",
        goals: ["Return to full work, sport and hobbies", "Restore speed and impact tolerance if needed", "Reduce falls risk", "Maintain bone health"],
        precautions: ["Use wrist guards for board sports and high fall-risk activity", "Progress impact gradually", "Continue to monitor for late complications such as tendon problems or persistent stiffness"],
        exercises: [
          { name: "Farmer carry (grip endurance)", dosage: "3 × 20–30 m, building load", cues: "Tall posture and neutral wrists", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Heavy grip and wrist strength maintenance", dosage: "2 times weekly, 3 × 6–10", cues: "Symptom-guided progression" },
          { name: "Task-specific practice (tools, keyboard, sport skills)", dosage: "Graded exposure, increasing duration 10–20% weekly", cues: "Keep the wrist near neutral and take breaks", figure: { pose: "grip-tool", view: "lateral", props: ["hammer"] } },
          { name: "Single-leg balance and gait training (falls prevention)", dosage: "3 × 30–45 s each side, daily", cues: "Soft knee and quiet trunk; progress surface and task difficulty", figure: { pose: "ex-single-leg-balance", view: "lateral" } },
          { name: "Safe-fall and protective-reaction practice for sport", dosage: "Within sport training, as appropriate", cues: "Roll and absorb the force through the whole body rather than an outstretched hand" }
        ],
        progressionCriteria: ["Grip strength at least 90% of the other side", "Pain-free through full range and loading", "Confident with fall-risk activities", "Bone health and falls plan in place for older adults"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Radiographic and clinical union confirmed by the treating doctor",
      "Wrist and forearm range of motion within about 10% of the other side",
      "Grip strength at least 80–90% of the other side (a common clinical convention)",
      "Pain-free with sport-specific loading and weight-bearing through the wrist",
      "Confident protective reactions and use of wrist guards where indicated",
      "No signs of CRPS, nerve symptoms or tendon problems"
    ],
    tests: ["Grip and pinch dynamometry compared with the other hand", "Goniometric wrist and forearm range", "PRWE or QuickDASH", "Task-specific or sport-specific load test"]
  },
  prognosis: "Most distal radius fractures heal, but function recovers over months and trials follow patients to 12 months [r3,r5]. In adults over 60, WRIST analyses show trade-offs rather than a clear winner (casting less pain, surgery better grip and range) [r3], and exact anatomic restoration was not associated with better 12-month outcomes [r4]. Complications differ by treatment: in the WRIST analysis, the casting group had a higher rate of any-severity complications than the internal fixation group (adjusted rate ratio 1.88, 95% CI 1.22–2.88), median nerve compression affected 18.5% of the plated group, and pin-site infection affected 23.2% of the pinned group [r8]. In DRAFFT, K-wire and plate fixation had no difference in wrist function or complications at 12 months [r5]. CRPS can follow wrist fracture, and vitamin C reduced its risk in a meta-analysis [r11]. Children with torus fractures recover equally well with a soft bandage [r10].",
  prevention: [
    "Address falls risk in older adults: balance, strength and gait training, home hazard review, vision, medication and footwear review (clinical).",
    "Review bone health after a low-trauma fracture, noting that screening policy after an isolated distal radius fracture varies [r6].",
    "Use wrist guards and sensible protective equipment for skating, snowboarding and similar sports (clinical).",
    "Teach safe falling techniques (rolling, absorbing force through the body) for sport participants (clinical)."
  ],
  clinicalPearls: [
    "Always check the median nerve and finger perfusion before and after any cast, splint or surgery, and repeat the check at each visit (clinical convention; median nerve compression occurred in 18.5% of one plated group in WRIST [r8]).",
    "In people over about 60, an excellent X-ray does not guarantee a better outcome: patient preferences, activity and priorities for pain versus grip should shape the decision [r3,r4].",
    "Start finger, elbow and shoulder movement on day 1; stiffness in uninjured joints is a plausible, preventable cause of poor function (clinical convention; Cochrane evidence on rehabilitation is low quality [r12]).",
    "Counting Lafontaine findings on the first radiograph helps predict which fractures will slip in a cast [r7].",
    "Disproportionate, burning pain with swelling and colour or temperature change in the weeks after fracture should be treated as CRPS until proved otherwise; refer early (clinical).",
    "Always ask about snuffbox tenderness: a scaphoid fracture can coexist with, or be mistaken for, a distal radius fracture."
  ],
  related: ["scaphoid-fracture", "tfcc-injury", "scapholunate-ligament-injury", "physeal-fracture", "complex-regional-pain-syndrome", "carpal-tunnel-syndrome"],

  references: [
    { id: "r1", citation: "Nellans KW, Kowalski E, Chung KC. The epidemiology of distal radius fractures. Hand Clin. 2012;28(2):113-25.", pmid: "22554654", doi: "10.1016/j.hcl.2012.02.001", type: "narrative-review", year: 2012 },
    { id: "r2", citation: "Jayaram M, Wu H, Yoon AP, et al. Comparison of distal radius fracture outcomes in older adults stratified by chronologic vs physiologic age managed with casting vs surgery. JAMA Netw Open. 2023;6(2):e2255786.", pmid: "36780156", doi: "10.1001/jamanetworkopen.2022.55786", type: "rct", year: 2023 },
    { id: "r3", citation: "Yoon AP, Wang Y, Wang L, et al. What are the tradeoffs in outcomes after casting versus surgery for closed extraarticular distal radius fractures in older patients? A statistical learning model. Clin Orthop Relat Res. 2021;479(12):2691-700.", pmid: "34142664", doi: "10.1097/CORR.0000000000001865", type: "cohort", year: 2021 },
    { id: "r4", citation: "Chung KC, Cho HE, Kim Y, et al. Assessment of anatomic restoration of distal radius fractures among older adults: a secondary analysis of a randomized clinical trial. JAMA Netw Open. 2020;3(1):e1919433.", pmid: "31951273", doi: "10.1001/jamanetworkopen.2019.19433", type: "rct", year: 2020 },
    { id: "r5", citation: "Costa ML, Achten J, Parsons NR, et al. Percutaneous fixation with Kirschner wires versus volar locking plate fixation in adults with dorsally displaced fracture of distal radius: randomised controlled trial. BMJ. 2014;349:g4807.", pmid: "25096595", doi: "10.1136/bmj.g4807", type: "rct", year: 2014 },
    { id: "r6", citation: "Daruwalla ZJ, Huq SS, Wong KL, et al. Hip fractures, preceding distal radius fractures and screening for osteoporosis: should we be screening earlier? A minimum 10-year retrospective cohort study at a single centre. Osteoporos Int. 2016;27(1):361-6.", pmid: "26510846", doi: "10.1007/s00198-015-3375-8", type: "cohort", year: 2016 },
    { id: "r7", citation: "Lafontaine M, Delince P, Hardy D, et al. [Instability of fractures of the lower end of the radius: apropos of a series of 167 cases]. Acta Orthop Belg. 1989;55(2):203-16.", pmid: "2801082", type: "cohort", year: 1989 },
    { id: "r8", citation: "Chung KC, Malay S, Shauver MJ, et al. Assessment of distal radius fracture complications among adults 60 years or older: a secondary analysis of the WRIST randomized clinical trial. JAMA Netw Open. 2019;2(1):e187053.", pmid: "30657531", doi: "10.1001/jamanetworkopen.2018.7053", type: "rct", year: 2019 },
    { id: "r9", citation: "Thompson AA, Iyer A, Mayfield CK, et al. Harms reporting in randomized controlled trials underpinning the American Academy of Orthopaedic Surgeons clinical practice guidelines for distal radius fractures. J Hand Surg Am. 2024;49(11):1145.e1-9.", pmid: "37097262", doi: "10.1016/j.jhsa.2023.03.008", type: "systematic-review", year: 2024 },
    { id: "r10", citation: "Perry DC, Achten J, Knight R, et al. Immobilisation of torus fractures of the wrist in children (FORCE): a randomised controlled equivalence trial in the UK. Lancet. 2022;400(10345):39-47.", pmid: "35780790", doi: "10.1016/S0140-6736(22)01015-7", type: "rct", year: 2022 },
    { id: "r11", citation: "Aïm F, Klouche S, Frison A, et al. Efficacy of vitamin C in preventing complex regional pain syndrome after wrist fracture: a systematic review and meta-analysis. Orthop Traumatol Surg Res. 2017;103(3):465-70.", pmid: "28274883", doi: "10.1016/j.otsr.2016.12.021", type: "meta-analysis", year: 2017 },
    { id: "r12", citation: "Handoll HHG, Elliott J. Rehabilitation for distal radial fractures in adults. Cochrane Database Syst Rev. 2015;(9):CD003324.", pmid: "26403335", doi: "10.1002/14651858.CD003324.pub3", type: "systematic-review", year: 2015 }
  ],

  animation: {
    title: "How a distal radius (Colles) fracture happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: -30 } },
          { t: 1.3, pose: "trip", root: { x: -20 } },
          { t: 2.5, pose: "foosh", joints: { wristR: 70 }, root: { x: -10 }, ease: "in" },
          { t: 3.3, pose: "foosh", joints: { wristR: 80 }, root: { x: -8 } },
          { t: 5.2, pose: "foosh", joints: { wristR: 80 }, root: { x: -8 } }
        ],
        forces: [
          { t: [2.6, 4.4], at: "wristR", dir: "up", label: "Ground force through the outstretched hand", size: "l" }
        ],
        highlights: [{ t: [2.8, 6], at: "wristR" }],
        impacts: [{ t: 3.0, at: "wristR" }],
        slowmo: [{ t: [2.3, 3.5], rate: 0.3 }],
        captions: [
          { t: 0, text: "An older woman with osteoporosis steps off a kerb and loses her balance." },
          { t: 1.3, text: "She falls forward and reaches out to protect herself." },
          { t: 2.5, text: "The palm strikes the ground and the wrist is forced into extension." },
          { t: 3.1, text: "The ground force passes up the hand and loads the distal radius." },
          { t: 4.5, text: "The wrist is painful, swollen and deformed." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "wristR",
        captions: [{ t: 0, text: "Zooming into the right wrist, viewed from the palm side." }]
      },
      {
        type: "closeup", label: "Inside the wrist", duration: 10, scene: "wrist-hand",
        actions: [
          { t: 0, do: "highlight", target: "radius" },
          { t: 0.1, do: "fade", target: "flexorTendons", to: 0.35 },
          { t: 0.1, do: "fade", target: "thenarMuscles", to: 0.3 },
          { t: 0.3, do: "label", target: "radius", text: "Distal radius metaphysis (thin cortex)" },
          { t: 1.0, do: "arrow", at: "radialStyloid", dir: "proximal", label: "Axial load through the hand", size: "l" },
          { t: 1.8, do: "impact", at: "distalRadiusMetaphysis" },
          { t: 2.0, do: "fracture", target: "radius", pattern: "transverse", at: "distalRadiusMetaphysis", displaced: true },
          { t: 2.4, do: "arrow", at: "dorsalRadiusTilt", dir: "posterior", label: "Dorsal displacement (Colles)", size: "m" },
          { t: 3.2, do: "label", target: "radius", text: "Displaced extra-articular fracture near the wrist joint" },
          { t: 4.0, do: "fracture", target: "ulna", pattern: "avulsion", at: "ulnarStyloid", displaced: false },
          { t: 4.4, do: "label", target: "ulna", text: "Ulnar styloid fracture (common association)" },
          { t: 5.3, do: "bleed", target: "carpalTunnel" },
          { t: 5.6, do: "irritate", target: "medianNerve" },
          { t: 5.9, do: "label", target: "medianNerve", text: "Median nerve at risk: watch for acute carpal tunnel syndrome" },
          { t: 7.0, do: "pain", at: "distalRadiusMetaphysis" },
          { t: 7.6, do: "camera", at: "distalRadiusMetaphysis", zoom: 1.6, dur: 1 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The distal radius has a thin cortical shell around cancellous bone, weaker still in osteoporosis." },
          { t: 1.0, text: "A fall on an outstretched hand drives load up through the carpus into the radius." },
          { t: 2.0, text: "The metaphysis fails and the distal fragment displaces dorsally and shortens." },
          { t: 4.0, text: "The ulnar styloid often fractures or avulses at the same time." },
          { t: 5.3, text: "Haematoma and swelling can compress the median nerve in the carpal tunnel." },
          { t: 7.0, text: "Reduction and a cast, or fixation, restore and protect alignment." }
        ]
      },
      {
        type: "micro", label: "Bone healing", duration: 9, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "fracture" }, { t: 2.4, stage: "haematoma" },
          { t: 3.6, stage: "inflammation" }, { t: 5.0, stage: "soft-callus" }, { t: 6.4, stage: "hard-callus" }, { t: 7.8, stage: "remodelling" }
        ],
        timeLabels: [{ t: 2.4, text: "Hours" }, { t: 3.6, text: "Days 0–7" }, { t: 5.0, text: "Weeks 1–3" }, { t: 6.4, text: "Weeks 3–12" }, { t: 7.8, text: "Months 3–12+" }],
        captions: [
          { t: 0, text: "Healthy trabecular bone, thinner and less dense in osteoporosis." },
          { t: 1.2, text: "The bone fails under the compressive and bending load." },
          { t: 2.4, text: "A fracture haematoma forms around the broken ends." },
          { t: 3.6, text: "Inflammatory cells clear debris and release growth factors." },
          { t: 5.0, text: "A soft callus bridges the gap and gives early stability." },
          { t: 6.4, text: "The callus mineralises to woven bone as union is established." },
          { t: 7.8, text: "Remodelling restores lamellar bone while grip and range continue to improve." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "UL6" }
};
