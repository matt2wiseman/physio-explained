export default {
  id: "carpal-tunnel-syndrome",
  name: "Carpal tunnel syndrome",
  shortName: "Carpal tunnel syndrome",
  aka: ["CTS", "median nerve compression at the wrist", "median nerve entrapment", "carpal tunnel", "median neuropathy at the wrist", "wrist nerve compression", "night-time hand numbness"],
  region: "wrist-hand",
  tissues: ["nerve", "fascia"],
  onset: "gradual",
  mechanismType: ["compression", "overuse", "insidious"],
  populations: ["middle-aged adults", "women", "people in forceful, repetitive or vibratory manual work", "people with diabetes, obesity or thyroid disease", "pregnant women", "people after wrist fracture (acute onset)"],
  sports: [],
  urgency: "routine",
  summary: "Compression of the median nerve in the carpal tunnel, causing night-time pain, numbness and tingling in the thumb, index and middle fingers and, in severe cases, thenar weakness. Most start with non-surgical care.",
  keyFacts: [
    { label: "Typical recovery", value: "Surgery is considered when symptoms persist despite non-surgical treatment [r8]; review intervals (such as a 6-week splint trial) are clinical convention" },
    { label: "Key test", value: "No single test is reliable: pooled Phalen Sn 0.57, Sp 0.67; Tinel Sn 0.45, Sp 0.78. Combine history, hand diagram and sensorimotor tests" },
    { label: "Imaging", value: "Nerve conduction studies (median across the wrist versus a comparison nerve segment) are the most sensitive and accurate neurophysiological test" },
    { label: "Outcome measure", value: "Boston Carpal Tunnel Questionnaire (symptom and function scales, 1 = best, 5 = worst)" },
    { label: "Who is studied", value: "Trial participants were mostly middle-aged women (84% women in the surgical-versus-non-surgical Cochrane trials [r8]); this describes trial samples, not a measured peak age" },
    { label: "Work link", value: "Force, repetition and vibration are associated with CTS; evidence that computer work causes it is insufficient" }
  ],
  overview: "Carpal tunnel syndrome (CTS) is a compression neuropathy of the median nerve at the wrist [r8]. It is the most common entrapment neuropathy [r2]. People typically report pain, numbness and tingling in the median nerve distribution, and some develop weakness, loss of dexterity and thenar wasting. An evidence-based physical therapy clinical practice guideline exists for CTS [r1]. Its individual recommendation grades were not retrievable for this page, so the treatment evidence below is taken from Cochrane reviews and randomised trials.\n\nThe pathophysiology is not fully understood, but mechanical compression with raised carpal tunnel pressure is the most likely mechanism, with ischaemia and demyelination also proposed as contributors [r3]. Work-related causation is contested. High hand force, repetitive work and vibration show consistent associations in a systematic review [r4], while evidence that computer work causes CTS is insufficient [r5]. Management follows a stepped pathway: education, activity modification and night splinting for milder symptoms, corticosteroid injection for short-term relief, and surgical release when symptoms persist or the nerve is failing [r8,r10,r11].",

  epidemiology: {
    text: "CTS is the most common entrapment neuropathy; ulnar neuropathy at the elbow is the second most common [r2]. Population prevalence and incidence figures were not available in the sources retrieved for this page, so none are quoted. The people recruited into trials give a picture of who presents for treatment: in the 14 randomised trials in the Cochrane review of surgery versus non-surgical care, 84% of the 1231 participants were women and mean age ranged from 32 to 53 years [r8]. In 29 splinting trials of 1937 adults, mean age ranged from 42 to 60 years and mean symptom duration from seven weeks to five years [r9].\n\nOccupational links exist but are not uniform across jobs and exposures. A systematic review found the highest risk of CTS in meat- and fish-processing work, forestry work with chainsaws and electronic assembly work (odds ratios 76.5, 21.3 and 11.4), and consistent indications of an association with hand-arm vibration, prolonged work with a flexed or extended wrist, high hand force and high repetitiveness [r4]. It found no association with psychosocial work factors and contradictory findings for computer work [r4]. A separate systematic review of eight studies concluded that there is insufficient epidemiological evidence that computer work causes CTS, although carpal tunnel pressure rose to potentially harmful levels during actual mouse use in one study [r5].",
    riskFactors: {
      intrinsic: [
        "Female sex: 84% of participants in the surgical-versus-non-surgical trials were women [r8]",
        "Middle age: mean ages in trials were about 32–60 years [r8,r9]",
        "Systemic conditions commonly associated with CTS (diabetes, hypothyroidism, inflammatory arthritis, pregnancy, obesity); these associations are recognised clinically but were not quantified in the sources retrieved here",
        "Wrist fracture or other trauma that reduces tunnel volume or causes swelling (see red flags for acute CTS)"
      ],
      extrinsic: [
        "Hand-arm vibration, high hand force (average requirement above 4 kg) and high repetitiveness [r4]",
        "Prolonged work with a flexed or extended wrist [r4]",
        "Meat- and fish-processing, chainsaw forestry and electronic assembly work have the highest reported odds ratios [r4]",
        "Computer keyboard and mouse use: association unproven (insufficient evidence) [r5]"
      ]
    }
  },

  mechanism: {
    summary: "CTS has no single injury moment. Carpal tunnel pressure rises when the tunnel contents (nerve, flexor tendons and their synovial lining) outgrow the space available or when sustained wrist postures and loading increase the pressure on them. The median nerve is then compressed against the tough flexor retinaculum, which forms the roof of the tunnel (clinical anatomy). Elevated pressure, ischaemia, mechanical trauma, demyelination and tenosynovial change are all proposed contributors, with mechanical factors considered most likely [r3].",
    sequence: [
      "The wrist is held in sustained flexion or extension, or the hand grips forcefully and repeatedly (or is exposed to vibration), which is thought to load the flexor tendons within the carpal tunnel (these exposures are associated with CTS [r4]).",
      "Tunnel pressure rises. In one study, pressure during real mouse use rose to levels considered potentially harmful, although pressures in typical computer-user postures were below those levels [r5].",
      "The median nerve, the softest structure in the tunnel, is squeezed between the tendons and the flexor retinaculum (clinical anatomy).",
      "Nerve blood flow falls (ischaemia) [r3]. Symptoms typically appear first at night or with sustained wrist postures and ease when the hand is shaken or the wrist is moved (clinical presentation).",
      "With continued compression, myelin is damaged (demyelination) and conduction slows, which is detectable on nerve conduction studies [r3].",
      "In prolonged severe compression, axons can be lost: sensation becomes constant, thumb abduction weakens and the thenar muscles waste.",
      "Release of the retinaculum (surgery) or offloading of the tunnel (splint, injection, activity change) lowers pressure and allows the nerve to recover, but nerve recovery is slower when axonal loss is present."
    ],
    variants: [
      { name: "Occupational and repetitive-use pattern", description: "Forceful, repetitive and vibratory hand work shows consistent associations with CTS, but causation in an individual remains difficult to prove [r4]." },
      { name: "Computer and keyboard use", description: "Epidemiological evidence that computer work causes CTS is insufficient; do not assume desk work is the cause without ruling out other contributors [r5]." },
      { name: "Systemic or fluid-retention pattern", description: "Pregnancy, diabetes, thyroid disease and inflammatory arthritis are commonly associated with CTS, often bilateral, and tend to need medical review as well as local management (clinical association; not quantified in the sources retrieved)." },
      { name: "Acute traumatic CTS", description: "After distal radius fracture or wrist dislocation, swelling, haematoma or displaced bone can raise tunnel pressure rapidly. This is a surgical emergency and is covered under red flags." }
    ]
  },

  anatomy: {
    text: "The carpal tunnel is a fibro-osseous passage on the palmar side of the wrist. Its floor and sides are formed by the arched carpal bones, and its roof is the flexor retinaculum (transverse carpal ligament). It carries the digital flexor tendons and the median nerve, which lies directly under the retinaculum. The median nerve gives sensation to the palmar thumb, index, middle and radial half of the ring finger, and its recurrent motor branch supplies the thenar muscles. The palmar cutaneous branch leaves the nerve before the tunnel, so thenar-eminence sensation is typically spared in CTS and helps separate CTS from more proximal median nerve lesions (clinical anatomy).",
    structures: [
      { name: "Median nerve", role: "Sensory to the palmar thumb, index, middle and half of the ring finger; motor to the thenar muscles via the recurrent branch" },
      { name: "Flexor retinaculum (transverse carpal ligament)", role: "Forms the roof of the tunnel and holds the flexor tendons against the carpus. It is the structure divided in carpal tunnel release" },
      { name: "Digital flexor tendons and synovial sheaths", role: "Flex the fingers; their synovial lining shares the tunnel with the nerve and can thicken or swell" },
      { name: "Carpal bones (tunnel floor and walls)", role: "Rigid arch that makes the tunnel a fixed-volume space, so small volume changes alter pressure" },
      { name: "Thenar muscles", role: "Abductor pollicis brevis, opponens pollicis and part of flexor pollicis brevis produce thumb abduction and opposition; they weaken and waste when the motor fibres fail" },
      { name: "Palmar cutaneous branch of the median nerve", role: "Arises proximal to the tunnel and supplies the thenar eminence skin, so that area is normally spared in CTS" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The median nerve is injured by compression within a space that cannot expand. The sources describe several contributing processes: elevated carpal tunnel pressure, ischaemia, mechanical trauma, ectopic impulse generation, demyelination, tenosynovial change and involvement of both small and large fibres, with mechanical aspects considered the most likely cause [r3]. Early on the changes are reversible, so symptoms come and go and settle when the pressure is relieved.\n\nIf compression persists, the myelin sheath is damaged and conduction through the wrist slows, which is why nerve conduction studies comparing the median segment across the wrist with another nerve segment are the most sensitive and accurate neurophysiological tests [r3]. In long-standing severe compression, axons can degenerate. Axonal loss recovers more slowly and less completely, which is the rationale for earlier surgery when there is constant numbness, thenar weakness or wasting. The randomised trial of surgery versus non-surgical care specifically studied people without denervation, so its results do not apply to people with established axonal loss [r11].",
    structures: [
      { name: "Median nerve", effect: "Intraneural oedema, ischaemia and focal demyelination at the tunnel inlet; in severe long-standing cases, axonal loss [r3]" },
      { name: "Flexor retinaculum", effect: "Fixed roof of the tunnel. It does not stretch, so any increase in contents raises pressure; division of the ligament decompresses the tunnel (clinical anatomy)" },
      { name: "Flexor tendons and tenosynovium", effect: "Tenosynovial thickening or swelling can reduce space for the nerve; tendonitis is listed among proposed contributors [r3]" },
      { name: "Thenar muscles", effect: "Weakness and wasting of abductor pollicis brevis and opponens pollicis when motor fibres are affected (clinical anatomy)" },
      { name: "Skin and sensory receptors", effect: "Reduced sensation, and objective tests such as two-point discrimination and monofilaments are subjective and less sensitive than nerve conduction studies [r3]" }
    ],
    muscles: [
      { name: "Abductor pollicis brevis and opponens pollicis", effect: "Weakness of thumb abduction and opposition, then wasting if axons are lost (clinical anatomy)." },
      { name: "Flexor tendon-driven grip muscles", effect: "Grip is reduced by pain, paraesthesia and loss of dexterity. Patients drop objects and avoid fine tasks, which leads to disuse (clinical observation)." },
      { name: "Forearm and shoulder girdle muscles", effect: "Compensatory guarding of the arm and neck can accompany long-standing symptoms; examine the cervical spine and proximal arm for contributors (clinical observation)." }
    ],
    cellular: [
      { phase: "Compression and venous congestion", timing: "Intermittent, during sustained postures or night", description: "Raised tunnel pressure compresses the nerve. Venous congestion and intraneural oedema then reduce its blood flow (standard nerve-compression biology). Elevated carpal tunnel pressure and ischaemia are the proposed drivers [r3]." },
      { phase: "Ischaemia", timing: "Repeated episodes over weeks", description: "Ischaemia and involvement of both small and large fibres produce intermittent paraesthesia that eases when pressure is relieved [r3]." },
      { phase: "Demyelination", timing: "Weeks to months of persistent compression", description: "Focal myelin damage slows conduction through the wrist, detectable as prolonged latencies on nerve conduction studies [r3]." },
      { phase: "Axonal injury and Wallerian degeneration", timing: "Months to years in severe cases", description: "Axons are lost distal to the lesion, producing constant numbness, weakness and thenar wasting (basic nerve biology)." },
      { phase: "Regeneration after decompression", timing: "Months", description: "Axons regrow from the site of injury at a slow rate. Recovery is better in nerves with demyelination alone than in those with axonal loss (basic nerve biology; the rate is not quoted here)." }
    ],
    systems: [
      { system: "Nervous system", effect: "Ectopic impulse generation and involvement of small and large fibres explain the mix of pain, paraesthesia and numbness [r3]. Central sensitisation may maintain symptoms in long-standing cases (plausible, not established in the sources retrieved)." },
      { system: "Vascular", effect: "Ischaemia of the nerve is one of the proposed mechanisms [r3]; venous congestion in the tunnel is the usual explanation for how pressure reduces nerve blood flow." },
      { system: "Musculoskeletal chain", effect: "Cervical spine, thoracic outlet and elbow can contribute to arm symptoms (double-crush concept). Screen the neck and proximal nerve path for competing causes." },
      { system: "Endocrine and metabolic", effect: "Diabetes, thyroid disease and pregnancy are commonly associated with CTS. Ask about them, because treating the underlying condition may change the management plan (clinical association)." },
      { system: "Psychosocial and work", effect: "Prognostic factors for return to work after surgery include lower recovery expectations, worse mental health, high job strain, workers' compensation status and attorney involvement [r15]." }
    ]
  },

  grading: {
    system: "Practical severity grouping (clinical convention, not a validated cut-off set)",
    grades: [
      { grade: "Mild", description: "Intermittent night-time or activity-related paraesthesia, normal sensation and strength between episodes. Nerve conduction studies are normal or show mild slowing.", prognosis: "Often managed with education, activity modification and a night splint, then reviewed [r9]" },
      { grade: "Moderate", description: "Frequent or persistent symptoms, reduced dexterity, objective sensory change in the median distribution. Slowed conduction is usual.", prognosis: "Splint, injection or surgery can be considered; injection benefit is short term [r10]; surgery reduces later surgery referral compared with splinting [r8]" },
      { grade: "Severe", description: "Constant numbness, thenar weakness or wasting, absent sensation, or a denervation pattern on electrodiagnostic testing.", prognosis: "Early surgical referral is usual. The key trial excluded people with denervation, so its findings do not apply to this group [r11]" }
    ]
  },

  timeframes: {
    summary: "CTS has no fixed healing timeline: it follows nerve compression biology, and it responds to load management and offloading. The phases below are illustrative of nerve biology and are not drawn from a single cited source. Treatment effects from trials are reported at about 1 month for injection [r10] and at more than 3 months for surgery versus splinting [r8].",
    healing: [
      { phase: "Reversible compression with intermittent symptoms", startDay: 0, endDay: 90, description: "Venous congestion and ischaemia produce night and activity-related symptoms that settle when pressure is relieved [r3]" },
      { phase: "Persistent compression with demyelination", startDay: 60, endDay: 365, description: "Focal myelin damage and slowed conduction; symptoms become more frequent and function declines [r3]" },
      { phase: "Axonal loss in severe long-standing compression", startDay: 270, endDay: 1095, description: "Constant numbness and thenar weakness; slower and less complete recovery (illustrative, basic nerve biology)" },
      { phase: "Recovery after offloading or release", startDay: 0, endDay: 365, description: "Night symptoms often settle first, with sensation and strength recovering over months (clinical experience; varies widely)" }
    ],
    milestones: [
      { label: "Review response to night splint and activity change", day: 42, note: "A 6-week trial is a common clinical convention; splinting evidence is low certainty [r9]" },
      { label: "Injection effect expected", day: 28, note: "Short-term benefit at one month or less was shown against placebo; relief beyond one month was not demonstrated [r10]" },
      { label: "Decision point for surgery", day: 90, note: "Cochrane trials compare surgery with non-surgical care at more than 3 months [r8]" },
      { label: "Return to light hand use after release", day: 14, note: "Typical surgeon-directed convention; follow the operating surgeon's protocol" },
      { label: "Return to full manual work after release", day: 56, note: "Varies with job demands; workers' compensation status and recovery expectations influence return to work [r15]" }
    ],
    returnToSport: "Not sport-specific; return to work and activity is criteria-based. Light use is usually allowed within days to weeks after release, and full manual duties commonly take about 4–8 weeks, depending on the job and the surgeon's protocol (a common clinical convention). Recovery of grip and sensation can take months."
  },

  clinicalPresentation: {
    symptoms: [
      "Numbness, tingling or burning in the thumb, index, middle and radial ring finger",
      "Night-time waking with a painful, numb hand that eases when the hand is shaken or the wrist moved",
      "Symptoms provoked by sustained gripping, driving, phone use or other prolonged wrist postures",
      "Clumsiness and dropping objects; difficulty with buttons or fine tasks",
      "Pain in the wrist or forearm, sometimes radiating up the arm, in many people"
    ],
    signs: [
      "Reduced light-touch or pinprick sensation in the median distribution, often sparing the thenar eminence",
      "Positive provocation: Phalen test, Tinel sign or carpal compression test (individually unreliable [r6])",
      "Thumb abduction weakness (abductor pollicis brevis) in more advanced cases",
      "Thenar wasting in severe, long-standing compression",
      "Normal neck range and normal reflexes if CTS is the sole problem"
    ]
  },

  assessment: {
    subjective: [
      "Distribution of symptoms (use a hand diagram), relation to night, sustained postures and work or hobby tasks",
      "Onset, duration, one or both hands, and whether symptoms are progressing or constant",
      "Previous wrist fracture or trauma, ongoing swelling, and for acute onset after trauma, how quickly the symptoms developed",
      "Medical history: diabetes, thyroid disease, inflammatory arthritis, pregnancy, renal disease, amyloid",
      "Occupational and hobby exposure to force, repetition, vibration and sustained wrist postures",
      "Neck, shoulder and elbow symptoms that suggest a proximal or double-crush contribution",
      "Boston Carpal Tunnel Questionnaire at baseline to track change [r7]"
    ],
    observation: ["Thenar wasting (compare both hands)", "Skin changes, swelling, scars or deformity from previous fracture", "Posture of the wrist and neck during tasks such as typing or tool use"],
    palpation: ["Tenderness over the tunnel and proximal median nerve", "Swelling or mass in the palm or wrist crease", "Thenar bulk and temperature"],
    rangeOfMotion: ["Active wrist flexion and extension, comparing sides (note symptom provocation at end range)", "Thumb abduction and opposition range", "Cervical and shoulder screen to exclude a proximal cause"],
    strength: ["Thumb abduction against resistance (abductor pollicis brevis)", "Opposition and pinch strength", "Grip dynamometry compared with the other side and norms"],
    neuro: [
      "Light-touch and pinprick sensation in the median, ulnar and radial distributions; check for thenar sparing",
      "Two-point discrimination or monofilament testing (more subjective and less sensitive than nerve conduction studies [r3])",
      "Reflexes and upper-limb neurological screen for cervical radiculopathy or myelopathy",
      "Median nerve neurodynamic testing as a provocation and mobility measure (no accuracy figures quoted)"
    ],
    functional: ["Observe typing, tool use or grip tasks", "Timed functional tasks (button, pick up small objects) or patient-specific functional scale", "Night-time sleep disturbance rating"],
    specialTests: [
      { name: "Phalen test", purpose: "Provoke median nerve symptoms with wrist flexion", procedure: "The patient holds the wrists in full flexion, backs of the hands together, for up to 60 seconds (a common time convention).", positive: "Reproduction of tingling or numbness in the median distribution.", sensitivity: "0.57 (95% CI 0.44–0.68; pooled, 7 studies, 604 patients)", specificity: "0.67 (95% CI 0.52–0.79)", refs: ["r6"] },
      { name: "Tinel sign", purpose: "Detect an irritable median nerve at the carpal tunnel", procedure: "Tap lightly over the median nerve at the wrist crease, from proximal to distal.", positive: "Tingling in the median nerve distribution.", sensitivity: "0.45 (95% CI 0.34–0.57; pooled, 7 studies, 748 patients)", specificity: "0.78 (95% CI 0.60–0.89)", refs: ["r6"] },
      { name: "Carpal compression test (Durkan)", purpose: "Provoke symptoms by direct pressure over the tunnel", procedure: "Apply firm thumb pressure over the carpal tunnel for about 30 seconds (common convention).", positive: "Reproduction of median-distribution symptoms.", refs: [] },
      { name: "Hand diagram and sensorimotor testing", purpose: "Pattern recognition for median-distribution symptoms plus objective sensory and motor loss", procedure: "Patient shades the symptom area on a hand diagram; examine sensation by dermatome and the strength of thumb abduction.", positive: "Symptoms in the palmar thumb and first three fingers with thenar sparing, plus sensory or motor change. The meta-analysis authors recommend combining provocative tests with sensorimotor tests, hand diagrams and questionnaires rather than relying on one test [r6].", refs: ["r6"] }
    ],
    clinicalRules: [
      { name: "Combine findings rather than rely on a single test", description: "In a meta-analysis of 31 studies of 12 provocative maneuvers, no single test was reliable enough. The authors advised combining provocative tests with sensorimotor tests, hand diagrams and diagnostic questionnaires [r6]." }
    ],
    outcomeMeasures: [
      { name: "Boston Carpal Tunnel Questionnaire (BCTQ): Symptom Severity and Functional Status scales", use: "Condition-specific, reproducible and responsive to change; scored 1 (best) to 5 (worst) [r7]. Cochrane reviews use MCIDs of 1 point for symptoms and 0.7 for function [r8]." },
      { name: "QuickDASH or PRWE", use: "Region-specific upper-limb function; track change across rehabilitation (no cut-offs quoted)" },
      { name: "Grip and pinch dynamometry", use: "Objective strength, compared with the other side" },
      { name: "Night-waking and pain numeric rating", use: "Simple tracking of the patient's priority symptoms" }
    ],
    imaging: [
      { modality: "Nerve conduction studies (with EMG when indicated)", indication: "Confirm the diagnosis when doubt exists, plan surgery, assess severity or look for other neuropathy", findings: "Slowed median sensory or motor conduction across the wrist compared with another nerve segment; this comparison is the most sensitive and accurate neurophysiological approach [r3]. Denervation changes on EMG suggest axonal loss." },
      { modality: "Ultrasound", indication: "Adjunct to visualise the nerve and exclude a mass or anatomical variant", findings: "Median nerve enlargement at the tunnel inlet (no accuracy figures quoted here)" },
      { modality: "Radiographs", indication: "Previous trauma, arthritis or suspected fracture", findings: "Malunited distal radius, carpal arthritis or other bony causes of reduced tunnel space" }
    ]
  },

  differentials: [
    { name: "Cervical radiculopathy (C6–C7)", id: "cervical-radiculopathy", distinguishing: "Neck pain, symptoms provoked by neck movement (Spurling), dermatomal pattern including the dorsal hand or forearm, reflex change." },
    { name: "Thoracic outlet syndrome", id: "thoracic-outlet-syndrome", distinguishing: "Whole-arm symptoms, ulnar side more affected, provoked by overhead positions and reproduced by neurovascular provocation." },
    { name: "Cubital tunnel syndrome", id: "cubital-tunnel-syndrome", distinguishing: "Ring and little finger numbness, elbow flexion provocation, positive Tinel at the cubital tunnel." },
    { name: "Ulnar tunnel (Guyon's canal) syndrome", id: "ulnar-tunnel-syndrome", distinguishing: "Ulnar-distribution sensory or motor loss at the wrist, often after cycling or direct pressure." },
    { name: "De Quervain's tenosynovitis", id: "de-quervain-tenosynovitis", distinguishing: "Radial wrist pain at the first dorsal compartment, positive Finkelstein, no night paraesthesia in the median distribution." },
    { name: "Pronator teres syndrome or proximal median neuropathy", distinguishing: "Forearm pain, symptoms in the palm (palmar cutaneous branch involved) and provocation by resisted pronation; thenar sensation is not spared." },
    { name: "Peripheral polyneuropathy (e.g. diabetic)", distinguishing: "Symmetrical, glove-distribution sensory loss, often in the feet as well; investigate systemically." },
    { name: "Thumb carpometacarpal osteoarthritis", distinguishing: "Pain at the thumb base with grind test and loss of key pinch; no night-time median paraesthesia unless coexisting CTS." }
  ],
  redFlags: [
    "Acute onset numbness and pain after a distal radius fracture, wrist dislocation or crush injury: suspect acute carpal tunnel syndrome. Raise the arm to about heart level only, loosen any tight dressing or cast (clinical convention), and arrange same-day emergency surgical review for decompression.",
    "Severe or increasing pain out of proportion, pain on passive finger stretch, tense swelling or pallor in the forearm or hand: suspect compartment syndrome or vascular compromise. Refer to emergency immediately.",
    "Constant numbness, thenar wasting or progressive thumb weakness: nerve damage is established. Refer urgently to hand surgery for nerve conduction studies and consideration of release.",
    "Hot, red, swollen palm or finger with fever, or a wound near the wrist: suspect infection such as flexor tenosynovitis. Refer to emergency.",
    "Symptoms in both arms with leg involvement, gait change or hyperreflexia: suspect cervical myelopathy. Refer urgently for imaging.",
    "Bilateral symptoms with systemic features (weight change, fatigue, polyneuropathy, new inflammatory joint pain): arrange medical review for diabetes, thyroid disease, amyloid or inflammatory arthritis."
  ],

  management: {
    principles: "Decisions are shared between the patient and clinician and follow severity, symptom pattern, work and preference. For mild to moderate symptoms, start with education, activity modification and a neutral night splint, add a corticosteroid injection if symptoms are limiting, and move to carpal tunnel release when symptoms persist, are severe, or there is sensory loss or weakness. Cochrane reviews rate much of the non-surgical evidence as low or very-low certainty [r9,r12], and say that patients with severe symptoms, a strong preference for improvement and reluctance to continue non-surgical care may choose surgery, whereas people with tolerable symptoms who want to avoid surgical morbidity can start non-surgically [r8,r9]. A physical therapy guideline for CTS exists [r1] but its grades were not retrievable, so no treatment is labelled here with a guideline recommendation strength.",
    medical: [
      { name: "Carpal tunnel release (surgery)", description: "Division of the flexor retinaculum (open or endoscopic) to decompress the median nerve. Compared with splinting at more than 3 months, surgery probably gives a higher rate of clinical improvement (RR 2.10, 95% CI 1.04–4.24; moderate certainty) but probably does not give a clinically important improvement in BCTQ symptoms or function; it probably reduces further surgery (44% of the splinting group were referred to surgery versus none repeating surgery in the surgery group) [r8]. Against corticosteroid injection at more than 3 months, the difference in clinical improvement is uncertain [r8]. A 12-month trial found a statistically significant advantage for surgery in function and symptoms that the authors called modest in clinical terms [r11].", evidence: "moderate", recommendation: "consider", refs: ["r8", "r11"] },
      { name: "Local corticosteroid injection", description: "Injected into or near the carpal tunnel by a doctor. In two high-quality trials (141 participants), clinical improvement at one month or less was greater than with placebo injection (RR 2.58, 95% CI 1.72–3.87). Significant relief beyond one month has not been demonstrated, local injection was better than oral steroid for up to 3 months, and two injections did not add benefit over one [r10]. In one study, 12 of 83 participants (15%) needed surgery after injection [r8].", evidence: "moderate", recommendation: "consider", refs: ["r10", "r8"] },
      { name: "Oral corticosteroid", description: "A short oral course. In the Cochrane injection review, local injection gave more improvement than oral steroid at up to 3 months [r10]. Systemic side effects limit routine use (clinical convention). The abstract reports no comparison against placebo.", evidence: "very-limited", recommendation: "consider", refs: ["r10"] },
      { name: "Treatment of associated conditions", description: "Optimise diabetes and thyroid disease, and review inflammatory arthritis and pregnancy-related causes. Symptoms of pregnancy-related CTS may settle after delivery (clinical experience).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
    ],
    physio: [
      { name: "Education, pacing and activity modification", description: "Explain the condition and its good outlook with treatment, identify aggravating postures and tasks, adjust workstation and tool use, and plan micro-breaks. Because work-related causation evidence is mixed, focus on symptom triggers rather than assuming a work cause [r4,r5].", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Neutral wrist night splint", description: "A neutral-position splint worn at night (and for aggravating tasks) as a low-cost, low-risk trial. Against no active treatment, splinting may give little or no symptom benefit in the short term (BCTQ symptom scale 0.37 points better, 95% CI 0.82 better to 0.08 worse; low certainty). One study (80 participants) suggested night-time splinting may raise the chance of overall improvement (RR 3.86, 95% CI 2.29–6.51; low certainty). Adverse effects were transient [r9].", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Median nerve and tendon gliding exercises", description: "Gentle sliding exercises for the median nerve and the finger flexor tendons, performed without provoking symptoms. The Cochrane review found limited and very-low-quality evidence for diverse exercise and mobilisation interventions, so the decision should rest on clinician expertise and patient preference [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Manual therapy and carpal bone mobilisation", description: "Soft-tissue and carpal mobilisation as an adjunct. The evidence is limited and of very low quality, with small trials at high risk of bias [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Graded strengthening and return-to-task program", description: "After symptoms settle or after surgery, rebuild grip and wrist capacity and return to tasks gradually (see rehab stages). There is no trial evidence quoted here for a specific strengthening protocol.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Low-level laser therapy", description: "Cochrane review of 22 trials (1153 participants) found very-low-quality evidence and no data to support any clinical effect over placebo [r13].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r13"] },
      { name: "Therapeutic ultrasound", description: "Cochrane review of 11 studies (414 participants) found only poor-quality evidence from very limited data, and no support for greater benefit than other non-surgical treatments [r14]. Prefer interventions with better support.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r14"] }
    ],
    education: [
      "Carpal tunnel syndrome is a squeezed nerve at the wrist. Early symptoms are usually reversible with treatment, but long-standing severe compression can cause permanent numbness and weakness.",
      "Night splints and activity changes are low-risk to try. Injections often help for weeks, not months, and surgery is an option when symptoms persist or the nerve is failing.",
      "Shake or change the position of the hand when it goes numb, avoid sustained wrist bending and break up repetitive tasks, but be aware that work is only one of several possible contributors.",
      "Tell your clinician urgently if you develop constant numbness or weakness of the thumb. If numbness or severe pain develops after a wrist injury, or while in a cast or tight bandage, get same-day emergency medical review.",
      "Surgery reduces the chance of needing further surgery compared with splinting alone, though the average difference over non-surgical care is modest, and the Cochrane review judged the efficacy of surgery unclear [r8,r11]."
    ]
  },

  rehab: {
    overview: "Rehabilitation is symptom- and capacity-based. Stage 1 offloads the nerve and settles night symptoms; stage 2 restores mobility and nerve sliding; stage 3 rebuilds strength; stage 4 returns the person to full work and recreational tasks with load management. The stages apply to non-surgical care and, with the precautions listed, after carpal tunnel release (follow the surgeon's protocol). Exercise evidence is limited and of very low quality [r12], so dosages below are common clinical conventions, and the program is adjusted to symptom irritability rather than to time alone.",
    stages: [
      {
        name: "Settle symptoms & offload the nerve",
        timeframe: "Weeks 0–4 (and first 2 weeks after release)",
        goals: ["Reduce night waking and tingling", "Learn symptom triggers and pacing", "Keep finger and wrist moving", "Establish baseline BCTQ [r7]"],
        precautions: ["Do not provoke more than mild, short-lived tingling during exercises", "After release, protect the wound and follow the surgeon's lifting and scar rules", "Refer urgently if numbness becomes constant or weakness appears"],
        exercises: [
          { name: "Neutral wrist night splint", dosage: "Every night for a 6-week trial (common clinical convention); also during aggravating tasks if helpful", cues: "Wrist in neutral, fingers free" },
          { name: "Median nerve glide (slider)", dosage: "3 × 10 slow repetitions, twice daily", cues: "Move gently; stop if tingling lasts longer than a few minutes", figure: { pose: "ex-median-nerve-glide", view: "lateral" } },
          { name: "Tendon gliding series", dosage: "Five hand positions × 10 repetitions, 3–5 times daily", cues: "Straight, hook, full fist, table-top and straight fist" },
          { name: "Gentle active wrist flexion and extension", dosage: "2 × 15, no load, 2–3 times daily", cues: "Move through a comfortable range", figure: { pose: "ex-wrist-extension", view: "lateral", props: ["chair"] } },
          { name: "Activity pacing and micro-breaks", dosage: "Change wrist and hand posture every 20–30 minutes during sustained tasks", cues: "Keep the wrist near neutral and loosen the grip" }
        ],
        progressionCriteria: ["Night waking reduced", "BCTQ symptom score falling", "Tolerates daily range-of-motion exercise with only mild, short-lived symptoms", "No progressive motor loss or constant numbness"]
      },
      {
        name: "Restore mobility & nerve sliding",
        timeframe: "Weeks 2–8",
        goals: ["Full wrist and finger range", "Improve nerve sliding without provoking symptoms", "Restore thumb abduction and opposition", "Optimise keyboard and tool workstation"],
        precautions: ["Avoid sustained end-range wrist flexion or extension", "Introduce nerve tension (tensioner) work only if irritability is low"],
        exercises: [
          { name: "Median nerve slider progressing to gentle tensioner", dosage: "3 × 10, once daily, progressed by range", cues: "Slide the nerve; do not stretch it into numbness", figure: { pose: "ex-median-nerve-glide", view: "lateral" } },
          { name: "Wrist flexor and extensor stretches (elbow straight)", dosage: "3 × 20–30 s, daily", cues: "Mild stretch only; no tingling", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["chair"] } },
          { name: "Thumb abduction and opposition (putty or band)", dosage: "3 × 10, daily", cues: "Lift the thumb away from the palm; make firm pinch to each fingertip" },
          { name: "Light grip squeezes", dosage: "2 × 10 with a soft ball, 3–5 s holds", cues: "Gentle effort; wrist neutral", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Keyboard and mouse set-up review", dosage: "One session, then review", cues: "Keep the forearm supported and the wrist close to neutral", figure: { pose: "typing", view: "lateral", props: ["keyboard", "desk"] } }
        ],
        progressionCriteria: ["Symptoms mild with usual daily activity", "Full, comfortable wrist range", "Night symptoms rarely wake the patient", "Thumb abduction and opposition at least equal to the other side or pre-injury"]
      },
      {
        name: "Strength & capacity",
        timeframe: "Weeks 6–12",
        goals: ["Restore grip and pinch strength", "Build forearm endurance for work tasks", "Tolerate loaded wrist extension in weight-bearing positions", "Reduce reliance on the splint"],
        precautions: ["Progress load only if symptoms do not increase for the next 24 hours", "After release, delay heavy gripping and weight-bearing through the palm until scar tenderness settles and the surgeon allows it"],
        exercises: [
          { name: "Wrist extension with dumbbell (forearm supported)", dosage: "3 × 10–15, light load, 3 times weekly", cues: "Slow lowering; keep the elbow supported", figure: { pose: "ex-wrist-extension", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Wrist flexion with dumbbell (forearm supported)", dosage: "3 × 10–15, light load, 3 times weekly", cues: "Control the movement and avoid end-range flexion", figure: { pose: "ex-wrist-flexion", view: "lateral", props: ["dumbbell", "chair"] } },
          { name: "Grip strengthening (putty, gripper or towel wring)", dosage: "3 × 8–10 with 5 s holds, 3 times weekly", cues: "Squeeze firmly while keeping the wrist in neutral", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Incline or wall push-up (wrist loading progression)", dosage: "3 × 8–12 on an incline, progressing to floor if tolerated", cues: "Wrists under shoulders; stop if tingling builds", figure: { pose: "ex-press-up", view: "lateral", props: ["bench"] } },
          { name: "Farmer carry (grip endurance)", dosage: "3 × 20–30 m, building load", cues: "Tall posture; hold neutral wrists", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Grip strength approaching the other side (a common target is at least 80–90%)", "No increase in tingling after loading sessions", "BCTQ symptom and function scores clearly improved from baseline [r7]", "Tolerates sustained grip tasks for the required work time"]
      },
      {
        name: "Return to full work & activity",
        timeframe: "Weeks 10+",
        goals: ["Return to usual work and recreation", "Learn long-term load management", "Know early warning signs of recurrence", "Taper formal support"],
        precautions: ["Avoid sudden jumps in hand-intensive hours", "Re-refer if numbness becomes constant or weakness develops"],
        exercises: [
          { name: "Simulated work tasks (tool use, assembly, keyboard sets)", dosage: "Graded exposure: start at 50% of usual duration and add about 10–20% per week (common convention)", cues: "Alternate tasks and take planned micro-breaks", figure: { pose: "grip-tool", view: "lateral", props: ["hammer"] } },
          { name: "Keyboard and mouse tolerance build", dosage: "Begin with 20–30 minutes blocks, progressing as symptoms allow", cues: "Forearms supported, wrists near neutral", figure: { pose: "typing", view: "lateral", props: ["keyboard", "desk"] } },
          { name: "Heavy grip and wrist strength maintenance", dosage: "2 times weekly, 3 × 6–10", cues: "Keep sessions symptom-guided" },
          { name: "Vibration and tool-handle strategies", dosage: "Task-specific", cues: "Use padded handles, reduce force, and schedule recovery between vibration exposures" }
        ],
        progressionCriteria: ["Full usual duties completed without a flare", "BCTQ scores stable near the best achieved [r7]", "Patient understands pacing and warning signs", "Return-to-work plan agreed with employer where needed"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Night-time symptoms absent or rare, and no constant numbness",
      "Grip and pinch strength at about 80–90% of the other side or the person's pre-injury level (a common convention)",
      "Sensation and thumb abduction recovering or stable on repeat examination",
      "Tolerates a full day of usual hand tasks without a symptom flare",
      "Scar tender-free and wound healed if surgery was performed",
      "BCTQ scores improved and stable, with the patient satisfied with function [r7]"
    ],
    tests: ["Boston Carpal Tunnel Questionnaire", "Grip and pinch dynamometry", "Semmes-Weinstein or two-point discrimination if sensory change persists", "Observed work-simulation task"]
  },
  prognosis: "Prognosis varies with severity and duration. Against no active treatment, splinting may give little short-term benefit and longer-term effects are uncertain [r9]. Injection gives relief in the short term, but relief beyond one month was not demonstrated in the Cochrane review [r10]. Compared with splinting at more than 3 months, surgery probably gives a higher rate of improvement and reduces later surgery: in the pooled studies, 44% of the splinting group were referred to surgery versus none needing repeat surgery in the surgery group, although symptom and function differences on the BCTQ were below the minimal clinically important difference [r8]. In one trial, surgery had a modest 12-month advantage over multimodal non-surgical care, and no clinically important adverse events or surgical complications were reported [r11]. After surgery, factors linked with slower or poorer return to work include older age, greater upper-extremity limitation, more than two musculoskeletal pain sites, lower recovery expectations, worse mental health, high job strain, workers' compensation status, attorney involvement and a longer wait for surgery [r15].",
  prevention: [
    "Reduce sustained end-range wrist postures and break up repetitive or forceful hand tasks (associations with high hand force, repetitiveness and vibration are consistent in a systematic review [r4]).",
    "Reduce hand-arm vibration exposure and use well-fitting, padded tool handles where vibration is part of the job [r4].",
    "Do not assume keyboard or mouse use causes CTS; evidence is insufficient, so focus on posture and breaks without over-attributing cause [r5].",
    "Manage associated medical conditions (diabetes, thyroid disease, inflammatory arthritis) and review fluid-retention causes such as pregnancy."
  ],
  clinicalPearls: [
    "No single provocative test rules CTS in or out: Tinel has higher specificity than sensitivity, and Phalen has only moderate values. Combine a hand diagram, sensory and motor testing and the pattern of night symptoms [r6].",
    "Thenar eminence sensation is normally spared in CTS because the palmar cutaneous branch arises before the tunnel; sensory loss over the thenar eminence points to a more proximal median lesion or another diagnosis.",
    "Nerve conduction studies are most useful when comparing median conduction across the wrist with another nerve segment; use them if the diagnosis is uncertain or surgery is planned [r3].",
    "Check the neck, thoracic outlet and elbow in every patient with arm paraesthesia, because a proximal contribution changes the plan.",
    "Be honest about work causation: forceful, repetitive and vibratory work is consistently associated, but the evidence for desk and computer work is inconclusive [r4,r5].",
    "After wrist fracture, ask about new numbness at every visit. Rapid-onset median symptoms need same-day escalation."
  ],
  related: ["de-quervain-tenosynovitis", "ulnar-tunnel-syndrome", "cubital-tunnel-syndrome", "cervical-radiculopathy", "thoracic-outlet-syndrome", "trigger-finger"],

  references: [
    { id: "r1", citation: "Erickson M, Lawrence M, Jansen CWS, et al. Hand pain and sensory deficits: carpal tunnel syndrome. J Orthop Sports Phys Ther. 2019;49(5):CPG1-CPG85.", pmid: "31039690", doi: "10.2519/jospt.2019.0301", type: "clinical-practice-guideline", year: 2019 },
    { id: "r2", citation: "Caliandro P, La Torre G, Padua R, et al. Treatment for ulnar neuropathy at the elbow. Cochrane Database Syst Rev. 2016;11(11):CD006839.", pmid: "27845501", doi: "10.1002/14651858.CD006839.pub4", type: "systematic-review", year: 2016 },
    { id: "r3", citation: "Werner RA, Andary M. Carpal tunnel syndrome: pathophysiology and clinical neurophysiology. Clin Neurophysiol. 2002;113(9):1373-81.", pmid: "12169318", doi: "10.1016/s1388-2457(02)00169-4", type: "narrative-review", year: 2002 },
    { id: "r4", citation: "van Rijn RM, Huisstede BMA, Koes BW, et al. Associations between work-related factors and the carpal tunnel syndrome: a systematic review. Scand J Work Environ Health. 2009;35(1):19-36.", pmid: "19277433", doi: "10.5271/sjweh.1306", type: "systematic-review", year: 2009 },
    { id: "r5", citation: "Thomsen JF, Gerr F, Atroshi I. Carpal tunnel syndrome and the use of computer mouse and keyboard: a systematic review. BMC Musculoskelet Disord. 2008;9:134.", pmid: "18838001", doi: "10.1186/1471-2474-9-134", type: "systematic-review", year: 2008 },
    { id: "r6", citation: "Dabbagh A, MacDermid JC, Yong J, et al. Diagnostic test accuracy of provocative maneuvers for the diagnosis of carpal tunnel syndrome: a systematic review and meta-analysis. Phys Ther. 2023;103(6):pzad029.", pmid: "37366626", doi: "10.1093/ptj/pzad029", type: "meta-analysis", year: 2023 },
    { id: "r7", citation: "Levine DW, Simmons BP, Koris MJ, et al. A self-administered questionnaire for the assessment of severity of symptoms and functional status in carpal tunnel syndrome. J Bone Joint Surg Am. 1993;75(11):1585-92.", pmid: "8245050", doi: "10.2106/00004623-199311000-00002", type: "cohort", year: 1993 },
    { id: "r8", citation: "Lusa V, Karjalainen TV, Pääkkönen M, et al. Surgical versus non-surgical treatment for carpal tunnel syndrome. Cochrane Database Syst Rev. 2024;1(1):CD001552.", pmid: "38189479", doi: "10.1002/14651858.CD001552.pub3", type: "systematic-review", year: 2024 },
    { id: "r9", citation: "Karjalainen TV, Lusa V, Page MJ, et al. Splinting for carpal tunnel syndrome. Cochrane Database Syst Rev. 2023;2(2):CD010003.", pmid: "36848651", doi: "10.1002/14651858.CD010003.pub2", type: "systematic-review", year: 2023 },
    { id: "r10", citation: "Marshall S, Tardif G, Ashworth N. Local corticosteroid injection for carpal tunnel syndrome. Cochrane Database Syst Rev. 2007;(2):CD001554.", pmid: "17443508", doi: "10.1002/14651858.CD001554.pub2", type: "systematic-review", year: 2007 },
    { id: "r11", citation: "Jarvik JG, Comstock BA, Kliot M, et al. Surgery versus non-surgical therapy for carpal tunnel syndrome: a randomised parallel-group trial. Lancet. 2009;374(9695):1074-81.", pmid: "19782873", doi: "10.1016/S0140-6736(09)61517-8", type: "rct", year: 2009 },
    { id: "r12", citation: "Page MJ, O'Connor D, Pitt V, et al. Exercise and mobilisation interventions for carpal tunnel syndrome. Cochrane Database Syst Rev. 2012;(6):CD009899.", pmid: "22696387", doi: "10.1002/14651858.CD009899", type: "systematic-review", year: 2012 },
    { id: "r13", citation: "Rankin IA, Sargeant H, Rehman H, et al. Low-level laser therapy for carpal tunnel syndrome. Cochrane Database Syst Rev. 2017;8(8):CD012765.", pmid: "35611937", doi: "10.1002/14651858.CD012765", type: "systematic-review", year: 2017 },
    { id: "r14", citation: "Page MJ, O'Connor D, Pitt V, et al. Therapeutic ultrasound for carpal tunnel syndrome. Cochrane Database Syst Rev. 2013;(3):CD009601.", pmid: "23543580", doi: "10.1002/14651858.CD009601.pub2", type: "systematic-review", year: 2013 },
    { id: "r15", citation: "Peters S, Johnston V, Hines S, et al. Prognostic factors for return-to-work following surgery for carpal tunnel syndrome: a systematic review. JBI Database System Rev Implement Rep. 2016;14(9):135-216.", pmid: "27755324", doi: "10.11124/JBISRIR-2016-003099", type: "systematic-review", year: 2016 }
  ],

  animation: {
    title: "How carpal tunnel syndrome develops",
    phases: [
      {
        type: "moi", label: "Sustained load", duration: 6, view: "lateral", environment: "office",
        actors: [{ id: "worker", kit: "worker" }],
        keyframes: [
          { t: 0, pose: "typing", root: { x: 0 } },
          { t: 2.0, pose: "typing", joints: { wristR: 30 } },
          { t: 3.6, pose: "typing", joints: { wristR: 45 } },
          { t: 5.4, pose: "typing", joints: { wristR: 50 } }
        ],
        props: [{ id: "kb", type: "keyboard" }, { id: "dk", type: "desk" }],
        forces: [
          { t: [2.4, 5.8], at: "wristR", dir: "down", label: "Sustained wrist extension and finger load" }
        ],
        highlights: [{ t: [2.2, 6], at: "wristR" }],
        captions: [
          { t: 0, text: "A keyboard worker types for hours with the wrist held in extension." },
          { t: 2.0, text: "Sustained wrist postures, force and repetition load the structures in the carpal tunnel." },
          { t: 3.6, text: "Pressure in the tunnel rises and the median nerve is squeezed under the retinaculum." },
          { t: 5.0, text: "Work links are mixed: force, repetition and vibration are supported; desk work is unproven." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "wristR",
        captions: [{ t: 0, text: "Zooming into the right wrist, palm side." }]
      },
      {
        type: "closeup", label: "Inside the wrist", duration: 10, scene: "wrist-hand",
        actions: [
          { t: 0, do: "highlight", target: "carpalTunnel" },
          { t: 0.3, do: "label", target: "carpalTunnel", text: "Carpal tunnel: rigid floor, ligament roof" },
          { t: 1.1, do: "label", target: "medianNerve", text: "Median nerve" },
          { t: 1.5, do: "label", target: "flexorRetinaculum", text: "Flexor retinaculum (roof)" },
          { t: 2.2, do: "swell", target: "flexorTendons", amount: 0.4 },
          { t: 2.4, do: "arrow", at: "carpalTunnelEntrance", dir: "posterior", label: "Pressure rises in the tunnel", size: "m" },
          { t: 2.6, do: "pressure", target: "carpalTunnel", amount: 0.7 },
          { t: 3.4, do: "compress", target: "medianNerve", at: 0.45 },
          { t: 3.8, do: "label", target: "medianNerve", text: "Nerve compressed under the retinaculum" },
          { t: 4.6, do: "irritate", target: "medianNerve" },
          { t: 5.4, do: "entrap", target: "medianNerve", at: 0.45 },
          { t: 6.4, do: "atrophy", target: "thenarMuscles", amount: 0.5 },
          { t: 6.8, do: "label", target: "thenarMuscles", text: "Thenar wasting in severe, long-standing cases" },
          { t: 7.8, do: "camera", at: "carpalTunnelEntrance", zoom: 1.6, dur: 1 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The tunnel has a bony floor and the flexor retinaculum as its roof." },
          { t: 1.5, text: "The median nerve lies just under the retinaculum, beside the flexor tendons." },
          { t: 2.4, text: "Tendon swelling or sustained postures raise the pressure in this fixed-volume space." },
          { t: 3.4, text: "The nerve is compressed, its blood flow falls and it becomes irritable." },
          { t: 5.4, text: "With persistent compression the nerve is constricted at the tunnel inlet." },
          { t: 6.4, text: "If motor fibres fail, the thenar muscles weaken and waste." },
          { t: 7.8, text: "Release of the retinaculum or offloading the tunnel lowers the pressure." }
        ]
      },
      {
        type: "micro", label: "Nerve response", duration: 10, tissue: "nerve",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "compression" }, { t: 2.6, stage: "ischaemia" }, { t: 4.0, stage: "demyelination" },
          { t: 5.4, stage: "axonal-injury" }, { t: 6.8, stage: "wallerian-degeneration" }, { t: 8.4, stage: "regeneration" }
        ],
        timeLabels: [{ t: 1.2, text: "Intermittent" }, { t: 4.0, text: "Weeks–months" }, { t: 6.8, text: "Severe, long-standing" }, { t: 8.4, text: "After decompression" }],
        captions: [
          { t: 0, text: "A healthy myelinated axon conducts signals quickly and has a good blood supply." },
          { t: 1.2, text: "Raised tunnel pressure compresses the nerve and impedes its blood flow." },
          { t: 2.6, text: "Ischaemia makes the nerve fire abnormally: tingling and numbness, worse at night." },
          { t: 4.0, text: "Persistent pressure damages the myelin, so conduction through the wrist slows." },
          { t: 5.4, text: "Severe compression injures the axons themselves." },
          { t: 6.8, text: "Axons distal to the lesion degenerate (Wallerian degeneration) and muscles lose their supply." },
          { t: 8.4, text: "After decompression, axons can regrow slowly, which is why early relief gives better recovery." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "UL7" }
};
