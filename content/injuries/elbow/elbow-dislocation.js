export default {
  id: "elbow-dislocation",
  name: "Elbow dislocation",
  shortName: "Elbow dislocation",
  aka: ["dislocated elbow", "posterior elbow dislocation", "simple elbow dislocation", "complex elbow dislocation", "terrible triad of the elbow", "elbow fracture-dislocation", "ulnohumeral dislocation", "posterolateral rotatory dislocation"],
  region: "elbow",
  tissues: ["multiple"],
  onset: "acute",
  mechanismType: ["fall", "contact", "compression"],
  populations: ["adolescents and young adults", "contact and collision-sport athletes", "gymnasts and skaters", "older adults after a fall", "people with a high-energy fall or crash"],
  sports: ["american football", "wrestling", "basketball", "gymnastics", "ice skating", "rugby"],
  urgency: "emergency",
  summary: "Usually a posterior dislocation of the ulna and radius from a fall on the outstretched hand. Simple cases stay stable after reduction and do best with early guided movement. Fracture-dislocations need surgical review.",
  keyFacts: [
    { label: "Typical recovery", value: "In a 100-patient RCT, early motion gave a larger flexion-extension arc at 6 weeks than 3 weeks of plaster (121° vs 102°), but Quick-DASH scores were similar at 1 year (4.0 vs 4.2) and no benefit was found at 1 year" },
    { label: "Return to sport", value: "Criteria-based; often about 2–3 months after a simple dislocation and longer after fracture-dislocation (clinical convention; no validated criteria were found)" },
    { label: "Key test", value: "Stability through the arc of motion after reduction, with a neurovascular check; the lateral pivot-shift apprehension test is the most sensitive test for later posterolateral rotatory instability (no accuracy figures given)" },
    { label: "Imaging", value: "Radiographs before and after reduction to confirm congruence and exclude fracture; CT is used when a fracture is suspected (clinical convention)" },
    { label: "Peak age", value: "Highest incidence at 10–19 years (6.87 per 100,000 person-years in US emergency departments)" },
    { label: "Incidence", value: "5.21 per 100,000 person-years in US emergency departments; males and females were equally affected" }
  ],
  overview: "An elbow dislocation is a displacement of the ulna and radius from the humerus, nearly always posteriorly or posterolaterally. In a US emergency-department database the estimated incidence was 5.21 per 100,000 person-years, highest in adolescents aged 10–19 years, with about equal rates in males and females and nearly half of the injuries in people aged 10 or older occurring in sport [r1]. The usual mechanism is a fall on the outstretched hand with an axial load and a rotational force on the elbow, and a cadaver study showed that external rotation and valgus moments combined with axial force produce posterior dislocation [r2].\n\nA dislocation without a fracture is called simple, and one with an associated fracture is called complex. The terrible triad is a dislocation with fractures of the radial head and coronoid process [r3]. Treatment is determined by stability after reduction [r4]. In adults with simple dislocations, early mobilisation was safe and gave faster recovery than 3 weeks of plaster, although there was no benefit at 1 year [r5]. Routine ligament repair added nothing in a small randomised trial [r6].\n\nSimple dislocation is not entirely benign: at a mean of 88 months, 56% of patients reported residual stiffness and 62% reported residual pain [r7]. The evidence base is thin: a critical appraisal found only one level I and three level II trials, there is no consensus definition of an unstable elbow, and the best rehabilitation protocols are unsettled, especially after fracture-dislocation [r8, r9].",

  epidemiology: {
    text: "In the US National Electronic Injury Surveillance System, 1066 elbow dislocations represented a weighted estimate of 36,751 acute dislocations, an incidence of 5.21 per 100,000 person-years (95% CI 4.74–5.68). The highest incidence (43.5% of cases) was in those aged 10–19 years (6.87 per 100,000 person-years). The incidence rate ratio of males to females was 1.02. In people aged 10 or older, 44.5% of dislocations occurred in sport: males in football, wrestling and basketball, females in gymnastics and skating [r1]. Posterolateral and posterior directions dominate: of 64 adults with MRI after a low-energy dislocation, 53% were posterolateral, 41% posterior and 6% posteromedial [r10]. This page covers adults and adolescents; paediatric supracondylar fractures and pulled elbow are separate conditions.",
    riskFactors: {
      intrinsic: [
        "Adolescence: the highest incidence was at 10–19 years [r1]",
        "Generalised ligamentous laxity or earlier elbow instability (clinical reasoning; not quantified in the sources reviewed)",
        "Sex: rates were similar in males and females (rate ratio 1.02), although the sports differ [r1]"
      ],
      extrinsic: [
        "Sport: nearly half of dislocations in people aged 10 or older occurred in sport, mainly football, wrestling and basketball in males and gymnastics and skating in females [r1]",
        "A fall on the outstretched hand with the body rotating on the planted arm (modifiable through falling technique; effect untested) [r2]",
        "High-energy trauma (road crash or fall from height) is associated with complex fracture-dislocations (clinical observation)"
      ]
    }
  },

  mechanism: {
    summary: "In a typical fall on the outstretched hand the forearm is planted while the body rotates on it, so the elbow receives an axial load with external rotation (supination) and valgus moments as it flexes. In cadaver specimens this combination produced posterior dislocation in 12 of 13 elbows, with posterolateral rotation of 34–50° and valgus of 5–23° at about 80° of flexion [r2]. Soft-tissue failure progresses from the lateral side to the medial side across three stages, with dislocation as the final stage [r2]. The coronoid then passes behind the trochlea and the olecranon sits behind the humerus. Later MRI series show that the real injury pattern is more variable than this single pathway [r11, r10].",
    sequence: [
      "The person falls with the arm outstretched and the elbow near-straight, and the hand strikes the ground (clinical observation).",
      "An axial force passes up the forearm while the body rotates internally on the planted arm, so the elbow experiences external rotation and valgus moments as it begins to flex [r2].",
      "The lateral ligament complex fails first, with the lateral ulnar collateral ligament the key lateral stabiliser lost, and the ulna and radius rotate posterolaterally away from the humerus (stage 1) [r2, r4].",
      "Soft-tissue disruption spreads through the capsule towards the medial side (stage 2) [r2]; in MRI series the lateral collateral complex and anterior capsule were torn in all 64 dislocations and the medial collateral ligament in 91% [r10].",
      "The coronoid clears the trochlea and the ulna and radius displace posteriorly: a complete posterior or posterolateral dislocation (stage 3) [r2].",
      "The elbow is swollen, painful and deformed, and the olecranon is prominent behind the humerus (clinical observation); ulnar and median nerves and the brachial artery can be stretched or contused (clinical reasoning).",
      "After reduction, stability through the arc of motion decides treatment: most simple dislocations stay stable and can move early [r4, r5]."
    ],
    variants: [
      { name: "Posterolateral rotatory dislocation (the usual pattern)", description: "Most dislocations are posterior or posterolateral: 53% posterolateral and 41% posterior of 64 [r10], and 12 posterolateral and 3 posterior of 16 on radiographs in another series [r11]. The 'Horii circle' is the name often given to the lateral-to-medial progression of soft-tissue failure; the original Horii description was not retrieved for this page and the sequence is taken from O'Driscoll's work [r2]." },
      { name: "Medially pronounced or valgus-driven injury (reversed Horii circle)", description: "In 11 of 64 patients (17%) the injury was more pronounced medially than laterally, which the authors took to indicate a pure valgus mechanism that spreads from medial to anterior [r10]. In 17 prospective cases no single mechanism-related pattern was seen, so the usual sequence is a teaching model rather than a rule [r11]." },
      { name: "Complex dislocation (with fracture)", description: "Associated fractures of the radial head, coronoid, olecranon or distal humerus. The terrible triad is a dislocation with radial head and coronoid fractures [r3]. The Wrightington classification groups coronoid patterns (anteromedial facet, bifacet, with radial head, and others) and links each pattern to the soft tissues likely to be injured [r12]." },
      { name: "Recurrent posterolateral rotatory instability", description: "After a dislocation, insufficiency of the lateral ulnar collateral ligament can lead to recurrent painful clicking, snapping or locking, typically in the extension part of the arc with the forearm supinated [r13, r4]." }
    ]
  },

  anatomy: {
    text: "The elbow is a hinge between the trochlea and the ulna (ulnohumeral joint) with the radial head articulating against the capitellum and rotating in the annular ligament. O'Driscoll's three prerequisites for stability of the ulnohumeral articulation are an intact joint surface, the anterior band of the medial collateral ligament, and the ulnar part of the lateral collateral ligament, the lateral ulnar collateral ligament [r4]. The capsule is thin in front and behind (standard anatomy). The common flexor-pronator and common extensor origins arise from the medial and lateral epicondyles. The brachialis lies in front of the joint and the brachial artery, median nerve and ulnar nerve run close to it (standard anatomy). Muscle origins were found torn from the epicondyles in about half of the surgically explored simple dislocations in one trial [r6].",
    structures: [
      { name: "Ulnohumeral joint (trochlea, olecranon, coronoid)", role: "The main bony stabiliser; an intact joint surface is one of three prerequisites for stability [r4]" },
      { name: "Lateral ulnar collateral ligament (lateral collateral complex)", role: "Stabilises against posterolateral rotation; its insufficiency underlies recurrent instability [r4]" },
      { name: "Anterior band of the medial collateral ligament", role: "Resists valgus stress; one of the three stability prerequisites [r4]" },
      { name: "Anterior capsule and brachialis", role: "The anterior capsule was torn in all 64 dislocations in an MRI series [r10]; the brachialis lies in front of the joint (standard anatomy; its involvement was not assessed in that series)" },
      { name: "Radial head and annular ligament", role: "Secondary stabiliser (standard anatomy); a radial head fracture makes the dislocation complex, and the radial head forms part of the lateral column of the elbow [r3, r12]" },
      { name: "Common flexor and extensor origins", role: "Dynamic stabilisers; involved in 31% and 39% of dislocations on MRI, and in all those with joint incongruity [r10]" },
      { name: "Ulnar and median nerves and brachial artery", role: "Run close to the joint and can be stretched or contused by the dislocation; ulnar neuropathy is among the complications after surgery for terrible triad injury [r3]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In simple dislocation the capsule and collateral ligaments fail without a fracture. In an MRI series of 64 patients, the lateral collateral ligament complex and anterior capsule were affected in all, the medial collateral ligament in 91%, the common extensor origin in 39% and the common flexor origin in 31%; all cases with joint incongruity (19%) had flexor or extensor origin involvement [r10]. A second series of 17 found complete anterior capsule tears in 12, medial collateral tears in 10 and lateral collateral tears in 9, with no single mechanism-related pattern [r11]. When 30 adults were examined under anaesthesia an average of four days after dislocation, all had medial instability and 16 had both medial and lateral instability; surgery found complete rupture or avulsion of both collateral ligaments, with muscle origins torn in about half [r6]. Despite this, non-operative treatment gave results no worse than repair [r6].\n\nIn the cadaver model, elbows dislocated with the anterior medial collateral ligament intact, and valgus laxity after reduction was no higher than in the intact specimen [r2]. Capsular scarring, haemarthrosis and prolonged immobilisation plausibly contribute to stiffness (clinical reasoning); stiffness and pain are the commonest long-term complaints, reported by 56% and 62% at a mean of 88 months [r7]. In fracture-dislocations, the fracture adds loss of bony stability and complications such as hardware problems, stiffness, instability and ulnar neuropathy; the overall reoperation rate after surgery for terrible triad injuries was 22.4% in one review [r3].",
    structures: [
      { name: "Lateral collateral ligament complex", effect: "Affected in 64 of 64 simple dislocations on MRI [r10]; the lateral ulnar collateral ligament is the key stabiliser lost [r4]" },
      { name: "Anterior capsule", effect: "Torn in all 64 dislocations in one series and completely in 12 of 17 in another [r10, r11]" },
      { name: "Medial collateral ligament complex", effect: "Affected in 91% of 64 patients, and ruptured or avulsed in all surgically explored elbows in a small trial [r10, r6]" },
      { name: "Common extensor and flexor origins", effect: "Involved in 39% and 31% of dislocations and torn from the epicondyles in about half of explored elbows [r10, r6]" },
      { name: "Joint surface (radial head, coronoid, capitellum)", effect: "A fracture makes the dislocation complex; the terrible triad combines radial head and coronoid fractures with dislocation [r3]" }
    ],
    muscles: [
      { name: "Brachialis and elbow flexors", effect: "Injured with the anterior capsule; they are a common source of swelling and pain, and calcification within the muscle is a recognised cause of lost motion (clinical observation)" },
      { name: "Common flexor-pronator and extensor origins", effect: "Partial avulsion in 31% and 39% on MRI [r10]; weakness in grip and forearm rotation follows (clinical observation)" },
      { name: "Triceps and biceps", effect: "Reflex guarding and arthrogenic muscle inhibition limit active movement early on (clinical reasoning)" },
      { name: "Forearm and shoulder girdle muscles", effect: "Disuse weakness during immobilisation and guarding; address in rehabilitation (clinical reasoning)" }
    ],
    cellular: [
      { phase: "Haemarthrosis and inflammation", timing: "0–5 days", description: "Bleeding into the joint and soft tissues, with neutrophils and macrophages clearing debris (typical ligament and capsule biology)." },
      { phase: "Proliferation", timing: "5 days to 6 weeks", description: "Fibroblasts lay down disorganised collagen in the torn ligaments and capsule; excessive or prolonged immobilisation promotes capsular fibrosis (typical biology)." },
      { phase: "Remodelling", timing: "6 weeks to 12+ months", description: "Collagen aligns along the lines of load; controlled motion supports organised repair (typical biology)." },
      { phase: "Heterotopic ossification (in some patients)", timing: "Weeks to months", description: "Bone can form in injured soft tissue; the overall incidence after surgical repair of elbow fractures was 28.7%, and higher after terrible triad and elbow fracture-dislocation than after distal humerus fractures [r14]." }
    ],
    systems: [
      { system: "Peripheral nervous system", effect: "Ulnar neuropathy is one of the complications after fracture-dislocation surgery [r3]; the ulnar and median nerves can also be contused by the dislocation (clinical reasoning)." },
      { system: "Vascular", effect: "Brachial artery injury is rare but limb-threatening; examine pulses and capillary return before and after reduction (clinical convention)." },
      { system: "Inflammatory and haemostatic", effect: "Haemarthrosis and soft-tissue swelling cause pain and block movement; they usually resolve within weeks (clinical observation)." },
      { system: "Musculoskeletal chain", effect: "The shoulder and wrist stiffen or weaken during immobilisation and guarding; keep them moving (clinical observation)." },
      { system: "Psychological", effect: "Fear of re-dislocation and apprehension can limit movement (clinical reasoning); in one cohort female sex and flexion loss predicted worse patient-reported outcomes [r7]." }
    ]
  },

  grading: {
    system: "Simple versus complex dislocation, with the soft-tissue stages of posterolateral rotatory instability",
    grades: [
      { grade: "Simple dislocation (no fracture)", description: "Ligament and capsular injury without an associated fracture on radiographs. Simple dislocation is the group included in the main randomised trials of early motion and of surgical repair [r5, r6].", prognosis: "Generally favourable: mean DASH 6.7 and Oxford Elbow Score 90.3 at 88 months, but 56% reported stiffness and 8% subjective instability [r7]." },
      { grade: "Complex dislocation (with fracture)", description: "Dislocation with a fracture of the radial head, coronoid, olecranon or distal humerus. The terrible triad is a dislocation with radial head and coronoid fractures [r3]; the Wrightington classification groups coronoid patterns [r12].", prognosis: "Data are for surgically treated terrible triad injuries only: functional scores were usually satisfactory but complications were common (mean Mayo Elbow Performance Scores 78–95 and a reoperation rate of 22.4% across 16 studies) [r3]." },
      { grade: "Stages of posterolateral rotatory instability (soft-tissue spectrum)", description: "Posterolateral rotatory instability is a spectrum of three stages according to the degree of soft-tissue disruption, progressing from lateral to medial; dislocation is the final stage [r2, r13]. MRI series show that individual injury patterns vary [r11, r10].", prognosis: "Recurrent instability, when it develops, is usually due to insufficiency of the lateral ulnar collateral ligament [r4]." }
    ]
  },

  timeframes: {
    summary: "A stable simple dislocation heals through the standard ligament and capsule cascade, but recovery of movement is the limiting factor: with early mobilisation the flexion-extension arc was 121° at 6 weeks versus 102° after 3 weeks of plaster, and by 1 year DASH scores did not differ [r5]. Patients returned to work after about 10 days with early mobilisation versus 18 days with plaster [r5]. Fracture-dislocations follow the surgeon's protocol and recover more slowly.",
    healing: [
      { phase: "Haemarthrosis and inflammation", startDay: 0, endDay: 5, description: "Swelling, bruising and pain; reduction, stability check and the start of gentle movement as comfort allows (typical biology; early motion protocol [r5])" },
      { phase: "Proliferation (guided early motion)", startDay: 5, endDay: 42, description: "Collagen repair in the ligaments and capsule; the early-mobilisation group reached an arc of 121° by 6 weeks [r5]" },
      { phase: "Remodelling and strengthening", startDay: 42, endDay: 365, description: "Collagen aligns with load; strength, endurance and function return progressively (typical biology)" },
      { phase: "Stiffness-risk window", startDay: 0, endDay: 21, description: "Three weeks of plaster gave inferior early motion and slower return to work than immediate motion in an RCT [r5]" }
    ],
    milestones: [
      { label: "Reduction, stability check and neurovascular exam", day: 0, note: "Radiographs before and after; stability through the arc of motion decides treatment [r4]" },
      { label: "Return to work in the early-motion group (mean)", day: 10, note: "10 days versus 18 days after plaster in the FuncSiE trial [r5]" },
      { label: "6-week review: arc of motion", day: 42, note: "Mean arc 121° with early motion versus 102° with 3 weeks of plaster [r5]" },
      { label: "Return to contact or overhead sport (typical)", day: 84, note: "Criteria-based, roughly 2–3 months after a simple dislocation (clinical convention)" },
      { label: "1-year outcome", day: 365, note: "DASH 4.0 (early motion) versus 4.2 (plaster) at 1 year [r5]" }
    ],
    returnToSport: "Criteria-based, not date-based. After a simple dislocation, return to contact sport is often around 2–3 months once motion, strength and stability are near normal (clinical convention; no validated criteria were identified). After surgery for a fracture-dislocation, return follows the surgeon's protocol and may take 4–6 months or longer (clinical convention). Return to work was about 10 days with early mobilisation versus 18 days after plaster in one RCT, which reflects desk and light duties [r5]."
  },

  clinicalPresentation: {
    symptoms: [
      "Sudden severe elbow pain after a fall on the outstretched hand, often with a feeling of the elbow giving way (clinical observation)",
      "Inability to bend or straighten the elbow and an obvious deformity",
      "Swelling and later bruising around the elbow and forearm",
      "Numbness, tingling or weakness in the hand if a nerve is stretched or contused (clinical reasoning)",
      "After reduction: stiffness and pain in the following weeks, with residual stiffness in 56% and residual pain in 62% at a mean of 88 months [r7]"
    ],
    signs: [
      "Deformity with a prominent olecranon behind the humerus and the forearm held semi-flexed (posterior dislocation; clinical observation)",
      "Gross swelling and loss of the normal triangular relationship of the epicondyles and olecranon (clinical observation)",
      "Loss of active and passive range of motion",
      "Altered pulses, capillary return or sensation if neurovascular structures are involved (clinical reasoning)",
      "After reduction, instability through the arc of motion, which determines treatment [r4]"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: fall on the outstretched hand, sport or high-energy trauma; the direction of force and any rotation [r2]",
      "Earlier dislocation, clicking, snapping or locking, which suggests chronic posterolateral rotatory instability [r13]",
      "Hand dominance, occupation, sport and goals; age and activity level",
      "Symptoms since reduction: stiffness, pain, catching, giving way, numbness or tingling",
      "Time since injury and the treatment so far (immobilisation, sling, surgery)",
      "Associated injuries: wrist, distal radius, shoulder, head and neck (clinical convention)"
    ],
    observation: [
      "Carrying angle, swelling, bruising and elbow posture compared with the other side (clinical convention)",
      "Skin integrity and any wound (open dislocation or fracture)",
      "Willingness to move the arm; muscle guarding and protective patterns",
      "Wrist and hand posture and colour"
    ],
    palpation: [
      "Medial and lateral epicondyles and olecranon: normal triangle relationship once reduced (clinical convention)",
      "Radial head and coronoid region for tenderness suggesting a fracture",
      "Lateral collateral and medial collateral ligament origins and common flexor and extensor origins [r10]",
      "Distal radius, scaphoid, forearm and clavicle for associated injuries (clinical convention)"
    ],
    rangeOfMotion: [
      "Active flexion and extension, comparing with the other side; flexion loss predicted a poorer DASH score at long-term review [r7]",
      "Pronation and supination at 90° of flexion, including whether motion is smooth or blocked",
      "Look for a mechanical block, a clunk or catching, which suggests loose bone or a joint that is not congruent (clinical convention)"
    ],
    strength: [
      "Resisted elbow flexion and extension, forearm pronation and supination (later stages)",
      "Grip dynamometry and wrist flexion and extension strength",
      "Shoulder and scapular strength, which often weakens in guarding (clinical convention)"
    ],
    neuro: [
      "Radial pulse and capillary return before and after any reduction (clinical convention)",
      "Median (including anterior interosseous), ulnar and radial (including posterior interosseous) nerve function and sensation; ulnar neuropathy is a recognised complication after surgery for terrible triad injury [r3]",
      "Document findings before any treatment"
    ],
    functional: [
      "Daily tasks: dressing, carrying, pushing up from a chair (a stand-up test with the hand beside the body reproduces symptoms of posterolateral rotatory instability [r13])",
      "Sport- or work-specific tasks, weight-bearing through the hand and catching",
      "Patient-reported outcomes: DASH, Oxford Elbow Score, Mayo Elbow Performance Index [r5, r7]"
    ],
    specialTests: [
      { name: "Post-reduction stability through the arc of motion", purpose: "Decide whether early guided movement is safe", procedure: "After reduction, the treating clinician moves the elbow through flexion and extension and notes whether, and at what position, it subluxates, with attention to valgus stability. O'Driscoll's cadaver study suggested reduction in supination and valgus testing in pronation, with the anterior band of the medial collateral ligament presumed intact if the elbow is stable [r2].", positive: "Re-subluxation or an unstable arc: treatment is determined by stability after reduction [r4]. A consensus definition of an unstable simple dislocation is still lacking [r8]. No accuracy figures were identified.", refs: [] },
      { name: "Lateral pivot-shift apprehension test", purpose: "Detect chronic posterolateral rotatory instability after a dislocation", procedure: "With the patient supine, the examiner guides the supinated forearm into valgus and axial compression while flexing the elbow from extension, watching for apprehension or subluxation (clinical convention).", positive: "Apprehension (the most sensitive of the tests) or a clunk as the radial head reduces; reproducing actual subluxation usually needs general anaesthesia or an intra-articular local anaesthetic [r13]. No accuracy figures were identified in the abstract reviewed.", refs: [] },
      { name: "Posterolateral rotatory drawer test and stand-up (Regan) test", purpose: "Corroborate posterolateral rotatory instability", procedure: "Drawer test: a rotatory version of the knee drawer test. Stand-up test: the patient pushes up from a chair with the arms at the side and the forearms supinated.", positive: "Reproduction of the patient's symptoms (the stand-up test) or subluxation (the drawer test) [r13]. A lateral stress radiograph can show the rotatory subluxation [r13]. No accuracy figures were identified.", refs: [] },
      { name: "Neurovascular examination", purpose: "Detect nerve or arterial injury before and after reduction", procedure: "Palpate the radial pulse, check capillary return and test median, ulnar and radial nerve sensation and motor function, including the finger flexors and extensors.", positive: "Absent pulse, a cool pale hand, or new sensory or motor loss. This is standard practice (clinical convention); no accuracy figures apply.", refs: [] }
    ],
    clinicalRules: [
      { name: "Stability-based treatment principle", description: "Treatment is determined by the stability of the elbow after reduction; with a fracture, the principle is to fix the bones so that only the ligaments limit stability and then repair the ligaments if the elbow is still too unstable for early motion [r4]. No validated decision rule defines an unstable simple dislocation [r8]." }
    ],
    outcomeMeasures: [
      { name: "DASH or QuickDASH", use: "Primary outcome in the FuncSiE trial; 4.0 vs 4.2 at 1 year [r5]; mean 6.7 at 88 months [r7]" },
      { name: "Oxford Elbow Score", use: "Patient-rated elbow function, pain and psychosocial score; mean 90.3 at 88 months [r7]" },
      { name: "Mayo Elbow Performance Index or Score", use: "Used in the trial and in terrible triad reviews: mean MEPS 78–95 across 16 studies [r5, r3]" },
      { name: "Elbow flexion-extension arc (goniometer)", use: "Range of motion recovers more quickly with early motion (121° vs 102° at 6 weeks) and predicts later disability [r5, r7]" },
      { name: "Return-to-work and activity resumption", use: "Time to work (10 vs 18 days in FuncSiE) and sports return [r5]" }
    ],
    imaging: [
      { modality: "Plain radiographs (AP and lateral)", indication: "Before reduction to confirm the dislocation and exclude fracture, and after reduction to confirm congruence (clinical convention)", findings: "Show the direction of dislocation and associated fractures (radial head, coronoid, olecranon, distal humerus); joint widening or a fleck of bone suggests an incongruent or complex injury (clinical convention). Direction in two series: mostly posterolateral or posterior [r10, r11]. A lateral stress radiograph can demonstrate rotatory subluxation in chronic instability [r13]." },
      { modality: "CT", indication: "Suspected coronoid, radial head or other fracture; surgical planning for fracture-dislocation (clinical convention)", findings: "Shows the fracture pattern, for example the coronoid facet pattern that underpins the Wrightington classification [r12]." },
      { modality: "MRI", indication: "Persistent instability, an incongruent joint after reduction or surgical planning; not routine for a stable simple dislocation (clinical convention)", findings: "In 64 patients the lateral collateral complex and anterior capsule were torn in all, the medial collateral ligament in 91%, and the flexor and extensor origins in 31% and 39% [r10]. Whether MRI findings should change management is not established in the sources reviewed." }
    ]
  },

  differentials: [
    { name: "Radial head fracture (isolated)", id: "radial-head-fracture", distinguishing: "Lateral elbow pain after a fall with a block to rotation but a located joint on radiographs; the fat pad sign is present." },
    { name: "Supracondylar humerus fracture (children)", id: "supracondylar-fracture", distinguishing: "A child with swelling and deformity above the elbow after a fall; radiographs show the fracture. The paediatric pattern differs from adult dislocation." },
    { name: "Elbow ulnar collateral ligament injury", id: "elbow-ucl-injury", distinguishing: "Medial elbow pain in a thrower, with valgus laxity and no dislocation." },
    { name: "Triceps tendon rupture or olecranon fracture", id: "triceps-tendon-rupture", distinguishing: "A palpable defect or fleck sign at the olecranon after a fall, with weak extension and a located joint." },
    { name: "Monteggia or other forearm fracture-dislocation", distinguishing: "A fracture of the proximal ulna with radial head dislocation; radiographs show an ulnar fracture and the radiocapitellar line does not pass through the capitellum." },
    { name: "Distal humerus fracture", distinguishing: "Pain and swelling over the distal humerus after a fall or direct blow, with crepitus and an incongruent joint on radiographs." },
    { name: "Pulled elbow (very young children)", id: "pulled-elbow", distinguishing: "A child aged about 1–4 years refusing to use the arm after a pull, with no swelling or deformity." }
  ],
  redFlags: [
    "Absent or weak radial pulse, a cool, pale or mottled hand, or severe forearm pain and tense swelling after dislocation or reduction: suspect brachial artery injury or compartment syndrome and send to emergency the same day (clinical convention).",
    "New numbness or weakness in the hand, or loss of finger and thumb movement, before or after reduction: suspect median, ulnar or radial nerve injury and refer urgently (clinical convention); ulnar neuropathy is a known complication after surgery for terrible triad injury [r3].",
    "Open wound over the elbow, or a fracture seen on radiographs (radial head, coronoid, olecranon or distal humerus): complex injury, so refer to orthopaedics the same day (clinical convention; the terrible triad is a dislocation with radial head and coronoid fractures [r3]).",
    "A suspected dislocation that has not been reduced: this is an emergency requiring prompt reduction under analgesia or sedation and neurovascular review (clinical convention).",
    "Redislocation, a block to movement or recurrent clunking after reduction: suspect instability, an incongruent joint or a loose fragment, and refer back to the treating surgeon [r4, r13].",
    "Progressive loss of motion over weeks, with a firm end-feel or a lump: suspect heterotopic ossification or capsular contracture and refer for radiographs and surgical review [r14]."
  ],

  management: {
    principles: "Treat the injury as a stability problem. After urgent reduction, the choice between early motion and surgery depends on stability through the arc of motion [r4]. For simple dislocations, an RCT of 100 adults found early mobilisation was safe (no recurrent dislocation), gave better function at 6 weeks and faster return to work, and was no worse at 1 year than 3 weeks of plaster [r5]; a critical appraisal agrees that conservative care is the standard for stable elbows and that shorter immobilisation is favoured [r8]. Routine ligament repair did not help in a randomised trial or in a retrospective comparison [r6, r15]. Complex injuries need surgical review: terrible triad surgery usually gives satisfactory scores but with complications and reoperation in about one in five [r3]. Rehabilitation protocols after fracture-dislocation are not agreed and no protocol has been shown to be best [r9]. The physiotherapist's roles are to confirm safe medical review, start early guided movement when permitted, restore function and detect warning signs.",
    medical: [
      { name: "Urgent closed reduction with neurovascular check and radiographs", description: "Reduce under analgesia or sedation and check the pulse and nerves before and after. In O'Driscoll's cadaver study, posterior dislocations were proposed to be reduced in supination, and valgus stability tested in pronation [r2]. Confirm congruent reduction and look for fractures on radiographs.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Short sling or brief immobilisation with early active motion for stable simple dislocations", description: "In a 100-patient RCT (48 early motion, 52 plaster for 3 weeks), early mobilisation gave a larger arc at 6 weeks (121° vs 102°), less disability (Quick-DASH 12 vs 19), earlier return to work (10 vs 18 days) and no recurrent dislocations; 1-year Quick-DASH was 4.0 vs 4.2 [r5]. The cost analysis found 10 vs 18 days of absence and total costs of €3624 vs €7072 (p = 0.094) [r16]. A retrospective comparison of 42 patients also favoured a sling and early motion (return to work 3.2 vs 6.6 weeks; no redislocation) [r17].", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r16", "r17", "r8"] },
      { name: "Routine surgical ligament repair for simple dislocation", description: "In a prospective randomised study of 30 adults, repair of the ruptured collateral ligaments gave results that were not better than non-surgical treatment [r6]. A retrospective follow-up of 62 patients (28 repaired, 34 treated non-surgically) likewise found no respect in which surgery was better and no evidence to recommend primary surgical treatment of the ligament injuries [r15]. A critical appraisal notes that an unstable simple dislocation may benefit from surgery and different techniques show similar outcomes, but the definition of 'unstable' is not agreed [r8].", evidence: "limited", recommendation: "not-recommended", refs: ["r6", "r15", "r8"] },
      { name: "Surgery for complex dislocation (fracture-dislocation, terrible triad)", description: "The principle is to fix the bones so that only ligaments limit stability, then repair them if the elbow remains too unstable for early motion [r4]. A review of 16 studies (312 patients) found satisfactory scores (mean MEPS 78–95) but a reoperation rate of 22.4%, mainly hardware problems, stiffness, instability and ulnar neuropathy, with heterotopic ossification in 12.5% as a complication that did not need reoperation [r3]. For the radial head, replacement and reconstruction gave similar scores (MEPS 88.6 vs 88.5) and similar reoperation (18.4% vs 17.9%) in a meta-analysis of 9 studies, with high overall complications (65%) [r18]. The evidence is observational and none of these sources compared surgery with non-operative care, so the recommendation rests on the stability principle in a narrative review [r4] (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4", "r3", "r18"] },
      { name: "Reconstruction or repair of the lateral ulnar collateral ligament for recurrent instability", description: "Recurrent instability is usually due to lateral ulnar collateral ligament insufficiency, and reconstruction typically corrects it [r4]; the choice follows persistent instability rather than the first dislocation [r13]. Both sources are narrative reviews.", evidence: "expert-opinion", recommendation: "consider", refs: ["r4", "r13"] }
    ],
    physio: [
      { name: "Early active, guided elbow movement within a stable range", description: "Start active flexion, extension and forearm rotation soon after reduction as pain and stability allow, with a sling for comfort. In the FuncSiE trial 'immediate motion exercises' gave a larger arc at 6 weeks and earlier work return with no recurrent dislocations and no evidence of benefit at 1 year [r5]. The exact exercise dose was not compared in the trial, so the programme is clinician-set (clinical reasoning).", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r8"] },
      { name: "Three weeks of plaster or rigid immobilisation (versus early motion)", description: "Three weeks of plaster gave worse motion and slower recovery at 6 weeks than immediate motion, with no difference at 1 year [r5]; shorter immobilisation is favoured [r8]. Immobilisation may add to the stiffness risk (clinical reasoning; r7 reported stiffness as the commonest long-term complaint but did not compare immobilisation).", evidence: "moderate", recommendation: "not-recommended", refs: ["r5", "r8", "r7"] },
      { name: "Forearm positioning and a hinged brace for lateral or medial instability", description: "O'Driscoll's cadaver study proposed testing valgus stability in pronation and, if stable, starting rehabilitation in a hinged cast-brace in full pronation [r2]. This was not tested in a trial.", evidence: "very-limited", recommendation: "consider", refs: ["r2"] },
      { name: "Rehabilitation after surgery for fracture-dislocation (follow the surgeon)", description: "Protocols vary: in 36 articles (1123 elbows) physical therapy most often began at 7 days, passive motion at 7 days and active motion at 21 days; early passive motion (within 7 days) was not associated with better range of motion or MEPS [r9]. No protocol has proved superior, so follow the surgeon's limits.", evidence: "very-limited", recommendation: "consider", refs: ["r9"] },
      { name: "Education, swelling control and neighbouring-joint movement", description: "Explain the injury and the expected stiffness, use elevation and ice, keep the shoulder, wrist and hand moving and teach warning signs (clinical convention). Stiffness and pain are common long term, so set realistic expectations [r7].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Forceful passive stretching or manipulation", description: "Aggressive passive stretching of a painful, swollen elbow risks more bleeding, pain and loss of movement (clinical reasoning). No trial has tested it for dislocation, and heterotopic ossification is a known complication of elbow fractures and fracture-dislocation [r14]. Use active, graded movement instead.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r14"] },
      { name: "Progressive strengthening, proprioceptive and sport-specific retraining", description: "Restore strength and control through graded loading after motion returns (clinical convention). No trial of strengthening after elbow dislocation was identified in the sources reviewed.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "A dislocated elbow has been put back, but the ligaments and capsule were torn. They usually heal well without surgery in simple cases.",
      "Moving the elbow early, within comfort and as directed, usually gives faster recovery than keeping it in a cast.",
      "Stiffness and some discomfort are common for months; in one long-term study 56% still noticed stiffness, so keep doing your exercises [r7].",
      "Do not push or stretch the elbow forcefully. Gentle, active movement is better.",
      "Go to an emergency department at once for a cold, pale or blue hand, severe forearm pain or tight swelling, new numbness or weakness in the hand, or a new deformity. Contact us promptly if the elbow slips again.",
      "A broken bone with the dislocation (such as a terrible triad) usually needs an operation and a slower, surgeon-led recovery [r3]."
    ]
  },

  rehab: {
    overview: "Rehabilitation here is stability- and criteria-based. For stable simple dislocations, start early active movement and progress as the arc of motion, pain and strength allow. After surgery for fracture-dislocation or after an unstable dislocation, follow the surgeon's protocol, because no protocol has proved best [r9]. Early motion improved the arc at 6 weeks but not 1-year disability, so function, not speed, is the goal [r5]. Dosages are typical clinical ranges, not trial prescriptions. As a working rule (clinical convention), pain during movement should stay at or below about 3/10 and settle within hours, and swelling should not rise the next day.",
    stages: [
      {
        name: "Protect & start moving",
        timeframe: "Days 0–14 (or as set by the surgeon)",
        goals: ["Control pain and swelling", "Begin active elbow movement within the stable arc", "Keep the shoulder, wrist and hand moving", "Educate on warning signs"],
        precautions: ["No forced passive stretching or manipulation", "Avoid heavy lifting and weight-bearing through the hand", "Avoid positions that reproduce a sense of the elbow slipping (clinical convention)", "Refer back urgently for neurovascular change, redislocation or a block to motion [r4]"],
        exercises: [
          { name: "Gravity-assisted elbow extension and active flexion (arm hanging)", dosage: "10 repetitions every waking hour in comfortable range (clinical convention)", cues: "Smooth and pain-limited; do not force the last degrees", figure: { pose: "ex-pendulum", view: "lateral" } },
          { name: "Active forearm pronation and supination with the elbow at 90°", dosage: "3 × 10, 4 times a day", cues: "Elbow tucked into the side; no resistance" },
          { name: "Hand and finger movement with gentle grip squeeze", dosage: "3 × 10 holds of 5 s, hourly while awake", cues: "Pump the hand to reduce swelling", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Shoulder and scapular movement (wall slide)", dosage: "2 × 10, 3 times a day", cues: "Keep the elbow relaxed and supported", figure: { pose: "ex-wall-slide", view: "lateral" } },
          { name: "Elevation and swelling management", dosage: "Between exercise sessions through the day", cues: "Raise the hand above the elbow and elbow above the heart" }
        ],
        progressionCriteria: ["Pain at or below about 3/10 at rest and on movement", "Safe, stable active arc with no clunking or giving way", "Normal neurovascular examination", "Swelling stable or reducing"]
      },
      {
        name: "Restore range",
        timeframe: "Weeks 2–6",
        goals: ["Regain full flexion and extension", "Regain full forearm rotation", "Normalise daily use of the arm"],
        precautions: ["Progress movement by active-assisted work, not forced stretching", "Avoid heavy resistance and end-range stretching into pain", "Stop if swelling or pain rises the next day or if a mechanical block appears"],
        exercises: [
          { name: "Active-assisted elbow flexion and extension (table slide with a towel)", dosage: "3 × 10–15, 4 times a day", cues: "Use the other hand to help; stop at gentle tension" },
          { name: "Active pronation and supination at 90° with a light bar", dosage: "3 × 12, 3 times a day", cues: "Elbow supported and tucked in" },
          { name: "Isometric elbow flexion and extension at mid-range", dosage: "5 × 10 s at about 30–50% effort, 1–2 times a day (clinical convention)", cues: "Steady push; no pain" },
          { name: "Scapular retraction with a light band (elbow at the side)", dosage: "3 × 12, daily", cues: "Keep the elbow close to the body", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Wrist flexion and extension with a light dumbbell (forearm supported)", dosage: "3 × 12, 3 s up and down, 3 times a week", cues: "Elbow supported on a table", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Active flexion-extension arc at least about 100–110° and improving (clinical convention; early-motion mean 121° at 6 weeks [r5])", "No new instability, clunking or block", "Pain at or below 2/10 at rest", "Swelling settled"]
      },
      {
        name: "Build strength & control",
        timeframe: "Weeks 6–12",
        goals: ["Restore elbow, forearm and shoulder strength", "Regain full pain-free range", "Re-establish load tolerance for weight-bearing through the hand"],
        precautions: ["Increase load only when the previous session settles within 24 hours", "Avoid sudden valgus or hyperextension loads", "After surgery for fracture-dislocation, confirm union and clearance with the surgeon before loading"],
        exercises: [
          { name: "Biceps curl and triceps extension with progressive load", dosage: "3 × 10–12, 3 s lowering, 3 times a week (clinical convention)", cues: "Full range, slow control; stop short of end-range pain" },
          { name: "Band row and scapular strengthening", dosage: "3 × 10–12, 3 times a week", cues: "Control the lowering and keep the elbow at the side", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Wall or incline push-up", dosage: "3 × 8–12, 2–3 times a week", cues: "Keep the elbows in line and avoid hyperextension at the top", figure: { pose: "ex-press-up", view: "lateral", props: ["mat"] } },
          { name: "Forearm pronation and supination with a weighted hammer", dosage: "3 × 12, 3 times a week", cues: "Short lever first, then lengthen", figure: { pose: "grip-tool", view: "lateral", props: ["hammer"] } },
          { name: "Shoulder flexion raise", dosage: "3 × 10–12, 3 times a week", cues: "Neutral spine and relaxed neck", figure: { pose: "ex-shoulder-flexion", view: "lateral" } }
        ],
        progressionCriteria: ["Full or near-full active range compared with the other side", "Elbow strength about 80% or more of the other side (clinical convention)", "No pain above 2/10 and no next-day flare after loading", "Stable elbow with no apprehension on loaded movements"]
      },
      {
        name: "Return to sport and work",
        timeframe: "Weeks 10–16+ (criteria-based)",
        goals: ["Return to contact, catching and weight-bearing in graded steps", "Restore full work and sport demands", "Teach safer falling and landing"],
        precautions: ["Progress in small steps, with a next-day symptom check", "Delay contact and collision sports until criteria are met", "After fracture-dislocation follow the surgeon's timing and criteria"],
        exercises: [
          { name: "Weight-bearing progression (plank on the hands, quadruped, bird-dog)", dosage: "3 × 20–30 s, building to 60 s, 3 times a week", cues: "Keep the elbows soft and the shoulders stable", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Catch-and-release and ball-reaction drills", dosage: "3 × 10, 2–3 times a week, building speed", cues: "Soft hands; stop if the elbow feels unstable", figure: { pose: "reach-catch", view: "lateral", props: ["ball-basketball"] } },
          { name: "Push-up and pressing progression", dosage: "3 × 8–12, 2–3 times a week", cues: "Full control through the full range", figure: { pose: "ex-press-up", view: "lateral", props: ["mat"] } },
          { name: "Controlled falling and landing drills (mat) for contact and gymnastics sports", dosage: "2–3 sets of 5, building height and speed, 2 times a week (clinical convention)", cues: "Absorb with flexed arms and roll; avoid locked elbows" },
          { name: "Heavy strength maintenance (curl, row, press)", dosage: "2 times a week, 3 × 6–10", cues: "Slow tempo, full range", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Full pain-free range and strength about 90% or more of the other side (clinical convention)", "Completes full training or work for at least 2 weeks without a flare", "No apprehension, giving way or clunk on loaded or catching drills", "Surgeon or physician clearance for contact"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport criteria for elbow dislocation were identified in the sources reviewed; the criteria below reflect clinical convention",
      "Full or near-full, pain-free range of motion compared with the other side, because flexion loss predicts poorer long-term function [r7]",
      "Strength about 90% or more of the other arm (clinical convention) and no apprehension on loaded or catching tasks",
      "A stable elbow on clinical testing, with no clunking or giving way",
      "Tolerates graded sport-specific loading, including weight-bearing and catching, for at least 2 weeks with no flare",
      "After fracture-dislocation, radiographic union and surgeon clearance"
    ],
    tests: ["Elbow flexion-extension and forearm rotation range compared with the other side [r7]", "Grip and elbow strength dynamometry or hand-held dynamometry", "Valgus and posterolateral rotatory apprehension testing by the treating clinician [r13]", "DASH, Oxford Elbow Score and Mayo Elbow Performance Index [r5]", "Sport-specific weight-bearing, catching and landing drills with a next-day symptom log"]
  },
  prognosis: "For simple dislocations, outcomes are generally favourable but not benign. In 110 adults reviewed at a mean of 88 months, mean DASH was 6.7 and Oxford Elbow Score 90.3, but 56% reported residual stiffness, 62% residual pain and 8% subjective instability; loss of flexion and female sex independently predicted a worse DASH [r7]. In the FuncSiE trial, disability was the same at 1 year with early motion or plaster (DASH 4.0 vs 4.2) and no recurrent dislocations occurred in either group [r5]. After fracture-dislocation, scores are usually satisfactory (mean MEPS 78–95) but complications are common, reoperation is about 22.4% and heterotopic ossification occurred in 12.5% [r3]. The overall incidence of heterotopic ossification after surgical repair of elbow fractures is about 28.7%, higher after terrible triad injuries than after distal humerus fractures [r14]. Recurrent instability, when it occurs, is usually due to lateral ulnar collateral ligament insufficiency [r4].",
  prevention: [
    "No trial-proven prevention programme for elbow dislocation was identified in the sources reviewed.",
    "Falling technique training for contact, gymnastics and skating athletes may reduce the chance of landing on a locked, outstretched arm (expert opinion; not tested in the sources reviewed). Nearly half of dislocations in people aged 10 or older occurred in sport [r1].",
    "After a first dislocation, complete rehabilitation and restore full motion and strength before return to sport, because recurrent instability is usually due to lateral ulnar collateral ligament insufficiency [r4].",
    "Protective padding and bracing in high-risk sports are used in practice, but their effect on elbow dislocation was not tested in the sources reviewed (clinical observation)."
  ],
  clinicalPearls: [
    "Stability decides treatment. Treat after reduction according to stability through the arc of motion; most simple dislocations are stable and do better with early motion than with 3 weeks of plaster [r4, r5].",
    "An elbow dislocation is not benign. At a mean of 88 months 56% still reported stiffness and 62% pain, and loss of flexion predicted worse function, so protect range from the first week [r7].",
    "The Horii circle is a teaching model, not a rule. In 17 prospective MRIs there was no single mechanism-related pattern, and 17% of 64 patients had medially pronounced injury [r11, r10].",
    "An incongruent joint after reduction suggests extensive soft-tissue injury or a fracture: all 12 incongruent cases in one MRI series had flexor or extensor origin involvement, so get the surgeon to review them [r10].",
    "Be honest about the evidence. After terrible triad surgery, early passive motion within 7 days was not associated with better motion or MEPS, and no protocol has been proved superior [r9].",
    "Check the nerves and pulse. Nerve and vascular injury can accompany a dislocation (clinical reasoning), and ulnar neuropathy is a recognised complication after terrible triad surgery [r3], so document nerve and vascular status at every early visit."
  ],
  related: ["radial-head-fracture", "elbow-ucl-injury", "supracondylar-fracture", "triceps-tendon-rupture", "cubital-tunnel-syndrome", "pulled-elbow"],

  references: [
    { id: "r1", citation: "Stoneback JW, Owens BD, Sykes J, et al. Incidence of elbow dislocations in the United States population. J Bone Joint Surg Am. 2012;94(3):240-5.", pmid: "22298056", doi: "10.2106/JBJS.J.01663", type: "cross-sectional", year: 2012 },
    { id: "r2", citation: "O'Driscoll SW, Morrey BF, Korinek S, et al. Elbow subluxation and dislocation. A spectrum of instability. Clin Orthop Relat Res. 1992;(280):186-97.", pmid: "1611741", type: "biomechanical", year: 1992 },
    { id: "r3", citation: "Chen HW, Liu GD, Wu LJ. Complications of treating terrible triad injury of the elbow: a systematic review. PLoS One. 2014;9(5):e97476.", pmid: "24832627", doi: "10.1371/journal.pone.0097476", type: "systematic-review", year: 2014 },
    { id: "r4", citation: "O'Driscoll SW. Elbow instability. Hand Clin. 1994;10(3):405-15.", pmid: "7962147", type: "narrative-review", year: 1994 },
    { id: "r5", citation: "Iordens GI, Van Lieshout EM, Schep NW, et al. Early mobilisation versus plaster immobilisation of simple elbow dislocations: results of the FuncSiE multicentre randomised clinical trial. Br J Sports Med. 2017;51(6):531-8.", pmid: "26175020", doi: "10.1136/bjsports-2015-094704", type: "rct", year: 2017 },
    { id: "r6", citation: "Josefsson PO, Gentz CF, Johnell O, et al. Surgical versus non-surgical treatment of ligamentous injuries following dislocation of the elbow joint. A prospective randomized study. J Bone Joint Surg Am. 1987;69(4):605-8.", pmid: "3571318", type: "rct", year: 1987 },
    { id: "r7", citation: "Anakwe RE, Middleton SD, Jenkins PJ, et al. Patient-reported outcomes after simple dislocation of the elbow. J Bone Joint Surg Am. 2011;93(13):1220-6.", pmid: "21776575", doi: "10.2106/JBJS.J.00860", type: "cohort", year: 2011 },
    { id: "r8", citation: "Barco R, Gonzalez-Escobar S, Acerboni-Flores F, et al. Acute elbow dislocation: a critical appraisal of the literature. JSES Int. 2023;7(6):2560-4.", pmid: "37969505", doi: "10.1016/j.jseint.2023.03.019", type: "narrative-review", year: 2023 },
    { id: "r9", citation: "Larwa J, Buchanan TR, Janke RL, et al. Characteristics of rehabilitation protocols following operative treatment of terrible triad elbow injuries and the influence of early motion: a systematic review and meta-analysis. Shoulder Elbow. 2025;17(6):831-43.", pmid: "39552691", doi: "10.1177/17585732241269807", type: "meta-analysis", year: 2025 },
    { id: "r10", citation: "Schnetzke M, Ellwein A, Maier D, et al. Injury patterns following simple elbow dislocation: radiological analysis implies existence of a pure valgus dislocation mechanism. Arch Orthop Trauma Surg. 2021;141(10):1649-57.", pmid: "32780199", doi: "10.1007/s00402-020-03541-0", type: "cohort", year: 2021 },
    { id: "r11", citation: "Luokkala T, Temperley D, Basu S, et al. Analysis of magnetic resonance imaging-confirmed soft tissue injury pattern in simple elbow dislocations. J Shoulder Elbow Surg. 2019;28(2):341-8.", pmid: "30414825", doi: "10.1016/j.jse.2018.08.010", type: "cohort", year: 2019 },
    { id: "r12", citation: "Hamoodi Z, Watts AC. How the Wrightington classification of traumatic elbow instability can simplify the algorithm for treatment. JSES Int. 2023;7(6):2569-77.", pmid: "37969533", doi: "10.1016/j.jseint.2022.12.002", type: "narrative-review", year: 2023 },
    { id: "r13", citation: "O'Driscoll SW. Classification and evaluation of recurrent instability of the elbow. Clin Orthop Relat Res. 2000;(370):34-43.", pmid: "10660700", doi: "10.1097/00003086-200001000-00005", type: "narrative-review", year: 2000 },
    { id: "r14", citation: "Herman ZJ, Edelman DG, Ilyas AM. Heterotopic ossification after elbow fractures. Orthopedics. 2021;44(1):10-6.", pmid: "33238018", doi: "10.3928/01477447-20201119-03", type: "systematic-review", year: 2021 },
    { id: "r15", citation: "Josefsson PO, Gentz CF, Johnell O, et al. Surgical versus nonsurgical treatment of ligamentous injuries following dislocations of the elbow joint. Clin Orthop Relat Res. 1987;(214):165-9.", pmid: "3791739", type: "cohort", year: 1987 },
    { id: "r16", citation: "Van Lieshout EMM, Iordens GIT, Polinder S, et al. Early mobilization versus plaster immobilization of simple elbow dislocations: a cost analysis of the FuncSiE multicenter randomized clinical trial. Arch Orthop Trauma Surg. 2020;140(7):877-86.", pmid: "31760487", doi: "10.1007/s00402-019-03309-1", type: "rct", year: 2020 },
    { id: "r17", citation: "Maripuri SN, Debnath UK, Rao P, et al. Simple elbow dislocation among adults: a comparative study of two different methods of treatment. Injury. 2007;38(11):1254-8.", pmid: "17658531", doi: "10.1016/j.injury.2007.02.040", type: "cohort", year: 2007 },
    { id: "r18", citation: "Kyriacou S, Gupta Y, Bains HK, et al. Radial head replacement versus reconstruction for the treatment of the terrible triad injury of the elbow: a systematic review and meta-analysis. Arch Orthop Trauma Surg. 2019;139(4):507-17.", pmid: "30656475", doi: "10.1007/s00402-019-03111-z", type: "meta-analysis", year: 2019 }
  ],

  animation: {
    title: "How an elbow dislocation happens",
    phases: [
      {
        type: "moi", label: "Fall on the hand", duration: 6.5, view: "lateral", environment: "court",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-midstance", root: { x: -140 } },
          { t: 1.0, pose: "trip", root: { x: -80 } },
          { t: 2.0, pose: "trip", root: { x: -30 }, ease: "in" },
          { t: 3.0, pose: "foosh", root: { x: 0 }, ease: "in" },
          { t: 3.6, pose: "foosh", joints: { elbowR: 25 } },
          { t: 4.4, pose: "foosh", joints: { elbowR: 60 }, ease: "out" },
          { t: 5.5, pose: "kneel-cradle", root: { x: -24 } }
        ],
        forces: [
          { t: [3.0, 4.2], at: "handR", dir: "up", label: "Ground force through the hand" },
          { t: [3.2, 4.4], at: "elbowR", dir: "backward", label: "Axial load with rotation and valgus" }
        ],
        highlights: [{ t: [3.2, 6.5], at: "elbowR" }],
        impacts: [{ t: 3.5, at: "elbowR" }],
        slowmo: [{ t: [3.0, 4.0], rate: 0.3 }],
        captions: [
          { t: 0, text: "A young athlete is running when a trip sends them forward." },
          { t: 1.8, text: "The arm shoots out to break the fall and the elbow is near-straight." },
          { t: 3.1, text: "The hand lands; force passes up the forearm into the elbow." },
          { t: 3.6, text: "As the body rotates over the planted arm, the elbow takes rotation and valgus on top of the axial load." },
          { t: 4.8, text: "The joint is forced past its limits and the forearm bones are driven backwards." },
          { t: 5.8, text: "The elbow is painful, swollen and deformed, and the arm cannot be moved." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "elbowR",
        captions: [{ t: 0, text: "Zooming into the right elbow from the outer side." }]
      },
      {
        type: "closeup", label: "Lateral first", duration: 7, scene: "elbow-lateral",
        actions: [
          { t: 0, do: "highlight", target: "lucl" },
          { t: 0.3, do: "label", target: "lucl", text: "Lateral ulnar collateral ligament" },
          { t: 1.0, do: "arrow", at: "radialHead", dir: "posterior", label: "Axial load, supination and valgus", size: "m" },
          { t: 1.3, do: "stretch", target: "lucl", amount: 0.4, dur: 0.9 },
          { t: 2.4, do: "tear", target: "lucl", grade: 3, at: 0.5 },
          { t: 2.4, do: "impact", at: "radiocapitellarJoint" },
          { t: 2.8, do: "tear", target: "radialCollateralLigament", grade: 2, at: 0.5 },
          { t: 3.2, do: "move", target: "ulna", dir: "posterior", amount: 0.5, dur: 1.2 },
          { t: 3.2, do: "move", target: "radius", dir: "posterior", amount: 0.5, dur: 1.2 },
          { t: 4.4, do: "label", target: "lucl", text: "Lateral ligament fails first" },
          { t: 5.0, do: "bleed", target: "jointSpace" },
          { t: 5.6, do: "camera", at: "radiocapitellarJoint", zoom: 1.5, dur: 1.0 }
        ],
        captions: [
          { t: 0, text: "On the outer side, the lateral ulnar collateral ligament holds the forearm bones against the humerus." },
          { t: 1.0, text: "Axial load with supination and valgus tries to rotate the forearm bones away from the humerus." },
          { t: 2.4, text: "The lateral ligament complex fails first." },
          { t: 3.2, text: "The ulna and radius begin to rotate and slide backwards off the humerus." },
          { t: 5.0, text: "Bleeding fills the joint as the capsule and ligaments tear." }
        ]
      },
      {
        type: "closeup", label: "Medial, dislocated", duration: 8.5, scene: "elbow-medial",
        actions: [
          { t: 0, do: "highlight", target: "uclAnterior" },
          { t: 0.3, do: "label", target: "uclAnterior", text: "Medial collateral ligament (anterior band)" },
          { t: 1.0, do: "arrow", at: "olecranon", dir: "posterior", label: "Forearm driven backwards", size: "m" },
          { t: 1.3, do: "stretch", target: "uclAnterior", amount: 0.4, dur: 0.9 },
          { t: 2.2, do: "tear", target: "uclAnterior", grade: 2, at: 0.5 },
          { t: 2.6, do: "move", target: "ulna", to: "posteriorDislocationPosition", dur: 1.6 },
          { t: 2.6, do: "move", target: "radius", dir: "posterior", amount: 0.5, dur: 1.6 },
          { t: 4.2, do: "label", target: "humerus", text: "Forearm bones displaced behind the humerus" },
          { t: 4.6, do: "stretch", target: "ulnarNerve", amount: 0.25, dur: 0.8 },
          { t: 4.8, do: "irritate", target: "ulnarNerve" },
          { t: 5.2, do: "label", target: "ulnarNerve", text: "Nerves and artery at risk" },
          { t: 6.2, do: "reset", target: "ulna", dur: 1.0 },
          { t: 6.2, do: "reset", target: "radius", dur: 1.0 },
          { t: 6.2, do: "reset", target: "ulnarNerve", dur: 1.0 },
          { t: 6.4, do: "label", target: "humerus", text: "Reduced: ligaments still torn" }
        ],
        captions: [
          { t: 0, text: "On the inner side, the anterior band of the medial collateral ligament resists valgus." },
          { t: 1.0, text: "As the force continues, the soft-tissue injury spreads from lateral towards medial." },
          { t: 2.2, text: "The medial ligament is torn in most dislocations, partly or completely." },
          { t: 2.6, text: "The coronoid clears the trochlea and the ulna and radius displace behind the humerus." },
          { t: 4.6, text: "The ulnar and median nerves and the brachial artery run close and can be stretched or bruised." },
          { t: 6.2, text: "Reduction puts the bones back, but the ligaments and capsule are still torn." },
          { t: 7.4, text: "Most simple dislocations are then stable enough for early, guided movement." }
        ]
      },
      {
        type: "micro", label: "Ligament healing", duration: 9, tissue: "ligament",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "loaded" }, { t: 1.8, stage: "overload" }, { t: 2.6, stage: "failure" },
          { t: 3.5, stage: "haemorrhage" }, { t: 4.6, stage: "inflammation" }, { t: 5.9, stage: "proliferation" }, { t: 7.3, stage: "remodelling" }
        ],
        timeLabels: [{ t: 4.6, text: "0–5 days" }, { t: 5.9, text: "5 days – 6 weeks" }, { t: 7.3, text: "6 weeks – 12+ months" }],
        captions: [
          { t: 0, text: "Healthy collateral ligament: aligned type I collagen." },
          { t: 1.0, text: "Under the force of the fall the fibres straighten." },
          { t: 1.8, text: "The load exceeds what the collagen can bear." },
          { t: 2.6, text: "The fibres fail and the ligament tears." },
          { t: 3.5, text: "Bleeding fills the gap." },
          { t: 4.6, text: "Inflammatory cells clear debris and signal for repair." },
          { t: 5.9, text: "Fibroblasts lay down new, disorganised collagen across the tear." },
          { t: 7.3, text: "Collagen remodels along the lines of load; guided early movement supports organised repair and limits stiffness." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "UL5" }
};
