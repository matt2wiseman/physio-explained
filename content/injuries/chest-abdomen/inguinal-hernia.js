export default {
  id: "inguinal-hernia",
  name: "Inguinal hernia (direct and indirect)",
  shortName: "Inguinal hernia",
  aka: ["groin hernia", "indirect inguinal hernia", "direct inguinal hernia", "inguinal rupture", "groin lump", "hernia", "lateral hernia", "medial hernia"],
  region: "chest-abdomen",
  tissues: ["fascia", "muscle"],
  onset: "acute-or-gradual",
  mechanismType: ["overuse", "insidious", "degenerative"],
  populations: ["adult men", "older adults", "people in heavy manual work", "athletes with groin pain", "people with chronic cough, constipation or straining"],
  sports: ["weightlifting", "rugby", "soccer", "australian football", "ice hockey"],
  urgency: "routine",
  summary: "A bulge of peritoneal contents through a weak point in the inguinal region. It is a surgical-referral condition: recognise it, spot the emergency signs, and rehabilitate safely after repair.",
  keyFacts: [
    { label: "Top clinical message", value: "A tender, irreducible, discoloured or vomiting-associated groin lump is an emergency (incarceration or strangulation): send to the emergency department" },
    { label: "Typical recovery", value: "Often a few days to a few weeks of reduced activity after repair; recommended to resume normal activity as soon as comfortable (HerniaSurge)" },
    { label: "Key test", value: "Standing cough impulse over the inguinal canal; clinical examination alone confirms the diagnosis in most patients" },
    { label: "Imaging", value: "Not usually needed. Ultrasound (dynamic, with Valsalva) when examination is equivocal; MRI or CT rarely" },
    { label: "Peak age", value: "Bimodal: infancy and after 50 years; far more common in men" },
    { label: "Incidence", value: "Lifetime risk of repair about 27% in men and 3% in women (English record-linkage data, 1976–86)" }
  ],
  overview: "An inguinal hernia is a protrusion of abdominal contents, usually preperitoneal fat or bowel, through a weakness in the abdominal wall at the groin. Together with femoral hernias it forms the group of groin hernias, and more than 20 million repairs are performed worldwide each year [r1]. The HerniaSurge international guideline states that the diagnosis can be confirmed by physical examination alone in the vast majority of patients with appropriate signs and symptoms, that symptomatic groin hernias should be treated surgically, and that asymptomatic or minimally symptomatic men may be managed by watchful waiting [r1]. The lifetime risk of needing a repair has been estimated at 27% for men and 3% for women [r2].\n\nThis is primarily a surgical-referral condition. There is no good evidence that exercise, manual therapy or a truss closes or cures a hernia. The physiotherapist's roles are to recognise a hernia (and distinguish it from other causes of groin pain), identify the emergency signs, advise on lifting and straining while the patient waits, and rehabilitate after repair.\n\nIn athletes, groin pain without a palpable hernia is a separate entity. The Doha agreement calls it inguinal-related groin pain and the British Hernia Society prefers 'inguinal disruption', because no true hernia exists [r3,r4]. See inguinal-related groin pain for that condition. A true hernia must still be excluded before it is diagnosed.",

  epidemiology: {
    text: "In a geographically defined English population (1976–86), 30,675 inguinal hernia repairs gave an all-ages annual incidence of 13 per 10,000. About 91% of repairs were in males and 9% of patients were operated on in an emergency admission. Age-specific repair rates were highest in infants and the elderly, and emergency operation rates rose exponentially with age above 50 years. The lifetime risk of repair was estimated at 27% for men and 3% for women [r2]. A Danish register cohort of 1,545,987 men linked cumulative occupational lifting and standing to lateral (indirect-type) hernia repair, with odds ratios up to about 1.4, whereas medial (direct-type) hernia repair was generally unrelated to these exposures. The authors estimated a preventive potential of around 15% of cases [r5]. In athletes, the evidence is mostly in people referred with groin pain. In a retrospective case-control study of 47 amateur and professional athletes with groin pain, dynamic ultrasound found 41 direct and 1 indirect inguinal hernia, compared with 3 direct and 2 indirect hernias (and 3 femoral) among 41 asymptomatic athletes. The study was small, retrospective and selected [r6]. Population-level incidence figures in athletes were not identified in the sources read.",
    riskFactors: {
      intrinsic: [
        "Male sex, increasing age and a family history of hernia [r1]",
        "A previous contralateral hernia [r1]",
        "Abnormal collagen metabolism (guideline-listed risk factor; not testable in clinic) [r1]",
        "Prostatectomy [r1]",
        "Low body mass index [r1]"
      ],
      extrinsic: [
        "Cumulative heavy occupational lifting and prolonged standing or walking: increased risk of lateral hernia repair (odds ratios up to about 1.4) in Danish men (modifiable to a degree) [r5]",
        "Repeated or sustained rises in intra-abdominal pressure: chronic cough, straining at stool or at micturition (clinical reasoning; not quantified in the sources read)",
        "High-load sport with repeated trunk bracing and Valsalva (weightlifting, collision sport); evidence is limited to selected athletes with groin pain [r6]"
      ]
    }
  },

  mechanism: {
    summary: "A groin hernia develops when intra-abdominal pressure repeatedly exceeds the ability of the inguinal canal's deep ring and posterior wall to hold. The peritoneal sac then pushes through. An indirect hernia passes through the deep inguinal ring and along the canal. A direct hernia bulges through the weakened posterior wall of the canal, medial to the inferior epigastric vessels. Many hernias have no single injury moment, although a sudden strain can make a pre-existing weakness suddenly obvious.",
    sequence: [
      "Posterior-wall or deep-ring weakness is present, from congenital (patent processus vaginalis), age-related or collagen-related factors [r1].",
      "A lift, cough, strain or Valsalva manoeuvre raises intra-abdominal pressure, and the abdominal wall muscles brace around the trunk.",
      "Pressure concentrates on the weakest part of the groin: the deep ring (indirect) or the posterior wall in the medial triangle (direct).",
      "A peritoneal sac, usually with preperitoneal fat and sometimes bowel, pushes into or through the canal.",
      "The patient notices a groin bulge or ache, typically on standing, coughing or lifting, that settles when lying down (a reducible hernia).",
      "With time the neck or contents may enlarge. If the contents become trapped (incarcerated) and their blood supply is compromised (strangulated), it is a surgical emergency [r1]."
    ],
    variants: [
      { name: "Indirect (lateral) inguinal hernia", description: "Passes through the deep inguinal ring, lateral to the inferior epigastric vessels, and can follow the canal to the scrotum or labium. Linked in a Danish cohort to cumulative heavy lifting and standing [r5]." },
      { name: "Direct (medial) inguinal hernia", description: "Bulges forward through the weakened posterior wall of the canal, medial to the inferior epigastric vessels, and rarely enters the scrotum. In a small ultrasound series of athletes with groin pain, direct hernias predominated [r6]. Clinical examination and ultrasound separate lateral from medial hernias poorly: in one laparoscopy-verified series, accuracy for lateral versus medial type was 54% (clinical) and 62% (ultrasound) [r7]." },
      { name: "Sportsman's hernia (inguinal disruption)", description: "Longstanding athletic groin pain with inguinal canal tenderness and no palpable hernia. It is an overload problem of the posterior wall and attachments, not a hernia [r3,r4]." },
      { name: "Occult hernia", description: "A small hernia with symptoms but a normal examination, which may be seen on imaging or at laparoscopy [r8]." }
    ]
  },

  anatomy: {
    text: "The inguinal canal runs obliquely, about 4 cm in the adult, from the deep inguinal ring (an opening in the transversalis fascia) to the superficial inguinal ring (an opening in the external oblique aponeurosis). It carries the spermatic cord in men and the round ligament in women, together with the ilioinguinal nerve. Its floor is the inguinal ligament and its posterior wall is transversalis fascia reinforced medially by the conjoint tendon. Its anterior wall is the external oblique aponeurosis, with internal oblique and transversus abdominis forming the roof. The inferior epigastric vessels mark the boundary between indirect (lateral) and direct (medial) hernias. Femoral hernias pass below the inguinal ligament.",
    structures: [
      { name: "Deep inguinal ring", role: "Opening in the transversalis fascia lateral to the inferior epigastric vessels. The entry point of an indirect hernia." },
      { name: "Superficial inguinal ring", role: "Triangular opening in the external oblique aponeurosis above and lateral to the pubic tubercle. An indirect hernia can emerge here; it is the site examined by scrotal invagination." },
      { name: "Posterior wall (transversalis fascia, conjoint tendon)", role: "The main barrier against pressure from within. Weakness here lets a direct hernia bulge forward." },
      { name: "Inguinal ligament", role: "Lower edge of the external oblique aponeurosis from the ASIS to the pubic tubercle; forms the floor of the canal and the upper boundary of the femoral canal." },
      { name: "Transversus abdominis and internal oblique", role: "Muscular roof of the canal. They contract to close the deep ring and support the posterior wall when pressure rises (a shutter-like role)." },
      { name: "Ilioinguinal nerve", role: "Runs in the canal and supplies the upper medial thigh and genital skin. At risk of entrapment, injury or chronic pain around repairs [r1]." }
    ]
  },

  pathophysiology: {
    tissueDamage: "A hernia is a mechanical failure of the abdominal wall to contain its contents. The posterior wall (transversalis fascia and aponeurosis) becomes attenuated or the deep ring enlarges, and a peritoneal sac passes through. Guideline-listed risk factors include family history, previous contralateral hernia, male sex, age, abnormal collagen metabolism, prostatectomy and low BMI, which together suggest altered connective tissue as well as pressure as the cause [r1]. Contraction of transversus abdominis and internal oblique normally narrows the deep ring and stiffens the posterior wall, so poor timing or fatigue of these muscles has been proposed to contribute, but this is a hypothesis in the sources read.\n\nThe key harm is not the bulge but what happens in the neck. If bowel or omentum becomes trapped, venous return is compromised first and then arterial inflow, so the segment becomes oedematous, ischaemic and eventually necrotic. Incarcerated hernia is the second most common cause of small bowel obstruction after adhesions and the leading cause of bowel strangulation [r9]. In Swedish register data, mortality risk after elective repair was not raised above that of the background population, but was increased about 7-fold after emergency operation [r10].",
    structures: [
      { name: "Transversalis fascia and conjoint tendon (posterior wall)", effect: "Attenuated or stretched. A direct hernia bulges through it." },
      { name: "Deep inguinal ring", effect: "Enlarged or patent processus vaginalis, which allows an indirect sac to enter the canal." },
      { name: "Peritoneal sac and contents", effect: "Preperitoneal fat, omentum or bowel move into the canal. If trapped they can become obstructed or strangulated [r1]." },
      { name: "Ilioinguinal and other groin nerves", effect: "May be stretched or compressed by the sac and are the usual source of chronic post-repair pain [r1]." },
      { name: "Spermatic cord or round ligament", effect: "Travels with the sac in an indirect hernia." }
    ],
    muscles: [
      { name: "Transversus abdominis and internal oblique", effect: "Normally close the deep ring and support the posterior wall under load. Whether poor control contributes to hernia formation is unproven; post-repair retraining is clinical practice, not trial-proven." },
      { name: "External oblique and rectus abdominis", effect: "Brace the trunk and raise intra-abdominal pressure during lifting and straining. Pain or guarding can limit their output." },
      { name: "Hip adductors and hip flexors", effect: "Share the same fascial attachments at the pubis. In athletes, concurrent adductor or hip pathology is common and is easily mistaken for hernia pain [r3]." },
      { name: "Pelvic floor and diaphragm", effect: "Co-contract with the abdominal wall to manage pressure. Breath-holding during effort raises the load on the groin." }
    ],
    cellular: [
      { phase: "Repair: inflammatory", timing: "Days 0–5", description: "Surgical trauma triggers haemostasis and an inflammatory response. Pain, swelling and bruising (including scrotal bruising) are expected." },
      { phase: "Repair: proliferative", timing: "About week 1 to week 6", description: "Fibroblasts lay down collagen in and around the repair and any mesh. Wound strength builds but is still low." },
      { phase: "Repair: remodelling", timing: "About week 6 to 12 months", description: "Type III collagen is gradually replaced by type I and the scar matures and strengthens. This is the biological reason that loading is graded rather than abrupt (general wound-healing biology)." },
      { phase: "Chronic pain", timing: "At least 3 months", description: "Bothersome moderate pain that affects daily activities beyond 3 months is termed chronic postoperative inguinal pain. Clinically significant pain occurs in around 10–12% and generally improves over time [r1]." }
    ],
    systems: [
      { system: "Nervous system and pain", effect: "Groin nerves (ilioinguinal, iliohypogastric, genital branch of the genitofemoral) can be entrapped or injured. Chronic postoperative inguinal pain affects about 10–12% clinically, and debilitating pain 0.5–6% [r1]." },
      { system: "Gastrointestinal", effect: "A trapped bowel loop causes obstruction (colicky pain, vomiting, absolute constipation, distension) and, if strangulated, ischaemia and perforation. Rarely only part of the bowel wall is trapped (Richter hernia) and obstruction may be absent (clinical knowledge; not sourced here)." },
      { system: "Connective tissue and metabolic", effect: "Abnormal collagen metabolism, ageing and low BMI are associated with hernia [r1]. Smoking and poor nutrition impair healing (general clinical reasoning)." },
      { system: "Respiratory and abdominal pressure", effect: "Chronic cough, constipation and bladder outflow obstruction repeatedly raise intra-abdominal pressure and should be addressed (clinical reasoning)." },
      { system: "Psychological and occupational", effect: "Fear of worsening a hernia can lead to unnecessary activity avoidance. Heavy work is common in affected patients, and longer sickness absence after repair rises with the load lifted at work [r11]." }
    ]
  },

  grading: {
    system: "Clinical status of the hernia (practical triage) alongside the EHS classification (lateral, medial, femoral and size) suggested by HerniaSurge [r1]",
    grades: [
      { grade: "Reducible", description: "The lump appears on standing, coughing or lifting and returns when lying down or with gentle pressure. No bowel symptoms.", prognosis: "Elective surgical referral. Watchful waiting is an option in minimally symptomatic men [r1]." },
      { grade: "Irreducible (incarcerated)", description: "The lump cannot be pushed back. May be tender, with or without obstruction.", prognosis: "Urgent assessment. Do not attempt forceful reduction. Strangulation can follow without warning." },
      { grade: "Obstructed", description: "The contents are trapped and the bowel is obstructed: colicky pain, vomiting, distension, no flatus or stool.", prognosis: "Emergency. Bowel resection is more likely with obstruction (odds ratio about 3 in one retrospective series of incarcerated groin hernias) [r12]." },
      { grade: "Strangulated", description: "Blood supply is compromised. Tender, tense, red or dusky lump with severe pain, often systemic upset.", prognosis: "Emergency surgery. Emergency groin hernia repair carries a substantially higher mortality than elective repair [r10]." }
    ]
  },

  timeframes: {
    summary: "Timelines depend on whether the hernia is repaired, how, and the patient's work. HerniaSurge recommends resuming normal activities without restrictions as soon as comfortable after repair [r1]. Convalescence after laparoscopic repair was shorter in trials that gave non-restrictive advice [r13]. Tissue healing continues for months, so the programme below is a conservative, criteria-based convention.",
    healing: [
      { phase: "Post-repair inflammatory phase", startDay: 0, endDay: 5, description: "Pain, bruising and swelling. Walking is encouraged (clinical convention) and analgesia is used to allow movement." },
      { phase: "Proliferative phase (wound strength building)", startDay: 5, endDay: 42, description: "Collagen deposition in the repair. Graded return to daily activity and light work." },
      { phase: "Early remodelling (graded loading)", startDay: 42, endDay: 90, description: "Scar strengthens. Progressive resistance and trunk loading are introduced if symptom-free (clinical convention)." },
      { phase: "Late remodelling and chronic pain window", startDay: 90, endDay: 365, description: "Scar matures. Pain persisting beyond 3 months at a bothersome level is classed as chronic postoperative inguinal pain and needs medical review [r1]." }
    ],
    milestones: [
      { label: "Walking independently and light daily tasks", day: 2, note: "Short, non-restrictive advice is associated with shorter convalescence after laparoscopic repair [r13]" },
      { label: "Return to desk or light work", day: 10, note: "Wide individual variation. Strenuous work and expectation of a long recovery are risk factors for prolonged convalescence [r13]" },
      { label: "Return to moderate gym and cardio", day: 28, note: "Clinical convention, pain-guided" },
      { label: "Heavy manual work and heavy lifting (typical, criteria-based)", day: 56, note: "Clinical convention. Longer sickness absence after repair rose with total load lifted at work [r11]" },
      { label: "Return to contact or maximal lifting sport", day: 84, note: "Clinical convention and surgeon-dependent. In one cohort of athletes treated with laparoscopic mesh repair for groin pain, 70% returned to sport after 6 weeks of convalescence [r14]" }
    ],
    returnToSport: "Criteria-based and surgeon-dependent. HerniaSurge recommends resuming normal activity as soon as comfortable [r1]; in practice, contact sport and maximal lifting are usually added over weeks to a few months as strength and symptom criteria are met (clinical convention). In an uncontrolled cohort of athletes with chronic groin pain treated with laparoscopic mesh repair, 70% returned to sport after 6 weeks, and the group was mostly not a true-hernia population [r14]."
  },

  clinicalPresentation: {
    symptoms: [
      "A groin lump or bulge that appears on standing, coughing, straining or lifting and reduces when lying down",
      "Dragging, aching or burning discomfort in the groin, worse at the end of the day or with exertion",
      "A sensation of heaviness, sometimes radiating to the scrotum or labium",
      "Often minimal symptoms; the lump may be noticed incidentally",
      "In athletes, lower abdominal or groin pain with sprinting, cutting, sit-ups or coughing (may be a true hernia or inguinal disruption) [r3,r6]"
    ],
    signs: [
      "A visible or palpable impulse over the inguinal region on standing and coughing",
      "A lump above and medial to the pubic tubercle (inguinal hernia). A lump below and lateral to the pubic tubercle suggests a femoral hernia.",
      "Reducibility: whether the lump returns with lying down or gentle pressure",
      "Extension into the scrotum or labium (more typical of indirect hernia)",
      "Tenderness, firmness, erythema or discolouration of the lump and skin: concern for incarceration or strangulation"
    ]
  },

  assessment: {
    subjective: [
      "Onset, duration and whether a lump is noticed; does it appear on standing or straining and disappear when lying down?",
      "Pain pattern and any recent increase in pain or lump size",
      "Bowel symptoms: vomiting, abdominal distension, colicky pain, absent stool or flatus (red flags)",
      "Triggers that raise abdominal pressure: chronic cough, constipation, straining at micturition, heavy lifting at work or in the gym",
      "Previous hernia or abdominal or groin surgery (including prostatectomy), and family history [r1]",
      "Occupation and sport, and what the patient is trying to do (heavy manual work, lifting sport, athletic groin pain)",
      "Smoking, obesity, diabetes and medications that may affect healing (clinical reasoning)"
    ],
    observation: [
      "Inspect both groins and the scrotum or labia standing, undressed from the waist down, including at rest and on coughing",
      "Compare sides for asymmetry and skin colour or redness",
      "Look for a bulge above or below the inguinal ligament",
      "General observation of colour, hydration and distress, and abdominal distension"
    ],
    palpation: [
      "Palpate the groin standing and supine. Note the lump's position relative to the pubic tubercle and inguinal ligament.",
      "Feel for an expansile cough impulse and test reducibility. Do not apply force to an irreducible or tender lump.",
      "Palpate the femoral triangle and femoral canal separately, especially in women",
      "Check for lymph nodes in the inguinal region as a differential",
      "Palpate adductor origins, pubic tubercle, rectus insertion and hip flexors in athletes with groin pain [r3]"
    ],
    rangeOfMotion: [
      "Hip range of motion (flexion, internal rotation) to screen for hip-related groin pain in athletes [r3]",
      "Lumbar and thoracolumbar range to screen for referred pain"
    ],
    strength: [
      "Resisted sit-up and resisted hip adduction in athletes with groin pain; reproduction of familiar pain without a palpable hernia points toward inguinal-related groin pain rather than a true hernia [r3]",
      "Trunk strength is not part of the hernia diagnosis. Post-repair baseline trunk and hip strength guides rehabilitation (clinical practice)."
    ],
    neuro: [
      "Sensation over the upper medial thigh and genital skin (ilioinguinal and genitofemoral territories), particularly after repair [r1]",
      "Lumbar screen if pain radiates: L1 dermatome and lumbar spine referral"
    ],
    functional: [
      "Cough, Valsalva and standing-to-supine transition to test the lump's behaviour",
      "Trunk flexion, sit-to-stand and a controlled lift with breathing observed (does the patient hold their breath?)",
      "Sport-specific provocation (sprint, cut, kick) in athletes with groin pain, always after exclusion of an irreducible hernia"
    ],
    specialTests: [
      { name: "Standing cough impulse", purpose: "Detect an expansile impulse over the inguinal canal or femoral canal", procedure: "With the patient standing and undressed, inspect and then palpate the groin while the patient coughs or performs a Valsalva manoeuvre. Examine both sides.", positive: "A palpable or visible expansile impulse or bulge that is not present at rest. In a laparoscopy-verified series of 220 patients, clinical examination had 93% total accuracy for presence of an inguinal hernia, but only 54% for lateral versus medial type [r7].", refs: ["r7"] },
      { name: "Invaginating (scrotal) inguinal examination", purpose: "Palpate the superficial ring and inguinal canal for a hernia or for canal tenderness in athletes", procedure: "In men, invaginate the scrotal skin with the examining finger into the superficial ring (clinical convention). Ask the patient to cough or perform a Valsalva manoeuvre and feel for an impulse against the finger tip.", positive: "An impulse against the finger tip suggests an indirect hernia (convention). Tenderness of the canal without a palpable hernia is the Doha definition of inguinal-related groin pain [r3]. Do not rely on this test alone, because accuracy data were not identified in the sources read.", refs: ["r3"] },
      { name: "Reducibility and tenderness check", purpose: "Identify incarceration or strangulation", procedure: "Lying down, gently assess whether the lump reduces without force. Note tenderness, tension, colour change and any abdominal signs.", positive: "An irreducible, tense or tender lump, especially with skin change or bowel symptoms: an emergency, not a test to repeat or push on.", refs: [] },
      { name: "Femoral canal palpation", purpose: "Exclude a femoral hernia in any groin lump, especially in women", procedure: "Palpate below and lateral to the pubic tubercle, below the inguinal ligament, standing and with cough.", positive: "A lump or impulse below and lateral to the pubic tubercle. In Swedish register data, femoral hernias were found at reoperation in 41.6% of women (4.6% of men) who had a direct or indirect inguinal hernia at the index operation, so femoral hernias are easily missed [r15].", refs: ["r15"] }
    ],
    clinicalRules: [
      { name: "HerniaSurge diagnostic principle", description: "The diagnosis of inguinal hernia can be confirmed by clinical examination alone in the vast majority of patients with appropriate signs and symptoms. Ultrasound is rarely needed, and dynamic MRI, CT or herniography less often still [r1]." }
    ],
    outcomeMeasures: [
      { name: "Pain (NRS 0–10) at rest, on cough and with activity", use: "Monitor pre-operative symptoms and post-repair recovery; track chronic pain at 3 months and beyond [r1]" },
      { name: "Activity and work participation", use: "Return-to-work and activity time are standard recovery outcomes after repair [r13]" },
      { name: "Copenhagen Hip and Groin Outcome Score (HAGOS)", use: "For athletes with groin pain where a hernia has been excluded or repaired (validated in athletic groin pain; not hernia-specific) [r3]" },
      { name: "Carolinas Comfort Scale or similar hernia-specific QoL tool", use: "Used in hernia research; not covered by the sources read (clinical option)" }
    ],
    imaging: [
      { modality: "Ultrasound (static and dynamic with Valsalva)", indication: "When examination is equivocal, or to distinguish inguinal from femoral hernia. Dynamic scanning with Valsalva is used for athletes.", findings: "In a meta-analysis for occult inguinal hernia, ultrasound sensitivity was 86% and specificity 77% [r8]. A second review found sensitivity and specificity cannot be reliably determined because of verification bias, but pooled PPV was 85.6% and inguinal versus femoral hernias were correctly classified in 94.4–99.1% [r16]. A positive dynamic study in athletes showed bowel, bladder or omentum passing anterior to the inferior epigastric vessels during Valsalva in athletes [r6]. Accuracy depends on the examiner [r16]." },
      { modality: "MRI", indication: "Persistent groin pain with normal examination or ultrasound, to look for alternative causes (osteitis pubis, adductor or hip pathology), and for sportsman's hernia work-up [r3,r4]", findings: "Identifies alternative diagnoses such as hip labral tear or osteitis pubis [r6]. Dynamic MRI is needed only rarely for hernia detection [r1]." },
      { modality: "CT and herniography", indication: "Rarely needed. Specialist decision for diagnostic uncertainty [r1]", findings: "In a meta-analysis for occult inguinal hernia, CT sensitivity was 80% and specificity 65%, and herniography sensitivity 91% and specificity 83% [r8]." }
    ]
  },

  differentials: [
    { name: "Inguinal-related groin pain (sportsman's hernia, inguinal disruption)", id: "inguinal-related-groin-pain", distinguishing: "Athletic groin pain with canal tenderness and no palpable hernia; more likely if pain is aggravated by resisted sit-up, cough or Valsalva [r3,r4]. Managed by rehabilitation first; a true hernia must be excluded." },
    { name: "Femoral hernia", id: "femoral-hernia", distinguishing: "Lump below and lateral to the pubic tubercle, more common in women, with a high risk of strangulation. Often misdiagnosed as inguinal hernia or lymph node. Needs urgent surgical referral [r15]." },
    { name: "Adductor-related groin pain", id: "adductor-related-groin-pain", distinguishing: "Tenderness at the adductor longus origin with pain on resisted adduction and no groin lump." },
    { name: "Pubic-related groin pain (osteitis pubis)", id: "pubic-related-groin-pain", distinguishing: "Local tenderness over the pubic symphysis and adjacent bone; no cough impulse." },
    { name: "Iliopsoas-related groin pain", id: "iliopsoas-related-groin-pain", distinguishing: "Pain with resisted hip flexion and iliopsoas stretch, more lateral, no cough impulse." },
    { name: "Umbilical or epigastric hernia", id: "umbilical-epigastric-hernia", distinguishing: "Midline bulge at or above the umbilicus, not in the groin." },
    { name: "Incisional hernia", id: "incisional-hernia", distinguishing: "Bulge at or near a previous abdominal or groin surgical scar." },
    { name: "Inguinal lymphadenopathy, hydrocele, spermatic cord or testicular pathology, and lymphoma", distinguishing: "Lymph nodes are firm, non-reducible and have no cough impulse. Testicular or cord masses can be examined separately from the canal. Any unexplained swelling needs medical review." }
  ],
  redFlags: [
    "Groin lump that is irreducible, tense or tender, especially if red or dusky, with severe pain: suspect incarceration or strangulation. Do not try to push it back. Send to the emergency department immediately.",
    "Vomiting, abdominal distension, colicky abdominal pain or no passage of stool or flatus with a groin lump: suspect bowel obstruction. Emergency referral; examine the groin in any patient with obstruction, because delayed recognition of a hernia causes avoidable deaths [r9].",
    "Rapid increase in lump size or pain, or fever and systemic unwellness: same-day medical assessment.",
    "A new groin lump in a woman, or a lump below and lateral to the pubic tubercle: assume femoral hernia until proved otherwise and arrange urgent surgical review [r15].",
    "Groin pain or lump with unexplained weight loss, night sweats or other lymph node enlargement: refer for medical review to exclude malignancy or infection.",
    "After repair: spreading redness, discharge, fever, increasing swelling or a rapidly enlarging scrotal haematoma, or recurrent lump: contact the surgical team urgently.",
    "Pain that is severe, burning, or in an ilioinguinal pattern and persists beyond 3 months after repair: refer back for chronic postoperative inguinal pain review [r1]."
  ],

  management: {
    principles: "Recognise, refer and rehabilitate. A symptomatic groin hernia should be treated surgically; minimally symptomatic or asymptomatic men can be managed by watchful waiting, but most will eventually require surgery, so the plan should be shared and the patient told the emergency signs [r1]. The decision about technique rests with the surgeon, guided by the patient, hernia and local factors [r1]. For the physiotherapist, the aims before surgery are to confirm the hernia is the diagnosis, give clear red-flag advice, adjust lifting and straining habits, and keep the patient fit for surgery. After surgery, the aim is a safe, criteria-based return to full activity. There is no good evidence that exercise, manual therapy or external support closes or cures a hernia, and none should be promised.",
    medical: [
      { name: "Elective surgical repair with mesh (open or laparo-endoscopic)", description: "Mesh repair is the recommended first choice, either by an open procedure (for example Lichtenstein) or laparo-endoscopic technique, tailored to the surgeon's expertise and patient factors [r1]. In a Cochrane review, mesh probably reduced recurrence compared with non-mesh repair (RR 0.46; one recurrence prevented per 46 mesh repairs, moderate-quality evidence) [r17]. Laparo-endoscopic repair offers faster recovery and lower chronic pain risk when expertise is available [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r17"] },
      { name: "Watchful waiting in minimally symptomatic men", description: "In a randomised trial of 720 men, pain limiting activities at 2 years was similar with watchful waiting and repair (5.1% vs 2.2%, P = .06) and physical function did not differ. 23% of the watchful waiting group had crossed over to surgery (mostly for increasing pain) and 17% of the repair group crossed to waiting. One watchful-waiting patient (0.3%) had incarceration without strangulation within 2 years [r18]. At long-term follow-up (maximum 11.5 years) the cumulative crossover rate was 68%, higher in men over 65 (79% vs 62%), and 3 patients needed emergency surgery with no deaths [r19]. A later repair after more than 6 months of waiting was not associated with worse operative or long-term outcomes in the trial [r20]. This evidence applies to men; it does not apply to women or to femoral hernias.", evidence: "moderate", recommendation: "consider", refs: ["r1", "r18", "r19", "r20"] },
      { name: "Emergency surgery for incarcerated, obstructed or strangulated hernia", description: "Urgent surgical repair with bowel assessment. Femoral hernia, female sex and previous hernia-related hospitalisation are risk factors for incarceration or strangulation [r1]. Mortality is raised after emergency repair compared with elective repair [r10].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r10"] },
      { name: "Laparo-endoscopic repair in women, and in athletes with suspected hernia or bilateral disease", description: "HerniaSurge suggests women undergo laparo-endoscopic repair, provided expertise is available, to reduce chronic pain and avoid missing a femoral hernia [r1]. In a Swedish register cohort, 41.6% of women with a direct or indirect hernia at primary operation had a femoral hernia at reoperation [r15].", evidence: "moderate", recommendation: "consider", refs: ["r1", "r15"] },
      { name: "Analgesia, local anaesthetic infiltration and day-surgery pathway", description: "Day surgery is recommended for most repairs when aftercare is organised. Field blocks or infiltration are recommended for open repair [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Truss or external hernia support", description: "A truss is not a treatment for a hernia. The only trial identified was a small randomised study of 64 patients using a truss for 6 weeks after laparoscopic (TEP) repair instead of tack fixation; recurrence was similar, and pain was lower at 1 week and 1 month but not at 3 and 6 months [r21]. It is not evidence that a truss controls a hernia that has not been repaired, and a truss must never be applied over an irreducible lump.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r21"] }
    ],
    physio: [
      { name: "Recognition, triage and rapid referral", description: "Perform the cough-impulse examination, document the lump's position relative to the pubic tubercle, check reducibility and screen the red flags. Refer all palpable groin hernias for surgical opinion and send any irreducible, tender, discoloured or obstructive picture to the emergency department. This is the physiotherapist's most important intervention.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Education on lifting, straining and symptoms while waiting", description: "Advise breathing out during effort rather than breath-holding, using leg-driven lifts, avoiding maximal lifts and repetitive heavy work where possible, and treating cough or constipation. The evidence that this prevents progression is not established; the advice is conservative. Heavy occupational lifting is a risk factor for lateral hernia repair [r5]. Watchful waiting is an option in minimally symptomatic men and most will eventually need surgery [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r5"] },
      { name: "Pre-operative optimisation (prehabilitation)", description: "A pilot randomised trial of 31 participants found 6 weeks of exercise and education before and after surgery feasible and reported less pain at 12 weeks post-operatively in the intervention group. It was a feasibility study, not powered to show benefit [r22].", evidence: "very-limited", recommendation: "consider", refs: ["r22"] },
      { name: "Early mobilisation and non-restrictive activity advice after repair", description: "Walking from the first day and resumption of normal activity as soon as comfortable is the guideline recommendation [r1]. A systematic review of laparoscopic repair found that non-restrictive recommendations of 1–2 days, or return 'as soon as possible', were associated with shorter convalescence without a rise in pain, complications or recurrence [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r13"] },
      { name: "Graded trunk, hip and lifting rehabilitation after repair", description: "Criteria-based progression of trunk control, hip strength, lifting and sport loading as set out below. Time frames are clinical convention, not trial-derived, and must be adapted to the surgeon's instructions. Strenuous work and expectation of long recovery are risk factors for prolonged convalescence [r13].", evidence: "limited", recommendation: "consider", refs: ["r13", "r11"] },
      { name: "Exercise, manual therapy, taping or strapping intended to close or reduce a hernia", description: "No evidence supports any of these as a way to close or cure a hernia. Pressure on an irreducible hernia may cause harm. Exercise has a role only before and after surgery for fitness, function and graded return.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Supervised athletic groin pain rehabilitation (when hernia has been excluded)", description: "For inguinal-related groin pain without a hernia, a multidisciplinary rehabilitation-first approach is recommended and a true hernia must be excluded first [r4]. Do not apply this pathway to a palpable hernia.", evidence: "moderate", recommendation: "consider", refs: ["r4"] }
    ],
    education: [
      "A hernia is a weak spot in the abdominal wall, not a torn muscle. Exercise cannot close it, so you need to see a surgeon, but you can usually keep active while waiting if symptoms are minimal.",
      "Go straight to the emergency department if the lump becomes hard, tender or red, if it cannot be pushed back, or if you start vomiting, become distended or cannot pass wind or stool.",
      "Do not push hard on a lump that will not go back in.",
      "Breathe out as you lift, avoid holding your breath, and keep loads manageable while you wait for surgery. Treat a chronic cough or constipation, because straining raises the pressure on the groin.",
      "After repair you are advised to resume normal activity as soon as it feels comfortable; there is no need to rest for weeks [r1]. Heavy lifting and contact sport are built up gradually and cleared by your surgeon.",
      "Some pain or bruising, including scrotal bruising, is expected after surgery. Persistent or burning groin pain beyond 3 months should be reviewed [r1]."
    ]
  },

  rehab: {
    overview: "Rehabilitation does not treat the hernia itself. It supports patients before surgery (pre-operative modification and optimisation) and after repair (graded return to activity). The guideline recommends resuming normal activity as soon as comfortable [r1], and trials of non-restrictive advice show no increase in pain or recurrence [r13]. The stages below are a conservative, criteria-based convention for people returning to heavy work or lifting sport, and they must be adapted to the surgeon's instructions, the repair type (open or laparo-endoscopic) and the patient's work. Time frames are clinical convention, not trial-derived. Use pain on the 0–10 scale during and after activity as the main control (a working rule is pain at or below about 3/10 that settles by the next morning, clinical convention).",
    stages: [
      {
        name: "Pre-operative modification & optimisation",
        timeframe: "While awaiting surgery",
        goals: ["Confirm the red-flag plan and that the patient will present urgently if it changes", "Reduce straining and breath-holding with lifting", "Maintain general fitness and strength without provoking symptoms", "Optimise health for surgery (smoking, weight, cough, constipation)"],
        precautions: ["Do not train through increasing groin pain, a lump that becomes tender or any irreducible episode", "No heavy maximal lifts or Valsalva-style efforts", "Never apply a truss or force over an irreducible hernia"],
        exercises: [
          { name: "Diaphragmatic breathing with exhale on effort", dosage: "2 × 10 breaths daily, then use during every lift", cues: "Breathe out as you stand, lift or push; do not hold your breath.", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Walking", dosage: "20–30 min, most days, at a comfortable pace", cues: "Maintain fitness with no groin bulge or pain.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Glute bridge", dosage: "3 × 10–12, daily", cues: "Ribs down; exhale as you rise.", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Sit-to-stand and bodyweight squat to a chair", dosage: "3 × 8–10, daily", cues: "Exhale as you rise; stop if you notice a bulge.", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Light leg-driven lift practice (small box, close to body)", dosage: "2 × 6, light load, 3 times per week", cues: "Hips back, load close, exhale on the lift.", figure: { pose: "lift-squat", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Surgical repair completed, or a decision to continue watchful waiting made with the surgeon", "No red flags and symptoms stable", "Able to complete the programme without a bulge, pain flare or breath-holding"]
      },
      {
        name: "Early recovery & wound protection",
        timeframe: "Day 0 to about week 2 after repair",
        goals: ["Control pain and swelling and walk freely", "Return to daily self-care and light activity", "Avoid breath-holding and straining at stool", "Teach wound and haematoma warning signs"],
        precautions: ["Follow the surgeon's instructions. Guideline advice is to resume normal activities as soon as comfortable [r1]", "Avoid heavy lifting and straining initially (clinical convention, surgeon-dependent)", "Report spreading redness, discharge, fever, rapidly increasing swelling, or a recurring lump immediately"],
        exercises: [
          { name: "Walking", dosage: "Several short walks daily, building to 20–30 min", cues: "Walk tall; brief rest if pain increases.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Supported sit-to-stand with exhale", dosage: "2 × 8–10, 3 times per day", cues: "Hold a splinting cushion if helpful.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Gentle diaphragmatic breathing and pelvic floor activation", dosage: "2 × 10 breaths, 3 times per day", cues: "Relax the abdomen on inhale, gentle brace on exhale.", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Supine heel slides", dosage: "2 × 10 each leg, daily", cues: "Move slowly; stop at pulling pain.", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Bowel care: fluids, fibre, and exhale on straining", dosage: "Daily habit", cues: "Avoid straining at stool; use medical advice for constipation." }
        ],
        progressionCriteria: ["Walking 20 minutes comfortably", "Wound clean and dry with no signs of infection or expanding haematoma", "Pain at or below about 3/10 with daily tasks", "Cleared by surgeon to progress"]
      },
      {
        name: "Restore trunk and hip control",
        timeframe: "About weeks 2–6",
        goals: ["Restore deep abdominal wall and hip control", "Return to desk or light work and light gym activity", "Rebuild confidence with movement and breathing"],
        precautions: ["No maximal lifts and no heavy overhead loading yet (clinical convention)", "Stop and reassess if you notice a bulge, new groin pain or scrotal swelling", "Keep exhaling on effort"],
        exercises: [
          { name: "Dead bug (progressing from heel taps to alternating arm and leg)", dosage: "3 × 8 each side, daily", cues: "Ribs down; exhale as you extend.", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Bird dog", dosage: "3 × 8 each side", cues: "Neutral spine; avoid rotation.", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Forearm plank (from knees if needed)", dosage: "3 × 15–30 s", cues: "Long body, steady breathing; stop at groin pulling.", figure: { pose: "ex-plank", view: "lateral", props: ["mat"] } },
          { name: "Side-lying clamshell", dosage: "3 × 12 each side", cues: "Hips stacked, move from the hip.", figure: { pose: "ex-clamshell", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge and single-leg bridge", dosage: "3 × 10–12", cues: "Progress to single leg when level.", figure: { pose: "ex-single-leg-bridge", view: "lateral", props: ["mat"] } },
          { name: "Light cardio (walking, cycling)", dosage: "20–40 min, 3–5 times per week", cues: "Keep pain at or below about 3/10.", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["No groin bulge or lump with exercise or cough", "Pain at or below about 3/10 and settled by the next morning", "Able to hold a 30 s plank and complete dead-bug sets with controlled breathing", "Cleared by surgeon for resistance work"]
      },
      {
        name: "Progressive loading & heavy-work preparation",
        timeframe: "About weeks 6–12",
        goals: ["Rebuild lower-limb and trunk strength with progressive resistance", "Return to heavy lifting and manual work tasks safely", "Restore capacity for rotation and carrying"],
        precautions: ["Increase load only when the previous session settled by the next morning (clinical convention)", "Avoid breath-holding at maximal effort", "Stop if a bulge, burning pain or new swelling appears and refer back to the surgeon"],
        exercises: [
          { name: "Goblet squat or leg press", dosage: "3 × 8–10, progress load weekly", cues: "Exhale as you rise; no breath-hold.", figure: { pose: "ex-squat", view: "lateral", props: ["kettlebell"] } },
          { name: "Romanian deadlift", dosage: "3 × 8–10", cues: "Hinge at the hips with a long spine; exhale on the lift.", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Side plank (knees, then feet)", dosage: "3 × 20–30 s each side", cues: "Hips high, steady breathing.", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Farmer carry", dosage: "3 × 20–30 m, progressing load", cues: "Tall posture; breathe normally.", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["kettlebell"] } },
          { name: "Copenhagen adductor plank (short lever)", dosage: "3 × 15–20 s each side", cues: "Keep the pelvis level, stop at groin pulling.", figure: { pose: "ex-copenhagen", view: "lateral", props: ["bench"] } },
          { name: "Step-up with controlled lowering", dosage: "3 × 8–10 each leg", cues: "Keep the pelvis level.", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["No lump, burning pain or swelling with loaded training", "Performs workplace lifting tasks at current work loads with normal breathing", "Pain at or below about 2/10 and settled by the next morning", "Strength on key lifts approaching pre-injury levels and symmetry within about 10% (clinical convention)", "Surgeon clearance for heavy work and contact sport"]
      },
      {
        name: "Return to heavy work, sport and maximal lifting",
        timeframe: "From about week 12 (criteria-based and surgeon-dependent)",
        goals: ["Return to full manual work or sport with high-load tolerance", "Return to sprinting, cutting and contact activity (athletes)", "Long-term strength and load-monitoring plan"],
        precautions: ["Build volume stepwise with load tracked against pain and next-day response (clinical convention)", "If a bulge or groin pain returns, stop and be reviewed for recurrence", "Chronic pain beyond 3 months at a bothersome level needs medical review [r1]"],
        exercises: [
          { name: "Loaded hinge and squat progressions (barbell or heavy kettlebell)", dosage: "3–5 × 3–6, 2 times per week", cues: "Plan the breath: brace lightly, exhale through the sticking point.", figure: { pose: "lift-squat", view: "lateral", props: ["barbell"] } },
          { name: "Jump squat and drop landing progressions", dosage: "3 × 5, 2 times per week", cues: "Soft landings, avoid breath-holding.", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Sprint and acceleration drills (athletes)", dosage: "Build from 60% to 100% effort over 2–3 weeks", cues: "Stop if groin pain or bulge appears.", figure: { pose: "sprint-drive", view: "lateral" } },
          { name: "Change-of-direction and cutting drills (athletes)", dosage: "2–3 sessions per week, planned then reactive", cues: "Quality movement, control the trunk.", figure: { pose: "cut-plant", view: "anterior" } },
          { name: "Work simulation: lift, carry and push tasks", dosage: "Progress to full-duty loads over 2–4 weeks", cues: "Use leg-driven lifts and exhale on effort.", figure: { pose: "carry", view: "lateral", props: ["box"] } },
          { name: "Maintenance strength programme", dosage: "2 times per week, all year", cues: "Keep trunk and hip capacity high." }
        ],
        progressionCriteria: ["Completes full-duty work or full team training for at least 2 weeks without lump, pain flare or next-day swelling", "Pain at or below about 2/10 on provocation and none at rest", "Strength and hop symmetry within about 10% of the other side or pre-injury (clinical convention)", "Surgeon agreement and athlete confidence"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No tested return-to-activity criteria specific to hernia repair were identified in the sources read; HerniaSurge recommends resuming normal activity as soon as comfortable [r1]. The criteria below are clinical convention for heavy work and contact or lifting sport",
      "Wound healed, with no lump, no scrotal swelling and no signs of infection or recurrence",
      "Pain at or below about 2/10 on provocation and none at rest, with no pain flare the next morning",
      "Completes the loaded lifting, carrying and (for athletes) sprint and cutting tasks with normal breathing and no breath-holding",
      "Strength and hop symmetry within about 10% of the opposite side or pre-injury values (clinical convention)",
      "Surgeon clearance, because technique, mesh and complexity vary"
    ],
    tests: ["Cough impulse and lump check bilaterally standing", "Pain with resisted sit-up, side plank and adduction (as relevant)", "Work simulation or sport-specific provocation (lift, carry, sprint, cut)", "Strength tests: trunk endurance, hip adduction and abduction, single-leg squat and hop"]
  },
  prognosis: "Hernias rarely resolve, and in minimally symptomatic men managed with watchful waiting the cumulative crossover to surgery was 68% over up to 11.5 years, with pain the commonest reason; three patients needed emergency surgery and none died [r19]. Elective repair carries a low risk: in Swedish register data, mortality after elective groin hernia repair was not raised above that of the background population, while emergency repair carried about 7 times higher mortality and 20 times if bowel was resected [r10]. After repair, clinically significant chronic pain occurs in around 10–12%, decreasing over time, and debilitating pain in 0.5–6% [r1]. Mesh probably reduces recurrence compared with non-mesh repair (RR 0.46) [r17]. Longer sickness absence after repair rose with the load lifted at work (more than 2 weeks of sickness absence in 15% to 53% of patients across load groups), but the hazard of reoperation was not related to occupational exposure [r11].",
  prevention: [
    "Manage cumulative heavy lifting and standing where possible. Heavy lifting and standing were linked to lateral hernia repair in Danish men (odds ratios up to about 1.4), with a preventive potential of around 15% [r5].",
    "Treat chronic cough, constipation and bladder outflow problems that repeatedly raise intra-abdominal pressure (clinical reasoning).",
    "Use exhale-on-effort breathing and leg-driven lifting technique. No trial shows these prevent hernias, so this is conservative advice (expert opinion).",
    "Stopping smoking and weight management support healing and general health (clinical reasoning; not specifically evidenced for hernia prevention in the sources read).",
    "After repair, return to activity by criteria and avoid sudden heavy loading while the scar is remodelling. No trial-proven recurrence-prevention programme was identified."
  ],
  clinicalPearls: [
    "A groin lump is a hernia until proved otherwise. Examine standing, both sides, with cough, and always palpate the femoral canal, especially in women [r15].",
    "Exercise does not cure a hernia. Do not promise that core strengthening, taping or a truss will close it; refer for a surgical opinion. In an athlete with groin pain, exclude a true hernia first; if there is none and the canal is tender, think inguinal-related groin pain [r3,r4].",
    "Never push on a tender or irreducible lump. Vomiting, distension or a tender groin lump with obstruction is an emergency, and examine the groin of any patient with bowel obstruction [r9].",
    "Watchful waiting evidence is in men with minimal symptoms. It does not apply to women, to femoral hernias or to symptomatic patients, and 68% of men eventually crossed over to surgery at long-term follow-up [r18,r19].",
    "Clinical examination and ultrasound diagnose the presence of a hernia well but classify lateral versus medial poorly, so do not over-interpret your own 'direct' or 'indirect' label before surgery [r7].",
    "After repair, advice should be positive and non-restrictive. HerniaSurge recommends resuming normal activity as soon as comfortable, and trial evidence suggests restrictive advice prolongs convalescence without protecting against recurrence [r1,r13]."
  ],
  related: ["femoral-hernia", "inguinal-related-groin-pain", "adductor-related-groin-pain", "pubic-related-groin-pain", "umbilical-epigastric-hernia", "incisional-hernia"],

  references: [
    { id: "r1", citation: "HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1-165.", pmid: "29330835", doi: "10.1007/s10029-017-1668-x", type: "clinical-practice-guideline", year: 2018 },
    { id: "r2", citation: "Primatesta P, Goldacre MJ. Inguinal hernia repair: incidence of elective and emergency surgery, readmission and mortality. Int J Epidemiol. 1996;25(4):835-9.", pmid: "8921464", doi: "10.1093/ije/25.4.835", type: "cohort", year: 1996 },
    { id: "r3", citation: "Weir A, Brukner P, Delahunt E, et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med. 2015;49(12):768-74.", pmid: "26031643", doi: "10.1136/bjsports-2015-094869", type: "consensus-statement", year: 2015 },
    { id: "r4", citation: "Sheen AJ, Stephenson BM, Lloyd DM, et al. 'Treatment of the sportsman's groin': British Hernia Society's 2014 position statement based on the Manchester Consensus Conference. Br J Sports Med. 2014;48(14):1079-87.", pmid: "24149096", doi: "10.1136/bjsports-2013-092872", type: "consensus-statement", year: 2014 },
    { id: "r5", citation: "Vad MV, Frost P, Bay-Nielsen M, et al. Impact of occupational mechanical exposures on risk of lateral and medial inguinal hernia requiring surgical repair. Occup Environ Med. 2012;69(11):802-9.", pmid: "22935954", doi: "10.1136/oemed-2012-100787", type: "cohort", year: 2012 },
    { id: "r6", citation: "Vasileff WK, Nekhline M, Kolowich PA, et al. Inguinal hernia in athletes: role of dynamic ultrasound. Sports Health. 2017;9(5):414-21.", pmid: "28732177", doi: "10.1177/1941738117717009", type: "case-control", year: 2017 },
    { id: "r7", citation: "Kraft BM, Kolb H, Kuckuk B, et al. Diagnosis and classification of inguinal hernias. Surg Endosc. 2003;17(12):2021-4.", pmid: "14577028", doi: "10.1007/s00464-002-9283-y", type: "diagnostic-accuracy", year: 2003 },
    { id: "r8", citation: "Robinson A, Light D, Kasim A, et al. A systematic review and meta-analysis of the role of radiology in the diagnosis of occult inguinal hernia. Surg Endosc. 2013;27(1):11-8.", pmid: "22733195", doi: "10.1007/s00464-012-2412-3", type: "meta-analysis", year: 2013 },
    { id: "r9", citation: "Nilsson H, Nilsson E, Angeras U, et al. Mortality after groin hernia surgery: delay of treatment and cause of death. Hernia. 2011;15(3):301-7.", pmid: "21267615", doi: "10.1007/s10029-011-0782-4", type: "cohort", year: 2011 },
    { id: "r10", citation: "Nilsson H, Stylianidis G, Haapamaki M, et al. Mortality after groin hernia surgery. Ann Surg. 2007;245(4):656-60.", pmid: "17414617", doi: "10.1097/01.sla.0000251364.32698.4b", type: "cohort", year: 2007 },
    { id: "r11", citation: "Vad MV, Frost P, Svendsen SW. Occupational mechanical exposures and reoperation after first-time inguinal hernia repair: a prognosis study in a male cohort. Hernia. 2015;19(6):893-900.", pmid: "25537572", doi: "10.1007/s10029-014-1339-0", type: "cohort", year: 2015 },
    { id: "r12", citation: "Chen P, Yang W, Zhang J, et al. Analysis of risk factors associated bowel resection in patients with incarcerated groin hernia. Medicine (Baltimore). 2020;99(23):e20629.", pmid: "32502042", doi: "10.1097/MD.0000000000020629", type: "cohort", year: 2020 },
    { id: "r13", citation: "Tolver MA, Rosenberg J, Bisgaard T. Convalescence after laparoscopic inguinal hernia repair: a qualitative systematic review. Surg Endosc. 2016;30(12):5165-72.", pmid: "27059966", doi: "10.1007/s00464-016-4863-4", type: "systematic-review", year: 2016 },
    { id: "r14", citation: "Pokorny H, Resinger C, Fischer I, et al. Fast early recovery after transabdominal preperitoneal repair in athletes with sportsman's groin: a prospective clinical cohort study. J Laparoendosc Adv Surg Tech A. 2017;27(3):272-6.", pmid: "27996378", doi: "10.1089/lap.2016.0188", type: "cohort", year: 2017 },
    { id: "r15", citation: "Koch A, Edwards A, Haapaniemi S, et al. Prospective evaluation of 6895 groin hernia repairs in women. Br J Surg. 2005;92(12):1553-8.", pmid: "16187268", doi: "10.1002/bjs.5156", type: "cohort", year: 2005 },
    { id: "r16", citation: "Kwee RM, Kwee TC. Ultrasonography in diagnosing clinically occult groin hernia: systematic review and meta-analysis. Eur Radiol. 2018;28(11):4550-60.", pmid: "29761361", doi: "10.1007/s00330-018-5489-9", type: "meta-analysis", year: 2018 },
    { id: "r17", citation: "Lockhart K, Dunn D, Teo S, et al. Mesh versus non-mesh for inguinal and femoral hernia repair. Cochrane Database Syst Rev. 2018;9:CD011517.", pmid: "30209805", doi: "10.1002/14651858.CD011517.pub2", type: "systematic-review", year: 2018 },
    { id: "r18", citation: "Fitzgibbons RJ Jr, Giobbie-Hurder A, Gibbs JO, et al. Watchful waiting vs repair of inguinal hernia in minimally symptomatic men: a randomized clinical trial. JAMA. 2006;295(3):285-92.", pmid: "16418463", doi: "10.1001/jama.295.3.285", type: "rct", year: 2006 },
    { id: "r19", citation: "Fitzgibbons RJ Jr, Ramanan B, Arya S, et al. Long-term results of a randomized controlled trial of a nonoperative strategy (watchful waiting) for men with minimally symptomatic inguinal hernias. Ann Surg. 2013;258(3):508-15.", pmid: "24022443", doi: "10.1097/SLA.0b013e3182a19725", type: "rct", year: 2013 },
    { id: "r20", citation: "Thompson JS, Gibbs JO, Reda DJ, et al. Does delaying repair of an asymptomatic hernia have a penalty? Am J Surg. 2008;195(1):89-93.", pmid: "18070730", doi: "10.1016/j.amjsurg.2007.07.021", type: "rct", year: 2008 },
    { id: "r21", citation: "Sayadi Shahraki M, Mahmoudieh M, Keleidari B, et al. The effect of internal mesh fixation and external fixation (inguinal hernia truss) on postoperative complications in patients with inguinal hernia undergoing totally extraperitoneal laparoscopic hernioplasty. Adv Biomed Res. 2022;11:49.", pmid: "35982862", doi: "10.4103/abr.abr_140_21", type: "rct", year: 2022 },
    { id: "r22", citation: "Shologan A, Farooq O, Bostick G, et al. A pilot randomized controlled trial examining the feasibility of perioperative rehabilitation for inguinal hernia repair surgery. PLoS One. 2025;20(5):e0324907.", pmid: "40403095", doi: "10.1371/journal.pone.0324907", type: "rct", year: 2025 }
  ],

  animation: {
    title: "How an inguinal hernia develops",
    phases: [
      {
        type: "moi", label: "Raised pressure", duration: 7, view: "anterior", environment: "gym",
        actors: [{ id: "athlete", kit: "worker" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.2, pose: "lift-squat", root: { x: 0 } },
          { t: 2.6, pose: "carry", root: { x: 0 }, ease: "out" },
          { t: 4.2, pose: "carry", root: { x: 0 } },
          { t: 5.4, pose: "lift-squat", root: { x: 0 } },
          { t: 6.6, pose: "stand", root: { x: 0 } }
        ],
        props: [{ id: "load", type: "kettlebell", attach: "handR" }],
        forces: [
          { t: [2.4, 4.6], at: "abdomen", dir: "down", label: "Breath held: pressure inside the abdomen rises" },
          { t: [2.8, 5.0], at: "groinR", dir: "lateral", label: "Pressure pushes on the groin wall" }
        ],
        highlights: [{ t: [2.4, 7], at: "groinR" }],
        slowmo: [{ t: [2.4, 3.6], rate: 0.5 }],
        captions: [
          { t: 0, text: "A groin hernia is a surgical-referral condition. We look at how it forms." },
          { t: 1.2, text: "A heavy lift starts with a deep squat, and many people hold their breath." },
          { t: 2.6, text: "Bracing and breath-holding raise the pressure inside the abdomen." },
          { t: 3.6, text: "That pressure concentrates on the weakest part of the groin wall." },
          { t: 5.0, text: "Repeated or sustained straining can open a weak point or enlarge an existing one." },
          { t: 6.2, text: "The patient may notice a groin bulge that settles when lying down." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "groinR",
        captions: [{ t: 0, text: "Zooming into the right groin from the front." }]
      },
      {
        type: "closeup", label: "Inside the groin", duration: 11, scene: "pelvis-anterior",
        actions: [
          { t: 0, do: "highlight", target: "inguinalCanal" },
          { t: 0.3, do: "label", target: "inguinalCanal", text: "Inguinal canal" },
          { t: 1.0, do: "arrow", at: "deepInguinalRing", dir: "anterior", label: "Deep ring: entry for indirect hernia" },
          { t: 1.0, do: "arrow", at: "superficialInguinalRing", dir: "inferior", label: "Superficial ring: exit" },
          { t: 2.2, do: "stretch", target: "transversusAbdominis", amount: 0.2, dur: 1.0 },
          { t: 2.6, do: "pressure", target: "inguinalCanal", amount: 0.6, dur: 1.4 },
          { t: 3.6, do: "stretch", target: "conjointTendon", amount: 0.4, dur: 1.2 },
          { t: 4.4, do: "degenerate", target: "conjointTendon", dur: 1.4 },
          { t: 4.8, do: "label", target: "conjointTendon", text: "Weak posterior wall (direct hernia site)" },
          { t: 5.6, do: "swell", target: "inguinalCanal", amount: 0.7, dur: 1.4 },
          { t: 5.8, do: "label", target: "inguinalCanal", text: "Sac and contents push into the canal (schematic)" },
          { t: 7.0, do: "irritate", target: "ilioinguinalNerve" },
          { t: 7.0, do: "pain", at: "superficialInguinalRing", hold: 3 },
          { t: 8.0, do: "reset", target: "transversusAbdominis" },
          { t: 9.0, do: "camera", at: "deepInguinalRing", zoom: 1.6, dur: 1.0 }
        ],
        captions: [
          { t: 0, text: "The inguinal canal runs from the deep ring to the superficial ring above the inguinal ligament." },
          { t: 1.0, text: "An indirect hernia enters at the deep ring and follows the canal." },
          { t: 2.4, text: "When pressure rises, transversus abdominis and the posterior wall are loaded." },
          { t: 3.6, text: "If the posterior wall is weak, the conjoint tendon and fascia stretch." },
          { t: 4.8, text: "A direct hernia bulges forward through that weakened wall." },
          { t: 5.8, text: "This scene has no hernia sac, so swelling of the canal stands in for the bulge." },
          { t: 7.0, text: "A stretched ilioinguinal nerve may add burning or aching pain." },
          { t: 9.0, text: "Trapped contents can be strangulated. That is an emergency: refer, never push." }
        ]
      },
      {
        type: "micro", label: "Wall repair", duration: 10, tissue: "fascia",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.0, stage: "microtears" }, { t: 4.0, stage: "degeneration" },
          { t: 6.0, stage: "thickening" }, { t: 8.0, stage: "remodelling" }
        ],
        timeLabels: [{ t: 2.0, text: "Repeated load" }, { t: 4.0, text: "Weak wall" }, { t: 6.0, text: "Scar and mesh integrate" }, { t: 8.0, text: "Months of remodelling" }],
        captions: [
          { t: 0, text: "Schematic (generic fascia model): dense, aligned collagen stands in for the groin wall." },
          { t: 2.0, text: "Repeated pressure loads the wall and can fatigue it." },
          { t: 4.0, text: "A weakened wall lets contents through. Collagen biology and ageing contribute." },
          { t: 6.0, text: "After surgical repair, scar tissue builds in and around the repair and any mesh." },
          { t: 8.0, text: "Remodelling continues for months, which is why loading is built up in stages." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-11", team: "SP4" }
};
