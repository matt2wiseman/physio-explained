export default {
  id: "tfcc-injury",
  name: "Triangular fibrocartilage complex (TFCC) injury",
  shortName: "TFCC injury",
  aka: ["TFCC tear", "triangular fibrocartilage tear", "ulnar-sided wrist pain", "foveal TFCC tear", "Palmer 1B tear", "degenerative TFCC tear", "ulnocarpal abutment"],
  region: "wrist-hand",
  tissues: ["cartilage", "ligament"],
  onset: "acute-or-gradual",
  mechanismType: ["fall", "non-contact", "degenerative", "compression"],
  populations: ["racquet-sport and stick-sport athletes", "adults with ulnar-positive variance", "people with a previous wrist or distal radius injury", "adults over 40 with degenerative wear"],
  sports: ["tennis", "badminton", "golf", "gymnastics", "hockey", "cricket", "weightlifting"],
  urgency: "routine",
  summary: "Tear or wear of the cartilage-and-ligament complex on the ulnar side of the wrist, causing ulnar-sided pain, clicking and sometimes distal radioulnar joint (DRUJ) instability. Traumatic or degenerative.",
  keyFacts: [
    { label: "Typical recovery", value: "Nonoperative care is a reasonable first step: a systematic review of 8 studies (427 wrists) found outcomes comparable to surgery, but randomised trials are lacking" },
    { label: "Key test", value: "Ulnar fovea sign: sensitivity 95.2% and specificity 86.5% in one arthroscopy series of 272 patients, but it also picks up ulnotriquetral tears; most TFCC tests are not validated against arthroscopy" },
    { label: "Imaging", value: "Pooled MRI sensitivity 0.75 and specificity 0.81 for full-thickness tears versus 0.84 and 0.95 for MR arthrography (21 studies, 982 wrists)" },
    { label: "Healing capacity", value: "Only the peripheral 10–40% of the TFCC has a blood supply, so peripheral tears may be able to heal or be repaired (inferred from a 10-specimen cadaver study) but central tears are unlikely to heal" },
    { label: "Return to sport", value: "Criteria-based. In one small racquet-sport series the average return to baseline activity was 134 days" },
    { label: "Classification", value: "Palmer class 1 (traumatic) and class 2 (degenerative); foveal tears matter because they threaten DRUJ stability" }
  ],
  overview: "The triangular fibrocartilage complex (TFCC) is a composite structure on the ulnar side of the wrist made up of the articular disc, the dorsal and volar radioulnar ligaments, the meniscus homologue, the ulnar collateral ligament and the sheath of extensor carpi ulnaris (ECU). Anatomical and biomechanical work showed that it acts as a cushion for the ulnar carpus and as a major stabiliser of the distal radioulnar joint (DRUJ) [r1]. The complex is important for DRUJ stability and load transmission at the ulnar wrist [r2], and tears are a common cause of ulnar-sided wrist pain (clinical). Palmer's classification separates traumatic lesions (class 1, grouped by location) from degenerative lesions (class 2, grouped by location and severity of wear in the TFCC, ulnar head, carpus and lunotriquetral ligament) [r3].\n\nThe foveal attachment of the radioulnar ligaments matters most for stability. The older picture of the TFCC as a hammock has been replaced by an iceberg model in which the submerged foveal insertions stabilise the DRUJ and ulnar carpus [r4], and the lamina fovealis is described as the most important restraining structure of the DRUJ [r5]. Where the tear lies also decides whether it can heal, because only the peripheral 10–40% of the complex has a blood supply [r6].\n\nDiagnosis is hard. Provocative tests have only moderate accuracy, and most have not been checked against arthroscopy [r8]. MRI is imperfect against arthroscopy, and MR arthrography is more accurate for full-thickness tears [r9]. Management is stepped. A systematic review of non-operatively treated traumatic tears found outcomes comparable to operative care, but it called for randomised trials [r10], and long-term comparative surgical studies are also limited [r2].",

  epidemiology: {
    text: "Population incidence figures were not retrieved from the sources used for this page, so none are quoted. In a 9-year single-institution series of 700 patients diagnosed with a TFCC injury, 23.1% were injured during sport; 25 patients (15.4% of the sport injuries) were playing a racquet sport, most commonly tennis (21 patients), and 75% of the included racquet-sport patients injured the dominant wrist [r11]. These figures come from a small retrospective chart review at one centre.\n\nStructural change in the complex is common. In a dissection study of 61 wrists, 53% of specimens had a TFCC perforation, and every perforated wrist showed damage or erosion of the lunate and/or distal ulnar cartilage [r1]. The abstract does not state whether those wrists were symptomatic, so imaging and arthroscopic findings must be matched to the clinical picture (clinical reasoning).",
    riskFactors: {
      intrinsic: [
        "Ulnar-positive variance, static or dynamic, which loads the ulnocarpal joint and is implicated in degenerative tears and ulnar impaction [r12]",
        "Age and cumulative load: Palmer class 2 lesions are degenerative [r3], and age above 50 was associated with failure to return to baseline activity in one racquet-sport series [r11]",
        "Previous TFCC pathology was associated with failure to return to baseline activity [r11]",
        "Dominant wrist involvement was common: 75% of racquet-sport patients injured the dominant wrist, but this was a descriptive proportion with no comparison group, so it is not a proven risk factor [r11]",
        "Previous distal radius or ulnar styloid injury altering the radioulnar relationship (clinical)"
      ],
      extrinsic: [
        "Racquet sports, especially tennis [r11]",
        "Fall on the outstretched hand with the forearm pronated, or a forced rotation or traction through a fixed hand (clinical)",
        "Repetitive power grip with forearm rotation, for example golf, hockey and weightlifting (clinical)",
        "Repetitive weight-bearing through the wrist, for example gymnastics and push-up based training (clinical)"
      ]
    }
  },

  mechanism: {
    summary: "Traumatic tears typically follow a fall on the outstretched hand with the forearm pronated, or a rotational or distraction force through a gripped hand, for example a racquet or club striking the ground (clinical; mechanism as commonly described). Axial load drives the ulnar head toward the carpus while rotation stresses the radioulnar ligaments at their foveal and peripheral attachments [r1,r4]. Degenerative tears arise from repeated ulnocarpal loading, often in an ulnar-positive wrist, which wears the central disc and then the lunate and ulnar head cartilage [r12,r13].",
    sequence: [
      "The hand is planted or gripped with the wrist extended and ulnar-deviated and the forearm pronated, for example in a fall or when a racquet or club hits the ground (clinical).",
      "Axial load passes from the carpus into the ulnar head, and the TFCC acts as the cushion for the ulnar carpus [r1].",
      "A rotational or distraction force on the fixed hand loads the dorsal and volar radioulnar ligaments, which insert at the ulnar fovea and styloid [r4,r5].",
      "The tear starts at the weakest point: the disc, the peripheral capsular attachment or the foveal insertion (Palmer class 1 by location [r3]).",
      "A foveal disruption can weaken the DRUJ stabiliser, so the ulnar head may become unstable in the sigmoid notch [r4,r14].",
      "Pain is felt over the ulnar fovea and on loaded rotation or ulnar deviation, often with clicking (clinical; ulnar fovea tenderness [r14]).",
      "Peripheral tears have a blood supply that may allow a reparative response or repair, whereas central and radial-side tears are unlikely to heal (cadaver microvascular study) [r6].",
      "With ongoing ulnocarpal loading, the disc perforates and the lunate and ulnar head cartilage erode (Palmer class 2, ulnar impaction) [r1,r12]."
    ],
    variants: [
      { name: "Traumatic tear (Palmer class 1)", description: "Acute lesion from a fall, rotation or distraction; classified by location (central, ulnar-side peripheral, distal or radial-side) [r3]." },
      { name: "Foveal tear with DRUJ instability", description: "Disruption of the foveal insertion of the radioulnar ligaments; typically associated with an unstable DRUJ, whereas ulnotriquetral ligament tears are typically associated with a stable DRUJ [r14,r4]." },
      { name: "Degenerative tear and ulnar impaction (Palmer class 2)", description: "Progressive wear from repeated ulnocarpal loading, with disc thinning, perforation and chondromalacia of the lunate and ulnar head; ulnar-positive variance plays a role [r12,r13]." },
      { name: "Racquet-sport TFCC injury", description: "Tennis was the most common racquet sport in a retrospective series; most patients were treated non-operatively [r11]." }
    ]
  },

  anatomy: {
    text: "The TFCC lies between the ulnar head and the proximal carpal row (lunate and triquetrum). It is not a single structure: dissection shows an articular disc, the dorsal and volar radioulnar ligaments, the meniscus homologue, the ulnar collateral ligament and the ECU sheath, which cannot be separated into independent parts [r1]. The radioulnar ligaments insert on the ulna at the styloid (superficial) and the fovea (deep) (textbook anatomy), and the lamina fovealis, the deep continuation of the radioulnar ligaments at their ulnar insertion, is described as the most important restraint of the DRUJ [r5]. Small vessels penetrate the periphery from the palmar, ulnar and dorsal capsular attachments and supply the peripheral 10–40%; the inner disc is avascular and no vessels cross the radial attachment [r6].",
    structures: [
      { name: "Articular disc (central)", role: "Cushions the ulnar carpus and transmits load between the carpus and the ulna; the avascular central zone [r1,r6]" },
      { name: "Dorsal and volar radioulnar ligaments", role: "Stabilise the DRUJ through forearm rotation and bind the disc to the radius [r1,r5]" },
      { name: "Foveal attachment (lamina fovealis)", role: "Deep insertion of the radioulnar ligaments at the ulnar fovea; the key DRUJ restraint [r5,r4]" },
      { name: "Meniscus homologue and ulnocarpal ligaments", role: "Part of the ulnar-side capsule linking the TFCC to the triquetrum and lunate [r1,r5]" },
      { name: "ECU subsheath", role: "Forms part of the TFCC complex on the ulnar-dorsal side; links TFCC and ECU problems [r1]" },
      { name: "Ulnar head, styloid and fovea", role: "Bony origin for the radioulnar ligaments; the fovea is the site of tenderness in the ulnar fovea sign [r14]" },
      { name: "Lunate and triquetrum", role: "Carpal bones loaded against the disc; cartilage erosion here follows disc perforation [r1]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In a traumatic tear the force exceeds the capacity of the disc or of its peripheral and foveal attachments. Where the tear sits shapes both the clinical picture and the healing potential: peripheral tears lie in the zone supplied by capsular vessels and may mount a reparative response, whereas central tears and tears at the radial attachment do not have immediate access to a blood supply and are unlikely to heal [r6]. Foveal tears matter because the foveal insertion is the main stabiliser of the DRUJ and ulnar carpus [r4,r5].\n\nIn degenerative disease the disc thins and perforates under repeated ulnocarpal load, and the lunate and ulnar head cartilage erode; Palmer class 2 grades this by location and severity of wear in the TFCC, ulnar head, carpus and lunotriquetral ligament [r3,r1]. Painful degeneration is called ulnar impaction, and bone marrow oedema in the ulnar head or the proximal ulnar lunate can support the diagnosis on MRI [r13]. Excising the whole complex may lead to ulnolunate abutment, chronic pain or DRUJ instability, which is why it is not recommended [r1].",
    structures: [
      { name: "Articular disc", effect: "Central tear or perforation, often degenerative; avascular so it does not heal [r6,r12]" },
      { name: "Radioulnar ligaments at the fovea", effect: "Foveal avulsion or tear can destabilise the DRUJ [r4,r14]" },
      { name: "Peripheral capsular attachment", effect: "Peripheral ulnar-side tear with a blood supply that can support repair or healing [r6,r15]" },
      { name: "Ulnotriquetral ligament", effect: "Commonly injured alongside foveal lesions and gives a similar positive fovea sign, typically with a stable DRUJ [r14]" },
      { name: "Lunate and ulnar head cartilage", effect: "Chondromalacia and marrow oedema in ulnar impaction [r1,r13]" }
    ],
    muscles: [
      { name: "Pronator quadratus and ECU", effect: "Dynamic DRUJ and ulnar-side stabilisers; their training is the rationale for conservative rehabilitation, but no trial of this was retrieved (clinical reasoning)." },
      { name: "Forearm rotators and wrist flexors and extensors", effect: "Pain-related inhibition limits grip and rotation strength; guarding follows loaded rotation (clinical)." },
      { name: "Intrinsic and finger flexors", effect: "Grip is reduced by pain; grip strength improved after treatment in a foveal-sign audit [r16]." }
    ],
    cellular: [
      { phase: "Acute injury", timing: "Days 0–7 (clinical range)", description: "Tear with local haemorrhage and a synovitis in the radiocarpal and ulnocarpal joint (clinical)." },
      { phase: "Peripheral repair response", timing: "Weeks 1–6 (clinical range)", description: "Vessels from the capsular attachments support a reparative response in the peripheral zone [r6]." },
      { phase: "No repair in the avascular zone", timing: "Persistent", description: "Central and radial-side tears have no immediate blood supply and are unlikely to heal, so symptoms depend on instability, synovitis and load [r6]." },
      { phase: "Chronic degenerative change", timing: "Months to years", description: "Disc thinning and perforation, then chondromalacia of the lunate and ulnar head [r1,r12]." }
    ],
    systems: [
      { system: "Nervous system and pain", effect: "Local ulnar-sided pain is amplified by loaded rotation; persistent pain after surgery is a recognised outcome (clinical)." },
      { system: "Musculoskeletal chain", effect: "DRUJ instability alters forearm rotation mechanics; ulnar-positive variance changes ulnocarpal load [r12]." },
      { system: "Synovial and joint system", effect: "Ulnocarpal synovitis and cartilage erosion drive mechanical pain and clicking [r1]." },
      { system: "Psychosocial and sport", effect: "Racquet-sport and grip-dependent work make loading hard to avoid; return to baseline activity took an average 134 days in one series [r11]." }
    ]
  },

  grading: {
    system: "Palmer classification (traumatic class 1, degenerative class 2). Sub-class descriptions follow the classic scheme and are not drawn from a single abstract read",
    grades: [
      { grade: "Class 1A (traumatic)", description: "Central perforation of the articular disc.", prognosis: "The central disc is avascular and unlikely to heal [r6]; often managed by debridement, with residual symptoms in as many as 25% after debridement alone in one review [r12]" },
      { grade: "Class 1B (traumatic)", description: "Peripheral ulnar-side avulsion, with or without an ulnar styloid fracture; may involve the foveal attachment and DRUJ stability.", prognosis: "A short period of above-elbow immobilisation was effective in a systematic review; DRUJ subluxation and full foveal tears were risk factors for poor outcome or surgery [r10]" },
      { grade: "Class 1C (traumatic)", description: "Distal avulsion from the lunate or triquetrum (ulnocarpal ligament injury).", prognosis: "Ulnotriquetral ligament injuries also give a positive ulnar fovea sign, typically with a stable DRUJ [r14]" },
      { grade: "Class 1D (traumatic)", description: "Radial-side avulsion from the sigmoid notch.", prognosis: "No vessels cross the radial attachment, so healing is unlikely [r6]" },
      { grade: "Class 2A–2E (degenerative)", description: "Progressive wear: disc thinning (2A), plus lunate or ulnar head chondromalacia (2B), plus disc perforation (2C), plus lunotriquetral ligament perforation (2D), plus ulnocarpal arthritis (2E).", prognosis: "Often linked to ulnar-positive variance; options include debridement with wafer resection or ulnar shortening if conservative care fails [r3,r12,r13]" }
    ]
  },

  timeframes: {
    summary: "There is no validated healing timeline. The phases below combine tissue biology (peripheral vascular repair only) with common clinical conventions, and criteria override time. In one small racquet-sport series, the average return to baseline activity was 134 days [r11].",
    healing: [
      { phase: "Protection and symptom settling", startDay: 0, endDay: 42, description: "A short period of above-elbow immobilisation was effective in Palmer 1B tears; the duration was not stated in the abstract, and 4–6 weeks is a common clinical convention [r10]" },
      { phase: "Peripheral repair response", startDay: 7, endDay: 84, description: "Only the peripheral 10–40% has a blood supply; central and radial-side tears are unlikely to heal [r6]" },
      { phase: "Restore motion and rebuild load tolerance", startDay: 28, endDay: 120, description: "Progressive range, grip and forearm strength once symptoms allow (clinical)" },
      { phase: "Return to sport and full loading", startDay: 90, endDay: 180, description: "Graded exposure to grip, rotation and weight-bearing; average return to baseline activity was 134 days in a racquet-sport series [r11]" }
    ],
    milestones: [
      { label: "Begin active wrist motion (if non-operative and settled)", day: 28, note: "A common clinical convention after a short period of immobilisation; surgeon's protocol overrides after repair" },
      { label: "Review of non-operative response", day: 84, note: "A 3-month trial before discussing surgery is a common clinical convention; there is no randomised trial to define it [r10]" },
      { label: "Mean return to baseline activity in racquet players", day: 134, note: "Retrospective series; age above 50 and previous TFCC pathology were associated with no return [r11]" }
    ],
    returnToSport: "Criteria-based rather than time-based. A common clinical range is about 3 to 6 months for non-operative or arthroscopic care in athletes (one racquet-sport series: average 134 days [r11]) and longer after foveal repair or reconstruction, following the surgeon's protocol."
  },

  clinicalPresentation: {
    symptoms: [
      "Ulnar-sided wrist pain, worse with loaded forearm rotation, gripping, push-up type weight-bearing and ulnar deviation",
      "Clicking, catching or a feeling of instability on the ulnar side of the wrist",
      "A fall on the outstretched hand or a rotational or traction injury (traumatic), or insidious onset in an older or ulnar-positive wrist (degenerative)",
      "Reduced grip strength because of pain",
      "Pain when turning a door handle, key or jar lid, or when swinging a racquet or club"
    ],
    signs: [
      "Tenderness at the ulnar fovea, between the ulnar styloid and the flexor carpi ulnaris tendon [r14]",
      "Pain with ulnar deviation and axial loading of the wrist (ulnocarpal stress), with or without a click",
      "Painful or reduced forearm rotation; a DRUJ that translates more than the other side on dorsopalmar stress (clinical)",
      "Reduced grip strength compared with the other hand",
      "Mild ulnar-sided swelling after acute injury (clinical)"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: fall on the outstretched pronated hand, rotational or traction injury, or insidious onset [r11]",
      "Site and behaviour of pain: ulnar fovea, ulnar-dorsal or ulnocarpal; aggravated by rotation, grip and loaded ulnar deviation",
      "Clicking, clunking or instability when turning the forearm",
      "Sport and work demands: racquet grip, weight-bearing and rotational loads",
      "Previous wrist injury, distal radius fracture or surgery, and previous treatment and response",
      "Night pain, numbness in the ulnar border of the hand or systemic symptoms (to exclude other causes)"
    ],
    observation: ["Ulnar-sided swelling or fullness", "Prominence of the ulnar head or an abnormal resting forearm position", "Guarding during grip or rotation", "Scars from previous wrist surgery"],
    palpation: ["Ulnar fovea, between the ulnar styloid and flexor carpi ulnaris (tenderness suggests foveal disruption or ulnotriquetral injury [r14])", "Ulnar styloid, ulnocarpal joint line and triquetrum", "ECU tendon in its groove (separate ECU pathology)", "Hook of hamate, pisiform and lunotriquetral interval to separate differentials"],
    rangeOfMotion: ["Forearm pronation and supination (end-range pain or a block)", "Wrist flexion, extension, radial and ulnar deviation", "Compare with the other side"],
    strength: ["Grip dynamometry compared with the other hand", "Resisted pronation and supination", "Resisted wrist extension and ulnar deviation (ECU) to separate ECU pathology"],
    neuro: ["Sensation over the dorsal and palmar ulnar border of the hand (dorsal ulnar sensory branch and ulnar nerve)", "Screen C8 and the cervical spine if symptoms are not local"],
    functional: ["Observe a racquet grip, push-up or weight-bearing task and loaded rotation", "Timed functional tasks such as turning a door handle or opening a jar (patient-specific)", "Sport-specific grip and swing tolerance"],
    specialTests: [
      { name: "Ulnar fovea sign", purpose: "Detect foveal disruption of the radioulnar ligaments and ulnotriquetral ligament injury", procedure: "The examiner presses a thumb distally into the interval between the ulnar styloid and flexor carpi ulnaris tendon, between the volar surface of the ulnar head and the pisiform, and compares with the other side.", positive: "Exquisite tenderness that reproduces the patient's pain. It does not separate foveal disruption from ulnotriquetral tears; the latter typically occur with a stable DRUJ [r14].", sensitivity: "95.2% for foveal disruption and/or ulnotriquetral injury", specificity: "86.5%", refs: ["r14"] },
      { name: "Pisiform boost test", purpose: "Provoke pain from a TFCC tear by loading the ulnar carpus in ulnar deviation", procedure: "Assess ulnar fovea pain with passive ulnar deviation of the wrist, then repeat with digital pressure over the pisiform.", positive: "Reproduction of ulnar-sided pain. In a retrospective series of 82 cases the sensitivity was high and the specificity low (similar to the ulnar grinding test), so the authors advised combining it with other tests [r17].", sensitivity: "91% (95% CI 81–97%)", specificity: "33% (95% CI 14–59%)", refs: ["r17"] },
      { name: "Ulnocarpal stress (ulnar grinding) test", purpose: "Provoke ulnocarpal pain or click from disc or ulnar impaction pathology", procedure: "Axially load the ulnarly deviated wrist while passively rotating the forearm.", positive: "Pain or a click over the ulnar wrist. Accuracy figures for this test alone were not retrieved; one study described its specificity as similar to that of the pisiform boost test (0.33) [r17].", refs: ["r17"] },
      { name: "Press test and DRUJ dorsopalmar stress test", purpose: "Assess DRUJ stability and foveal incompetence", procedure: "Press test: the patient pushes up from a chair using both hands, and ulnar-sided pain is noted. Dorsopalmar stress: translate the ulnar head dorsally and volarly against the radius with the wrist and forearm stabilised, and compare with the other side.", positive: "Ulnar-sided pain on pressing, or increased translation and a soft end-feel compared with the other side. The ulnar fovea sign, dorsopalmar stress test and press test were described as the most reliable DRUJ tests, but most tests have not been evaluated against arthroscopy and accuracy figures were not retrieved [r8].", refs: ["r8"] }
    ],
    clinicalRules: [
      { name: "Combine tests; none is diagnostic alone", description: "A systematic review found that physical examination for TFCC lesions had sensitivity 58–90%, specificity 20–69% and accuracy 56–73% across studies, so no single provocation test confirms or excludes a tear [r7]. Pair focal fovea tenderness with the mechanism, DRUJ stability, imaging and exclusion of fracture and other ulnar-sided causes." },
      { name: "Match imaging to the clinical picture", description: "Structural TFCC change is common in dissection (perforation in 53% of 61 wrists [r1]), so an MRI finding does not prove it is the pain source (clinical reasoning)." }
    ],
    outcomeMeasures: [
      { name: "Patient-Rated Wrist Evaluation (PRWE)", use: "Wrist pain and function; a common patient-reported outcome in wrist surgery research (clinical)" },
      { name: "DASH or QuickDASH", use: "Upper-limb disability; DASH improved from 41 to 6 after foveal repair in a cohort of 44 [r18]" },
      { name: "Pain VAS or NPRS", use: "Pain at rest and with grip; VAS fell from 63 to 14 after foveal repair in the same cohort [r18]" },
      { name: "Grip dynamometry", use: "Objective strength compared with the other side; grip rose from 29 to 36 kgf after foveal repair [r18]" }
    ],
    imaging: [
      { modality: "Plain radiographs (PA, lateral, with a neutral-rotation PA for ulnar variance)", indication: "All ulnar-sided wrist pain; exclude fracture and measure ulnar variance", findings: "Ulnar variance, ulnar styloid fracture, DRUJ malalignment and arthrosis; stress views can show ulnocarpal narrowing under load [r13]" },
      { modality: "MRI (3 T where possible)", indication: "Persistent pain after a trial of conservative care, or suspected instability or associated injury", findings: "Pooled sensitivity 0.75 and specificity 0.81 for full-thickness tears against arthroscopy; insufficient data for partial tears [r9]. TFCC accuracy 89–91% at 3 T in a systematic review [r7]. Bone marrow oedema in the ulnar head or lunate suggests ulnar impaction [r13]." },
      { modality: "MR or CT arthrography", indication: "When MRI is equivocal and the result will change management", findings: "MR arthrography was more accurate than MRI for full-thickness tears (sensitivity 0.84, specificity 0.95) [r9]; MR and CT arthrography are described as the reference standard in imaging [r5]." },
      { modality: "Wrist arthroscopy", indication: "Persistent symptoms with a diagnostic question or a planned repair, debridement or wafer procedure", findings: "The comparison standard for TFCC lesions in the imaging and examination studies [r8,r9]; it confirms and treats, but it is invasive and not a screening test." }
    ]
  },

  differentials: [
    { name: "Scapholunate ligament injury", id: "scapholunate-ligament-injury", distinguishing: "Dorsal-radial wrist pain, positive scaphoid shift test and a widened scapholunate interval on a clenched-fist view; not fovea tenderness." },
    { name: "ECU tendinopathy or subluxation", id: "ecu-tendinopathy", distinguishing: "Tenderness over the ECU groove, pain on resisted ulnar deviation and, in subluxation, a palpable snap on supination and ulnar deviation." },
    { name: "Hook of hamate fracture", id: "hook-of-hamate-fracture", distinguishing: "Tenderness over the hook, pain on gripping a club or racquet and a positive hook pull test; image with CT." },
    { name: "Distal radius or ulnar styloid fracture", id: "distal-radius-fracture", distinguishing: "Trauma with focal bony tenderness and swelling; image first and note that TFCC injury can coexist." },
    { name: "Ulnar tunnel syndrome", id: "ulnar-tunnel-syndrome", distinguishing: "Numbness and weakness in the ulnar nerve distribution with a Tinel sign at Guyon's canal." },
    { name: "Lunotriquetral ligament injury", distinguishing: "Tenderness at the lunotriquetral interval with a positive shear or ballottement test; commonly considered alongside ulnar-sided pain." },
    { name: "Triquetral fracture, pisotriquetral arthritis or DRUJ arthritis", distinguishing: "Bony tenderness, radiographic findings or a grind test; triquetral fractures should be in the differential for ulnar-sided pain after a fall on the outstretched hand, and TFCC injury is a recognised accompanying injury [r19]." },
    { name: "Kienböck's disease (lunate osteonecrosis)", distinguishing: "Central dorsal wrist pain and stiffness; sclerosis or collapse of the lunate on radiographs or MRI." }
  ],
  redFlags: [
    "Locked or dislocated DRUJ (fixed forearm rotation, a prominent or irreducible ulnar head): urgent hand surgery review.",
    "Acute wrist trauma with focal bony tenderness (hook of hamate, triquetrum, scaphoid, distal radius) or a normal-looking X-ray with persistent pain: image with CT or MRI and treat as a fracture until excluded.",
    "Large ulnar styloid base fracture with DRUJ instability after a fall: refer to hand surgery, because it can affect foveal stability (clinical).",
    "Hot, red, swollen wrist with fever, or a penetrating wound: suspect septic arthritis or infection; refer to emergency.",
    "Progressive numbness, weakness or clawing in the ulnar nerve distribution: arrange urgent assessment for nerve compression.",
    "Persistent pain and mechanical symptoms despite a well-delivered conservative program, especially with foveal tenderness or DRUJ instability: refer to hand surgery, since DRUJ subluxation and full foveal tears were risk factors for failure of non-operative care [r10]."
  ],

  management: {
    principles: "Management is stepped and shared with the patient. A systematic review of 8 studies (425 patients) of non-operatively treated traumatic tears found outcomes noninferior and comparable to operative management, and that Palmer 1B tears treated with a short period of above-elbow immobilisation did well; risk factors for a poor outcome or for needing surgery were DRUJ subluxation, short-arm immobilisation and full tears of the foveal attachment, and randomised trials with homogeneous data are still needed [r10]. Surgery is considered when a well-delivered conservative program fails or when foveal disruption with an unstable DRUJ is confirmed [r4,r15]. Operative options (debridement, wafer resection, repair, reconstruction) have only limited comparative evidence [r2]. Excising the whole complex is not recommended [r1].",
    medical: [
      { name: "Immobilisation (above-elbow or long-arm splint) for a short period in traumatic Palmer 1B tears", description: "A short period of above-elbow immobilisation was an effective option with good functional scores in a systematic review of non-operative care; short-arm immobilisation was a risk factor for poor outcome. The abstract does not state the duration, so 4–6 weeks is a common clinical convention only [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Analgesia, NSAIDs or corticosteroid injection for symptom control", description: "Commonly used to settle pain so that rehabilitation can proceed. No trial or review evidence for these options in TFCC injury was retrieved for this page, so they are listed as clinical practice only.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Arthroscopic debridement of central tears and wafer resection or ulnar shortening for ulnar impaction", description: "Residual symptoms persisted in as many as 25% of wrists after debridement alone in one review, and combined debridement with wafer resection was feasible for ulnar impaction [r12]. Ulnar shortening osteotomy or wafer resection follows when conservative treatment fails [r13].", evidence: "limited", recommendation: "consider", refs: ["r12", "r13"] },
      { name: "Arthroscopic or open repair of peripheral and foveal tears", description: "Reattachment gave good to excellent results in 60–90% of cases in one review of arthroscopic repair [r15]. In a prospective cohort of 44 patients, VAS fell from 63 to 14 and DASH from 41 to 6 at a mean of 31 months, all achieved stability, and 6 needed re-operation (3 for renewed injury) [r18]. Comparative long-term data are limited [r2].", evidence: "limited", recommendation: "consider", refs: ["r15", "r18", "r2"] },
      { name: "Complete excision of the TFCC", description: "Anatomical and biomechanical work advised against excising the whole complex because it may lead to ulnolunate abutment, chronic wrist pain or DRUJ instability [r1].", evidence: "limited", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Education, load modification and activity pacing", description: "Explain that ulnar-sided pain has several causes, that imaging findings are common, and that many people improve without surgery [r10]. Modify loaded rotation, grip size and weight-bearing; adjust racquet grip and swing volume (clinical).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Splinting or bracing to offload the ulnar wrist", description: "If immobilising, discuss above-elbow rather than short-arm immobilisation for traumatic tears, because short-arm immobilisation was a risk factor for poor outcome in the review [r10]. A wrist or ulnar-side support for activity is a common clinical option with no trial evidence retrieved.", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Progressive exercise: range, grip, forearm rotation and ulnar-side stabiliser strength", description: "Graded loading of grip, pronation and supination, ECU and pronator quadratus after the irritable phase, then graded weight-bearing (see rehab stages). No randomised trial of a specific physiotherapy program for TFCC injury was retrieved; the dosages are common clinical conventions.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Aggressive early stretching or loaded end-range rotation or ulnar deviation", description: "Forcing end-range rotation or compressive ulnar deviation under load early can reproduce pain and stress a healing foveal or peripheral tear. This is clinical reasoning; no comparative data were retrieved.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "The TFCC is a cushion and stabiliser on the little-finger side of the wrist. Tears and wear are common and do not always explain pain, so treatment is guided by your symptoms and function as much as by the scan.",
      "Many people do well without surgery in the studies reviewed, but if the forearm is unstable, pain persists or the tear is at the foveal attachment, a surgical opinion is reasonable [r10].",
      "Pain with twisting and weight-bearing is expected early. Avoid forcing painful end-range rotation or ulnar deviation, and build grip and forearm strength gradually.",
      "Central tears are unlikely to heal because that part of the disc has no blood supply [r6]. Many people still improve with load management and rehabilitation, but this was not tested directly in the studies reviewed.",
      "If you play racquet sports, expect a graded return over several months rather than weeks (an average of 134 days in one small series) [r11]."
    ]
  },

  rehab: {
    overview: "This program applies to non-operative care and to arthroscopic debridement. After foveal repair or reconstruction the surgeon's protocol (immobilisation, rotation limits, scar care) overrides it. No randomised trial of a physiotherapy program for TFCC injury was retrieved, so the stages are criteria-based, the dosages are common clinical conventions, and progression follows symptoms, DRUJ stability and strength rather than the calendar. The aims are to settle irritability, restore forearm rotation and wrist range, rebuild grip and ulnar-side stabiliser strength, then re-introduce weight-bearing and sport loads.",
    stages: [
      {
        name: "Protect & settle",
        timeframe: "Weeks 0–4",
        goals: ["Settle pain and swelling", "Protect the injured TFCC from loaded rotation and compression", "Keep the shoulder, elbow and fingers moving", "Educate on load modification"],
        precautions: ["No forceful rotation, compressive ulnar deviation or weight-bearing through the wrist", "Follow the splint or immobilisation type and duration prescribed (above-elbow immobilisation was reported for traumatic 1B tears [r10])", "Do not stretch into pain", "Refer if the DRUJ is unstable or locked"],
        exercises: [
          { name: "Splint wear schedule", dosage: "Wear as prescribed, removing it only for hygiene unless the clinician has cleared range work (a common convention is 4–6 weeks for traumatic tears, so this stage may extend to week 6)", cues: "Fit to support the forearm and wrist; check skin and swelling" },
          { name: "Active finger, thumb, elbow and shoulder range", dosage: "10 repetitions each, 3–4 times daily", cues: "Keep the wrist still; avoid stiffness elsewhere" },
          { name: "Elevation and gentle finger pumping for swelling", dosage: "10 minutes, 3 times daily", cues: "Hand above heart level" },
          { name: "Pain-free active wrist flexion and extension (when cleared)", dosage: "2 × 10, no load, 2–3 times daily", cues: "Forearm supported and neutral; stop at first pain", figure: { pose: "ex-wrist-extension", view: "lateral", props: ["chair"] } },
          { name: "Submaximal pain-free grip", dosage: "10 × 5 s holds at low effort, daily", cues: "Wrist neutral; no pain on gripping", figure: { pose: "ex-grip", view: "lateral" } }
        ],
        progressionCriteria: ["Resting pain 2/10 or less", "Swelling settling", "No locking or DRUJ instability", "Cleared by the treating clinician to start active rotation"]
      },
      {
        name: "Restore motion & early loading",
        timeframe: "Weeks 4–8",
        goals: ["Restore pain-free forearm rotation and wrist range", "Start isometric then light isotonic loading", "Wean the splint", "Rebuild grip"],
        precautions: ["Keep pain no higher than 3–4/10 during loading and settled within 24 hours", "Avoid end-range loaded rotation and ulnar deviation", "Stop and review if clicking, instability or night pain increase"],
        exercises: [
          { name: "Active pronation and supination, elbow at 90°", dosage: "3 × 10, 2–3 times daily", cues: "Slow and controlled; stay within the pain-free range" },
          { name: "Active wrist flexion, extension and radial deviation", dosage: "3 × 10–15, 2–3 times daily", cues: "Progress range by about 10° as comfort allows", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["chair"] } },
          { name: "Isometric wrist extension and flexion (neutral)", dosage: "5 × 30–45 s holds, 1–2 times daily (a common convention)", cues: "Moderate effort; pain 3/10 or less", figure: { pose: "ex-wrist-extension", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Putty or soft ball grip", dosage: "3 × 10 with 3–5 s holds, daily", cues: "Wrist neutral; avoid ulnar deviation under load", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Isometric pronation and supination with a band or towel", dosage: "5 × 30 s each direction", cues: "Forearm supported at the elbow; keep the DRUJ comfortable" }
        ],
        progressionCriteria: ["Forearm rotation within 10° of the other side without pain", "Pain 3/10 or less with loading", "Grip at least 60–70% of the other side (a common convention)", "No DRUJ clunk or giving way"]
      },
      {
        name: "Strength & stabiliser control",
        timeframe: "Weeks 8–14",
        goals: ["Restore grip and forearm strength", "Strengthen ECU and pronator quadratus as dynamic ulnar-side stabilisers", "Introduce graded weight-bearing through the wrist", "Tolerate sustained work and sport tasks"],
        precautions: ["Add load gradually, no faster than symptoms and DRUJ stability allow", "Introduce weight-bearing on the heel of the hand first and progress slowly", "Persisting clicking or instability warrants review"],
        exercises: [
          { name: "Forearm pronation and supination with a hammer or weighted bar", dosage: "3 × 10–15, slow tempo, 3 times weekly (common convention)", cues: "Elbow at the side; control the end of range", figure: { pose: "grip-tool", view: "lateral", props: ["hammer"] } },
          { name: "Wrist extension, flexion and ulnar deviation with a dumbbell", dosage: "3 × 10–15, progressing load, 3 times weekly", cues: "Forearm supported; slow lowering", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Grip and pinch strengthening (putty or gripper)", dosage: "3 × 8–10 with 5 s holds, 3 times weekly", cues: "Progress resistance as pain stays settled", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Quadruped weight-bearing shifts", dosage: "3 × 10 forward-and-back shifts, 3 times weekly", cues: "Hands under shoulders; start with fingers turned out if neutral hurts", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Incline push-up", dosage: "3 × 8–12", cues: "Even load through both hands; stay pain-free", figure: { pose: "ex-press-up", view: "lateral", props: ["bench"] } },
          { name: "Farmer carry", dosage: "3 × 20–30 m, building load", cues: "Neutral wrists, tall posture", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Grip at least 85–90% of the other side (a common convention)", "Pain 2/10 or less after loading sessions", "Painless push-up and carry tasks", "Negative or minimally painful provocation tests"]
      },
      {
        name: "Return to sport & prevention",
        timeframe: "Weeks 12+",
        goals: ["Return to full sport, work and grip tasks", "Restore sport-specific power and rotation control", "Maintain strength and technique", "Recognise early recurrence"],
        precautions: ["Increase racquet, club or weight-bearing volume gradually", "Re-refer if clicking, instability or night pain return", "Check grip size and technique"],
        exercises: [
          { name: "Sport-specific loading (racquet, club or stick)", dosage: "Start at about 50% of usual volume and add 10–20% per week (common convention)", cues: "Begin with controlled strokes before power", figure: { pose: "serve-trophy", view: "lateral", props: ["racquet"] } },
          { name: "Rotational power with a light medicine ball or weighted implement", dosage: "3 × 8, twice weekly", cues: "Maintain neutral wrists and a controlled grip" },
          { name: "Plyometric hand loading (wall or bench push-aways)", dosage: "3 × 6–8 low-amplitude, twice weekly", cues: "Land with even load; progress only if pain-free" },
          { name: "Heavy grip and wrist maintenance", dosage: "2 times weekly, 3 × 6–10", cues: "Symptom-guided progression" }
        ],
        progressionCriteria: ["Full training load without a flare", "Grip at least 90% of the other side", "Provocation tests negative or minimally painful", "Patient has a plan for load management and early recurrence"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Pain-free daily tasks with full or near-full forearm rotation and wrist range",
      "Grip strength at about 90% of the other side (a common clinical convention)",
      "No DRUJ clunk, instability or locking with rotation and weight-bearing",
      "Negative or minimally painful ulnar fovea, ulnocarpal stress and press tests",
      "Tolerates graded sport-specific grip, swing and weight-bearing loads without a flare",
      "Surgical protocol completed and cleared by the surgeon if repair or reconstruction was performed"
    ],
    tests: ["Grip dynamometry compared with the other side", "Pain NPRS or VAS during sport-specific tasks", "Patient-Rated Wrist Evaluation or QuickDASH", "Provocation tests (ulnar fovea sign, ulnocarpal stress, press test)", "Push-up or weight-bearing tolerance"]
  },
  prognosis: "Many traumatic tears improve without surgery, but evidence is limited. A systematic review of 8 studies found outcomes of non-operative care comparable to operative care, with DRUJ subluxation, short-arm immobilisation and full foveal tears as risk factors for poor outcome or surgery [r10]. In a retrospective audit of 100 wrists with a positive ulnar fovea sign, 54% managed non-surgically and 83% managed surgically reported pain improvement, and wrists with an unstable DRUJ had better pain outcomes, but the groups were not randomised [r16]. After arthroscopic foveal reattachment, 60–90% good to excellent results were reported in one review [r15], and in a 44-patient cohort 6 needed re-operation [r18]. In a small racquet-sport series (20 included patients, so treat as indicative only, and the abstract's counts and percentage are not fully consistent) non-operative care resolved in 73.3% and all surgical patients returned; age above 50 and previous TFCC pathology were associated with no return to baseline activity [r11]. Central tears are unlikely to heal [r6]; whether pain settles regardless is clinical experience and was not tested in the sources retrieved.",
  prevention: [
    "Build forearm rotation, grip and ulnar-side stabiliser strength before increasing racquet, club or weight-bearing load (clinical).",
    "Increase repetitive weight-bearing and rotational loads gradually (clinical).",
    "Check grip size, racquet weight and technique, particularly in tennis, which was the most common racquet sport in one series [r11].",
    "Teach safe falling technique where relevant; no trial evidence was retrieved (clinical).",
    "Review ulnar variance if ulnar-sided pain recurs with repetitive loading [r12]."
  ],
  clinicalPearls: [
    "A positive ulnar fovea sign is sensitive (95.2% in one series) but cannot tell a foveal tear from an ulnotriquetral tear, and the DRUJ is typically stable in the latter [r14].",
    "Treat provocation tests as a group: sensitivity and specificity ranged widely across studies (58–90% and 20–69%), and the pisiform boost test had a specificity of only 33% [r7,r17].",
    "MRI misses and over-calls TFCC lesions; MR arthrography is more accurate for full-thickness tears, and arthroscopy remains the reference [r9].",
    "Always check DRUJ stability against the other side before choosing short-arm immobilisation: DRUJ subluxation and short-arm immobilisation were both risk factors for failure of non-operative care [r10].",
    "Ulnar-positive variance changes the diagnosis from an acute tear to ulnar impaction and changes the surgical options [r12,r13].",
    "Do not assume a central tear needs surgery: it is unlikely to heal, but symptoms depend on load and DRUJ stability (clinical), whereas peripheral and foveal tears have a repair option [r6,r15]."
  ],
  related: ["scapholunate-ligament-injury", "ecu-tendinopathy", "distal-radius-fracture", "hook-of-hamate-fracture", "ulnar-tunnel-syndrome", "scaphoid-fracture"],

  references: [
    { id: "r1", citation: "Palmer AK, Werner FW. The triangular fibrocartilage complex of the wrist--anatomy and function. J Hand Surg Am. 1981;6(2):153-62.", pmid: "7229292", doi: "10.1016/s0363-5023(81)80170-0", type: "biomechanical", year: 1981 },
    { id: "r2", citation: "Shapiro LM, Yao J. Triangular fibrocartilage complex repair/reconstruction. Hand Clin. 2021;37(4):493-505.", pmid: "34602129", doi: "10.1016/j.hcl.2021.06.006", type: "narrative-review", year: 2021 },
    { id: "r3", citation: "Palmer AK. Triangular fibrocartilage complex lesions: a classification. J Hand Surg Am. 1989;14(4):594-606.", pmid: "2666492", doi: "10.1016/0363-5023(89)90174-3", type: "narrative-review", year: 1989 },
    { id: "r4", citation: "Atzei A, Luchetti R. Foveal TFCC tear classification and treatment. Hand Clin. 2011;27(3):263-72.", pmid: "21871349", doi: "10.1016/j.hcl.2011.05.014", type: "narrative-review", year: 2011 },
    { id: "r5", citation: "Schmitt R, Kunz AS, Reidler P, et al. Triangular fibrocartilage complex (TFCC) - anatomy, imaging, and classifications with special focus on the CUP classification. Rofo. 2025;197(7):759-69.", pmid: "39353587", doi: "10.1055/a-2411-8444", type: "narrative-review", year: 2025 },
    { id: "r6", citation: "Bednar MS, Arnoczky SP, Weiland AJ. The microvasculature of the triangular fibrocartilage complex: its clinical significance. J Hand Surg Am. 1991;16(6):1101-5.", pmid: "1748756", doi: "10.1016/s0363-5023(10)80074-7", type: "basic-science", year: 1991 },
    { id: "r7", citation: "Krastman P, Mathijssen NMC, Bierma-Zeinstra SMA, et al. Diagnostic accuracy of history taking, physical examination and imaging for non-chronic finger, hand and wrist ligament and tendon injuries: a systematic review update. BMJ Open. 2020;10(11):e037810.", pmid: "33154046", doi: "10.1136/bmjopen-2020-037810", type: "systematic-review", year: 2020 },
    { id: "r8", citation: "Quadlbauer S, Pezzei C, Hintringer W, et al. [Clinical examination of the distal radioulnar joint]. Orthopade. 2018;47(8):628-36.", pmid: "29797019", doi: "10.1007/s00132-018-3584-x", type: "narrative-review", year: 2018 },
    { id: "r9", citation: "Smith TO, Drew B, Toms AP, et al. Diagnostic accuracy of magnetic resonance imaging and magnetic resonance arthrography for triangular fibrocartilaginous complex injury: a systematic review and meta-analysis. J Bone Joint Surg Am. 2012;94(9):824-32.", pmid: "22552672", doi: "10.2106/JBJS.J.01775", type: "meta-analysis", year: 2012 },
    { id: "r10", citation: "Choi SI, Malik S, MacLean S. The natural history of non-operatively treated traumatic triangular fibrocartilage complex tears: a systematic review. J Wrist Surg. 2024;13(6):550-8.", pmid: "39619455", doi: "10.1055/s-0044-1786164", type: "systematic-review", year: 2024 },
    { id: "r11", citation: "Astavans A, Beeram IR, LaPorte DM. Triangular fibrocartilage complex injuries in racquet sport players: prevalence, management, and outcomes. Hand (N Y). 2026 (online ahead of print).", pmid: "41693172", doi: "10.1177/15589447261416993", type: "cohort", year: 2026 },
    { id: "r12", citation: "Tomaino MM, Elfar J. Ulnar impaction syndrome. Hand Clin. 2005;21(4):567-75.", pmid: "16274867", doi: "10.1016/j.hcl.2005.08.011", type: "narrative-review", year: 2005 },
    { id: "r13", citation: "Low S, Spies CK, Unglaub F, et al. [Diagnosis and treatment of degenerative disc lesions of the wrist]. Orthopade. 2018;47(8):670-6.", pmid: "29523902", doi: "10.1007/s00132-018-3551-6", type: "narrative-review", year: 2018 },
    { id: "r14", citation: "Tay SC, Tomita K, Berger RA. The \"ulnar fovea sign\" for defining ulnar wrist pain: an analysis of sensitivity and specificity. J Hand Surg Am. 2007;32(4):438-44.", pmid: "17398352", doi: "10.1016/j.jhsa.2007.01.022", type: "diagnostic-accuracy", year: 2007 },
    { id: "r15", citation: "Haugstvedt JR, Soreide E. Arthroscopic management of triangular fibrocartilage complex peripheral injury. Hand Clin. 2017;33(4):607-18.", pmid: "28991573", doi: "10.1016/j.hcl.2017.06.005", type: "narrative-review", year: 2017 },
    { id: "r16", citation: "Chang MK, Lim ZY, Tay SC. Positive ulnar fovea sign - audit of patient outcomes following nonsurgical and surgical management. J Hand Surg Asian Pac Vol. 2019;24(4):421-7.", pmid: "31690200", doi: "10.1142/S242483551950053X", type: "cohort", year: 2019 },
    { id: "r17", citation: "Robb L, Rust P. Accuracy of the pisiform boost test for the diagnosis of triangular fibrocartilage complex tears in the wrist. Arch Bone Jt Surg. 2023;11(2):124-9.", pmid: "37168823", doi: "10.22038/ABJS.2022.67029.3188", type: "diagnostic-accuracy", year: 2023 },
    { id: "r18", citation: "Gvozdenovic R, Hessler Simonsen S. A modified arthroscopic ulnar tunnel technique for foveal triangular fibrocartilage complex injury. J Plast Surg Hand Surg. 2023;57(1-6):308-14.", pmid: "35533690", doi: "10.1080/2000656X.2022.2070179", type: "cohort", year: 2023 },
    { id: "r19", citation: "Guo RC, Cardenas JM, Wu CH. Triquetral fractures overview. Curr Rev Musculoskelet Med. 2021;14(2):101-6.", pmid: "33483875", doi: "10.1007/s12178-021-09692-w", type: "narrative-review", year: 2021 }
  ],

  animation: {
    title: "How a TFCC injury happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "court",
        actors: [{ id: "player", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-midstance", root: { x: -40 } },
          { t: 1.3, pose: "trip", root: { x: -25 } },
          { t: 2.5, pose: "foosh", joints: { wristR: 65 }, root: { x: -12 }, ease: "in" },
          { t: 3.3, pose: "foosh", joints: { wristR: 75 }, root: { x: -10 } },
          { t: 5.2, pose: "foosh", joints: { wristR: 75 }, root: { x: -10 } }
        ],
        forces: [
          { t: [2.6, 4.4], at: "wristR", dir: "up", label: "Axial load with the forearm pronated", size: "l" }
        ],
        highlights: [{ t: [2.8, 6], at: "wristR" }],
        impacts: [{ t: 3.0, at: "wristR" }],
        slowmo: [{ t: [2.3, 3.5], rate: 0.3 }],
        captions: [
          { t: 0, text: "A tennis player lunges for a wide ball." },
          { t: 1.3, text: "She stumbles and puts the right hand out to break the fall." },
          { t: 2.5, text: "The palm lands with the wrist extended and the forearm pronated." },
          { t: 3.1, text: "Axial load drives the ulnar head toward the carpus while the forearm twists." },
          { t: 4.5, text: "The ulnar side of the wrist is painful, and the forearm may feel unstable." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "wristR",
        captions: [{ t: 0, text: "Zooming into the right wrist, viewed from the palm side." }]
      },
      {
        type: "closeup", label: "Inside the wrist", duration: 10, scene: "wrist-hand",
        actions: [
          { t: 0, do: "highlight", target: "tfcc" },
          { t: 0.1, do: "fade", target: "flexorTendons", to: 0.3 },
          { t: 0.1, do: "fade", target: "thenarMuscles", to: 0.3 },
          { t: 0.1, do: "fade", target: "hypothenarMuscles", to: 0.3 },
          { t: 0.4, do: "label", target: "tfcc", text: "TFCC: disc and radioulnar ligaments" },
          { t: 1.2, do: "arrow", at: "lunate", dir: "proximal", label: "Axial load through the ulnar carpus", size: "l" },
          { t: 1.8, do: "compress", target: "tfcc" },
          { t: 2.8, do: "impact", at: "foveaUlnar" },
          { t: 3.0, do: "tear", target: "tfcc", pattern: "detachment", at: 0.9 },
          { t: 3.8, do: "label", target: "tfcc", text: "Traumatic (class 1) tear at the ulnar attachment" },
          { t: 4.6, do: "pain", at: "foveaUlnar" },
          { t: 5.6, do: "reset", target: "tfcc" },
          { t: 6.0, do: "degenerate", target: "tfcc" },
          { t: 6.4, do: "tear", target: "tfcc", pattern: "degenerative", at: 0.4 },
          { t: 7.0, do: "bruise", target: "lunate", at: "lunate" },
          { t: 7.4, do: "label", target: "tfcc", text: "Class 2: degenerative wear and ulnar impaction" },
          { t: 8.2, do: "camera", at: "foveaUlnar", zoom: 1.6, dur: 1 },
          { t: 9.4, do: "camera", zoom: 1, dur: 0.6 }
        ],
        captions: [
          { t: 0, text: "The TFCC sits between the ulnar head and the carpus on the little-finger side." },
          { t: 1.2, text: "Axial load squeezes the disc between the lunate and the ulna." },
          { t: 3.0, text: "Rotation tears the peripheral and foveal attachment, which can destabilise the DRUJ." },
          { t: 4.6, text: "Pain is felt over the ulnar fovea; the ulnar fovea sign is positive." },
          { t: 6.0, text: "In the degenerative pattern the central disc wears and perforates over years." },
          { t: 7.2, text: "The lunate and ulnar head then bruise and erode: ulnar impaction." }
        ]
      },
      {
        type: "micro", label: "Tissue response", duration: 9, tissue: "meniscus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "loaded" }, { t: 3.2, stage: "tear" }, { t: 5.0, stage: "red-zone-healing" }, { t: 7.0, stage: "white-zone-no-healing" }
        ],
        timeLabels: [{ t: 3.2, text: "Injury" }, { t: 5.0, text: "Peripheral, vascular zone" }, { t: 7.0, text: "Central, avascular zone" }],
        captions: [
          { t: 0, text: "Healthy fibrocartilage: collagen bundles aligned to resist compression and tension." },
          { t: 1.6, text: "Axial and rotational load strains the fibres (schematic: the meniscus model stands in for the TFCC disc)." },
          { t: 3.2, text: "The fibres fail where the load is greatest." },
          { t: 5.0, text: "The outer 10–40% has a blood supply, so a peripheral tear can mount a repair response." },
          { t: 7.0, text: "The inner disc is avascular: a central tear is unlikely to heal, so symptoms depend on load and stability." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "UL6" }
};
