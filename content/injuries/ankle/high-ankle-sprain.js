export default {
  id: "high-ankle-sprain",
  name: "High ankle (syndesmosis) sprain",
  shortName: "High ankle sprain",
  aka: ["syndesmosis sprain", "syndesmotic ankle sprain", "AITFL sprain", "distal tibiofibular syndesmosis injury", "high ankle injury", "external rotation ankle sprain", "tib-fib sprain"],
  region: "ankle",
  tissues: ["ligament"],
  onset: "acute",
  mechanismType: ["non-contact", "contact"],
  populations: ["collision and cutting-sport athletes", "young active adults", "male football and rugby players", "skiers and snowboarders"],
  sports: ["american football", "rugby", "australian football", "soccer", "hockey", "skiing", "basketball"],
  urgency: "urgent",
  summary: "A sprain of the ligaments that bind the distal tibia and fibula, usually from external rotation and dorsiflexion of a planted foot. It recovers more slowly than a lateral sprain, and an unstable injury needs surgery.",
  keyFacts: [
    { label: "Typical recovery", value: "Slower than a lateral sprain. Pooled return to play 39 days (non-surgical) and 71 days (surgical) in athletes" },
    { label: "Return to sport", value: "Criteria-based. Stable grade IIa mean 45 days, unstable grade IIb mean 64 days in 64 athletes" },
    { label: "Key test", value: "No single test is accurate. Cluster palpation or dorsiflexion lunge (sensitive) with squeeze (specific, about 85%)" },
    { label: "Imaging", value: "Weight-bearing radiographs first (clear space and overlap), then stress views or MRI if unsure" },
    { label: "Peak age", value: "Young active adults in collision and cutting sports" },
    { label: "Incidence", value: "Up to 18% of ankle sprains; much less common than lateral sprains" }
  ],
  overview: "A high ankle sprain is an injury to the distal tibiofibular syndesmosis, the ligament complex that holds the lower fibula in the notch of the tibia and keeps the ankle mortise stable. Syndesmosis injuries take longer to recover than lateral ankle sprains, and no consensus exists on optimal treatment [r1]. They are reported in up to 18% of ankle sprains, and the incidence rises in athletic activity [r2].\n\nThe key clinical decision is stable versus unstable. The ESSKA-AFAS consensus recommends classifying an acute isolated injury as stable or unstable. Stable injuries are treated non-operatively with a short-leg cast or brace, and unstable injuries are treated operatively [r3]. In a prospective series of elite athletes with grade II injuries, a positive squeeze test, concomitant deltoid injury and combined AITFL and deltoid injury separated unstable from stable injuries and predicted a longer return to sport [r4]. Most of the evidence is low level (case series, small cohorts and expert consensus), so the numbers on this page are best read as ranges, not promises [r1,r2].",

  epidemiology: {
    text: "A meta-analysis of 181 prospective studies found lateral sprains significantly more common than syndesmotic or medial sprains [r5]. A review gives syndesmosis injury in up to 18% of ankle sprains, rising with athletic activity [r2]. Published cohorts are mostly male athletes in collision and cutting sports. In an Australian diagnostic study, 78% of 87 participants with ankle sprain were male [r6]. High-level case series come from professional American football [r7,r8] and rugby union [r9]. Diagnostic tests for syndesmosis injury are not very specific, and time lost from sport is highly variable [r10].",
    riskFactors: {
      intrinsic: [
        "Young, active adults: published case series enrol young, active patients [r1]",
        "Male sex in the published sport cohorts, which probably reflects the sports played and not a biological risk [r6]",
        "Previous lateral sprain or ankle instability (clinical reasoning; not established for syndesmosis injury)"
      ],
      extrinsic: [
        "Collision and cutting sports such as American football and rugby union, where a planted foot is forced into external rotation [r2,r7,r9]",
        "Rigid, high-cuff footwear that fixes the foot (skiing and snowboarding; clinical observation)",
        "Another player falling on the back of the leg while the foot is planted (clinical observation)"
      ]
    }
  },

  mechanism: {
    summary: "Syndesmosis injuries usually follow an external rotation mechanism [r2]. The foot is planted and the leg rotates internally on it, which is the same as the talus rotating externally in the mortise. Dorsiflexion adds to the load because the wider anterior talar dome pushes the fibula away from the tibia. The AITFL is loaded first, then the interosseous ligament and membrane, and the posterior ligament last; this order is classic cadaveric teaching and is not traced to a source on this page. A concomitant ATFL injury indicates a different mechanism (probably more inversion-type; our inference) and a syndesmosis that is less likely to be unstable [r4].",
    sequence: [
      "The athlete plants the foot, often in dorsiflexion, with the foot fixed by the ground, a boot, a ski or a tackler.",
      "The body rotates over the planted foot, or a force rotates the leg outward on it, so the talus rotates externally inside the mortise [r2].",
      "The talus acts like a wedge and pushes the fibula laterally and posteriorly away from the tibia, which loads the AITFL.",
      "The AITFL stretches and then fails. As rotation continues the interosseous ligament and the interosseous membrane are loaded and fail from distal to proximal (classic teaching).",
      "If the force continues, the posterior ligament or the deltoid ligament is injured and the clear space can widen. Deltoid injury was linked to instability, and combined AITFL and deltoid injury to a delayed return to sport [r4].",
      "The athlete feels sudden pain above the ankle joint, often cannot continue and finds it hard to push off. Swelling is often modest compared with the pain."
    ],
    variants: [
      { name: "Contact: leg forced outward by another player", description: "Another player falls onto the back of the planted leg or the foot is trapped under a pile. This is a common pattern in American football and rugby [r7,r9]." },
      { name: "Non-contact pivot or cut", description: "The athlete plants and rotates the body over a fixed foot. No contact is needed." },
      { name: "Combined with a lateral sprain", description: "An inversion sprain can injure the syndesmosis as well. A positive ATFL injury on MRI points to a different mechanism and a syndesmosis that is more often stable [r4]." },
      { name: "Maisonneuve pattern", description: "An external rotation force transmitted up the interosseous membrane fractures the proximal fibula. Proximal fibular fractures of this type are not repaired, but the syndesmosis is [r2]. Always palpate the whole fibula." }
    ]
  },

  anatomy: {
    text: "The distal tibiofibular syndesmosis is a fibrous joint. It is formed by the AITFL at the front, the interosseous ligament and the interosseous membrane between the bones, and the posterior inferior tibiofibular ligament (PITFL) behind. Together they hold the fibula in the tibial notch (incisura) and let it move slightly with ankle motion. They keep the lateral wall of the mortise tight around the talus, which is wider at the front and so presses the fibula outward in dorsiflexion. On a radiograph, stability is judged by the tibiofibular clear space and overlap and the medial clear space [r3,r11]. The deltoid ligament on the medial side adds to mortise stability, which is why deltoid injury changes the prognosis [r4].",
    structures: [
      { name: "Anterior inferior tibiofibular ligament (AITFL)", role: "The strongest anterior restraint to fibular external rotation and lateral displacement. It is the ligament most often palpated and the first to be injured." },
      { name: "Interosseous ligament and membrane", role: "Hold the shafts of the tibia and fibula together and spread load up the leg. Failure here lets the clear space widen." },
      { name: "Posterior inferior tibiofibular ligament (PITFL)", role: "The deep, strong posterior restraint. It is usually injured only with higher-energy injuries." },
      { name: "Deltoid ligament", role: "Medial stabiliser of the talus. Deltoid injury was linked to instability, and combined AITFL and deltoid injury to a delayed return to sport [r4]." },
      { name: "Tibiofibular clear space and overlap", role: "Radiographic measures of syndesmosis integrity on the AP and mortise views [r3,r11]." },
      { name: "Talus and mortise", role: "The talus is wider anteriorly, so dorsiflexion pushes the fibula laterally and rotation loads the syndesmosis." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Ligament collagen fails in tension once the rotation and dorsiflexion load exceeds its capacity. A mild injury is a stretch or microtear of the AITFL with an intact syndesmosis. A moderate injury involves a partial or complete AITFL tear with the interosseous ligament at least partly torn. A severe injury disrupts the AITFL, the interosseous ligament and often the PITFL or deltoid, so the fibula can move away from the tibia under load (clinical convention; the sources distinguish stable from unstable injury, not these tissue grades).\n\nThe syndesmosis cannot rest as the lateral ligaments can: it is loaded with every step because the talus moves in the mortise on weight-bearing and dorsiflexion. This is probably why it recovers more slowly than a lateral sprain (clinical reasoning; r1 reports the slower recovery [r1]). Pain is often out of proportion to the apparent injury [r6]. The extent of injury on MRI does not predict recovery well: in 17 professional football players, the width of syndesmotic separation correlated with time lost, but individual ligament injury and the proximal extent of oedema did not [r8].",
    structures: [
      { name: "AITFL", effect: "Stretch, partial tear or rupture. It is the ligament most often injured." },
      { name: "Interosseous ligament and membrane", effect: "Injured when rotation continues. Disruption lets the fibula separate from the tibia." },
      { name: "PITFL", effect: "Injured in more severe injuries; it is the last of the syndesmotic ligaments to fail (classic teaching)." },
      { name: "Deltoid ligament", effect: "Often injured with the syndesmosis. Deltoid injury was associated with a higher chance of instability, and combined AITFL and deltoid injury with a delayed return to sport [r4]." },
      { name: "Talar dome and tibial plafond cartilage", effect: "Can be bruised or damaged as the talus rotates. Osteochondral injury is a recognised cause of persistent pain (clinical reasoning)." },
      { name: "Fibula (Maisonneuve)", effect: "An external rotation force can fracture the proximal fibula and leave the syndesmosis unstable [r2]." }
    ],
    muscles: [
      { name: "Peroneals and tibialis posterior", effect: "Guard the painful ankle and are weak and slow to react afterwards (clinical reasoning)." },
      { name: "Gastrocnemius and soleus", effect: "Disuse and pain reduce calf capacity. Rising onto the toes loads the syndesmosis, so calf work needs careful grading." },
      { name: "Tibialis anterior", effect: "Reduced dorsiflexor control alters foot position at heel strike (clinical reasoning)." },
      { name: "Hip and quadriceps muscles", effect: "Lose strength in a boot or with protected weight-bearing. They are retrained in the first stage." }
    ],
    cellular: [
      { phase: "Haemorrhage and inflammation", timing: "0–5 days", description: "Torn vessels bleed and a fibrin clot forms. Platelets, neutrophils and macrophages clear debris and release growth factors. Pain and swelling peak." },
      { phase: "Proliferation", timing: "5 days – 6 weeks", description: "Fibroblasts lay down disorganised type III collagen and new capillaries grow. The ligament is weak and tolerates only graded load." },
      { phase: "Remodelling", timing: "6 weeks – 12+ months", description: "Type III collagen is replaced by aligned type I collagen along the line of load. The scar matures slowly and is weaker than normal ligament for months (general ligament biology)." }
    ],
    systems: [
      { system: "Nervous system", effect: "Pain and loss of afferent input from ligament mechanoreceptors reduce balance and protective control. Protective guarding also changes gait." },
      { system: "Immune / inflammatory", effect: "Bleeding and inflammation cause pain and swelling over the anterolateral ankle, usually with less visible bruising than a lateral sprain." },
      { system: "Musculoskeletal chain", effect: "Antalgic gait and a boot shift load to the other leg, knee and hip, and quadriceps and gluteal strength fall (clinical reasoning)." },
      { system: "Psychological", effect: "Fear of re-injury is common because push-off and pivoting are painful for weeks. The athlete may also be frustrated by a longer recovery than they expected from a sprain (clinical reasoning)." },
      { system: "Long-term joint health", effect: "An unrecognised unstable syndesmosis can cause chronic pain and instability, and in the chronic stage the evidence for treatment is limited to case series [r12]." }
    ]
  },

  grading: {
    system: "Stable versus unstable (ESSKA-AFAS), with Calder's subdivision of grade II",
    grades: [
      { grade: "Grade I (stable)", description: "Stretch or partial tear of the AITFL only. The syndesmosis is intact on stress testing and on weight-bearing radiographs. This is a conventional description, and there is no validated grading system [r1,r3]." , prognosis: "Usually the shortest recovery. Stable injuries are treated non-operatively with a short-leg cast or brace [r3]." },
      { grade: "Grade IIa (stable)", description: "Partial or complete AITFL injury with the interosseous ligament involved but no dynamic instability on arthroscopy. Treated with a boot and rehabilitation [r4].", prognosis: "Mean return to sport 45 days (range 23–63) in 28 athletes [r4]." },
      { grade: "Grade IIb (dynamically unstable)", description: "Clinically unstable and confirmed unstable at arthroscopy, with the syndesmosis then stabilised. A positive squeeze test and deltoid injury made instability more likely [r4].", prognosis: "Mean return to sport 64 days (range 27–104) in the same series [r4]." },
      { grade: "Grade III (unstable, with diastasis)", description: "Disruption of the syndesmotic ligaments with a widened clear space or mortise on weight-bearing or stress imaging, often with deltoid injury or a fibular fracture [r2,r3].", prognosis: "Operative stabilisation is the standard treatment for unstable injuries [r3]. Pooled return to play after surgery was 71 days, versus 39 days after non-surgical care, but the groups differ in severity [r13]." }
    ]
  },

  timeframes: {
    summary: "Syndesmosis injuries recover more slowly than lateral sprains [r1]. In a meta-analysis of 1133 syndesmotic sprains in athletes, mean return to play was 52 days, 39 days after non-surgical care and 71 days after surgery [r13]. Individual time lost varies widely, from 0 to 137 days in older case series [r1]. Time is a guide; criteria decide.",
    healing: [
      { phase: "Haemorrhage and inflammation", startDay: 0, endDay: 5, description: "Bleeding, swelling and pain peak. A boot or brace and protected weight-bearing are common for stable injuries [r7]." },
      { phase: "Proliferation", startDay: 5, endDay: 42, description: "Disorganised collagen and new capillaries. Graded weight-bearing, range and early strength work." },
      { phase: "Early remodelling", startDay: 42, endDay: 180, description: "Collagen realigns along the line of load. Running, then cutting and pivoting are rebuilt." },
      { phase: "Late remodelling", startDay: 180, endDay: 365, description: "Slow maturation of the scar. Persisting pain or instability at this stage should be re-imaged, and so should a lack of improvement from about 6 weeks (clinical convention)." }
    ],
    milestones: [
      { label: "Weight-bearing without a boot", day: 14, note: "Typical for stable injuries after a brief period of protected weight-bearing (clinical convention)" },
      { label: "Jogging in a straight line", day: 28, note: "Needs pain-free hopping and no clear-space pain (clinical convention)" },
      { label: "Return to sport, stable grade IIa (mean)", day: 45, note: "Range 23–63 days in 28 athletes [r4]" },
      { label: "Return to sport, unstable grade IIb (mean)", day: 64, note: "Range 27–104 days, after stabilisation [r4]" },
      { label: "Pooled mean return to play, all treatments", day: 52, note: "95% CI 39–66 days across 1133 sprains [r13]" }
    ],
    returnToSport: "Criteria-based. In athletes, pooled return to play was 99% at a mean of 52 days (39 days non-surgical, 71 days surgical) [r13]. A clinical review of professional American football players describes 2–6 weeks for stable injuries [r7]. Unstable injuries need longer. These are ranges from case series, and the surgical and non-surgical groups differ in severity."
  },

  clinicalPresentation: {
    symptoms: [
      "Sudden pain above the ankle joint and at the front of the lower leg after a twist, often with the foot trapped",
      "Pain on push-off, running, stairs and rising onto the toes, and often a feeling that the ankle will not trust load",
      "Pain on dorsiflexion and external rotation, for example turning on a planted foot",
      "Pain out of proportion to the visible swelling or bruising [r6]",
      "Difficulty or inability to hop on the injured leg [r6]"
    ],
    signs: [
      "Tenderness over the AITFL and the anterior syndesmosis, the most sensitive clinical test (92%) against MRI in one study [r6]",
      "Pain with the squeeze test, the external rotation stress test or the dorsiflexion–external rotation stress test [r6,r14]",
      "Mild swelling and less lateral bruising than after a lateral sprain, with possible medial tenderness over the deltoid",
      "Restricted weight-bearing dorsiflexion with pain at the front of the lower ankle [r14]",
      "Antalgic gait with a shortened push-off (clinical observation), and inability to single-leg hop [r6]"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: planted foot, external rotation, dorsiflexion, a tackler or a trapped foot, versus a clear inversion roll [r2]",
      "Where the pain is: above the joint line and anterior (syndesmosis), lateral (ATFL and CFL), medial (deltoid) or along the proximal fibula (Maisonneuve)",
      "Ability to weight-bear and to hop, and whether pain seems out of proportion to the injury [r6]",
      "Sound, sensation or a feeling of the ankle 'opening' at the time",
      "Sport, level, position, footwear and the calendar of the season, because the decision between surgery and rehabilitation affects the timeline",
      "Previous ankle injuries and giving way",
      "Neurovascular symptoms: numbness, pins and needles, a cold or pale foot"
    ],
    observation: ["Swelling over the anterior ankle and distal tibiofibular area", "Bruising (often less than a lateral sprain) and its spread", "Gait and push-off", "Weight-bearing posture and hindfoot alignment compared with the other side"],
    palpation: [
      "AITFL and the anterior syndesmosis, with tenderness extending proximally along the interosseous membrane",
      "Entire fibula down to the head to exclude a Maisonneuve fracture [r2]",
      "Medial malleolus and the deltoid ligament; medial tenderness raises the chance of instability [r4]",
      "ATFL, CFL and the peroneal tendons, to separate a lateral component",
      "Bone first by the Ottawa rules: posterior edge and tip of both malleoli, base of the fifth metatarsal and navicular [r15]"
    ],
    rangeOfMotion: [
      "Active and passive dorsiflexion, plantarflexion and inversion and eversion, compared with the other side",
      "Weight-bearing dorsiflexion lunge: pain at the front of the ankle in the lunge was a sensitive finding, with the dorsiflexion lunge reaching 75% sensitivity in a pooled analysis [r14]",
      "Subtalar and midfoot range"
    ],
    strength: [
      "Calf raise capacity once weight-bearing is allowed; single-leg raises load the syndesmosis",
      "Peroneal, tibialis posterior and tibialis anterior strength as pain permits",
      "Hip abductor and extensor strength, because a boot reduces proximal loading (clinical reasoning)"
    ],
    neuro: [
      "Sensation over the dorsum and lateral foot (superficial peroneal and sural nerves)",
      "Dorsalis pedis and posterior tibial pulses and capillary refill, particularly with marked swelling"
    ],
    functional: [
      "Single-leg hop: inability to hop had 89% sensitivity for syndesmosis injury in one diagnostic study [r6]",
      "Single-leg stance and single-leg heel raise",
      "Straight-line jog, then cutting and pivot drills when pain and swelling allow",
      "Weight-bearing dorsiflexion lunge comparison with the other side"
    ],
    specialTests: [
      {
        name: "Syndesmosis ligament palpation (AITFL and interosseous membrane)",
        purpose: "Screen for syndesmosis injury; the most sensitive clinical test in the studies read",
        procedure: "Palpate the AITFL anterior to the distal tibiofibular joint, then follow the interosseous membrane proximally. Compare with the other side.",
        positive: "Focal tenderness over the AITFL or along the interosseous membrane",
        sensitivity: "92% (95% CI 79–98) in a pooled analysis; 92% in one MRI-referenced study (87 participants)",
        lrNegative: "0.28 (95% CI 0.09–0.89) in the 87-participant study",
        refs: ["r6", "r14"]
      },
      {
        name: "Squeeze test",
        purpose: "Raise suspicion of syndesmosis injury and of instability. An earlier review found conflicting results for the squeeze test across two accuracy studies [r16].",
        procedure: "Compress the tibia and fibula together at mid-calf, about half-way up the leg. Note where pain is felt.",
        positive: "Pain at the distal tibiofibular syndesmosis, not pain at the site of compression",
        specificity: "85% (95% CI 81–89) pooled across 4 studies; 88% in the 87-participant study",
        lrPositive: "2.15 (95% CI 0.86–5.39) in the 87-participant study. A positive squeeze test made instability 9.5 times as likely in grade II athletes [r4].",
        refs: ["r6", "r14", "r4", "r16"]
      },
      {
        name: "External rotation (Kleiger) stress test",
        purpose: "Reproduce the injury mechanism and test the syndesmosis under rotation",
        procedure: "Seated, with the knee flexed to 90° and the ankle in neutral or dorsiflexion, stabilise the leg and externally rotate the foot. The dorsiflexion–external rotation variant adds dorsiflexion.",
        positive: "Pain over the anterior syndesmosis (not the medial ankle alone)",
        sensitivity: "71% for the dorsiflexion–external rotation stress test (87 participants)",
        specificity: "78% (95% CI 73–82) pooled for external rotation (4 studies)",
        lrNegative: "0.46 (95% CI 0.27–0.79) for the dorsiflexion–external rotation test",
        refs: ["r6", "r14"]
      },
      {
        name: "Dorsiflexion lunge (with compression) test",
        purpose: "Weight-bearing screen for anterior tibiofibular pain",
        procedure: "In a knee-to-wall lunge, ask about anterior ankle pain. In the compression version the examiner squeezes the tibia and fibula together at the ankle during the lunge.",
        positive: "Pain at the anterior syndesmosis, or reduced lunge distance compared with the other side",
        sensitivity: "75% (95% CI 64–84) pooled across 2 studies",
        refs: ["r14"]
      },
      {
        name: "Cotton and fibular translation tests",
        purpose: "Test for increased fibular or talar translation in the mortise. The ESSKA-AFAS panel recommends them with AITFL palpation [r3].",
        procedure: "Cotton test: with the tibia fixed, translate the talus laterally. Fibular translation test: translate the fibula anteroposteriorly relative to the tibia. Compare with the other side.",
        positive: "Increased translation or pain, or a soft end-feel, compared with the other side",
        refs: []
      },
      {
        name: "Single-leg hop and pain out of proportion",
        purpose: "Clinical features that add to the cluster of syndesmosis signs",
        procedure: "Ask the patient to hop on the injured leg. Record whether pain appears out of proportion to the apparent injury.",
        positive: "Inability to hop; pain out of proportion to swelling or bruising",
        sensitivity: "Inability to hop: 89%",
        specificity: "Pain out of proportion: 79%",
        lrPositive: "Pain out of proportion: 3.05 (95% CI 1.68–5.55)",
        lrNegative: "Inability to hop: 0.37 (95% CI 0.13–1.03)",
        refs: ["r6"]
      }
    ],
    clinicalRules: [
      {
        name: "Ottawa ankle rules (exclude fracture first)",
        description: "Request radiographs if there is pain near the malleoli with bone tenderness at the posterior edge or tip of either malleolus, or inability to take four steps. In a meta-analysis of 66 studies, the ankle rules had pooled sensitivity of 99.4% (95% CI 97.9–99.8) and specificity of 35.3% (95% CI 28.8–42.3), so they are good for ruling out fracture [r15]."
      },
      {
        name: "Test cluster for syndesmosis injury",
        description: "No individual test has both high sensitivity and high specificity [r14,r16]. A reasonable approach is to start with sensitive findings (palpation, dorsiflexion lunge, inability to hop) and then add specific findings (squeeze test, pain out of proportion). The authors of the pooled analysis note that the tests cannot separate stable from unstable injuries, so management decisions need imaging or arthroscopy [r14]."
      }
    ],
    outcomeMeasures: [
      { name: "Foot and Ankle Ability Measure (FAAM)", use: "Self-reported function in daily life and sport, tracked at each stage" },
      { name: "Lower Extremity Functional Scale (LEFS)", use: "General lower-limb function, easy to repeat at every visit" },
      { name: "Single-leg hop for distance and single-leg heel raise to fatigue", use: "Performance measures for load and push-off capacity; compare limb symmetry" },
      { name: "Weight-bearing dorsiflexion lunge distance", use: "Tracks dorsiflexion range and anterior ankle pain" },
      { name: "Pain at squeeze and external rotation tests", use: "Repeat the tests at each visit; persisting pain suggests ongoing syndesmotic irritability" }
    ],
    imaging: [
      { modality: "Weight-bearing radiographs (AP, mortise and lateral)", indication: "Every suspected syndesmosis injury, and Ottawa-positive injuries. Radiographs under the physiological stress of weight-bearing are recommended [r2].", findings: "Tibiofibular clear space, tibiofibular overlap and medial clear space [r3,r11]. In a retrospective series of 79 patients, proposed intact-syndesmosis values were clear space under about 4.6 mm (men) or 4.3 mm (women), measured 1 cm above the plafond [r11]. A common surgical indication is widening over 2 mm on radiograph [r17]." },
      { modality: "Stress radiograph (external rotation) or comparison weight-bearing views", indication: "When initial radiographs are normal but instability is suspected", findings: "Dynamic widening of the clear space or medial clear space. If images are inconclusive, external rotation stress testing or MRI is advised [r2]." },
      { modality: "MRI", indication: "Persisting pain, an uncertain diagnosis or a decision about surgery. It can confirm the diagnosis or show alternative injuries [r8].", findings: "AITFL, interosseous membrane, PITFL and deltoid injury; bone marrow oedema and osteochondral injury. In professional football players, agreement between radiologists was almost perfect for syndesmotic membrane injury but only fair for the AITFL [r8]. Syndesmotic separation width correlated with time lost, but the extent of injury did not [r8]." },
      { modality: "Arthroscopy", indication: "A clinically unstable grade II injury, where it confirms dynamic instability and guides stabilisation [r4]", findings: "Widening of the distal tibiofibular joint on arthroscopic assessment [r17]" }
    ]
  },

  differentials: [
    { name: "Lateral ankle sprain", id: "lateral-ankle-sprain", distinguishing: "Inversion mechanism, lateral swelling and bruising, tenderness over the ATFL and CFL, negative squeeze test. It often coexists with a syndesmosis injury." },
    { name: "Medial ankle (deltoid) sprain", id: "medial-ankle-sprain", distinguishing: "Eversion or external rotation mechanism with medial tenderness. The deltoid is often injured with the syndesmosis." },
    { name: "Ankle (malleolar) fracture", id: "ankle-fracture", distinguishing: "Bone tenderness at the malleoli, inability to take four steps, deformity or a widened mortise on radiograph. A fibular fracture above the syndesmosis implies syndesmosis disruption." },
    { name: "Osteochondral lesion of the talus", id: "osteochondral-lesion-talus", distinguishing: "Deep ankle pain, catching or effusion that persists beyond 6 weeks; MRI confirms. It can coexist." },
    { name: "Chronic ankle instability", id: "chronic-ankle-instability", distinguishing: "Recurrent giving way more than 12 months after a lateral sprain, with lateral laxity. Chronic syndesmotic instability gives anterior pain and a feeling of looseness." },
    { name: "Anterior ankle impingement", id: "anterior-ankle-impingement", distinguishing: "Anterior pain at end-range dorsiflexion with a palpable osteophyte; no rotational mechanism" },
    { name: "Peroneal tendon subluxation or tear", id: "peroneal-tendon-subluxation", distinguishing: "Retromalleolar pain and snapping on resisted eversion; tenderness behind the lateral malleolus" },
    { name: "Fifth metatarsal base fracture", id: "fifth-metatarsal-fracture", distinguishing: "Tenderness at the base of the fifth metatarsal after an inversion injury" }
  ],
  redFlags: [
    "Positive Ottawa ankle rules, inability to take four steps, deformity or bony tenderness: arrange radiographs the same day to exclude fracture or dislocation [r15].",
    "Tenderness along the proximal fibula, severe medial and lateral pain, or a widened mortise: suspect a Maisonneuve fracture or an unstable injury and arrange urgent orthopaedic review [r2,r3].",
    "Widening of the clear space on weight-bearing or stress views, or a clinically unstable test cluster: refer for orthopaedic assessment, because an unstable injury is managed operatively [r3,r4].",
    "Absent pulses, a cold or pale foot, severe or tense swelling with pain on passive toe stretch, pain that is out of proportion to the injury and not explained by a syndesmosis sprain, or progressive numbness: suspect neurovascular compromise or compartment syndrome and send to emergency.",
    "Calf pain, swelling, chest pain or breathlessness, especially in a boot or cast: suspect deep vein thrombosis or pulmonary embolism and arrange same-day medical assessment (emergency if breathless or chest pain; clinical reasoning).",
    "Pain, swelling or giving way at about 6 weeks without improvement (a clinical convention): re-image with weight-bearing radiographs and MRI for chronic instability, osteochondral lesion or occult fracture."
  ],

  management: {
    principles: "Management follows the stable-versus-unstable decision [r3]. Stable injuries are treated non-operatively with a short period of protection (a boot, brace or short-leg cast), then progressive loading and a graded return to running, cutting and pivoting [r3,r7]. Unstable injuries, shown by a widened clear space, a positive stress test or arthroscopic instability, are treated surgically [r3,r4]. Physiotherapists need to recognise the injury early, because an unstable syndesmosis treated as a lateral sprain risks persistent pain and instability [r2]. There are no randomised trials of rehabilitation for syndesmosis sprains. The programme below is built from case series, a clinical review and the general ankle sprain guideline, which prefers supervised exercise to passive modalities for ankle sprains in general [r7,r18]. Decisions should be shared with the athlete, the surgeon and the team.",
    medical: [
      {
        name: "Short-leg cast, boot or brace with protected weight-bearing for stable injuries",
        description: "The ESSKA-AFAS consensus recommends non-operative treatment with a short-leg cast or brace for stable injuries [r3]. A clinical review of professional football players describes a brief period of immobilisation and protected weight-bearing, followed by progressive strengthening and running [r7]. The exact length of immobilisation is not standardised.",
        evidence: "limited", recommendation: "recommended", refs: ["r3", "r7"]
      },
      {
        name: "Surgical stabilisation of unstable injuries",
        description: "Unstable injuries should be managed operatively [r3]. In a prospective series, athletes with arthroscopically confirmed instability (grade IIb) had the syndesmosis stabilised and returned at a mean of 64 days [r4]. A survey of 742 providers found suture-button (flexible) fixation preferred by 47.1%, and considerable variability in the time to weight-bearing, running and full participation [r17]. A common indication was widening over 2 mm on radiograph [r17]. The evidence base is mostly case series and consensus.",
        evidence: "limited", recommendation: "recommended", refs: ["r3", "r4", "r17"]
      },
      {
        name: "Surgery for chronic syndesmotic instability",
        description: "In a systematic review of 15 case series on chronic injuries (over 6 months), pooled success was 87.9% for screw fixation, 79.4% for arthrodesis and 78.7% for arthroscopic debridement. Evidence is limited to case series, so these figures are not comparative [r12].",
        evidence: "limited", recommendation: "consider", refs: ["r12"]
      },
      {
        name: "Platelet-rich plasma injection into the AITFL",
        description: "The only study found was a pilot of 10 rugby players given a single ultrasound-guided PRP injection, compared with 11 historical controls. Return to play was faster in the PRP group (p = 0.048), but the authors describe it as a feasibility pilot [r9]. It cannot support routine use.",
        evidence: "very-limited", recommendation: "not-recommended", refs: ["r9"]
      }
    ],
    physio: [
      {
        name: "Progressive loading and graded return to running",
        description: "After a short period of protection, progress weight-bearing, range, strength and then running by criteria. The clinical review describes progressive strengthening exercises and running after brief immobilisation [r7]. Load calf work and dorsiflexion gradually, because both stress the syndesmosis.",
        evidence: "limited", recommendation: "recommended", refs: ["r7", "r18"]
      },
      {
        name: "Test-cluster diagnosis and early referral of suspected instability",
        description: "Physiotherapists screen with sensitive then specific tests [r14,r6], order or request weight-bearing imaging, and refer when the cluster is positive or the athlete does not progress. Clinical examination alone cannot reliably separate stable from unstable injuries [r14].",
        evidence: "limited", recommendation: "recommended", refs: ["r14", "r6", "r16"]
      },
      {
        name: "Sensorimotor and balance training",
        description: "Single-leg balance, perturbation and landing control are standard parts of ankle rehabilitation, and the general ankle sprain guideline prefers supervised exercise-based programmes to passive modalities [r18]. There are no syndesmosis-specific trials.",
        evidence: "expert-opinion", recommendation: "recommended", refs: ["r18"]
      },
      {
        name: "Manual therapy and taping",
        description: "No syndesmosis-specific evidence was found. Tape or a brace may add comfort and confidence during return to running (clinical convention). Avoid manual techniques that stress the syndesmosis into external rotation while it is healing.",
        evidence: "expert-opinion", recommendation: "consider", refs: []
      },
      {
        name: "Return to sport before the syndesmosis is stable",
        description: "Pivoting and cutting before pain, swelling and dynamic stability have settled risks chronic syndesmotic pain and instability (clinical reasoning; no study compared early with late return). Time from injury alone is a poor guide, because return-to-play times ranged from 0 to 137 days in case series [r1].",
        evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1"]
      }
    ],
    education: [
      "A high ankle sprain is a different injury from a rolled ankle. It takes longer to heal, and sometimes needs surgery.",
      "Protect the ankle early, but start moving as soon as your physio and doctor agree. The injury is slow because the ligaments are loaded with every step.",
      "Expect a recovery measured in weeks to months, not days. For stable injuries in athletes, return to play is roughly 6 weeks on average, but it varies widely [r4,r13].",
      "Pivoting and sudden turns are the last things to return. Rushing them is the most common reason for setbacks.",
      "Tell your physio if pain persists beyond about 6 weeks, or if the ankle feels loose, because it needs imaging and perhaps a surgeon.",
      "Get urgent medical help for a cold, pale or numb foot, tense swelling with severe pain, calf pain or swelling, or chest pain or breathlessness, especially while in a boot."
    ]
  },

  rehab: {
    overview: "Progression is criteria-based and conservative with the rotational loads. The programme is for a stable injury treated non-operatively. Unstable injuries treated surgically need the surgeon's protocol, which differs in weight-bearing and timing [r17]. No validated return-to-sport criteria exist for syndesmosis injury. Time frames are ranges from case series and a clinical review [r4,r7], dosages are common clinical conventions and not trial doses, and the exercises exist to restore range, load capacity and control without stressing the syndesmosis in external rotation.",
    stages: [
      {
        name: "Protect and settle",
        timeframe: "Weeks 0–2 (typical, stable injury)",
        goals: ["Control pain and swelling", "Protect the syndesmosis with a boot or brace as advised", "Keep hips, knee and the other leg strong", "Start pain-free ankle movement"],
        precautions: ["Exclude fracture, Maisonneuve injury and an unstable injury first (red flags)", "Avoid external rotation and forced dorsiflexion", "Follow the weight-bearing instructions of the medical team", "Watch for DVT symptoms in a boot or cast"],
        exercises: [
          { name: "Ankle alphabet (pain-free range)", dosage: "2 sets, 3–4 times daily", cues: "Move from the ankle, small and smooth", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Isometric dorsiflexion, plantarflexion, inversion and eversion", dosage: "5 × 10 s at low effort, 2–3 times daily", cues: "Press into the wall or your hand without moving the ankle" },
          { name: "Quadriceps and hip strengthening that avoids the ankle", dosage: "3 × 10–15, daily (for example bridge and clamshell)", cues: "Keep the booted foot relaxed", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Gentle weight-bearing in the boot as allowed", dosage: "Short, frequent walks, increasing daily as pain allows", cues: "Heel strike, roll through, no limp", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Walking without a limp in the boot or brace", "Pain at rest 2/10 or less", "Swelling reducing day to day", "Medical clearance for full weight-bearing"]
      },
      {
        name: "Restore range and basic load",
        timeframe: "Weeks 2–4 (typical)",
        goals: ["Walk without a boot with a normal heel–toe gait", "Restore dorsiflexion and plantarflexion range", "Start calf and balance work", "Keep the ankle comfortable the day after exercise"],
        precautions: ["Progress dorsiflexion and calf work gradually and stop if front-of-ankle pain returns", "No twisting or pivoting on the foot", "Keep tape or brace if it reduces pain"],
        exercises: [
          { name: "Weight-bearing dorsiflexion lunge (knee-to-wall)", dosage: "3 × 10 holds of 5 s, daily, within comfortable range", cues: "Heel down, knee over the second toe, stop at first pinch" },
          { name: "Band-resisted ankle exercises (all four directions)", dosage: "3 × 15 each direction, 3 s return, daily", cues: "Move only the ankle, no leg rotation", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["resistance-band"] } },
          { name: "Double-leg calf raise", dosage: "3 × 12, slow 3 s lowering, daily", cues: "Rise evenly over both big toes", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Single-leg balance", dosage: "3 × 20–30 s, near a support, progressing to eyes closed", cues: "Soft knee, stay tall, keep the foot pointing straight ahead", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Stationary bike or pool walking", dosage: "15–20 minutes, daily as comfortable", cues: "Easy effort, no pain" }
        ],
        progressionCriteria: ["Walking 20 minutes without a boot and without a limp", "Dorsiflexion lunge within a few millimetres of the other side without anterior pain", "Single-leg stance 30 s", "Swelling not worse after exercise"]
      },
      {
        name: "Strength, control and running",
        timeframe: "Weeks 3–6 (typical)",
        goals: ["Single-leg strength and calf capacity", "Straight-line running", "Landing control and low-level hopping", "Prepare for change of direction"],
        precautions: ["Introduce running in straight lines first", "No cutting, pivoting or twisting until criteria are met", "Stop and re-assess if pain, giving way or swelling returns"],
        exercises: [
          { name: "Single-leg calf raise (progress from double-leg, then add load)", dosage: "3 × 8–12, then add a dumbbell, 3 times per week", cues: "Slow lowering over 3 s, rise over the big toe", figure: { pose: "ex-single-leg-calf-raise", view: "lateral" } },
          { name: "Step-ups and controlled step-downs", dosage: "3 × 10 each leg, 3 times per week", cues: "Knee over the second toe, control the lowering", figure: { pose: "ex-step-down", view: "anterior", props: ["step"] } },
          { name: "Single-leg squat to a chair", dosage: "3 × 8 each leg", cues: "Level pelvis, foot straight, no rotation", figure: { pose: "ex-single-leg-squat", view: "anterior" } },
          { name: "Walk–jog progression", dosage: "1 min jog, 1 min walk, 8–10 rounds, building jog time every 2–3 sessions", cues: "Short, quiet steps under the body", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Double-leg landing, then single-leg hop and stick", dosage: "3 × 8 double-leg landings, then 3 × 5 single-leg hops with a 2 s stick", cues: "Soft landing, ankle, knee and hip bend together", figure: { pose: "jump-land", view: "lateral" } }
        ],
        progressionCriteria: ["Pain-free single-leg hopping and landing", "Jogging 20 minutes without pain or swelling", "Single-leg calf raise 15 repetitions or more, close to the other side (clinical convention)", "No pain on the squeeze test or the external rotation stress test"]
      },
      {
        name: "Cutting, pivoting and return to sport",
        timeframe: "Weeks 5–10+ (longer for unstable injuries)",
        goals: ["Controlled change of direction and pivoting", "Sport-specific drills at full speed", "Confidence and psychological readiness", "Ongoing strength and balance maintenance"],
        precautions: ["Introduce rotation gradually: planned before reactive, slow before fast", "No unrestricted play until criteria are met", "Keep tape or a brace if it improves confidence", "Re-image if pain persists or instability is suspected"],
        exercises: [
          { name: "Planned cutting and change-of-direction drills", dosage: "2–3 sessions per week, progressing angle and speed", cues: "Plant the foot under the knee and keep it pointing the way you move", figure: { pose: "cut-plant", view: "anterior" } },
          { name: "Controlled pivot drills (slow to fast)", dosage: "3 × 6 each way, 2–3 times per week, starting at 50% effort", cues: "Turn the whole body over the foot, no twisting inside the shoe", figure: { pose: "pivot", view: "anterior" } },
          { name: "Lateral bounds and hop-and-stick", dosage: "3 × 6 each side, 2 s hold", cues: "Land on the full foot, stay quiet at the ankle", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Sport-specific drills with contact build-up", dosage: "Graded exposure within team training, starting at about 50% volume", cues: "Land and turn with hips and knees bent" },
          { name: "Weighted single-leg calf raise and balance maintenance", dosage: "10–15 minutes before training, 2–3 times per week", cues: "Slow lowering over 3 s", figure: { pose: "ex-single-leg-calf-raise", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Full pain-free range, no swelling after full training", "Hop tests within about 90% of the other leg (clinical convention)", "Squeeze and external rotation stress tests pain-free", "Confidence rated high and clearance from the surgeon or sports physician where one is involved"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport criteria exist for syndesmosis injury. These are common clinical conventions.",
      "No pain at rest or after a full training session, and no swelling",
      "Squeeze test and external rotation stress test pain-free",
      "Full, symmetrical weight-bearing dorsiflexion and a normal gait, walk and jog",
      "Single-leg hop and calf-raise capacity around 90% of the other leg (clinical convention)",
      "Cutting, pivoting and landing without pain, giving way or compensation",
      "For unstable injuries, clearance from the surgeon and follow-up imaging showing the clear space is maintained"
    ],
    tests: ["Weight-bearing dorsiflexion lunge", "Single-leg heel raise to fatigue", "Single, triple and side hop tests", "Squeeze test and external rotation stress test", "Planned then reactive change-of-direction and pivot drills", "FAAM sport subscale"]
  },
  prognosis: "Most athletes return to sport. In a meta-analysis of 18 articles and 1133 syndesmotic sprains, the overall return to play was 99% (95% CI 96–100%), the mean was 52 days (95% CI 39–66), and a low incidence of recurrence and complications was reported [r13]. Time lost is wide-ranging: older case series reported 0–137 days [r1]. In a prospective series of 64 professional athletes, all returned to the same level, after a mean of 45 days for stable and 64 days for unstable injuries [r4]. Outcomes are less certain in the general population. In the older case series reviewed, one reported acceptable outcomes in only 44% of patients while two others rated outcomes good to excellent, and the studies used no consistent diagnosis, grading or treatment protocols [r1]. Missed instability can lead to chronic pain, and the treatment of chronic injury rests on case series [r12].",
  prevention: [
    "There are no proven prevention programmes specific to syndesmosis injury. The general ankle sprain guideline recommends supervised exercise and considers braces for preventing recurrent lateral sprains, which are not syndesmosis-specific [r18].",
    "Complete rehabilitation of any ankle sprain, including dorsiflexion range, calf capacity and balance, before returning to sport (clinical convention).",
    "Recognise and manage syndesmosis injuries early rather than as 'a slow lateral sprain' [r1,r2].",
    "Teach pivoting and cutting technique with the foot and knee aligned, and manage footwear that fixes the foot (clinical convention)."
  ],
  clinicalPearls: [
    "If a sprain is slow and the pain is above the joint line, do a squeeze test, an external rotation test and a hop test before you call it a lateral sprain [r6,r14].",
    "No single test works. Start with sensitive findings (palpation 92%, hop inability 89%, dorsiflexion lunge 75%) and add specific ones (squeeze about 85%, pain out of proportion) [r6,r14].",
    "A positive squeeze test, medial tenderness or deltoid injury raise the chance of an unstable injury and a longer return to sport [r4].",
    "Palpate the whole fibula to the head. A proximal fibular fracture means the syndesmosis is probably unstable (Maisonneuve) [r2].",
    "Take weight-bearing radiographs, as the review advises radiographs under the physiological stress of weight-bearing for every case, because non-weight-bearing films can miss dynamic widening (clinical reasoning) [r2].",
    "Be honest about the evidence: treatment studies are case series, time lost ranged from 0 to 137 days in older case series, and 'about 6 weeks' is an average, not a plan [r1,r13]."
  ],
  related: ["lateral-ankle-sprain", "medial-ankle-sprain", "ankle-fracture", "chronic-ankle-instability", "osteochondral-lesion-talus", "anterior-ankle-impingement"],

  references: [
    { id: "r1", citation: "Jones MH, Amendola A. Syndesmosis sprains of the ankle: a systematic review. Clin Orthop Relat Res. 2007;455:173-5.", pmid: "17146360", doi: "10.1097/BLO.0b013e31802eb471", type: "systematic-review", year: 2007 },
    { id: "r2", citation: "Porter DA, Jaggers RR, Barnes AF, et al. Optimal management of ankle syndesmosis injuries. Open Access J Sports Med. 2014;5:173-82.", pmid: "25177153", doi: "10.2147/OAJSM.S41564", type: "narrative-review", year: 2014 },
    { id: "r3", citation: "van Dijk CN, Longo UG, Loppini M, et al. Classification and diagnosis of acute isolated syndesmotic injuries: ESSKA-AFAS consensus and guidelines. Knee Surg Sports Traumatol Arthrosc. 2016;24(4):1200-16.", pmid: "26704800", doi: "10.1007/s00167-015-3942-8", type: "consensus-statement", year: 2016 },
    { id: "r4", citation: "Calder JD, Bamford R, Petrie A, et al. Stable versus unstable grade II high ankle sprains: a prospective study predicting the need for surgical stabilization and time to return to sports. Arthroscopy. 2016;32(4):634-42.", pmid: "26725452", doi: "10.1016/j.arthro.2015.10.003", type: "cohort", year: 2016 },
    { id: "r5", citation: "Doherty C, Delahunt E, Caulfield B, et al. The incidence and prevalence of ankle sprain injury: a systematic review and meta-analysis of prospective epidemiological studies. Sports Med. 2014;44(1):123-40.", pmid: "24105612", doi: "10.1007/s40279-013-0102-5", type: "meta-analysis", year: 2014 },
    { id: "r6", citation: "Sman AD, Hiller CE, Rae K, et al. Diagnostic accuracy of clinical tests for ankle syndesmosis injury. Br J Sports Med. 2015;49(5):323-9.", pmid: "24255766", doi: "10.1136/bjsports-2013-092787", type: "diagnostic-accuracy", year: 2015 },
    { id: "r7", citation: "Knapik DM, Trem A, Sheehan J, et al. Conservative management for stable high ankle injuries in professional football players. Sports Health. 2018;10(1):80-4.", pmid: "28759316", doi: "10.1177/1941738117720639", type: "narrative-review", year: 2018 },
    { id: "r8", citation: "Howard DR, Rubin DA, Hillen TJ, et al. Magnetic resonance imaging as a predictor of return to play following syndesmosis (high) ankle sprains in professional football players. Sports Health. 2012;4(6):535-43.", pmid: "24179593", doi: "10.1177/1941738112462531", type: "cohort", year: 2012 },
    { id: "r9", citation: "Samra DJ, Sman AD, Rae K, et al. Effectiveness of a single platelet-rich plasma injection to promote recovery in rugby players with ankle syndesmosis injury. BMJ Open Sport Exerc Med. 2015;1(1):e000033.", pmid: "27900128", doi: "10.1136/bmjsem-2015-000033", type: "cohort", year: 2015 },
    { id: "r10", citation: "Amendola A, Williams G, Foster D. Evidence-based approach to treatment of acute traumatic syndesmosis (high ankle) sprains. Sports Med Arthrosc Rev. 2006;14(4):232-6.", pmid: "17135973", doi: "10.1097/01.jsa.0000212329.32969.b8", type: "systematic-review", year: 2006 },
    { id: "r11", citation: "Amin A, Janney C, Sheu C, et al. Weight-bearing radiographic analysis of the tibiofibular syndesmosis. Foot Ankle Spec. 2019;12(3):211-7.", pmid: "29607668", doi: "10.1177/1938640018766631", type: "cross-sectional", year: 2019 },
    { id: "r12", citation: "Parlamas G, Hannon CP, Murawski CD, et al. Treatment of chronic syndesmotic injury: a systematic review and meta-analysis. Knee Surg Sports Traumatol Arthrosc. 2013;21(8):1931-9.", pmid: "23620248", doi: "10.1007/s00167-013-2515-y", type: "meta-analysis", year: 2013 },
    { id: "r13", citation: "Salameh M, Hantouly AT, Rayyan A, et al. Return to play after isolated syndesmotic ligamentous injury in athletes: a systematic review and meta-analysis. Foot Ankle Orthop. 2022;7(2):24730114221096482.", pmid: "35601091", doi: "10.1177/24730114221096482", type: "meta-analysis", year: 2022 },
    { id: "r14", citation: "Netterström-Wedin F, Bleakley C. Diagnostic accuracy of clinical tests assessing ligamentous injury of the ankle syndesmosis: a systematic review with meta-analysis. Phys Ther Sport. 2021;49:214-26.", pmid: "33774464", doi: "10.1016/j.ptsp.2021.03.005", type: "meta-analysis", year: 2021 },
    { id: "r15", citation: "Beckenkamp PR, Lin CC, Macaskill P, et al. Diagnostic accuracy of the Ottawa Ankle and Midfoot Rules: a systematic review with meta-analysis. Br J Sports Med. 2017;51(6):504-10.", pmid: "27884861", doi: "10.1136/bjsports-2016-096858", type: "meta-analysis", year: 2017 },
    { id: "r16", citation: "Sman AD, Hiller CE, Refshauge KM. Diagnostic accuracy of clinical tests for diagnosis of ankle syndesmosis injury: a systematic review. Br J Sports Med. 2013;47(10):620-8.", pmid: "23222193", doi: "10.1136/bjsports-2012-091702", type: "systematic-review", year: 2013 },
    { id: "r17", citation: "Hunt KJ, Bartolomei J, Challa SC, et al. Significant variations in surgical construct and return to sport protocols with syndesmotic injuries: an ISAKOS global perspective. J ISAKOS. 2022;7(1):13-8.", pmid: "35543654", doi: "10.1016/j.jisako.2021.10.005", type: "cross-sectional", year: 2022 },
    { id: "r18", citation: "Vuurberg G, Hoorntje A, Wink LM, et al. Diagnosis, treatment and prevention of ankle sprains: update of an evidence-based clinical guideline. Br J Sports Med. 2018;52(15):956.", pmid: "29514819", doi: "10.1136/bjsports-2017-098106", type: "clinical-practice-guideline", year: 2018 }
  ],

  animation: {
    title: "How a high ankle sprain happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6.5, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -60 } },
          { t: 1.0, pose: "cut-plant", root: { x: -25 } },
          { t: 1.9, pose: "pivot", root: { x: -8 }, ease: "out" },
          { t: 2.8, pose: "sudden-dorsiflexion", joints: { ankleR: 26 }, root: { x: -4 }, ease: "in" },
          { t: 3.6, pose: "sudden-dorsiflexion", joints: { ankleR: 32, trunk: 12 }, root: { x: -2 } },
          { t: 5.0, pose: "squat", joints: { ankleR: 22 }, root: { x: 0 } },
          { t: 6.2, pose: "stand", root: { x: 0 } }
        ],
        props: [{ id: "ball", type: "ball-rugby", attach: "handL" }],
        forces: [
          { t: [1.9, 3.8], at: "footR", dir: "up", label: "Fixed foot", size: "s" },
          { t: [2.5, 3.8], at: "shinR", dir: "toward-viewer", label: "Leg rotates outward on the planted foot", size: "l" }
        ],
        highlights: [{ t: [2.6, 6.5], at: "ankleR" }],
        impacts: [{ t: 3.1, at: "ankleR" }],
        slowmo: [{ t: [2.3, 3.8], rate: 0.3 }],
        captions: [
          { t: 0, text: "A footballer cuts hard on the right foot." },
          { t: 1.0, text: "The foot plants firmly in the turf, with the ankle dorsiflexed." },
          { t: 1.9, text: "The body keeps rotating over the planted foot, or a tackler forces the leg outward." },
          { t: 2.8, text: "External rotation and dorsiflexion push the talus against the fibula." },
          { t: 3.6, text: "The ligaments between the tibia and fibula are overloaded, and the ankle gives." },
          { t: 5.0, text: "Pain above the ankle joint ends the play." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "ankleR",
        captions: [{ t: 0, text: "Zooming into the right ankle." }]
      },
      {
        type: "closeup", label: "Inside the ankle", duration: 10, scene: "ankle-anterior",
        actions: [
          { t: 0, do: "highlight", target: "aitfl" },
          { t: 0.3, do: "label", target: "aitfl", text: "AITFL: holds the fibula to the tibia" },
          { t: 1.0, do: "arrow", at: "lateralMalleolus", dir: "lateral", label: "Talus rotates out and pushes the fibula away", size: "l" },
          { t: 1.3, do: "stretch", target: "aitfl", amount: 0.35, dur: 1.2 },
          { t: 2.6, do: "tear", target: "aitfl", grade: 2, at: 0.5 },
          { t: 2.7, do: "label", target: "aitfl", text: "AITFL: partial tear" },
          { t: 3.4, do: "stretch", target: "interosseousLigament", amount: 0.35, dur: 1.0 },
          { t: 4.2, do: "tear", target: "interosseousLigament", grade: 2, at: 0.5 },
          { t: 4.2, do: "impact", at: "syndesmosisLevel" },
          { t: 4.3, do: "label", target: "interosseousLigament", text: "Interosseous ligament fails next" },
          { t: 5.0, do: "move", target: "fibula", dir: "lateral", amount: 0.3, dur: 1.2 },
          { t: 5.2, do: "bleed", target: "tibiofibularClearSpace" },
          { t: 5.4, do: "label", target: "tibiofibularClearSpace", text: "Clear space widens: unstable" },
          { t: 6.5, do: "stretch", target: "deltoidLigament", amount: 0.3, dur: 0.8 },
          { t: 7.1, do: "tear", target: "deltoidLigament", grade: 1, at: 0.5 },
          { t: 7.2, do: "label", target: "deltoidLigament", text: "Deltoid injury: instability more likely" },
          { t: 7.8, do: "pain", at: "syndesmosisLevel" },
          { t: 8.2, do: "camera", at: "syndesmosisLevel", zoom: 1.6, dur: 1 },
          { t: 9.4, do: "camera", zoom: 1, dur: 0.6 }
        ],
        captions: [
          { t: 0, text: "The AITFL runs from the tibia to the front of the fibula and holds the two bones together." },
          { t: 1.0, text: "External rotation turns the talus in the mortise and pushes the fibula laterally." },
          { t: 2.6, text: "The AITFL stretches and tears, usually the first ligament to fail." },
          { t: 3.4, text: "If rotation continues, the interosseous ligament is loaded and fails." },
          { t: 5.0, text: "The fibula can separate from the tibia, and the clear space widens. This is an unstable injury." },
          { t: 6.5, text: "The deltoid ligament is often injured too, which makes instability more likely." },
          { t: 7.8, text: "Pain sits above the joint line. These ligaments are loaded with every step, so they heal slowly." }
        ]
      },
      {
        type: "micro", label: "Cellular response", duration: 10, tissue: "ligament",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "loaded" }, { t: 2.0, stage: "overload" }, { t: 3.0, stage: "failure" },
          { t: 4.0, stage: "haemorrhage" }, { t: 5.3, stage: "inflammation" }, { t: 6.8, stage: "proliferation" }, { t: 8.4, stage: "remodelling" }
        ],
        timeLabels: [{ t: 5.3, text: "0–5 days" }, { t: 6.8, text: "5 days – 6 weeks" }, { t: 8.4, text: "6 weeks – 12+ months" }],
        captions: [
          { t: 0, text: "Healthy ligament: crimped type I collagen fibres aligned along the line of load." },
          { t: 1.0, text: "Under rotation the crimp straightens and the fibres stretch." },
          { t: 2.0, text: "Beyond the elastic range, fibrils slide and begin to fail." },
          { t: 3.0, text: "Fibre failure ends in a partial or complete tear of the AITFL." },
          { t: 4.0, text: "Torn vessels bleed and the clot forms a scaffold for repair." },
          { t: 5.3, text: "Inflammation: neutrophils, then macrophages, clear debris over the first few days." },
          { t: 6.8, text: "Fibroblasts lay down disorganised type III collagen and new capillaries." },
          { t: 8.4, text: "Collagen realigns along the line of load. The scar stays weaker than normal ligament for months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL9" }
};
