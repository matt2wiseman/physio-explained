export default {
  id: "jersey-finger",
  name: "Jersey finger (FDP avulsion)",
  shortName: "Jersey finger",
  aka: ["rugby finger", "FDP avulsion", "flexor digitorum profundus avulsion", "profundus tendon avulsion", "closed flexor tendon avulsion", "Leddy and Packer injury"],
  region: "wrist-hand",
  tissues: ["tendon", "bone"],
  onset: "acute",
  mechanismType: ["contact", "traction"],
  populations: ["rugby, football and basketball players", "contact-sport athletes, mostly men", "people who catch a flexed finger on clothing or equipment"],
  sports: ["rugby", "australian football", "american football", "basketball", "soccer", "martial arts"],
  urgency: "urgent",
  summary: "Avulsion of the FDP tendon from the distal phalanx when a flexed fingertip is forced into extension, most often in the ring finger. The tendon can retract into the palm, so early surgical review is essential.",
  keyFacts: [
    { label: "Typical recovery", value: "Surgical reinsertion, then protected motion. In 29 operated patients, 12 had excellent or good Buck-Gramcko results and 10 had poor results" },
    { label: "Key test", value: "Cannot actively flex the DIP joint when the PIP joint is held (FDP test), while PIP flexion is preserved by the FDS" },
    { label: "Imaging", value: "Radiograph for a bony avulsion; ultrasound or MRI for a purely tendinous avulsion" },
    { label: "Digit", value: "Ring finger in about 80% of cases in one report; 16 ring and 13 little fingers among 32 operated patients in a series" },
    { label: "Timing", value: "Mean interval from injury to surgery was 6.8 days (range 0–32) in that series" },
    { label: "Classification", value: "Leddy and Packer types I–III by level of retraction; types IV and V add associated fractures" }
  ],
  overview: "Jersey finger is avulsion of the flexor digitorum profundus (FDP) tendon from its insertion on the volar base of the distal phalanx. The most common mechanism is forceful hyperextension of an actively flexed distal interphalangeal (DIP) joint, as when a fingertip gripping an opponent's jersey is pulled away. It is seen most often in the ring finger because the FDP is tethered there by the lumbricals in the palm [r1]. The patient cannot actively flex the DIP joint when making a fist and has reduced pinch and grasp strength [r1]. It is an uncommon injury in surgical series [r2], and in athletes it is easily mistaken for a sprain or goes unreported [r3].\n\nThe classification of Leddy and Packer is based on the level of tendon retraction and the state of the vincula. The level of retraction and the state of the vincula determine the outcome of repair [r1]; how urgent repair is follows from this (clinical reasoning). Acute injuries are usually treated operatively, and the results of repair are time-dependent [r1,r4]. In a series of 32 operated patients the mean time from injury to surgery was 6.8 days, and quick diagnosis and surgery were linked with restoration of full range of motion [r2]. The evidence base is case reports and retrospective series. Randomised evidence for postoperative rehabilitation is lacking and very low certainty [r5].",

  epidemiology: {
    text: "Jersey finger is seen in contact sports such as rugby and football [r1], and in American football and basketball [r6]. One report described it as primarily affecting the ring finger (in 80% of cases) and described two cases in professional soccer players, which raised the question of whether its epidemiology is changing as rugby injury rates fall with better equipment. Population incidence figures were not retrieved from the sources used for this page, so none are quoted [r7].\n\nIn a French series of 32 operated patients, 26 were male, the mean age was 37.2 years (range 16–68), 11 injuries were sports injuries, 16 involved the ring finger and 13 the little finger [r2]. Non-sporting mechanisms are reported: rising from a chair [r1] and restraining a dog by its collar [r8].",
    riskFactors: {
      intrinsic: [
        "Ring finger anatomy: the FDP is tethered by the lumbricals in the palm, which makes the ring finger most susceptible [r1]",
        "Male sex: 26 of 32 operated patients in one series were men (descriptive, not a risk estimate) [r2]",
        "Young to middle adulthood: mean age 37.2 years in the same series [r2]"
      ],
      extrinsic: [
        "Contact sports in which players grip an opponent's jersey, such as rugby, football and basketball [r1,r6]",
        "Tackling and grappling activities, including martial arts (clinical)",
        "Gripping an object that is suddenly pulled away, for example a dog collar [r8]",
        "Jersey design and refereeing rules, which one author suggested may need to change [r7]"
      ]
    }
  },

  mechanism: {
    summary: "The finger is flexed and gripping when an outside force pulls the fingertip into extension. This is a forceful hyperextension of an actively flexed DIP joint, so the FDP is loaded eccentrically while it is contracting [r1,r6]. The tendon is avulsed from the volar base of the distal phalanx, with or without a bone fragment [r1]. A computational model of a gripped rod pulled away at sprinting speed produced avulsion at high levels of muscle activation (80% and above) [r6].",
    sequence: [
      "The athlete grips an opponent's jersey or equipment with the fingers flexed and the FDP contracting [r1].",
      "The opponent pulls away, and the gripped fingertip is forced into extension against the active flexion [r1,r6].",
      "The FDP is loaded eccentrically beyond its capacity. In the ring finger the tethering effect of the lumbricals adds to the load [r1].",
      "The tendon avulses from the volar base of the distal phalanx, either alone or with a bony fragment [r1].",
      "The tendon retracts, and the level depends on the vincula and on whether a bony fragment catches on the A4 pulley (palm, PIP level or A4 level) [r1].",
      "The athlete feels a pop and pain at the fingertip or palm, and cannot flex the DIP joint. Pain often settles over a few weeks, which leaves only an inability to make a full fist (a general statement in a case report [r1]).",
      "An undiagnosed injury can be missed as a sprain, and good results are time-dependent [r3,r4]."
    ],
    variants: [
      { name: "Tendon-only avulsion (Leddy and Packer types I and II)", description: "The tendon pulls off without bone, and retracts to the palm (type I) or to the PIP level (type II) [r1]." },
      { name: "Bony avulsion (type III)", description: "A large bony fragment is avulsed and is held at the level of the A4 pulley [r1]." },
      { name: "Fracture combined with tendon avulsion (type IV)", description: "A fracture of the volar base of the distal phalanx coexists with avulsion of the FDP, with the tendon separated from the fragment. Definitions vary between sources [r9,r4,r1]." },
      { name: "Avulsion with a separate fracture (type V)", description: "FDP avulsion with an extra-articular (Va) or intra-articular (Vb) fracture, a proposal that extended the classification [r1]." },
      { name: "Combined FDP and FDS avulsion (double jersey finger)", description: "A rare pattern that complicates surgery and prognosis. A review of 24 cases highlighted micro-anchor repair and early active mobilisation [r10]." },
      { name: "Non-sporting and unusual mechanisms", description: "Reported after rising from a chair and after restraining a dog by its collar, where a large extra-articular fragment was avulsed [r1,r8]." }
    ]
  },

  anatomy: {
    text: "The FDP tendon flexes the DIP joint and inserts on the volar base of the distal phalanx. In the finger it runs in the flexor sheath, deep to the FDS, and its blood supply arrives through the vincula (long and short), which tether it to the phalanges (clinical anatomy). The A4 pulley lies over the middle phalanx and can stop a bony fragment from retracting further [r1]. The FDS inserts on the middle phalanx, so PIP flexion is preserved after an FDP avulsion and the patient loses only DIP flexion [r1]. The lumbricals arise from the FDP tendons in the palm, and this tethering is the explanation given for the ring finger's susceptibility [r1].",
    structures: [
      { name: "FDP tendon", role: "The only flexor of the DIP joint. It avulses from the volar base of the distal phalanx in jersey finger [r1]." },
      { name: "Long and short vincula", role: "Carry the blood supply to the FDP. The state of the vincula after injury helps determine the outcome of repair [r1]." },
      { name: "A4 pulley (and A2 pulley)", role: "Annular pulleys over the middle and proximal phalanges. A bony fragment can be held at the A4 level [r1]." },
      { name: "FDS tendon", role: "Inserts on the middle phalanx and preserves PIP flexion when the FDP is avulsed [r1]" },
      { name: "Lumbricals", role: "Arise from the FDP in the palm and tether the tendon, particularly in the ring finger [r1]" },
      { name: "Volar base of the distal phalanx", role: "The FDP insertion and the site of avulsion fragments [r1]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In jersey finger the FDP tendon is avulsed at its bony insertion. The consequences depend on where it retracts. When the tendon retracts into the palm, both vincula rupture and its blood supply is compromised (type I). When it stops at the PIP level, the long vinculum is spared and the blood supply is preserved (type II). When a bony fragment is attached, the fragment is held at the A4 pulley (type III) [r1]. The level of retraction and the status of the long and short vincula determine the outcome of repair [r1].\n\nBecause an avulsed tendon retracts and the muscle shortens, delayed repair can require tendon grafting, and chronic injuries are managed according to the patient's need for DIP function. Some asymptomatic patients with a chronic ring finger injury can be left alone, because the intact FDS preserves PIP flexion [r1]. In a finite-element model of a gripped rod pulled from the hand, avulsions occurred at high muscle activation, with no tendon strain injuries elsewhere [r6].",
    structures: [
      { name: "FDP tendon", effect: "Avulsed from the distal phalanx, and retracts to the A4, PIP or palm level [r1]" },
      { name: "Vincula", effect: "Ruptured in type I and spared (long vinculum) in type II [r1]" },
      { name: "Distal phalanx volar base", effect: "A bony fragment may avulse with the tendon (types III–V) [r1,r9]" },
      { name: "A4 pulley", effect: "Can arrest a retracting bony fragment [r1]" },
      { name: "DIP joint", effect: "Intra-articular fractures are described in type V injuries, and persistent instability may need DIP arthrodesis in chronic cases [r1]" }
    ],
    muscles: [
      { name: "FDP muscle", effect: "Loses its distal attachment, retracts and shortens, and the longer the delay the harder it is to bring the tendon back to bone (clinical)." },
      { name: "FDS", effect: "Stays intact and preserves PIP flexion, which can mask the diagnosis [r1]." },
      { name: "Lumbricals and intrinsics", effect: "Tether the retracted FDP in the palm and can be tender at the stump (clinical)." },
      { name: "Grip muscles", effect: "Pinch and grasp strength fall [r1]." }
    ],
    cellular: [
      { phase: "Haemorrhage and inflammation", timing: "0–7 days", description: "Bleeding and inflammatory cells at the avulsion site and along the sheath (typical tendon-healing timeline; clinical)." },
      { phase: "Proliferation and repair healing", timing: "1–6 weeks", description: "After repair, fibroblasts bridge the tendon-bone junction. Adhesions in the sheath are the main early risk, which is why controlled early motion is used [r11]." },
      { phase: "Remodelling", timing: "6 weeks to months", description: "Collagen aligns along the line of load and the repair gains strength gradually (clinical)." },
      { phase: "Unrepaired tendon", timing: "Weeks to months", description: "The stump remains retracted and pain settles, leaving a lost DIP flexion that can be accepted, grafted or arthrodesed depending on need [r1]." }
    ],
    systems: [
      { system: "Nervous system and pain", effect: "Acute pain at the fingertip or palm often settles over a few weeks, leaving the loss of DIP flexion as the main problem (a general statement in a case report [r1])." },
      { system: "Vascular", effect: "Vincula rupture in a type I injury compromises tendon blood supply, which affects healing after repair [r1]." },
      { system: "Musculoskeletal chain", effect: "Loss of DIP flexion weakens pinch and grasp [r1]. Nearby fractures can mask the injury, as in a rugby player whose FDP avulsion was found 4 weeks after a middle phalanx fracture [r12]." },
      { system: "Psychosocial and occupational", effect: "Athletes may under-report or delay care because of in-season play, so diagnosis can be late [r3,r13]." }
    ]
  },

  grading: {
    system: "Leddy and Packer classification (types I–III), with later additions (types IV and V)",
    grades: [
      { grade: "Type I", description: "The FDP tendon retracts into the palm, and both vincula rupture, which compromises its blood supply [r1].", prognosis: "Needs the most urgent repair because retraction and loss of blood supply threaten the outcome (clinical reasoning from [r1]). In one series, 16 of 32 injuries were type I [r2]." },
      { grade: "Type II", description: "The FDP tendon retracts to the level of the PIP joint, and the long vinculum is spared, so the blood supply is preserved [r1].", prognosis: "4 of 32 operated injuries in one series were type II [r2]" },
      { grade: "Type III", description: "The FDP tendon is avulsed with a bony fragment, which stops at the level of the A4 pulley [r1].", prognosis: "5 of 32 operated injuries in one series were type III [r2]" },
      { grade: "Type IV", description: "A fracture of the volar distal phalanx combined with FDP avulsion, with the tendon separated from the bony fragment as described by Smith. Buscemi and Page proposed adding it as a type IV injury (FDP avulsion with a concomitant, separate intra-articular fracture), so definitions vary between sources. Al-Qattan later placed the separate intra-articular fracture pattern under type V (Vb) [r1,r4,r9].", prognosis: "7 of 32 operated injuries in one series were type IV [r2]" },
      { grade: "Type V", description: "FDP avulsion with a separate fracture of the distal phalanx, extra-articular (Va) or intra-articular (Vb) [r1].", prognosis: "Rare; reported mainly as case reports and often needs fixation of the fragment [r1]" }
    ]
  },

  timeframes: {
    summary: "The biggest time variable is the delay between injury and repair, because results are time-dependent [r4]. In a series of 32 operated patients, the mean interval from injury to surgery was 6.8 days (range 0–32) [r2]. The healing phases below are an illustrative tendon-healing model, and postoperative timings are common clinical conventions because no trial defines them [r5].",
    healing: [
      { phase: "Injury and diagnosis window", startDay: 0, endDay: 14, description: "Pain and swelling; early recognition and surgical referral are essential [r3,r2]" },
      { phase: "Protected early repair healing", startDay: 7, endDay: 42, description: "Repair is protected while controlled motion limits adhesions (clinical convention; [r11])" },
      { phase: "Active motion and early loading", startDay: 28, endDay: 84, description: "Progression from active to light resisted motion per surgeon protocol (clinical)" },
      { phase: "Remodelling and strengthening", startDay: 84, endDay: 270, description: "Gradual build of grip strength and return to contact sport with clearance (clinical)" }
    ],
    milestones: [
      { label: "Diagnosis and surgical referral", day: 3, note: "Quick diagnosis and surgery were linked with full range of motion in a series of 32 patients [r2]" },
      { label: "Surgery (series mean)", day: 7, note: "Mean interval from injury to surgery 6.8 days (range 0–32) [r2]" },
      { label: "Wires out and active extension (one case)", day: 28, note: "In a case report, K-wires were removed at 3 weeks (day shown assumes surgery near day 7), followed by active extension and passive flexion of the DIP joint [r1]" },
      { label: "Pinch and grasp loading (one case)", day: 49, note: "In the same case report pinch and grasp were allowed at about 6 weeks as strength improved; day shown assumes surgery near day 7 [r1]" },
      { label: "Return to play, individualised", day: 90, note: "Return to play depends on the patient, the sport and the timing of the injury [r14]" }
    ],
    returnToSport: "Return to play is individualised by the patient, the sport and the timing of injury [r14]. It is criteria-based: a healed repair cleared by the surgeon, a full composite fist, near-normal grip and no pain on gripping. Typical timing after repair is about 3 months for contact sport (a common clinical convention), and no controlled data were found."
  },

  clinicalPresentation: {
    symptoms: [
      "A pop or tearing sensation at the fingertip after a finger was pulled out of a grip",
      "Pain at the fingertip and sometimes in the palm over the retracted tendon",
      "Inability to bend the tip of the finger, often noticed only when making a fist",
      "Weaker pinch and grasp",
      "Pain that often settles over a few weeks while the deficit remains [r1]"
    ],
    signs: [
      "The DIP joint stays extended when the patient makes a fist [r1]",
      "Passive DIP flexion is full, although active DIP flexion is absent [r1]",
      "PIP and MCP flexion are preserved because the FDS and intrinsics are intact [r1]",
      "Swelling and tenderness on the volar finger, which may mark the level of retraction [r1]",
      "A lump in the palm or at the PIP level where the stump has retracted (clinical)"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: a gripped finger pulled away, as in a tackle, or an unusual household pull [r1,r8]",
      "Whether the athlete felt a pop, and whether the finger can bend at the tip",
      "Time since injury, because delay narrows the options [r4]",
      "Sport, position, season timing and hand dominance [r3,r14]",
      "Previous finger injuries, and any other injury in the same finger [r12]"
    ],
    observation: ["Finger cascade: the affected finger stays extended at the DIP joint when the others flex [r1]", "Swelling or bruising of the volar finger", "A palmar lump"],
    palpation: ["Tenderness along the flexor sheath and the point of the retracted stump, which may suggest the retraction level [r1]", "Palm for a lump over the lumbrical origin", "DIP volar base tenderness"],
    rangeOfMotion: ["Active and passive DIP flexion, comparing digits", "PIP flexion and extension", "Composite fist and tip-to-palm distance (clinical)"],
    strength: ["FDP test: hold the PIP joint extended and ask the patient to flex the DIP joint", "FDS test: hold the other fingers extended and ask the patient to flex the PIP joint", "Pinch and grip dynamometry [r1]"],
    neuro: ["Digital sensation on both sides of the finger", "Capillary refill at the pulp"],
    functional: ["Grip on a jersey, bar or racquet (sport-specific)", "Pinch during fine tasks", "Ability to make a full fist"],
    specialTests: [
      { name: "FDP isolation test", purpose: "Detect loss of FDP function at the DIP joint", procedure: "Hold the middle phalanx and PIP joint of the finger still in extension. Ask the patient to bend the fingertip.", positive: "The patient cannot actively flex the DIP joint, although passive flexion is full [r1]. No sensitivity or specificity figures were found.", refs: ["r1"] },
      { name: "FDS isolation test", purpose: "Show that FDS function and PIP flexion are intact, and help to avoid missing the FDP injury", procedure: "Hold the other fingers in full extension, which blocks the FDP. Ask the patient to flex the PIP joint of the injured finger.", positive: "PIP flexion is present, so the FDS is intact, while DIP flexion is absent (FDP avulsion pattern) [r1].", refs: ["r1"] },
      { name: "Palpation for the retracted stump", purpose: "Estimate the level of retraction", procedure: "Palpate along the volar finger, the PIP level and the distal palm for tenderness or a lump.", positive: "Point tenderness along the FDP course may indicate the retraction level [r1].", refs: ["r1"] }
    ],
    clinicalRules: [
      { name: "Test FDP function in every finger injury from a tackle", description: "Injuries can be misdiagnosed as sprains or unreported by athletes, and flexor tendon avulsions require prompt recognition and appropriate treatment to prevent permanent disability [r3]. A nearby fracture can mask the injury [r12]." }
    ],
    outcomeMeasures: [
      { name: "Buck-Gramcko score", use: "Functional grading used after surgery for jersey finger [r2]" },
      { name: "QuickDASH", use: "Upper-limb disability; mean 5.66 in an operated series [r2]" },
      { name: "Active DIP and PIP flexion (goniometry)", use: "Range of motion after repair (clinical)" },
      { name: "Tip-to-palm distance", use: "Composite flexion (clinical)" },
      { name: "Grip and pinch dynamometry", use: "Strength compared with the other hand (clinical)" }
    ],
    imaging: [
      { modality: "Plain radiograph (AP and lateral finger)", indication: "All suspected FDP avulsions", findings: "A bony avulsion fragment from the volar distal phalanx, and its position along the finger [r1]" },
      { modality: "Ultrasound", indication: "Isolated tendon avulsion, to find the level of retraction", findings: "Useful for isolated tendon ruptures [r1]. In one case ultrasound was inconclusive [r12]." },
      { modality: "MRI", indication: "When the diagnosis is unclear or ultrasound is inconclusive", findings: "Showed avulsion of the FDP from the distal phalanx in a case that ultrasound had not clarified [r12]" }
    ]
  },

  differentials: [
    { name: "Mallet finger", id: "mallet-finger", distinguishing: "The opposite deficit: forced flexion of an extended DIP joint, with loss of active DIP extension and a droopy tip. In jersey finger the tip cannot flex." },
    { name: "A2 pulley rupture", id: "a2-pulley-rupture", distinguishing: "A crimp-grip injury with a pop at the proximal phalanx, bowstringing and pain over the pulley. DIP flexion is retained." },
    { name: "PIP volar plate injury", id: "pip-volar-plate-injury", distinguishing: "Hyperextension injury to the PIP joint with volar swelling and tenderness, and no loss of isolated DIP flexion." },
    { name: "Finger sprain (misdiagnosis)", distinguishing: "Pain and swelling settle, but the DIP joint still cannot flex. Injuries can be misdiagnosed as sprains [r3], but a sprain does not remove active DIP flexion (clinical)." },
    { name: "Distal phalanx fracture", distinguishing: "Crush or direct injury with tuft or shaft fracture on radiograph; FDP function is intact unless a volar-base fragment is avulsed (clinical)." },
    { name: "Combined FDP and FDS avulsion", distinguishing: "Both PIP and DIP flexion are lost, and the finger lies extended; rare [r10]." },
    { name: "Anterior interosseous nerve palsy", distinguishing: "Loss of FDP to the index finger (with FPL) without trauma to the finger, with no local tenderness or swelling (clinical)." }
  ],
  redFlags: [
    "Inability to flex the fingertip after a gripped finger was pulled away: suspect FDP avulsion and arrange urgent hand surgical review as soon as possible, ideally the same or next day (clinical convention; no source defines a window, and the mean time to surgery in one series was 6.8 days [r2]). Good results are time-dependent [r4].",
    "A palmar or PIP-level lump with a finger that cannot flex at the DIP joint: the tendon may have retracted (type I or II). Do not wait for pain to settle [r1].",
    "A fracture of the same finger, or a presumed sprain that still cannot flex the tip: re-examine FDP function, because the avulsion can be missed [r12,r3].",
    "Presentation weeks after the injury with a lost DIP flexion: still refer. Options include leaving an asymptomatic finger alone, grafting or DIP arthrodesis [r1].",
    "After surgery, a sudden loss of active flexion suggests repair rupture, and a hot, red, draining wound suggests infection. Arrange urgent surgical review (clinical).",
    "An open wound or laceration over the finger is a flexor tendon laceration, not a closed avulsion, and needs emergency repair (clinical)."
  ],

  management: {
    principles: "Diagnose FDP loss early and refer for surgical review at once. Acute injuries are usually treated operatively, and the choice for chronic injuries depends on the patient's need for DIP function [r1]. Results are time-dependent [r4]. Reinsertion by suture anchor, pull-out technique or both was used in a retrospective series, in which 12 of 29 evaluated patients were rated excellent or good on the Buck-Gramcko score and 10 poor; the authors linked rapid diagnosis and surgery with full range of motion [r2]. After surgery, controlled mobilisation protocols are widely used, but the Cochrane review found very low-certainty evidence, and no trials tested orthoses or the timing of starting mobilisation [r5]. The physio's key tasks are early recognition, urgent referral and graded rehabilitation under the surgeon's protocol [r3,r13].",
    medical: [
      { name: "Early surgical reinsertion of the FDP (suture anchor or pull-out)", description: "Acute jersey finger is usually treated operatively [r1], and some authors regard it as treatable only by surgery [r4]. In 32 operated patients the mean interval from injury to surgery was 6.8 days, with anchor, pull-out or combined techniques. Of 29 evaluated, 6 had excellent, 6 good, 7 satisfactory and 10 poor results (Buck-Gramcko), the mean QuickDASH was 5.66, and 12 complications occurred in 9 patients [r2].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r4", "r2"] },
      { name: "Open reduction and fixation of a bony fragment (K-wires)", description: "Used when a large fragment is attached (types III–V). Case reports describe good outcomes with K-wire fixation [r1,r8]. Stabilising the DIP joint may be needed even at the cost of early motion in the rare combination injuries [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r1", "r8", "r9"] },
      { name: "Anchor repair with early active mobilisation for double (FDP and FDS) avulsion", description: "A systematic review and case series of 24 cases highlighted micro suture anchors, which give strength and allow early mobilisation [r10].", evidence: "very-limited", recommendation: "consider", refs: ["r10"] },
      { name: "Delayed or chronic injury: observation, tendon graft or DIP arthrodesis", description: "An asymptomatic chronic ring finger injury can be left, because the intact FDS preserves PIP flexion. Patients needing fine DIP function can have tendon grafting, and persistent DIP instability may be treated by arthrodesis [r1].", evidence: "very-limited", recommendation: "consider", refs: ["r1"] },
      { name: "Nonoperative management of an acute avulsion", description: "Authors state acute jersey finger is usually treated operatively [r1] and that it can only be treated surgically [r4]. Splinting alone does not reattach the tendon (clinical reasoning).", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1", "r4"] },
      { name: "Analgesia", description: "Simple analgesia for the acute phase. No trial data were found for this injury.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Early recognition and urgent referral", description: "Test FDP function in any finger injury from a tackle. Flexor tendon avulsions can be misdiagnosed as sprains or unreported, and need prompt recognition to avoid permanent disability [r3]. Assessment, treatment and return to play should be individualised [r14,r13].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3", "r14", "r13"] },
      { name: "Controlled early mobilisation after repair", description: "In zone II repairs, early controlled mobilisation (passive or active) is the cornerstone of rehabilitation, depending on the strength of the repair and patient adherence [r11]. For flexor tendon repairs generally, a Cochrane review of 17 studies found only very low-certainty evidence, and no trials of orthoses or timing of starting mobilisation [r5]. Zone I (distal) injuries were not the focus of either review, so apply the surgeon's protocol.", evidence: "very-limited", recommendation: "consider", refs: ["r11", "r5"] },
      { name: "Active extension and passive flexion after pin removal (case-report protocol)", description: "In one case, wires were removed at 3 weeks and active extension with passive flexion of the DIP joint began, with pinch and grasp allowed from about 6 weeks as strength improved [r1].", evidence: "very-limited", recommendation: "consider", refs: ["r1"] },
      { name: "Scar management, oedema control and desensitisation", description: "Standard hand therapy after surgery (clinical).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Early resisted gripping or forced passive extension of the repaired tendon", description: "Tendon ruptures were recorded in trials of mobilisation regimens after flexor tendon repair [r5]. Delay resisted loading until the surgeon allows it (clinical).", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r5"] }
    ],
    education: [
      "A finger that cannot bend at the tip after being pulled from a grip needs a surgeon's opinion urgently, even when the pain has gone.",
      "The earlier the tendon is reattached, the better the result is likely to be [r4,r2].",
      "Wear the splint as advised and do not grip or lift with the repaired finger until cleared.",
      "Recovery takes weeks to months. Your therapist will progress movement carefully so the repair is not overloaded.",
      "Avoid grabbing an opponent's jersey or equipment with hooked fingers once you return to sport (clinical)."
    ]
  },

  rehab: {
    overview: "Rehabilitation follows the surgeon's protocol, which depends on the repair technique, the retraction type and any bony fixation. No trial has defined the best protocol for this injury, and a Cochrane review of flexor tendon repair rehabilitation found only very low-certainty evidence and no trials of orthoses or the timing of starting mobilisation [r5]. Early controlled mobilisation, passive or active according to repair strength and adherence, is the principle in zone II repairs [r11]. The stages below describe a typical sequence, and exercise dosages are common clinical conventions. In one case report K-wires came out at 3 weeks, with active extension and passive flexion after that, and pinch and grasp allowed from about 6 weeks [r1].",
    stages: [
      {
        name: "Protect the repair",
        timeframe: "Weeks 0–3 (to 4–6 with K-wires)",
        goals: ["Protect the repaired tendon", "Control oedema and pain", "Keep uninvolved joints moving", "Teach splint care and wound protection"],
        precautions: ["No active DIP flexion or resisted gripping until the surgeon allows", "No forced passive DIP extension against the repair", "Check the wound and for infection; report sudden loss of flexion", "Follow the surgeon's protocol for pins and splint [r1]"],
        exercises: [
          { name: "Splint wear and care", dosage: "Continuously except for supervised hygiene, as directed by the surgeon", cues: "Keep the finger in the protected position and avoid gripping" },
          { name: "Active movement of uninvolved fingers, thumb and wrist", dosage: "10 repetitions, 4 times daily", cues: "Keep the rest of the hand moving", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Gentle passive flexion within the splint (protocol-dependent)", dosage: "10 repetitions, 4–6 times daily if the surgeon prescribes it (clinical convention; protocols vary [r5])", cues: "Move the finger slowly with the other hand and release gently" },
          { name: "Elevation and oedema control", dosage: "Hand above the elbow when resting; light compression if advised (clinical)", cues: "Active fist and release for uninvolved fingers" },
          { name: "Shoulder and elbow range of motion", dosage: "10 repetitions, twice daily", cues: "Keep the whole arm active", figure: { pose: "ex-shoulder-flexion", view: "lateral" } }
        ],
        progressionCriteria: ["Wound healed and sutures out (2 weeks in one case report) [r1]", "Oedema and pain settling", "Surgeon clearance to begin active motion", "No sign of infection or repair failure"]
      },
      {
        name: "Protected active motion",
        timeframe: "Weeks 3–6",
        goals: ["Begin active extension and controlled DIP flexion", "Scar mobility", "Restore PIP and DIP range", "Wean splint use as directed"],
        precautions: ["No resisted gripping or pulling", "Follow the surgeon's limits on active flexion", "Stop if pain or swelling increases"],
        exercises: [
          { name: "Active DIP extension with the PIP supported", dosage: "10 repetitions, 4 times daily", cues: "Smooth, relaxed movement; stop if the repair is sore", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Passive DIP flexion progressing to active-assisted (protocol-dependent)", dosage: "10 repetitions, 4 times daily after wire removal (clinical convention; case report [r1])", cues: "Gentle; no forcing" },
          { name: "Tendon glide sequence (hook, straight, full fist)", dosage: "5–10 repetitions, 3 times daily once the surgeon allows", cues: "Smooth glide, no gripping force" },
          { name: "Scar massage and desensitisation", dosage: "5 minutes, 3 times daily once the wound has healed", cues: "Gentle circular pressure" }
        ],
        progressionCriteria: ["Active DIP flexion without pain or lag", "Scar mobile and non-tender", "Surgeon clears light resisted use", "No increase in swelling after exercise"]
      },
      {
        name: "Restore motion & strength",
        timeframe: "Weeks 6–12",
        goals: ["Full composite fist", "Pinch and grasp strength", "Return to daily and work tasks", "Remove the splint during the day"],
        precautions: ["Increase resistance gradually", "Avoid sudden pulls or catching the fingertip on objects", "Use protection for risky tasks"],
        exercises: [
          { name: "Blocked DIP flexion", dosage: "10 repetitions, 3 times daily", cues: "Hold the middle phalanx still and flex only the tip" },
          { name: "Soft putty grip, then pinch", dosage: "3 × 10 with 3–5 s holds, 3 times weekly, starting with the softest putty", cues: "Squeeze smoothly and open fully", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Wrist flexion and extension with light load", dosage: "3 × 10–15, 3 times weekly", cues: "Forearm supported, slow tempo", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Functional tasks (buttons, keys, jar opening)", dosage: "10 minutes daily, increasing duration", cues: "Use the whole hand without jerky pulling" }
        ],
        progressionCriteria: ["Full or near-full composite fist", "Pinch and grip at least 70% of the other side (a common clinical convention)", "Pain 2/10 or less with loading", "Surgeon clears resisted strengthening"]
      },
      {
        name: "Return to sport & work",
        timeframe: "Weeks 12+",
        goals: ["Return to contact sport and heavy work", "Restore grip strength near the other side", "Protect the finger on early return", "Teach safer handling of jerseys and equipment"],
        precautions: ["Surgeon clearance before contact sport", "Tape or protect the finger initially (clinical convention)", "Avoid hooking fingers into clothing or equipment"],
        exercises: [
          { name: "Progressive grip strengthening (putty, gripper)", dosage: "3 × 8–10, 3 times weekly", cues: "Slow squeeze and release", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Farmer carry", dosage: "3 × 20–30 m, building load", cues: "Even grip and neutral wrists", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Graded tool or bar gripping", dosage: "Start at 50% of usual volume and add 10–20% a week (clinical convention)", cues: "Relaxed grip", figure: { pose: "grip-tool", view: "lateral", props: ["hammer"] } },
          { name: "Sport-specific handling without grabbing jerseys", dosage: "Within training, building contact gradually", cues: "Open-hand technique; avoid hooked fingers" }
        ],
        progressionCriteria: ["Grip about 90% of the other side (a common clinical convention)", "Full composite fist and pain-free gripping", "Surgeon clearance for contact", "Confident technique in training"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Healed repair and clearance from the surgeon",
      "Full or near-full composite fist and active DIP flexion",
      "Grip and pinch about 90% of the other hand (a common clinical convention)",
      "No pain or tenderness at the fingertip or palm with gripping",
      "Plan to avoid hooking fingers into jerseys or equipment [r7]",
      "Return individualised to the patient, sport and timing of injury [r14]"
    ],
    tests: ["Buck-Gramcko score [r2]", "QuickDASH [r2]", "Grip and pinch dynamometry", "Goniometric DIP flexion and tip-to-palm distance"]
  },
  prognosis: "Results depend on the retraction level, the status of the vincula and the speed of repair [r1,r4]. In 29 evaluated patients (a mean of 36.6 months from surgery to discharge), 6 had excellent, 6 good, 7 satisfactory and 10 poor results on the Buck-Gramcko score, the mean QuickDASH was 5.66, and 12 complications occurred in 9 patients, with no infections. The authors concluded that rapid diagnosis and rapid surgery led to restoration of full range of motion [r2]. Chronic or unrepaired injuries can be tolerated by some patients [r1]. There are no comparative trials of treatments or rehabilitation protocols, so these figures come from a single retrospective series and case reports [r2,r5].",
  prevention: [
    "No trial has tested prevention. Avoid gripping an opponent's jersey with hooked fingers in contact sport (clinical advice).",
    "One author suggested that jerseys and refereeing rules may need to change to reduce the injury [r7].",
    "Teach athletes to report a fingertip that cannot bend after a tackle, so that diagnosis is early [r3].",
    "Avoid wrapping or hooking a finger through a dog lead, collar or machinery handle that can be suddenly pulled away (clinical) [r8]."
  ],
  clinicalPearls: [
    "A finger that stays extended at the DIP joint in a fist after a tackle is a jersey finger until proven otherwise [r1].",
    "Do not be reassured when the pain settles. It often settles over a few weeks, and the lost DIP flexion can be the only sign left [r1].",
    "Think of the ring finger first (about 80% in one report), but the little finger was also common in an operated series (13 of 32) [r7,r2].",
    "A nearby fracture can hide the avulsion. Re-test FDP function when a finger fracture is slow to recover [r12].",
    "Palpate for point tenderness along the volar finger and palm, which may show the level of retraction [r1].",
    "Refer early. Good results are time-dependent, and the mean time to surgery in the series was 6.8 days [r4,r2]."
  ],
  related: ["mallet-finger", "a2-pulley-rupture", "pip-volar-plate-injury", "boutonniere-deformity", "trigger-finger", "boxers-fracture"],

  references: [
    { id: "r1", citation: "Narang A, Gupta S, Kanojia RK, et al. An unusual pattern of flexor digitorum profundus avulsion injury with a large extra-articular bony fragment. J Orthop Case Rep. 2019;9(3):65-7.", pmid: "31559231", doi: "10.13107/jocr.2250-0685.1424", type: "other", year: 2019 },
    { id: "r2", citation: "Tempelaere C, Brun M, Doursounian L, et al. Traumatic avulsion of the flexor digitorum profundus tendon. Jersey finger, a 29 cases report. Hand Surg Rehabil. 2017;36(5):368-72.", pmid: "28694076", doi: "10.1016/j.hansur.2017.06.002", type: "cohort", year: 2017 },
    { id: "r3", citation: "Freilich AM. Evaluation and treatment of jersey finger and pulley injuries in athletes. Clin Sports Med. 2015;34(1):151-66.", pmid: "25455402", doi: "10.1016/j.csm.2014.09.001", type: "narrative-review", year: 2015 },
    { id: "r4", citation: "Allard R, Gras M. Jersey finger type IV: a case report. Hand Surg Rehabil. 2023;42(4):369-73.", pmid: "37353201", doi: "10.1016/j.hansur.2023.06.003", type: "other", year: 2023 },
    { id: "r5", citation: "Peters SE, Jha B, Ross M. Rehabilitation following surgery for flexor tendon injuries of the hand. Cochrane Database Syst Rev. 2021;(1):CD012479.", pmid: "33434949", doi: "10.1002/14651858.CD012479.pub2", type: "systematic-review", year: 2021 },
    { id: "r6", citation: "Nölle LV, Alfaro EH, Martynenko OV, et al. An investigation of tendon strains in jersey finger injury load cases using a finite element neuromuscular human body model. Front Bioeng Biotechnol. 2023;11:1293705.", pmid: "38155925", doi: "10.3389/fbioe.2023.1293705", type: "biomechanical", year: 2023 },
    { id: "r7", citation: "Fontès D. Is the \"rugby finger\" becoming the \"soccer finger\"? Hand Surg Rehabil. 2026;45(2):102590.", pmid: "41654031", doi: "10.1016/j.hansur.2026.102590", type: "other", year: 2026 },
    { id: "r8", citation: "Bedi A, D'sa P, Sathyanarayanan MK, et al. Flexor digitorum profundus tendon avulsion with large extra-articular bony fragment secondary to dog collar entrapment: a case report. Cureus. 2025;17(8):e91293.", pmid: "41030720", doi: "10.7759/cureus.91293", type: "other", year: 2025 },
    { id: "r9", citation: "Buscemi MJ, Page BJ. Flexor digitorum profundus avulsions with associated distal phalanx fractures: a report of four cases and review of the literature. Am J Sports Med. 1987;15(4):366-70.", pmid: "3310674", doi: "10.1177/036354658701500413", type: "other", year: 1987 },
    { id: "r10", citation: "Lim B, Seth I, Xie Y, et al. Double jersey finger: a systematic review and case series. JPRAS Open. 2026;49:402-18.", pmid: "41970316", doi: "10.1016/j.jpra.2026.03.005", type: "systematic-review", year: 2026 },
    { id: "r11", citation: "Douwes TA, Bulstra AEJ, Buijze GA. Flexor tendon repair in zone II of the hand: evidence-based management. Hand Surg Rehabil. 2025;44(4):102230.", pmid: "40769262", doi: "10.1016/j.hansur.2025.102230", type: "systematic-review", year: 2025 },
    { id: "r12", citation: "Putnam JG, Yao J. Concurrent ring finger middle phalanx fracture and jersey finger in a rugby player. J Hand Surg Asian Pac Vol. 2021;26(4):734-7.", pmid: "34789112", doi: "10.1142/S2424835521720255", type: "other", year: 2021 },
    { id: "r13", citation: "Shapiro LM, Kamal RN. Evaluation and treatment of flexor tendon and pulley injuries in athletes. Clin Sports Med. 2020;39(2):279-97.", pmid: "32115085", doi: "10.1016/j.csm.2019.12.004", type: "narrative-review", year: 2020 },
    { id: "r14", citation: "Goldfarb CA, Puri SK, Carlson MG. Diagnosis, treatment, and return to play for four common sports injuries of the hand and wrist. J Am Acad Orthop Surg. 2016;24(12):853-62.", pmid: "27792055", doi: "10.5435/JAAOS-D-15-00388", type: "narrative-review", year: 2016 }
  ],

  animation: {
    title: "How a jersey finger happens",
    phases: [
      {
        type: "moi", label: "Gripping a jersey", duration: 6, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }, { id: "opponent", kit: "opponent" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "run-midstance", root: { x: -50 } },
          { t: 0, actor: "opponent", pose: "run-midstance", root: { x: 15 } },
          { t: 1.2, actor: "athlete", pose: "run-midstance", joints: { shoulderR: 85, elbowR: 10 }, root: { x: -25 } },
          { t: 1.2, actor: "opponent", pose: "run-midstance", root: { x: 35 } },
          { t: 2.4, actor: "athlete", pose: "run-midstance", joints: { shoulderR: 85, elbowR: 10 }, root: { x: -5 } },
          { t: 2.4, actor: "opponent", pose: "sprint-drive", root: { x: 55 } },
          { t: 4.0, actor: "athlete", pose: "run-midstance", joints: { shoulderR: 85, elbowR: 10 }, root: { x: 0 } },
          { t: 4.0, actor: "opponent", pose: "sprint-drive", root: { x: 100 } }
        ],
        forces: [
          { t: [2.2, 3.8], at: "handR", dir: "forward", label: "Pulled into extension", size: "m" }
        ],
        highlights: [{ t: [2.2, 6], at: "handR" }],
        impacts: [{ t: 2.6, at: "handR" }],
        slowmo: [{ t: [2.0, 3.2], rate: 0.3 }],
        captions: [
          { t: 0, text: "A defender chases a ball carrier and reaches out to grab his jersey." },
          { t: 1.2, text: "The fingers close on the jersey with the fingertips flexed and the flexor muscle contracting." },
          { t: 2.4, text: "The ball carrier accelerates away and forcibly pulls the gripped fingertips into extension." },
          { t: 3.8, text: "The tendon that bends the fingertip is torn from the bone." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "handR",
        captions: [{ t: 0, text: "Zooming into the gripping finger, seen from the side." }]
      },
      {
        type: "closeup", label: "Inside the finger", duration: 11, scene: "finger-lateral",
        actions: [
          { t: 0, do: "highlight", target: "fdpTendon" },
          { t: 0.2, do: "fade", target: "extensorHood", to: 0.25 },
          { t: 0.2, do: "fade", target: "lateralBands", to: 0.25 },
          { t: 0.2, do: "fade", target: "centralSlip", to: 0.25 },
          { t: 0.2, do: "fade", target: "terminalExtensorTendon", to: 0.25 },
          { t: 0.2, do: "fade", target: "digitalNerve", to: 0.3 },
          { t: 0.4, do: "label", target: "fdpTendon", text: "FDP tendon: bends the fingertip" },
          { t: 1.4, do: "arrow", at: "dipJoint", dir: "posterior", label: "Gripped fingertip forced into extension", size: "m" },
          { t: 1.8, do: "stretch", target: "fdpTendon", amount: 0.5, dur: 1.2 },
          { t: 3.2, do: "avulse", target: "fdpTendon", end: "to" },
          { t: 3.2, do: "impact", at: "distalPhalanxBaseVolar" },
          { t: 3.6, do: "label", target: "fdpTendon", text: "FDP avulsed from the distal phalanx" },
          { t: 4.0, do: "pain", at: "distalPhalanxBaseVolar" },
          { t: 4.6, do: "move", target: "fdpTendon", to: "fdpRetractedPosition", dur: 2.2 },
          { t: 5.4, do: "arrow", at: "a1PulleyRegion", dir: "proximal", label: "Stump retracts toward the palm", size: "m" },
          { t: 7.0, do: "pulse", target: "fdsTendon" },
          { t: 8.0, do: "camera", at: "distalPhalanxBaseVolar", zoom: 1.8, dur: 1 },
          { t: 10.0, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The flexor digitorum profundus (FDP) inserts on the volar base of the distal phalanx." },
          { t: 1.4, text: "A gripped fingertip is pulled into extension while the FDP is contracting." },
          { t: 3.2, text: "The tendon is avulsed from its insertion, sometimes with a fragment of bone." },
          { t: 4.6, text: "The stump retracts as far as the PIP joint (type II) or the palm (type I)." },
          { t: 7.0, text: "The intact FDS keeps PIP flexion, so only the tip cannot bend. Early surgical review is essential." }
        ]
      },
      {
        type: "micro", label: "Tendon healing", duration: 10, tissue: "tendon",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "loaded" }, { t: 2.0, stage: "overload" }, { t: 3.0, stage: "failure" },
          { t: 4.0, stage: "haemorrhage" }, { t: 5.3, stage: "inflammation" }, { t: 6.8, stage: "proliferation" }, { t: 8.4, stage: "remodelling" }
        ],
        timeLabels: [{ t: 5.3, text: "0–7 days" }, { t: 6.8, text: "1–6 weeks" }, { t: 8.4, text: "6 weeks – months" }],
        captions: [
          { t: 0, text: "Healthy tendon: parallel, crimped type I collagen fibres." },
          { t: 1.0, text: "An active flexor contraction loads the fibres as the finger grips." },
          { t: 2.0, text: "The sudden extension force exceeds the tendon's capacity at its insertion." },
          { t: 3.0, text: "The tendon fails, or pulls its bone fragment off the distal phalanx." },
          { t: 4.0, text: "Torn vessels bleed, and the retracted tendon loses its blood supply if the vincula rupture." },
          { t: 5.3, text: "Inflammatory cells clear debris over the first days." },
          { t: 6.8, text: "After repair, fibroblasts bridge the tendon–bone junction, and early controlled motion limits adhesions." },
          { t: 8.4, text: "Collagen remodels along the line of load. A repair gains strength slowly." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "UL8" }
};
