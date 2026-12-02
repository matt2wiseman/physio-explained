// Quadriceps (rectus femoris) strain — LL3.
export default {
  id: "quadriceps-strain",
  name: "Quadriceps (rectus femoris) strain",
  shortName: "Quadriceps strain",
  aka: ["rectus femoris strain", "quad strain", "pulled quad", "quadriceps muscle tear", "anterior thigh strain", "rectus femoris tear", "quadriceps muscle injury", "kicking injury of the thigh"],
  region: "thigh",
  tissues: ["muscle", "tendon"],
  onset: "acute",
  mechanismType: ["non-contact"],
  populations: ["kicking-sport athletes", "sprinters and jumpers", "elite male and female football players", "athletes returning after ACL reconstruction with a patellar tendon graft"],
  sports: ["soccer", "australian football", "rugby", "gaelic football", "american football", "sprinting", "track and field", "hockey"],
  urgency: "routine",
  summary: "A tear of the rectus femoris, the two-joint quadriceps muscle, usually from kicking or sprint acceleration, most often near its central tendon or musculotendinous junction in the proximal to mid anterior thigh.",
  keyFacts: [
    { label: "Typical recovery", value: "Days to weeks. Mean 20 days to return to full training in elite track and field; central tendon involvement is slower" },
    { label: "Return to sport", value: "Criteria-based: pain-free palpation and resisted tests, strength, sprinting and kicking" },
    { label: "Key test", value: "Localised anterior thigh tenderness with pain on resisted knee extension and hip flexion; a palpable gap suggests a tendon injury" },
    { label: "Imaging", value: "MRI when a tendon injury is suspected or the picture is unclear; central tendon involvement was associated with a longer rehabilitation in a small series" },
    { label: "Mechanism", value: "Repetitive kicking and sprinting; the kicking leg is at higher risk" },
    { label: "Incidence", value: "19% of muscle injuries in male professional footballers; 11% of all injuries in elite women's football" }
  ],
  overview: "Quadriceps strains are common in sports that need repetitive kicking and sprinting, and the rectus femoris is the muscle involved in most cases [r1,r2]. The rectus femoris is the most commonly injured muscle of the anterior thigh among athletes, especially soccer players [r3]. It crosses both the hip and the knee, and the injury often involves the central tendon region (the deep aponeurosis in the proximal to mid belly), which belongs to the proximal musculotendinous junction (MTJ) [r4]. In one small MRI series, 7 of 15 rectus femoris injuries were about the central tendon and 8 were in the periphery [r2].\n\nMost injuries recover with planned rehabilitation, but the site matters. In a small MRI study of Australian football players, rectus femoris injuries around the central tendon took a mean of 26.9 days to return to full training, against 9.2 days for injuries in the periphery of the muscle [r2]. Complete tendon injuries and avulsions can need surgery [r4]. No randomised trials of treatment for quadriceps strain were identified, so rehabilitation draws on muscle-injury principles and hamstring-injury consensus [r5,r6].",

  epidemiology: {
    text: "In 2908 muscle injuries recorded in male professional footballers, muscle injuries made up 31% of all injuries and the quadriceps accounted for 19% of them, after the hamstrings (37%) and adductors (23%). Sixteen percent of muscle injuries were re-injuries, and these caused longer absences than index injuries [r7]. In the UEFA Elite Club Injury Study, thigh muscle injuries (anterior and posterior combined) made up 25% of all injuries, 88% of them indirect (strain) injuries with a mean absence of 18.5 days, against 7 days for direct injuries [r8]. In elite women's football, thigh muscle injuries were the most common injury, with quadriceps injuries at 11% (171 of 1527) and hamstring injuries at 12% [r9]. A systematic review of risk factors included 16 studies with 2408 quadriceps injuries in 11,719 athletes [r10].",
    riskFactors: {
      intrinsic: [
        "Dominant kicking leg [r10]",
        "Previous quadriceps injury [r10]",
        "Recent hamstring strain [r10]",
        "ACL reconstruction with a patellar tendon autograft: in professional male footballers the quadriceps injury rate in the 2 years after return to play was 3.5 times that of the 2 years before the ACL injury (RR 3.5, 95% CI 1.4–8.8) [r11]",
        "Age, body weight and flexibility were not associated with quadriceps injury [r10]"
      ],
      extrinsic: [
        "Preseason period and competitive match play [r10]",
        "Fixture congestion: muscle injury rates (specifically hamstring and quadriceps) were higher with 4 or fewer recovery days, RR 1.32 (95% CI 1.15–1.51) for muscle injuries overall [r12]",
        "Repetitive kicking and sprinting sports [r1]",
        "Participating at a higher level of competition was associated with a lower risk [r10]"
      ]
    }
  },

  mechanism: {
    summary: "Quadriceps strains occur in sports that involve repetitive kicking and sprinting [r1]. The rectus femoris is the only biarticular quadriceps muscle: it flexes the hip and extends the knee, so it is lengthened by hip extension combined with knee flexion, as in the back-swing of a kick (mechanism reasoning). In a kick, the lengthened muscle then contracts forcefully to drive hip flexion and knee extension through ball contact. The tear is most often near the central tendon or MTJ in the proximal to mid belly [r2,r4].",
    sequence: [
      "The athlete approaches the ball or accelerates, and the kicking-side rectus femoris is already active.",
      "In the back-swing, the hip extends and the knee flexes, which lengthens the biarticular rectus femoris over both joints (mechanism reasoning).",
      "The muscle then contracts forcefully, driving hip flexion and knee extension towards ball contact, so a lengthened, highly active muscle takes very high load.",
      "Load exceeds the capacity of the weakest region, often the fibres near the central tendon or the MTJ in the proximal to mid belly [r4].",
      "The athlete feels sudden sharp pain in the front of the thigh and often cannot continue kicking or sprinting.",
      "Bleeding and swelling follow, and pain is provoked by hip flexion and knee extension [r4].",
      "If the tear extends into the central tendon or proximal tendon, recovery is slower and surgical review may be needed [r13,r4]."
    ],
    variants: [
      { name: "Kicking injury", description: "Injury in the kicking leg during back-swing or ball contact. The dominant kicking leg is a risk factor [r10]." },
      { name: "Sprint or acceleration injury", description: "Rectus femoris injuries are common in sports that require maximal acceleration and sprinting. Four complete proximal free tendon injuries in elite track and field athletes happened during sprinting, all in female athletes [r13]." },
      { name: "Proximal tendon injury", description: "Each head of the rectus femoris can be injured at the enthesis, within the tendon or at the MTJ. In children, the typical injury is avulsion of the anterior inferior iliac spine (AIIS) from the direct head, and indirect head injuries may be underdiagnosed [r3]." },
      { name: "Direct blow (contusion)", description: "A direct blow is a different injury. In male elite footballers 12% of thigh muscle injuries were direct, and absence was shorter (7 days) than for indirect injuries [r8]." }
    ]
  },

  anatomy: {
    text: "The quadriceps has four heads. The vastus lateralis, vastus medialis and vastus intermedius each cross only the knee. The rectus femoris crosses both the hip and the knee. It arises from two proximal tendons, the direct head from the anterior inferior iliac spine (AIIS) and the indirect (reflected) head from the superior acetabular rim [r3]. A central tendon (aponeurosis) runs down the proximal to mid belly, and muscle fibres insert onto it. The quadriceps tendon joins the four heads at the patella. The femoral nerve supplies the quadriceps.",
    structures: [
      { name: "Rectus femoris", role: "Biarticular muscle: hip flexor and knee extensor. The most commonly injured anterior thigh muscle in athletes [r3]" },
      { name: "Central tendon (aponeurosis)", role: "Deep tendon within the proximal to mid belly onto which fibres insert. Strain around it is the 'red flag' injury with a longer rehabilitation [r2]" },
      { name: "Proximal tendons (direct and indirect heads)", role: "Origins from the AIIS and acetabular rim. AIIS avulsion in children, and tears in adults, are separate injury patterns [r3]" },
      { name: "Vastus lateralis, medialis and intermedius", role: "Monoarticular knee extensors. Vastus injuries had the shortest mean rehabilitation (4.4 days) in one MRI series [r2]" },
      { name: "Quadriceps tendon", role: "Joins the four heads and transmits force to the patella" },
      { name: "Femoral nerve and vessels", role: "Lie medially on the front of the thigh; relevant to a large haematoma or deep injury" }
    ]
  },

  pathophysiology: {
    tissueDamage: "A strain occurs when an active, contracting muscle is lengthened beyond the capacity of its weakest region. In the rectus femoris this is typically around the central tendon or the MTJ, where fibres insert onto the tendon [r2]. Torn fibres retract, capillaries bleed into the gap and a haematoma forms, then inflammation clears the debris, satellite cells regenerate fibres and a connective-tissue scar matures [r5]. Treatment principles for muscle injury have come largely from experimental studies or empirical practice, because few clinical studies exist [r5].\n\nSite predicts recovery. In 25 MRI-confirmed quadriceps strains in Australian football, 15 involved the rectus femoris. Those about the central tendon (n = 7) had a mean rehabilitation interval of 26.9 days, against 9.2 days for peripheral injuries (n = 8), 4.4 days for vastus injuries (n = 6) and 5.7 days for MRI-negative injuries (n = 3) [r2]. In elite track and field, rectus femoris injuries extending into the tendon (British Athletics Muscle Injury Classification (BAMIC) class c) and those managed surgically took longer to return to full training, and grade 3 injuries had higher repeat-injury rates [r13].",
    structures: [
      { name: "Rectus femoris belly", effect: "Fibre disruption and haematoma, most often around the central tendon or MTJ [r2]" },
      { name: "Central tendon (aponeurosis)", effect: "Partial disruption in intratendinous (class c) injuries, which have longer return to training [r13,r2]" },
      { name: "Proximal tendons (AIIS and acetabular rim)", effect: "Enthesis, intratendinous or MTJ injury of either head; complete or retracted tears can need surgery [r3,r4]" },
      { name: "Vastus muscles", effect: "Less commonly strained, with a shorter rehabilitation interval [r2]" }
    ],
    muscles: [
      { name: "Rectus femoris and quadriceps", effect: "Pain inhibition reduces knee extension and hip flexion strength early (clinical reasoning). Strength deficits, with loss of kicking power, are common until criteria are met." },
      { name: "Hip flexors (iliopsoas) and vasti", effect: "Take over some hip flexion and knee extension during rehabilitation (clinical reasoning)." },
      { name: "Hamstrings and gluteals", effect: "A recent hamstring strain is itself a risk factor for quadriceps injury, which shows the link between the posterior and anterior thigh [r10]." },
      { name: "Trunk and lumbopelvic muscles", effect: "Control of pelvic tilt alters rectus femoris length in kicking and sprinting (mechanism reasoning)." }
    ],
    cellular: [
      { phase: "Destruction & haemorrhage", timing: "0–3 days", description: "Fibres rupture and their ends become necrotic. Torn capillaries form a haematoma [r5]." },
      { phase: "Inflammation", timing: "0–7 days", description: "Neutrophils and then macrophages clear necrotic tissue [r5]." },
      { phase: "Repair & regeneration", timing: "3 days – 3 weeks", description: "Satellite cells proliferate and form new myotubes. Fibroblasts lay down a connective-tissue scar and capillaries grow in [r5]." },
      { phase: "Remodelling", timing: "3 weeks – 3+ months", description: "Regenerated fibres mature, and the scar remodels along the line of load as the athlete returns to loading [r5]." }
    ],
    systems: [
      { system: "Nervous system", effect: "Nociception and pain inhibition reduce activation of the quadriceps and hip flexors. Protective guarding may persist after pain settles (clinical reasoning)." },
      { system: "Vascular / immune", effect: "Intramuscular bleeding and inflammation produce swelling and pain. Myositis ossificans is a recognised complication mainly of large contusions rather than strains [r4]." },
      { system: "Musculoskeletal chain", effect: "Kicking and sprint mechanics depend on the whole chain. A previous hamstring injury is a risk factor, and the dominant kicking leg is at higher risk [r10]." },
      { system: "Psychological", effect: "Fear of re-injury at maximal kicking or sprinting is a common clinical concern and psychological readiness is part of return-to-play decision-making (clinical reasoning; not addressed in the cited consensus abstract)." }
    ]
  },

  grading: {
    system: "British Athletics Muscle Injury Classification (BAMIC), based on MRI: grades 0–4 with a/b/c site suffixes [r14]. The cited abstract states only that scheme; the wording of each grade below is a common clinical summary",
    grades: [
      { grade: "Grade 0", description: "MRI-negative (no abnormality despite symptoms) (clinical summary).", prognosis: "Shortest time to return; the 3 MRI-negative quadriceps injuries had a mean rehabilitation of 5.7 days in one series [r2]" },
      { grade: "Grade 1 (small)", description: "Small injury on MRI (clinical summary).", prognosis: "Grade 1 rectus femoris injuries had a significantly shorter time to return to full training than grades 2 and 3 [r13]" },
      { grade: "Grade 2 (moderate)", description: "Moderate fibre disruption on MRI (clinical summary).", prognosis: "Longer than grade 1 [r13]" },
      { grade: "Grade 3 (extensive)", description: "Extensive injury on MRI (clinical summary).", prognosis: "Longer return and a higher repeat-injury rate than other grades in rectus femoris injuries [r13]" },
      { grade: "Grade 4 (complete)", description: "Complete tear of the muscle or tendon (4c = complete tendon tear) (clinical summary).", prognosis: "Four complete proximal free tendon injuries were reported in female sprinters; surgical management was associated with a longer return to training [r13]" },
      { grade: "Site suffix a / b / c", description: "a = myofascial, b = musculotendinous junction, c = intratendinous [r14].", prognosis: "Class c (intratendinous) rectus femoris injuries had delayed return, and myofascial (a) injuries had fewer repeat injuries than b or c [r13]" }
    ]
  },

  timeframes: {
    summary: "Recovery depends on the site and extent of the injury. In 38 rectus femoris injuries in elite track and field athletes, the mean time to return to full training for rehabilitation-managed cases was 20.4 ± 14.8 days, with wide variation [r13]. These are elite-athlete figures and may not apply to recreational players. Re-injury after return causes longer absence [r15].",
    healing: [
      { phase: "Destruction & haemorrhage", startDay: 0, endDay: 3, description: "Fibre rupture, necrosis and haematoma [r5]" },
      { phase: "Inflammation", startDay: 0, endDay: 7, description: "Macrophage clearance of necrotic tissue [r5]" },
      { phase: "Repair & regeneration", startDay: 3, endDay: 21, description: "Satellite-cell regeneration, scar formation and capillary ingrowth [r5]" },
      { phase: "Remodelling", startDay: 21, endDay: 120, description: "Fibre maturation and scar realignment under progressive load [r5]" }
    ],
    milestones: [
      { label: "Normal walking, pain-free isometric contraction", day: 4, note: "Typical target for a small injury (clinical convention)" },
      { label: "Start jogging", day: 10, note: "Once pain-free walking and strength criteria are met (clinical convention)" },
      { label: "Peripheral rectus femoris injury: return to full training (mean)", day: 9, note: "Mean 9.2 days in 8 Australian football players [r2]" },
      { label: "Rectus femoris injury, rehabilitation managed: return to full training (mean)", day: 20, note: "Mean 20.4 days in elite track and field athletes [r13]" },
      { label: "Central tendon injury: return to full training (mean)", day: 27, note: "Mean 26.9 days in 7 Australian football players [r2]" }
    ],
    returnToSport: "Criteria-based, not time-based. Mean time to return to full training was 20.4 ± 14.8 days in rehabilitation-managed rectus femoris injuries in elite track and field athletes, and intratendinous and surgically managed injuries took significantly longer [r13]. Around the central tendon, the mean was 26.9 days in one small football series [r2]."
  },

  clinicalPresentation: {
    symptoms: [
      "Sudden sharp pain in the front of the thigh during a kick or sprint acceleration, often with the athlete pulling up",
      "Pain with hip flexion or knee extension [r4]",
      "Pain with fast walking, stairs, running and kicking",
      "Swelling in the anterior thigh, with bruising that may appear later",
      "Loss of kicking power and a feeling of weakness"
    ],
    signs: [
      "Localised tenderness over the rectus femoris, usually in the proximal to mid thigh [r2]",
      "Pain on resisted knee extension and resisted hip flexion",
      "Pain on stretching the rectus femoris (knee flexion with the hip extended)",
      "Swelling and, in severe injuries, a palpable gap [r4]",
      "Antalgic gait with reduced knee flexion and a shortened stride"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: kicking (back-swing or ball contact), sprint acceleration or a stretch, and whether it was non-contact or a direct blow [r8]",
      "Which leg: the dominant kicking leg is at higher risk [r10]",
      "Previous quadriceps injury, recent hamstring strain, or ACL reconstruction with a patellar tendon graft [r10,r11]",
      "Immediate loss of function, pain severity, swelling and bruising [r4]",
      "Recent training, kicking and match load, including fixture congestion [r12]",
      "Age (adolescent: apophyseal injury) and the demands of the sport and level [r3]"
    ],
    observation: ["Gait, thigh swelling and bruising", "Loss of the normal thigh contour or a visible defect", "Ability to kick or accelerate at slow speed"],
    palpation: [
      "Locate the point of maximal tenderness along the rectus femoris and compare it with the AIIS (proximal tendon), the proximal to mid belly (central tendon) and the lower muscle",
      "Feel for a palpable gap or defect in the belly or at the tendon, which suggests a significant tendon injury [r4]",
      "Palpate the AIIS in adolescents [r3]"
    ],
    rangeOfMotion: [
      "Prone knee flexion with the hip extended (rectus femoris stretch, Ely test): pain or reduced range compared with the other side",
      "Thomas test position for hip flexor and rectus femoris length",
      "Active and passive hip extension and knee flexion"
    ],
    strength: [
      "Resisted knee extension at mid-range and near extension, and resisted hip flexion with the knee flexed and extended",
      "Hand-held dynamometry of knee extension and hip flexion with side-to-side comparison",
      "Hip extensor (gluteal) and hamstring strength"
    ],
    neuro: [
      "Femoral nerve screen: thigh sensation and knee extension power",
      "Lumbar screen if anterior thigh symptoms have a neural pattern"
    ],
    functional: ["Single-leg squat and step-down", "Hop tests and running at graded speeds", "Sport-specific kicking and acceleration drills"],
    specialTests: [
      { name: "Palpation of the rectus femoris and its tendons", purpose: "Localise the injury site and find a gap", procedure: "Palpate from the AIIS down the belly to the patella, with the muscle relaxed and then contracting, and compare with the other side.", positive: "Focal tenderness reproducing the pain, or a palpable defect. A gap with marked weakness suggests a complete tendon injury [r4]. No accuracy data were identified.", refs: [] },
      { name: "Prone knee flexion test (Ely test)", purpose: "Provoke pain and measure rectus femoris length", procedure: "Prone, the examiner passively flexes the knee while the hip stays on the couch. Compare range and pain with the other side.", positive: "Pain in the anterior thigh or reduced knee flexion with the pelvis rising. No accuracy data were identified.", refs: [] },
      { name: "Resisted knee extension and hip flexion", purpose: "Provocation and measure of strength deficit", procedure: "Seated or supine, ask for a maximal isometric contraction of knee extension (and hip flexion with the knee flexed) against resistance and compare sides.", positive: "Pain and weakness in the anterior thigh [r4]. No accuracy data were identified.", refs: [] }
    ],
    clinicalRules: [
      { name: "Features that raise suspicion of a tendon injury", description: "A palpable gap, marked weakness, or pain with an audible noise or a feeling that something displaced suggests a tendon structure injury, and a complete tendon injury or avulsion can need operative treatment. MRI identifies retraction [r4]. A violent kick or sprint mechanism raises concern (clinical convention)." },
      { name: "No validated rule for time to return", description: "No validated clinical prediction rule for time to return in quadriceps strain was identified. MRI findings (central tendon or intratendinous involvement, BAMIC grade) have been associated with longer return in small cohorts [r2,r13]." }
    ],
    outcomeMeasures: [
      { name: "Pain numerical rating scale (palpation, resisted tests and during sport tasks)", use: "Used to monitor progression and apply pain-based criteria (clinical convention)" },
      { name: "Hand-held or isokinetic strength: limb symmetry for knee extension and hip flexion", use: "Track strength recovery before return (clinical convention)" },
      { name: "BAMIC grade from MRI", use: "Prognosis and communication. Grade and class c status were associated with return time in rectus femoris injuries [r13]" },
      { name: "Lower Extremity Functional Scale or a global rating of change", use: "Generic patient-reported function. No quadriceps-strain-specific validated questionnaire was identified" }
    ],
    imaging: [
      { modality: "Ultrasound", indication: "Early confirmation of the injury, haematoma and retraction where MRI is unavailable", findings: "Fibre disruption, haematoma and tendon discontinuity. Ultrasound and MRI help to determine the extent of the injury [r4]. Operator-dependent." },
      { modality: "MRI", indication: "Suspected tendon injury, elite athletes, an unclear diagnosis, or a recurrent injury. In the AFL series scans were done within 24–72 h and helped predict prognosis [r2]", findings: "Site (central tendon, periphery, vastus or proximal tendon) and size. Central tendon injury is a 'red flag' with longer rehabilitation [r2]. BAMIC grade and class [r13]. Each head of the proximal tendon can be injured at the enthesis, within the tendon or at the MTJ, and MRI shows retraction that may need surgery [r3,r4]." },
      { modality: "Plain radiograph", indication: "Adolescents with pain at the AIIS after a kick or sprint, or later if a hard mass or restricted flexion develops", findings: "AIIS apophyseal avulsion in children [r3]; heterotopic ossification (myositis ossificans) is a recognised later complication [r4]." }
    ]
  },

  differentials: [
    { name: "Quadriceps contusion and myositis ossificans", id: "quadriceps-contusion", distinguishing: "Direct blow, with tenderness and swelling at the impact site and no kicking or sprint mechanism. Loss of knee flexion and a hard mass weeks later suggest myositis ossificans." },
    { name: "Pelvic apophyseal avulsion (AIIS)", id: "pelvic-apophyseal-avulsion", distinguishing: "Adolescent with an open apophysis and pain at the AIIS after a kick or sprint; a fragment on radiograph." },
    { name: "Iliopsoas-related groin pain", id: "iliopsoas-related-groin-pain", distinguishing: "Deeper anterior hip or groin pain with resisted hip flexion and a painful stretch in hip extension, without focal tenderness along the rectus femoris belly." },
    { name: "Rectus femoris proximal tendinopathy or tear", distinguishing: "Pain nearer the AIIS and the inguinal region, often with a gradual onset or a long kicking history; MRI shows the tendon pattern [r3]." },
    { name: "Distal quadriceps tendon rupture", id: "quadriceps-tendon-rupture", distinguishing: "Pain at the superior pole of the patella, a gap above the patella and inability to extend the knee against gravity." },
    { name: "Femoral neck stress fracture", id: "femoral-neck-stress-fracture", distinguishing: "Groin or anterior thigh pain with weight-bearing and night pain, hop-test pain and a rise in running volume; MRI shows bone oedema." },
    { name: "Lumbar radiculopathy (femoral nerve roots)", id: "lumbar-disc-herniation", distinguishing: "Back pain, anterior thigh symptoms with a neural pattern, and reduced reflexes or dermatomal sensation, without focal tenderness." }
  ],
  redFlags: [
    "A palpable gap, marked weakness of knee extension or hip flexion, or retraction after a violent kick or sprint: suspect a complete tendon injury or avulsion. Arrange MRI and orthopaedic review, as these can need surgery [r4].",
    "Adolescent with AIIS pain after kicking or sprinting: radiograph to look for an apophyseal avulsion [r3].",
    "Rapidly increasing tense thigh swelling with severe pain out of proportion, especially on anticoagulants: suspect compartment syndrome or a large haematoma and refer urgently.",
    "A hard, growing mass or progressive loss of knee flexion weeks after injury: suspect myositis ossificans (usually after a contusion) [r4] or, rarely, a tumour masquerading as a haematoma (clinical convention). Arrange imaging.",
    "Calf swelling, pain or breathlessness after injury or immobilisation: suspect DVT or pulmonary embolism and arrange same-day medical review.",
    "Constant or night pain unrelated to activity, weight loss, fever or a history of cancer: suspect bone or soft-tissue pathology and arrange urgent medical review."
  ],

  management: {
    principles: "Most quadriceps strains are managed without surgery, through early, graded loading adapted to the site and extent of the injury [r5,r4]. No randomised trials of treatment for quadriceps strain were identified, so rehabilitation draws on muscle-injury principles [r5] and on hamstring-injury consensus, which advises individualised rehabilitation based on the athlete, sporting demands, the muscles involved and injury severity, and avoiding high strain loads and rates in the early stage [r6]. Use MRI when a tendon injury is suspected, in elite athletes, or when the picture is unclear, because central tendon and intratendinous injuries need longer [r2,r13]. Complete tendon injuries and avulsions can need operative treatment [r4]. Make return-to-play decisions together with the athlete, medical staff and coach, and expect higher re-injury cost: re-injuries led to longer absences than index injuries [r15].",
    medical: [
      { name: "Acute-phase rest, ice and compression", description: "A short phase of relative rest, ice and compression is suggested for the acute phase, together with a designed return-to-play protocol [r4]. Do not immobilise for long [r5].", evidence: "expert-opinion", recommendation: "consider", refs: ["r4", "r5"] },
      { name: "Analgesia and short-term NSAIDs", description: "Simple analgesia for the first days. NSAIDs may relieve early pain, but their effect on muscle healing is uncertain, so keep courses short. Muscle-healing evidence has largely come from experimental studies [r5].", evidence: "very-limited", recommendation: "consider", refs: ["r5"] },
      { name: "Platelet-rich plasma (PRP) injection", description: "No quadriceps trial was identified. In a double-blind RCT of 80 athletes with acute hamstring injuries, PRP did not accelerate return to play, and at 1 year there was no benefit for re-injury (HR 0.89, 95% CI 0.38–2.13) [r16]. Do not extrapolate a benefit to the quadriceps.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r16"] },
      { name: "Surgical repair of complete or retracted tendon injuries", description: "Complete tendon injuries and avulsions can need operative treatment, and MRI can identify retraction [r4]. Surgically managed rectus femoris injuries had a longer time to return to full training in elite track and field [r13]. Surgery is not used for intramuscular strains.", evidence: "expert-opinion", recommendation: "consider", refs: ["r4", "r13"] }
    ],
    physio: [
      { name: "Staged, criteria-based loading programme", description: "Progress from isometric to isotonic to heavy and long-length loading, then running, acceleration and kicking, using pain and strength criteria rather than time. There are no quadriceps-specific trials. The approach follows muscle-injury principles and hamstring consensus, which supports capacity-based progression and criteria for running and return to sport [r5,r6]. Extrapolated from another muscle, so the strength of recommendation is limited.", evidence: "expert-opinion", recommendation: "consider", refs: ["r6", "r5", "r4"] },
      { name: "Graded kicking and sprint exposure", description: "Rectus femoris injuries occur in repetitive kicking and sprinting [r1]. Build up kicking distance and sprint speed in steps, monitoring pain and quality. The hamstring consensus supports pain-free sprinting before return [r6]; this is extrapolated to the quadriceps.", evidence: "expert-opinion", recommendation: "consider", refs: ["r1", "r6"] },
      { name: "Long-length (lengthened-state) rectus femoris loading", description: "Include loading of the rectus femoris with the hip extended and the knee flexed (for example rear-foot-elevated split squats or reverse Nordic lowering) in later stages, since this is the length at which the muscle is injured in kicking (mechanism reasoning).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Hip, pelvis and trunk control and kinetic-chain work", description: "Gluteal, hamstring and trunk strengthening and control of pelvic tilt in kicking and sprinting. A recent hamstring strain is a risk factor for quadriceps injury [r10].", evidence: "expert-opinion", recommendation: "consider", refs: ["r10"] },
      { name: "Aggressive early stretching of the quadriceps", description: "Stretching the rectus femoris into pain in the first days can aggravate the injury. Use graded loading instead (clinical reasoning).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Prolonged rest or immobilisation", description: "A brief period of relative rest is enough. Prolonged immobilisation is not advised, because the understanding of muscle healing supports early graded mobilisation [r5].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r5"] },
      { name: "Passive modalities alone (massage, therapeutic ultrasound, electrotherapy)", description: "No quadriceps-specific evidence was identified. Passive treatment does not rebuild strength or kicking tolerance. Use it only as an adjunct.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "A quadriceps strain is a tear in the muscle at the front of the thigh. Most heal well with a planned, progressive program.",
      "How long it takes depends on where the tear is. Tears near the central tendon take longer, and an MRI can help to explain this.",
      "Some discomfort during exercise is acceptable if it settles quickly, but sharp pain means the load was too high. Avoid forced stretching in the first days.",
      "Return to kicking and sprinting is decided by tests, not by the date. Returning too early is a common cause of re-injury.",
      "If you have a gap, marked weakness or a hard lump, tell your clinician promptly.",
      "Get urgent medical advice the same day if the thigh swells rapidly and tightly with severe pain, if your calf becomes swollen or painful, if you become short of breath, or if you have constant night pain or fever."
    ]
  },

  rehab: {
    overview: "Progression is criteria-based and built around four themes: restore tolerance to load, rebuild strength through the range, load the rectus femoris at length and at speed, then return to kicking and sprinting. No quadriceps-specific rehabilitation trials were identified, so the stages follow muscle-injury principles and hamstring-injury consensus, which supports individualised, capacity- and symptom-based progression, avoiding high strain loads and rates early, and pain-free sprinting before return [r5,r6]. Timeframes are typical for a rectus femoris injury of the muscle belly (compare a mean of 20.4 days to return to full training in elite track and field [r13]); expect slower progress for central tendon, intratendinous or proximal tendon injuries [r2,r13]. Dosages are typical clinical ranges and not trial-derived. As a working rule, mild pain (3/10 or less) during exercise is acceptable if it settles within 24 hours (clinical convention).",
    stages: [
      {
        name: "Protect & early loading",
        timeframe: "Days 0–5",
        goals: ["Normal, pain-free walking", "Pain-free submaximal isometric knee extension and hip flexion", "Control swelling and pain", "Keep fitness and trunk control"],
        precautions: ["No forced stretching, kicking or sprinting", "Screen for a gap, retraction or marked weakness and arrange MRI if present [r4]", "Use crutches only if the athlete cannot walk without a limp"],
        exercises: [
          { name: "Quadriceps set and isometric knee extension at several angles", dosage: "5 × 5 holds of 5–10 s at 30–70% effort, 2–3 times daily", cues: "Build tension slowly and stay within tolerable discomfort", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Isometric hip flexion (supine or seated)", dosage: "5 × 5 holds of 5–10 s, 2–3 times daily", cues: "Press the thigh gently into the hand or band" },
          { name: "Double-leg glute bridge", dosage: "3 × 10–12, daily", cues: "Push through the heels and keep the pelvis level", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Stationary bike, low resistance", dosage: "10–20 minutes daily", cues: "Smooth cadence, pain-free" },
          { name: "Walking with a normal stride", dosage: "Daily, increasing distance as tolerated" }
        ],
        progressionCriteria: ["Normal gait without pain", "Pain at or below 3/10 on submaximal isometric knee extension and hip flexion", "Swelling and tenderness reducing"]
      },
      {
        name: "Strength through range",
        timeframe: "Days 5–14",
        goals: ["Restore knee extension and hip flexion strength through range", "Build hip and trunk control", "Start straight-line jogging"],
        precautions: ["Increase load only if symptoms settle within 24 hours", "No maximal sprinting or kicking yet", "Introduce range gradually; avoid loading at long length too soon"],
        exercises: [
          { name: "Squat to box (progressing depth and load)", dosage: "3 × 8–12, 3 times a week", cues: "Knees over toes, weight through the whole foot", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Split squat", dosage: "3 × 8–10 each leg, slow lowering", cues: "Torso upright; front knee over the second toe", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Step-ups", dosage: "3 × 10 each side", cues: "Drive through the heel and keep the pelvis level", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Seated knee extension (isotonic)", dosage: "3 × 10–12, 3 s lowering", cues: "Work in the pain-free range first", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Romanian deadlift", dosage: "3 × 8–10", cues: "Hinge at the hips with a long spine", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Progressive straight-line jogging", dosage: "Intervals at 50–70% of maximal speed, every other day", cues: "Relaxed and tall; stop if pain increases" }
        ],
        progressionCriteria: ["Pain-free resisted knee extension and hip flexion", "Knee extension strength at least 80% of the other side (clinical convention)", "Pain-free jogging at 70% of maximal speed"]
      },
      {
        name: "Long-length loading, power & running",
        timeframe: "Weeks 2–4",
        goals: ["Load the rectus femoris with the hip extended and the knee flexed", "Develop power and acceleration", "Build high-speed running tolerance"],
        precautions: ["Introduce long-length and plyometric loading at low volume (expect soreness for 24–48 hours)", "Progress sprint speed in steps of about 10%", "Stop if pain at the anterior thigh increases"],
        exercises: [
          { name: "Rear-foot-elevated split squat", dosage: "3 × 6–10 each leg, slow lowering", cues: "Let the back hip extend as the front knee bends; keep the trunk tall" },
          { name: "Reverse Nordic lowering", dosage: "2–3 × 4–6, twice a week", cues: "Kneel, lean back slowly through the thighs, keep the hips extended" },
          { name: "Jump squat and drop landing", dosage: "3 × 5, full recovery", cues: "Soft landing with hips and knees bent", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Single-leg hop progressions", dosage: "3 × 5 each leg", cues: "Quiet landing; stick it for 2 s", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Acceleration runs and drills (A-skips, high knees)", dosage: "3–4 sets of 20 m, 2–3 times a week, building to 85–95% of maximal speed", cues: "Drive the knee and keep the pelvis level", figure: { pose: "sprint-drive", view: "lateral" } }
        ],
        progressionCriteria: ["Knee extension and hip flexion strength at least 90% of the other side", "Pain-free sprinting at 90–95% of maximal speed", "No pain on resisted tests or on rectus femoris stretch (Ely test) compared with the other side"]
      },
      {
        name: "Kicking & return to sport",
        timeframe: "Weeks 3–8+ (criteria-based)",
        goals: ["Return to kicking", "Full sport-specific training including maximal sprints and change of direction", "Psychological readiness", "Long-term re-injury prevention"],
        precautions: ["Build kicking distance and power in steps and stop if pain returns", "Plan the first matches with limited minutes and avoid fixture congestion [r12]", "Monitor load as match exposure rises"],
        exercises: [
          { name: "Graded kicking: short passes to full-power long kicks", dosage: "Start at 10–20 kicks and build in steps, 2–3 sessions a week", cues: "Quality contact; stop if pain returns", figure: { pose: "kick-contact", view: "lateral" } },
          { name: "Repeated maximal sprints and sport-specific drills", dosage: "2–3 sessions a week within team training", cues: "Include fatigued sprinting and kicking where relevant" },
          { name: "Back-swing control and long-length strength", dosage: "2–3 × 6–8 reverse Nordic or rear-foot-elevated split squats, 1–2 times a week", cues: "Control the back-swing position", figure: { pose: "kick-backswing", view: "lateral" } },
          { name: "Heavy strength maintenance (squat, split squat, hip thrust)", dosage: "1–2 times a week, 3 × 5–6", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["All return-to-sport criteria met", "Completion of full team training without symptoms", "Athlete confidence at full-power kicking and maximal sprinting"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No quadriceps-specific return-to-play criteria were identified in the sources reviewed. The criteria below follow hamstring-injury consensus, which supports individualised, capacity-based criteria and pain-free sprinting [r6], and clinical convention",
      "No pain on palpation of the rectus femoris and its tendons (clinical convention)",
      "No pain and no side-to-side deficit on resisted knee extension and hip flexion, and rectus femoris length (Ely test) similar to the other side (clinical convention)",
      "Knee extension and hip flexion strength at least 90% of the other side (clinical convention)",
      "Pain-free maximal sprinting [r6] and full-power kicking",
      "Completion of sport-specific training, psychological readiness and a shared decision with the athlete and staff (clinical convention; the cited hamstring consensus abstract does not address these) "
    ],
    tests: ["Palpation and resisted knee extension and hip flexion", "Ely test and Thomas test compared with the other side", "Hand-held or isokinetic dynamometry of knee extension and hip flexion", "Maximal sprint with timing gates or GPS", "Graded kicking test at full power"]
  },
  prognosis: "Most athletes return to sport, but re-injury is a problem. In male professional footballers 16% of muscle injuries were re-injuries and caused longer absences than index injuries [r7], and re-injuries led to longer absence for quadriceps muscle injuries and five other diagnoses [r15]. Site and grade predict recovery: central tendon and intratendinous injuries took longer [r2,r13], and grade 3 rectus femoris injuries had higher repeat-injury rates [r13]. A previous quadriceps injury is one of the strongest risk factors for a future one, alongside recent hamstring injury, the dominant kicking leg and match play [r10]. Long-term outcome data were not identified in the sources reviewed.",
  prevention: [
    "No quadriceps-specific prevention trials were identified. The measures below come from risk-factor evidence and clinical reasoning.",
    "Pay attention to the highest-risk athletes: those with a previous quadriceps injury, a recent hamstring strain or a patellar tendon ACL graft, and kicking-dominant players [r10,r11].",
    "Manage load around the preseason and during fixture congestion, when muscle injury rates were higher [r10,r12].",
    "Keep a strength programme for the quadriceps, hips and hamstrings, and include kicking and sprint exposure in training (clinical reasoning) [r1].",
    "Complete criteria-based rehabilitation before return, since re-injury leads to longer absence [r15]."
  ],
  clinicalPearls: [
    "Where the tear is matters. Rectus femoris injury about the central tendon took a mean of 26.9 days against 9.2 days at the periphery in a small AFL series, so palpate the site and consider MRI [r2].",
    "The kicking leg is the injured leg more often. Ask about previous quadriceps and hamstring injuries, because both are risk factors [r10].",
    "A palpable gap, marked weakness or retraction after a violent kick means tendon injury until proved otherwise. MRI identifies retraction that may need surgery [r4].",
    "In adolescents, anterior hip pain after a kick is an AIIS avulsion until a radiograph says otherwise [r3].",
    "Do not assume one rectus femoris injury equals another. Intratendinous (c) injuries and grade 3 injuries had longer return and more repeat injuries in elite track and field athletes [r13].",
    "After ACL reconstruction with a patellar tendon graft, expect more quadriceps injuries on return to play (RR 3.5 against the 2 years before the ACL injury) [r11]."
  ],
  related: ["hamstring-strain", "quadriceps-contusion", "pelvic-apophyseal-avulsion", "iliopsoas-related-groin-pain", "adductor-longus-strain", "quadriceps-tendon-rupture"],

  references: [
    { id: "r1", citation: "Mendiguchia J, Alentorn-Geli E, Idoate F, et al. Rectus femoris muscle injuries in football: a clinically relevant review of mechanisms of injury, risk factors and preventive strategies. Br J Sports Med. 2013;47(6):359-66.", pmid: "22864009", doi: "10.1136/bjsports-2012-091250", type: "narrative-review", year: 2013 },
    { id: "r2", citation: "Cross TM, Gibbs N, Houang MT, et al. Acute quadriceps muscle strains: magnetic resonance imaging features and prognosis. Am J Sports Med. 2004;32(3):710-9.", pmid: "15090389", doi: "10.1177/0363546503261734", type: "cohort", year: 2004 },
    { id: "r3", citation: "Pesquer L, Poussange N, Sonnery-Cottet B, et al. Imaging of rectus femoris proximal tendinopathies. Skeletal Radiol. 2016;45(7):889-97.", pmid: "26956398", doi: "10.1007/s00256-016-2345-3", type: "narrative-review", year: 2016 },
    { id: "r4", citation: "Lempainen L, Mechó S, Valle X, et al. Management of anterior thigh injuries in soccer players: practical guide. BMC Sports Sci Med Rehabil. 2022;14(1):41.", pmid: "35303927", doi: "10.1186/s13102-022-00428-y", type: "narrative-review", year: 2022 },
    { id: "r5", citation: "Järvinen TAH, Järvinen TLN, Kääriäinen M, et al. Muscle injuries: biology and treatment. Am J Sports Med. 2005;33(5):745-64.", pmid: "15851777", doi: "10.1177/0363546505274714", type: "narrative-review", year: 2005 },
    { id: "r6", citation: "Paton BM, Read P, van Dyk N, et al. London International Consensus and Delphi study on hamstring injuries part 3: rehabilitation, running and return to sport. Br J Sports Med. 2023;57(5):278-91.", pmid: "36650032", doi: "10.1136/bjsports-2021-105384", type: "consensus-statement", year: 2023 },
    { id: "r7", citation: "Ekstrand J, Hägglund M, Waldén M. Epidemiology of muscle injuries in professional football (soccer). Am J Sports Med. 2011;39(6):1226-32.", pmid: "21335353", doi: "10.1177/0363546510395879", type: "cohort", year: 2011 },
    { id: "r8", citation: "Ueblacker P, Müller-Wohlfahrt HW, Ekstrand J. Epidemiological and clinical outcome comparison of indirect ('strain') versus direct ('contusion') anterior and posterior thigh muscle injuries in male elite football players: UEFA Elite League study of 2287 thigh injuries (2001-2013). Br J Sports Med. 2015;49(22):1461-5.", pmid: "25755277", doi: "10.1136/bjsports-2014-094285", type: "cohort", year: 2015 },
    { id: "r9", citation: "Hallén A, Tomás R, Ekstrand J, et al. UEFA Women's Elite Club Injury Study: a prospective study on 1527 injuries over four consecutive seasons 2018/2019 to 2021/2022 reveals thigh muscle injuries to be most common and ACL injuries most burdensome. Br J Sports Med. 2024;58(3):128-35.", pmid: "38182274", doi: "10.1136/bjsports-2023-107133", type: "cohort", year: 2024 },
    { id: "r10", citation: "Pietsch S, Pizzari T. Risk factors for quadriceps muscle strain injuries in sport: a systematic review. J Orthop Sports Phys Ther. 2022;52(6):389-400.", pmid: "35647880", doi: "10.2519/jospt.2022.10870", type: "systematic-review", year: 2022 },
    { id: "r11", citation: "Della Villa F, Bengtsson H, Hägglund M, et al. A higher thigh muscle injury incidence in professional male soccer players returning to play after anterior cruciate ligament reconstruction: analysis of 110 cases from the UEFA Elite Club Injury Study. Am J Sports Med. 2025;53(10):2440-6.", pmid: "40624968", doi: "10.1177/03635465251353213", type: "cohort", year: 2025 },
    { id: "r12", citation: "Bengtsson H, Ekstrand J, Hägglund M. Muscle injury rates in professional football increase with fixture congestion: an 11-year follow-up of the UEFA Champions League injury study. Br J Sports Med. 2013;47(12):743-7.", pmid: "23851296", doi: "10.1136/bjsports-2013-092383", type: "cohort", year: 2013 },
    { id: "r13", citation: "McAleer S, Macdonald B, Lee J, et al. Time to return to full training and recurrence of rectus femoris injuries in elite track and field athletes 2010-2019; a 9-year study using the British Athletics Muscle Injury Classification. Scand J Med Sci Sports. 2022;32(7):1109-18.", pmid: "35332596", doi: "10.1111/sms.14160", type: "cohort", year: 2022 },
    { id: "r14", citation: "Pollock N, James SLJ, Lee JC, et al. British athletics muscle injury classification: a new grading system. Br J Sports Med. 2014;48(18):1347-51.", pmid: "25031367", doi: "10.1136/bjsports-2013-093302", type: "other", year: 2014 },
    { id: "r15", citation: "Ekstrand J, Krutsch W, Spreco A, et al. Time before return to play for the most common injuries in professional football: a 16-year follow-up of the UEFA Elite Club Injury Study. Br J Sports Med. 2020;54(7):421-6.", pmid: "31182429", doi: "10.1136/bjsports-2019-100666", type: "cohort", year: 2020 },
    { id: "r16", citation: "Reurink G, Goudswaard GJ, Moen MH, et al. Rationale, secondary outcome scores and 1-year follow-up of a randomised trial of platelet-rich plasma injections in acute hamstring muscle injury: the Dutch Hamstring Injection Therapy study. Br J Sports Med. 2015;49(18):1206-12.", pmid: "25940636", doi: "10.1136/bjsports-2014-094250", type: "rct", year: 2015 }
  ],

  animation: {
    title: "How a rectus femoris (quadriceps) strain happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6.5, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-midstance", root: { x: -150 } },
          { t: 0.9, pose: "run-contact", root: { x: -100 } },
          { t: 1.7, pose: "kick-backswing", root: { x: -60 }, ease: "out" },
          { t: 2.5, pose: "kick-contact", root: { x: -45 }, ease: "in" },
          { t: 3.3, pose: "kick-follow-through", root: { x: -30 } },
          { t: 4.6, pose: "stand", joints: { trunk: 20, hipR: 20, kneeR: 25, hipL: 8, kneeL: 10 }, root: { x: -20 } },
          { t: 6.2, pose: "stand", joints: { trunk: 15, hipR: 15, kneeR: 20, hipL: 5, kneeL: 8 }, root: { x: -15 } }
        ],
        props: [{ id: "ball", type: "ball-soccer", keyframes: [{ t: 0, x: 0, y: 11 }, { t: 2.5, x: 0, y: 11 }, { t: 3.2, x: 150, y: 40 }, { t: 4.2, x: 330, y: 12 }] }],
        forces: [
          { t: [1.6, 2.4], at: "thighR", dir: "backward", label: "Rectus femoris stretched over hip and knee" },
          { t: [2.3, 3.0], at: "kneeR", dir: "forward", label: "Explosive hip flexion and knee extension" }
        ],
        highlights: [{ t: [2.2, 6.5], at: "thighR" }],
        impacts: [{ t: 2.5, at: "thighR" }],
        slowmo: [{ t: [1.6, 2.9], rate: 0.3 }],
        captions: [
          { t: 0, text: "A footballer runs on to the ball to take a full-power kick with the right foot." },
          { t: 1.6, text: "In the back-swing the hip extends and the knee flexes, so the rectus femoris is stretched over both joints." },
          { t: 2.3, text: "The muscle then contracts forcefully to drive the hip and knee through ball contact." },
          { t: 2.7, text: "Load exceeds capacity: a sudden sharp pain in the front of the thigh." },
          { t: 4.3, text: "The athlete pulls up and grabs the anterior thigh." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR",
        captions: [{ t: 0, text: "Zooming into the front of the right thigh, viewed from the front." }]
      },
      {
        type: "closeup", label: "Inside the thigh", duration: 10, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "highlight", target: "rectusFemoris" },
          { t: 0.3, do: "label", target: "rectusFemoris", text: "Rectus femoris: crosses hip and knee" },
          { t: 1.0, do: "arrow", at: "rfMTJ", dir: "inferior", label: "Rapid lengthening and forceful contraction" },
          { t: 1.1, do: "stretch", target: "rectusFemoris", amount: 0.3, dur: 1.4 },
          { t: 2.6, do: "strain", target: "rectusFemoris", grade: 2, at: 0.3 },
          { t: 2.6, do: "impact", at: "rfMTJ" },
          { t: 3.0, do: "label", target: "rectusFemoris", text: "Strain near the central tendon and MTJ" },
          { t: 3.6, do: "haematoma", target: "rectusFemoris", at: 0.3 },
          { t: 4.6, do: "highlight", target: "rfCentralTendon" },
          { t: 4.8, do: "label", target: "rfCentralTendon", text: "Central tendon involvement: slower recovery" },
          { t: 5.2, do: "tear", target: "rfCentralTendon", grade: 1, at: 0.4 },
          { t: 6.0, do: "pain", at: "rfMTJ" },
          { t: 6.4, do: "camera", at: "rfMTJ", zoom: 1.6, dur: 1 },
          { t: 7.8, do: "pulse", target: "rectusFemorisProximalTendon" },
          { t: 7.9, do: "label", target: "rectusFemorisProximalTendon", text: "Proximal tendon at the AIIS: avulsion in adolescents" },
          { t: 9.0, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The rectus femoris runs from the pelvis to the patella, crossing both the hip and the knee." },
          { t: 1.0, text: "In a kick, the muscle is stretched over both joints and then contracts hard." },
          { t: 2.6, text: "Fibres tear next to the central tendon and musculotendinous junction, the most common site." },
          { t: 3.6, text: "Torn capillaries bleed into the muscle, forming a haematoma." },
          { t: 4.6, text: "If the tear involves the central tendon, return to training takes longer." },
          { t: 6.0, text: "Pain sits in the proximal to mid thigh and is provoked by hip flexion and knee extension." },
          { t: 7.8, text: "Proximal tendon injuries, and AIIS avulsion in teenagers, are separate patterns." }
        ]
      },
      {
        type: "micro", label: "Muscle healing", duration: 10, tissue: "muscle",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "contracting" }, { t: 2.0, stage: "eccentric-overstretch" },
          { t: 3.0, stage: "sarcomere-disruption" }, { t: 4.0, stage: "haematoma" }, { t: 5.0, stage: "inflammation" },
          { t: 6.2, stage: "satellite-activation" }, { t: 7.4, stage: "regeneration" }, { t: 8.6, stage: "scar" }
        ],
        timeLabels: [{ t: 4.0, text: "Hours" }, { t: 5.0, text: "Days 0–7" }, { t: 6.2, text: "Days 3–10" }, { t: 7.4, text: "Weeks 1–3" }, { t: 8.6, text: "Weeks 3–12+" }],
        captions: [
          { t: 0, text: "Healthy muscle: myofibres made of aligned sarcomeres." },
          { t: 1.0, text: "Actin and myosin cross-bridges generate force as the fibre contracts." },
          { t: 2.0, text: "The active fibre is forcibly lengthened beyond its capacity." },
          { t: 3.0, text: "Sarcomeres overstretch and rupture, and the fibres retract from the tear." },
          { t: 4.0, text: "Torn capillaries bleed and a haematoma fills the gap." },
          { t: 5.0, text: "Neutrophils and macrophages clear necrotic fibre ends." },
          { t: 6.2, text: "Satellite cells activate and proliferate beneath the basal lamina." },
          { t: 7.4, text: "New myotubes form and fuse with surviving fibres." },
          { t: 8.6, text: "A connective-tissue scar matures. Graded loading helps it align and strengthen." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL3" }
};
