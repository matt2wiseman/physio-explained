export default {
  id: "femoral-hernia",
  name: "Femoral hernia",
  shortName: "Femoral hernia",
  aka: ["femoral rupture", "femoral canal hernia", "groin hernia below the inguinal ligament", "thigh-groin lump", "Richter hernia (femoral)", "strangulated femoral hernia"],
  region: "chest-abdomen",
  tissues: ["fascia", "vascular"],
  onset: "acute-or-gradual",
  mechanismType: ["insidious", "overuse", "degenerative"],
  populations: ["women, especially older women", "older adults", "people with chronic cough or constipation", "people in heavy manual work"],
  sports: [],
  urgency: "urgent",
  summary: "A bulge through the femoral canal, below and lateral to the pubic tubercle. It is far more likely than an inguinal hernia to strangulate, so a suspected femoral hernia needs urgent surgical referral.",
  keyFacts: [
    { label: "Top clinical message", value: "Any suspected femoral hernia needs urgent surgical referral, and any tender, irreducible or obstructive picture is an emergency" },
    { label: "Incidence", value: "About 2–4% of groin hernias, but 22.4% of groin hernia operations in women versus 1.1% in men (Swedish register)" },
    { label: "Emergency rate", value: "35.9% of femoral repairs were emergencies versus 4.9% of inguinal repairs (Swedish register); bowel resection in 22.7% of emergency femoral repairs" },
    { label: "Key test", value: "Lump or cough impulse below and lateral to the pubic tubercle, below the inguinal ligament; palpate the femoral canal in every groin lump" },
    { label: "Imaging", value: "Ultrasound separates inguinal from femoral hernia in 94.4–99.1% in a meta-analysis of occult hernia studies; CT in an emergency" },
    { label: "Typical recovery", value: "Often a few days to a few weeks of reduced activity after elective repair; longer after emergency surgery with bowel resection" }
  ],
  overview: "A femoral hernia passes through the femoral canal, the medial compartment of the femoral sheath, and appears as a lump below the inguinal ligament and lateral to the pubic tubercle. Femoral hernias account for 2–4% of all groin hernias [r1]. Women are over-represented: in Swedish register data, femoral repairs made up 22.4% of groin hernia operations in women but 1.1% in men [r2].\n\nThe defining clinical problem is risk. In the Swedish Hernia Register, 35.9% of femoral hernia repairs were emergency operations compared with 4.9% of inguinal hernia repairs, and 22.7% of emergency femoral repairs needed bowel resection [r1]. An emergency femoral operation was associated with a 10-fold increase in mortality risk, whereas elective repair did not exceed the general population risk [r1]. The HerniaSurge guideline lists female sex, femoral hernia and previous groin-hernia hospitalisation as risk factors for incarceration or strangulation, and suggests timely mesh repair for femoral hernias when expertise is available [r3].\n\nThis is a recognise-refer-rehabilitate page. Exercise, manual therapy and trusses do not treat a femoral hernia. The physiotherapist's roles are to avoid missing it (it is commonly mistaken for an inguinal hernia or a groin lymph node), to refer urgently, and to rehabilitate safely after repair.",

  epidemiology: {
    text: "Femoral hernias are uncommon overall but not in women. In the Swedish Hernia Register (1992–2006), 3,980 femoral repairs were recorded (2,490 in women and 1,490 in men), accounting for 2–4% of all groin hernias. 35.9% of femoral repairs were emergencies versus 4.9% of 138,309 inguinal repairs; bowel resection occurred in 22.7% of emergency femoral repairs and 5.4% of emergency inguinal repairs. Women had a higher emergency rate than men (40.6% versus 28.1%), and emergency femoral surgery was associated with a 10-fold increased mortality risk [r1]. In an earlier Swedish analysis, femoral hernia operations made up 22.4% of groin hernia operations in women and 1.1% in men, and 36.5% of femoral hernias were operated on emergently versus 5.1% of inguinal hernias; mortality risk after femoral hernia operation was increased 7-fold in both sexes [r2]. In a Swedish women-only analysis of 6,895 groin hernia repairs, 16.9% of women had emergency operations (men 5.0%), and femoral hernias were found at reoperation in 41.6% of women who had a direct or indirect inguinal hernia at the primary operation (men 4.6%) [r4]. In a retrospective Turkish series of 685 groin hernia repairs, incarceration and strangulation rates were significantly higher in women and in femoral hernias, and advanced age and delayed admission were also linked with unfavourable outcomes [r5].",
    riskFactors: {
      intrinsic: [
        "Female sex: a markedly greater proportion of emergency repairs in women (16.9% versus 5.0% in men) [r4]",
        "Older age and delayed presentation: linked with unfavourable outcomes after groin hernia repair [r5]",
        "A previous groin hernia repair or groin hernia hospitalisation (guideline-listed risk factor for incarceration or strangulation) [r3]",
        "Femoral hernia type itself: a high risk of incarceration and strangulation [r1,r3,r5]"
      ],
      extrinsic: [
        "Repeated raised intra-abdominal pressure: chronic cough, constipation, heavy lifting (clinical reasoning; not quantified for femoral hernia in the sources read)",
        "Missed diagnosis at a first assessment or operation: femoral hernias were found at reoperation in 41.6% of women with an apparent inguinal hernia at primary operation [r4]",
        "Delay in examining the groin in a patient with bowel obstruction: in a Swedish review of deaths after groin hernia surgery, women and patients with femoral hernia were less likely to have a groin examination documented [r6]"
      ]
    }
  },

  mechanism: {
    summary: "The femoral canal is a small, rigid-walled opening under the inguinal ligament. Repeated or sustained rises in intra-abdominal pressure push preperitoneal fat, omentum or a loop of bowel into the canal. Because the neck is narrow and bounded by firm ligament, the contents can easily become trapped and their blood supply compromised, which explains the high strangulation risk. There is usually no single injury moment.",
    sequence: [
      "A potential weakness exists at the femoral ring beneath the inguinal ligament. It is more often symptomatic in women (the sex distribution of femoral repairs is established [r1,r2]; the anatomical reason is not established in the sources read).",
      "Intra-abdominal pressure rises with coughing, straining at stool or lifting.",
      "Preperitoneal fat, omentum or bowel enters the femoral ring and sits in the femoral canal.",
      "A small lump appears below and lateral to the pubic tubercle. It may be tiny and easy to miss, particularly in an obese or older patient (clinical teaching).",
      "The narrow neck traps the contents. Venous return is compromised first, then arterial inflow, producing tenderness, irreducibility and ischaemia (pathophysiological convention).",
      "Only part of the bowel wall may be trapped (Richter hernia), which can produce strangulation without classic obstruction [r7]."
    ],
    variants: [
      { name: "Elective (reducible or minimally symptomatic) femoral hernia", description: "A groin lump or dragging discomfort found on examination. It still needs timely surgical review because the strangulation risk is high [r1,r3]." },
      { name: "Incarcerated or strangulated femoral hernia", description: "An irreducible, tender lump with or without bowel obstruction. An emergency femoral operation was associated with a 10-fold increase in mortality risk, whereas elective repair did not exceed the general population risk [r1]." },
      { name: "Richter hernia", description: "Partial bowel wall entrapment. In a retrospective series, strangulated Richter hernias were most commonly femoral or inguinal, and carried greater preoperative delay, resection rate and mortality than other strangulated hernias. Signs may be innocuous and misleading [r7]." },
      { name: "Missed femoral hernia", description: "A femoral hernia misdiagnosed as inguinal. In women diagnosed with a direct or indirect hernia at primary operation, a femoral hernia was found at reoperation in 41.6% [r4]." }
    ]
  },

  anatomy: {
    text: "The femoral canal is the medial compartment of the femoral sheath, lying below the inguinal ligament and medial to the femoral vein. Its opening (the femoral ring) is bounded in front by the inguinal ligament, behind by the pectineal ligament and medially by the lacunar ligament. The femoral vein is on its lateral side. Because several of these borders are firm ligament, the neck of a femoral hernia has little room to stretch. An inguinal hernia, in contrast, lies above and medial to the pubic tubercle and above the inguinal ligament. A femoral hernia emerges below the inguinal ligament, below and lateral to the pubic tubercle, and may rise up in front of the ligament, which is one reason it is mistaken for an inguinal hernia.",
    structures: [
      { name: "Inguinal ligament", role: "Forms the upper (anterior) border of the femoral ring and is the landmark that separates inguinal (above) from femoral (below) hernias." },
      { name: "Pubic tubercle", role: "The bony landmark. Inguinal hernias lie above and medial to it. Femoral hernias emerge below and lateral to it." },
      { name: "Femoral canal and ring", role: "The medial compartment of the femoral sheath. Normally holds fat and lymphatics (clinical anatomy). A hernia here has a narrow, rigid neck." },
      { name: "Pectineal (Cooper's) and lacunar ligaments", role: "Firm posterior and medial borders of the ring. Their rigidity limits expansion and favours strangulation (clinical anatomy)." },
      { name: "Femoral vein and artery", role: "Lie lateral to the canal. An enlarging hernia may compress the vein." },
      { name: "Inguinal lymph nodes", role: "Usually palpable in the femoral triangle area and the main differential for a femoral lump." }
    ]
  },

  pathophysiology: {
    tissueDamage: "A femoral hernia is a failure of the femoral ring to contain abdominal contents. The harm comes from entrapment in a narrow, rigid-bordered canal. Entrapped bowel or omentum first suffers venous congestion, which raises tissue pressure and swelling and then impairs arterial inflow, producing ischaemia, necrosis and perforation. Registry data show the consequence: 35.9% of femoral hernia repairs were emergencies and 22.7% of emergency femoral repairs needed bowel resection [r1].\n\nMortality follows the same pattern. After elective femoral repair the mortality risk did not exceed that of the general population, while emergency femoral repair was associated with a 10-fold increase [r1]. Mortality after groin hernia surgery was about 7-fold higher after emergency operation and 20-fold if bowel resection was needed [r2]. Delay matters: in a Nigerian series of complicated groin hernias (inguinal and femoral), 60.2% of bowel resections were in patients who presented more than 72 hours after onset [r8]. Timely emergency surgery can have good results: in a UK series of 79 emergency groin hernia repairs, 2.5% needed small bowel resection and 2.5% died within 30 days [r9].",
    structures: [
      { name: "Femoral ring and canal", effect: "Narrow neck bounded by inguinal, pectineal and lacunar ligaments that traps contents." },
      { name: "Peritoneal sac and contents", effect: "Fat, omentum or bowel, sometimes only part of the bowel wall (Richter hernia), can be trapped and strangulated [r7]." },
      { name: "Femoral vein", effect: "Lies lateral to the canal and may be compressed by an enlarging hernia." },
      { name: "Inguinal ligament", effect: "Forms the anterior edge of the ring. A hernia that rises in front of it can mimic an inguinal hernia, which is one source of misdiagnosis [r4]." }
    ],
    muscles: [
      { name: "Abdominal wall muscles (transversus abdominis, obliques, rectus)", effect: "Brace the trunk and raise intra-abdominal pressure during lifting, coughing and straining. They do not close the femoral ring." },
      { name: "Pectineus and adductor longus", effect: "Form the floor of the femoral triangle. Pain from the lump can limit hip movement and adductor use (clinical reasoning)." },
      { name: "Pelvic floor and diaphragm", effect: "Co-contract with the abdominal wall. Breath-holding during effort raises pressure on the groin." }
    ],
    cellular: [
      { phase: "Venous congestion (trapped contents)", timing: "Minutes to hours", description: "Reduced venous return raises pressure and swelling within the entrapped segment." },
      { phase: "Ischaemia", timing: "Hours", description: "Arterial inflow is compromised. The wall becomes ischaemic, with cell injury and increasing pain." },
      { phase: "Necrosis and perforation", timing: "Hours to days", description: "Bowel wall necrosis, bacterial translocation and perforation. Delay beyond 72 hours was associated with more resections in one series [r8]." },
      { phase: "Repair: inflammatory", timing: "Days 0–5 after surgery", description: "Haemostasis and acute inflammation. Pain, bruising and swelling are expected." },
      { phase: "Repair: proliferative and remodelling", timing: "Week 1 to 12 months", description: "Collagen deposition and then maturation of the repair (general wound-healing biology). Loading is graded accordingly." }
    ],
    systems: [
      { system: "Gastrointestinal", effect: "Obstruction (colicky pain, vomiting, distension, no stool or flatus) and, if strangulated, ischaemia and perforation. Incarcerated hernia is the second most common cause of small bowel obstruction and the leading cause of bowel strangulation [r6]." },
      { system: "Systemic and inflammatory", effect: "Sepsis, dehydration and electrolyte disturbance follow bowel ischaemia. In Swedish data, sepsis, pulmonary disease and malignancy were more common causes of death after emergency groin hernia surgery than after elective surgery [r6]." },
      { system: "Vascular", effect: "Venous compression at the ring; the lump lies next to the femoral vein." },
      { system: "Nervous system and pain", effect: "Groin nerve irritation, or chronic postoperative inguinal pain after repair (about 10–12% clinically significant after groin hernia repair, with female sex a listed risk factor) [r3]." },
      { system: "Psychological and care-seeking", effect: "A small, painless lump may be ignored or dismissed. Women and patients with femoral hernia were less likely to have a groin examination documented when presenting with obstruction [r6]." }
    ]
  },

  grading: {
    system: "Clinical status (practical triage). HerniaSurge suggests the EHS classification to stratify inguinal hernia patients [r3]; this triage is a clinical convention",
    grades: [
      { grade: "Reducible femoral hernia", description: "Lump below and lateral to the pubic tubercle that returns when lying down. No bowel symptoms.", prognosis: "Urgent (not routine) surgical referral. The emergency rate for femoral repair was far higher than for inguinal repair, so watchful waiting is not supported by the evidence in this page [r1,r3]." },
      { grade: "Irreducible (incarcerated)", description: "The lump cannot be pushed back. May be tender or painless.", prognosis: "Emergency assessment. Do not attempt forceful reduction." },
      { grade: "Obstructed", description: "Colicky pain, vomiting, distension, no stool or flatus.", prognosis: "Emergency. Bowel obstruction increases the odds of bowel resection about threefold in one series of incarcerated groin hernias [r10]." },
      { grade: "Strangulated", description: "Tender, tense, red or dusky lump with severe pain and often systemic upset.", prognosis: "Emergency surgery. An emergency femoral operation was associated with a 10-fold increase in mortality risk, whereas elective repair did not exceed the general population risk [r1]." }
    ]
  },

  timeframes: {
    summary: "Femoral hernia needs timely surgery rather than a waiting period. After elective repair, HerniaSurge recommends resuming normal activity as soon as comfortable [r3], and non-restrictive advice was associated with shorter convalescence after laparoscopic groin hernia repair [r11]. After emergency surgery, especially with bowel resection or a laparotomy, recovery is longer and follows the surgeon's plan. The timing below is a clinical convention.",
    healing: [
      { phase: "Post-repair inflammatory phase", startDay: 0, endDay: 5, description: "Pain, bruising and swelling. Early walking encouraged (clinical convention)." },
      { phase: "Proliferative phase", startDay: 5, endDay: 42, description: "Collagen deposition in the repair. Graded return to daily activity and light work." },
      { phase: "Early remodelling (graded loading)", startDay: 42, endDay: 90, description: "Scar strengthens. Progressive resistance and trunk loading if symptom-free (clinical convention)." },
      { phase: "Late remodelling and chronic pain window", startDay: 90, endDay: 365, description: "Scar matures. Bothersome pain persisting beyond 3 months is chronic postoperative inguinal pain and needs review [r3]." }
    ],
    milestones: [
      { label: "Walking independently", day: 2, note: "Short, non-restrictive advice was associated with shorter convalescence after laparoscopic repair [r11]" },
      { label: "Return to desk or light work (elective repair)", day: 10, note: "Wide individual variation [r11]. Sickness absence after repair rose with the load lifted at work [r12]" },
      { label: "Return to moderate gym and cardio", day: 28, note: "Clinical convention, pain-guided" },
      { label: "Return to heavy work or heavy lifting (criteria-based)", day: 56, note: "Clinical convention and surgeon-dependent" },
      { label: "Full unrestricted activity and sport", day: 84, note: "Clinical convention. Longer after emergency surgery or bowel resection" }
    ],
    returnToSport: "Criteria-based and surgeon-dependent. HerniaSurge recommends resuming normal activity as soon as comfortable [r3]. After emergency repair or bowel resection, the surgeon's restrictions apply and heavy lifting is usually delayed longer (clinical convention). No femoral-specific return-to-sport data were identified."
  },

  clinicalPresentation: {
    symptoms: [
      "A small groin or upper thigh lump that may be painless and easily missed",
      "Dragging or aching in the groin, sometimes worse on standing, coughing or lifting",
      "Sudden pain in a previously painless lump (possible incarceration)",
      "Abdominal pain, vomiting, distension or constipation: bowel obstruction. May be the only presentation, with no obvious lump, especially in older women (clinical teaching) [r6]",
      "No symptoms at all, with the lump found incidentally on examination"
    ],
    signs: [
      "A lump or cough impulse below the inguinal ligament and lateral to the pubic tubercle",
      "A firm, globular lump that may be irreducible, with or without tenderness",
      "Overlying skin redness, warmth or dusky colour: concern for strangulation",
      "Abdominal distension or tenderness in an obstructed patient",
      "A non-tender lump may still be a femoral hernia. Absence of tenderness does not exclude strangulation, particularly with Richter hernia [r7]"
    ]
  },

  assessment: {
    subjective: [
      "Onset, duration and any change in lump size or pain",
      "Position of the lump: above or below the groin crease; any history of coughing or straining",
      "Bowel symptoms: vomiting, colicky pain, distension, absent stool or flatus (red flags)",
      "Previous groin hernia or abdominal surgery. A history of groin hernia hospitalisation is a risk factor for incarceration [r3]",
      "Chronic cough, constipation, heavy lifting at work, obesity, smoking",
      "Women: pregnancy, since groin swelling in pregnancy is most often self-limited round ligament varicosity, but a femoral hernia must still be considered [r3]",
      "General health, anticoagulants, and fitness for surgery (for onward referral)"
    ],
    observation: [
      "Inspect both groins and upper thighs standing, undressed from the waist down, at rest and coughing",
      "Compare sides; a femoral hernia can be small and hidden in a skin fold",
      "Skin colour: redness, dusky or purple change",
      "General appearance: pallor, hydration, distress, abdominal distension"
    ],
    palpation: [
      "Palpate relative to the pubic tubercle and inguinal ligament. Femoral: below and lateral to the tubercle. Inguinal: above and medial to it.",
      "Feel for a cough impulse and gentle reducibility. Do not apply force to a tender or irreducible lump.",
      "Palpate the whole femoral triangle, and also palpate inguinal lymph nodes",
      "Always palpate the femoral canal even if an inguinal hernia is found, because both may coexist and femoral hernias are frequently missed in women [r4]"
    ],
    rangeOfMotion: [
      "Hip flexion, abduction and internal rotation to exclude hip-related groin pain",
      "Painful hip movement is not expected from a hernia alone"
    ],
    strength: [
      "Resisted hip flexion and adduction as part of differential screening; reproduction of familiar pain points toward musculoskeletal groin pain rather than hernia",
      "Trunk and hip strength baselines are for post-repair rehabilitation, not diagnosis"
    ],
    neuro: [
      "Sensation over the anteromedial thigh and genital region (ilioinguinal and genitofemoral territories), especially after repair (clinical convention)",
      "Leg swelling or venous congestion if a large hernia compresses the femoral vein"
    ],
    functional: [
      "Cough, Valsalva and standing-to-supine behaviour of the lump",
      "Observe lifting and breathing (breath-holding) in post-repair patients",
      "Walking, stairs and sit-to-stand tolerance in the early post-operative period"
    ],
    specialTests: [
      { name: "Standing cough impulse with femoral canal palpation", purpose: "Detect a femoral hernia and separate it from an inguinal hernia", procedure: "With the patient standing, palpate the area below and lateral to the pubic tubercle (below the inguinal ligament) during cough or Valsalva. Examine both sides, and compare with the inguinal region.", positive: "A lump or impulse below and lateral to the pubic tubercle. Femoral hernias are easily missed: they were found at reoperation in 41.6% of women with an apparent inguinal hernia at the first operation, so check the femoral canal specifically in any groin lump [r4].", refs: ["r4"] },
      { name: "Reducibility and tenderness check", purpose: "Identify incarceration or strangulation", procedure: "With the patient lying down, gently check whether the lump reduces without force. Note tenderness, tension, skin change and any abdominal signs.", positive: "An irreducible, tense or tender lump with skin change or bowel symptoms is an emergency. Do not repeat or force reduction.", refs: [] },
      { name: "Lymph node versus hernia discrimination", purpose: "Avoid mislabelling a femoral hernia as a lymph node", procedure: "Check for a cough impulse and reducibility, examine for other nodal groups and look for a source (leg, foot, perineum, genital skin).", positive: "A firm lump with no cough impulse that is not reducible may be a node. A hard-to-classify lump below the inguinal ligament needs ultrasound or surgical review rather than reassurance (clinical teaching; no accuracy data cited).", refs: [] }
    ],
    clinicalRules: [
      { name: "Examine the femoral canal in every groin lump", description: "In a Swedish register analysis, 41.6% of women who had a direct or indirect hernia at primary repair were found to have a femoral hernia at reoperation, versus 4.6% of men [r4]. HerniaSurge suggests laparo-endoscopic repair in women partly to avoid missing a femoral hernia [r3]." }
    ],
    outcomeMeasures: [
      { name: "Pain (NRS 0–10) at rest, on cough and with activity", use: "Monitor post-repair recovery and flag chronic pain at 3 months [r3]" },
      { name: "Return-to-work and activity time", use: "Standard post-repair outcomes. Strenuous work and expectation of a long recovery predicted prolonged convalescence in laparoscopic repair studies [r11]" },
      { name: "Abdominal and groin symptoms diary", use: "Track bowel symptoms, lump behaviour and wound status for early warning of complications" },
      { name: "Walking tolerance and sit-to-stand test", use: "Simple functional measures in the early post-operative phase (clinical practice)" }
    ],
    imaging: [
      { modality: "Ultrasound", indication: "When examination is equivocal, to separate inguinal from femoral hernia or from a lymph node, or in a woman with a small lump", findings: "In a meta-analysis of occult groin hernia studies, inguinal and femoral hernias were correctly classified in 94.4–99.1% of cases, and pooled positive predictive value was 85.6%. Sensitivity and specificity cannot be reliably determined, and accuracy depends on the examiner [r13]." },
      { modality: "CT abdomen and pelvis", indication: "Emergency presentation with obstruction and no clear groin finding, or suspected strangulation. Surgical decision.", findings: "Shows the sac, bowel in the canal, obstruction and signs of ischaemia (clinical practice; not covered by the sources read). A patient with bowel obstruction should still have a groin examination, because delay in recognising a hernia increases time to surgery [r6]." },
      { modality: "MRI", indication: "Rarely needed for femoral hernia. Used for persistent unexplained groin pain after a hernia has been excluded.", findings: "Alternative diagnoses such as hip, pubic or adductor pathology. Dynamic MRI is rarely needed for hernia detection [r3]." }
    ]
  },

  differentials: [
    { name: "Inguinal hernia (direct or indirect)", id: "inguinal-hernia", distinguishing: "Lump above and medial to the pubic tubercle and above the inguinal ligament. A femoral hernia may be mistaken for it, and in women one is often missed at first operation [r4]." },
    { name: "Inguinal lymphadenopathy", distinguishing: "Firm, often multiple nodes without a cough impulse. Look for a source of infection or malignancy. A femoral hernia is not reducible but is often a single globular lump with an impulse." },
    { name: "Inguinal-related groin pain", id: "inguinal-related-groin-pain", distinguishing: "Athletic groin pain with canal tenderness and no palpable hernia. A femoral lump below the inguinal ligament is not this condition." },
    { name: "Adductor-related groin pain", id: "adductor-related-groin-pain", distinguishing: "Tenderness at the adductor longus origin and pain with resisted adduction; no lump or cough impulse." },
    { name: "Iliopsoas-related groin pain", id: "iliopsoas-related-groin-pain", distinguishing: "Pain with resisted hip flexion and iliopsoas stretch; no lump." },
    { name: "Saphena varix, femoral artery aneurysm or pseudoaneurysm", distinguishing: "A pulsatile or compressible vascular lump near the femoral vessels. Check for a thrill or pulsation and consider ultrasound before any pressure." },
    { name: "Psoas abscess or cold abscess, or soft-tissue tumour", distinguishing: "Non-reducible swelling, often with fever or systemic features, or a slow-growing mass. Needs urgent medical imaging." },
    { name: "Umbilical or epigastric hernia", id: "umbilical-epigastric-hernia", distinguishing: "Midline bulge at or above the umbilicus, not at the groin." }
  ],
  redFlags: [
    "A tender, irreducible, red or dusky groin or upper-thigh lump with severe pain: suspect incarceration or strangulation. Do not push on it. Send to the emergency department immediately.",
    "Vomiting, abdominal distension, colicky abdominal pain or absent stool or flatus, with or without a visible lump: suspect bowel obstruction from a hernia. Examine the groin of every patient with bowel obstruction, because delayed recognition of a groin hernia increases time to surgery and risk [r6].",
    "A new groin lump in a woman, or any lump below and lateral to the pubic tubercle: treat as a femoral hernia until proved otherwise and arrange urgent surgical review, even if painless [r1,r3].",
    "Sudden increase in pain, size or tenderness of a previously reducible lump, or an irreducible lump that was previously reducible: same-day emergency assessment.",
    "Sepsis features (fever, rigors, tachycardia, hypotension) with a groin lump: emergency department.",
    "Painless lump with bowel upset in an older patient: Richter hernia can strangulate without classic obstruction. Do not reassure [r7].",
    "After repair: spreading redness, discharge, fever, a rapidly enlarging swelling, recurrent lump, or new bowel obstruction symptoms: contact the surgical team or emergency department urgently. Bothersome pain beyond 3 months needs review for chronic postoperative inguinal pain [r3]."
  ],

  management: {
    principles: "Recognise, refer urgently and rehabilitate after repair. Femoral hernias are at high risk of strangulation, particularly in women, so a suspected femoral hernia should be referred for timely surgery rather than observed [r1,r3]. The registry data supporting this are observational, but the size of the difference in emergency rate and mortality is consistent across studies [r1,r2,r4,r5]. After repair, rehabilitation is a criteria-based return to activity. HerniaSurge recommends resuming normal activity as soon as comfortable after repair [r3]. There is no evidence that exercise, manual therapy, taping or a truss closes or controls a femoral hernia, and none should be promised.",
    medical: [
      { name: "Urgent or timely surgical repair with mesh", description: "HerniaSurge suggests timely mesh repair by a laparo-endoscopic approach for femoral hernias when expertise is available [r3]. In Swedish register data on elective femoral repair, laparoscopic (HR 0.31) and open preperitoneal mesh (HR 0.28) techniques had fewer reoperations than suture repair, and the authors concluded femoral hernias should be operated on with high priority and repaired with a mesh [r1]. Observational evidence.", evidence: "limited", recommendation: "recommended", refs: ["r1", "r3"] },
      { name: "Emergency surgery for incarcerated, obstructed or strangulated hernia", description: "Urgent repair with bowel assessment and resection if non-viable. Emergency repair carries a higher mortality risk than elective repair [r1,r2]. In a UK series, emergency groin hernia repair achieved low resection and mortality rates when carried out promptly [r9].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r2", "r9"] },
      { name: "Watchful waiting", description: "HerniaSurge suggests watchful waiting only for asymptomatic or minimally symptomatic male inguinal hernia patients [r3]. This suggestion applies to inguinal hernia in men, not to femoral hernia, which has a high strangulation risk [r3]. There is no evidence supporting watchful waiting for femoral hernia in the sources read.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Laparo-endoscopic repair in women", description: "HerniaSurge suggests that women with groin hernias undergo laparo-endoscopic repair, provided expertise is available, to reduce chronic pain and avoid missing a femoral hernia [r3]. In Swedish register data, 41.6% of women with an apparent direct or indirect hernia at primary operation had a femoral hernia at reoperation [r4].", evidence: "limited", recommendation: "consider", refs: ["r3", "r4"] },
      { name: "Mesh versus non-mesh repair in general", description: "A Cochrane review of mesh versus non-mesh repair found mesh probably reduces recurrence (RR 0.46; one recurrence prevented per 46 mesh repairs). All included studies specified inguinal hernias and only two reported including femoral hernias, so evidence specific to femoral repair is limited [r14].", evidence: "limited", recommendation: "consider", refs: ["r14", "r1"] },
      { name: "Truss or external hernia support", description: "A truss does not treat a femoral hernia, and a hard-to-reduce femoral lump is a hazard under pressure. No evidence supporting a truss for femoral hernia was identified in the sources read.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Recognition, triage and urgent referral", description: "Perform a cough-impulse examination in every groin lump, document the lump's position relative to the pubic tubercle, check reducibility, palpate the femoral canal and screen the red flags. Arrange urgent surgical review for a suspected femoral hernia and emergency department transfer for any irreducible, tender, discoloured or obstructive picture. This is the physiotherapist's most important intervention.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Advice on straining and lifting while awaiting surgery", description: "Avoid heavy lifting, breath-holding and straining at stool until repaired. The effect of this on strangulation risk has not been tested. Advice is conservative, and surgery should not be delayed to apply it.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early mobilisation and non-restrictive activity advice after elective repair", description: "Walk from day 0 and resume normal activity as soon as comfortable [r3]. A systematic review of laparoscopic groin hernia repair found non-restrictive recommendations associated with shorter convalescence without a rise in pain, complications or recurrence [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r11"] },
      { name: "Graded trunk, hip and lifting rehabilitation after repair", description: "Criteria-based progression, as set out below. Timings are clinical convention. Follow the surgeon's instructions, especially after emergency surgery or bowel resection (which may involve a laparotomy incision).", evidence: "limited", recommendation: "consider", refs: ["r11", "r12"] },
      { name: "Exercise, manual therapy, taping or strapping intended to close or reduce a femoral hernia", description: "No evidence supports any of these as a way to close or cure a hernia. Pressure on an irreducible or strangulated hernia may cause harm.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Prehabilitation while awaiting surgery", description: "A pilot RCT in inguinal hernia repair found perioperative rehabilitation feasible, but it was not powered for effect and no femoral-specific data exist. Use only if the surgery date is not imminent and the patient is stable [r15].", evidence: "very-limited", recommendation: "consider", refs: ["r15"] }
    ],
    education: [
      "A femoral hernia is a weak spot in the groin, and it is more likely than most hernias to get trapped. It cannot be treated with exercise, so you need to see a surgeon soon.",
      "Go straight to the emergency department if the lump becomes hard, tender or red, if it cannot be pushed back, or if you start vomiting or become distended.",
      "Do not push on a lump that will not go back, and do not use a truss or tight belt over it.",
      "Avoid heavy lifting and straining until it is repaired, and breathe out as you lift.",
      "After repair you are advised to resume normal activity as soon as it feels comfortable [r3]. Heavy lifting is built up gradually and cleared by your surgeon, and may be delayed longer after emergency surgery.",
      "Report spreading redness, discharge, fever, increasing swelling or a lump that returns after surgery. Groin pain that is bothersome beyond 3 months should be reviewed [r3]."
    ]
  },

  rehab: {
    overview: "Rehabilitation does not treat the hernia. It supports patients awaiting urgent surgery (modification only) and after repair (graded return to activity). HerniaSurge recommends resuming normal activity as soon as comfortable after elective repair [r3], and non-restrictive advice shortened convalescence in laparoscopic studies without more pain or recurrence [r11]. After emergency surgery, bowel resection or a laparotomy, follow the surgeon's restrictions and the incisional hernia and abdominal surgery guidance. Stages and timings are clinical convention, not trial-derived, and criteria override time. A working rule is pain at or below about 3/10 during activity and settled by the next morning (clinical convention).",
    stages: [
      {
        name: "Awaiting urgent surgery: modification only",
        timeframe: "Until repair (days)",
        goals: ["Ensure urgent surgical referral has happened and the patient knows the emergency signs", "Avoid breath-holding and straining", "Maintain gentle activity and general health"],
        precautions: ["Do not push on, strap or apply a truss over the lump", "No heavy lifting or maximal efforts", "Stop activity and seek emergency care if the lump becomes tender, hard or irreducible, or if vomiting starts"],
        exercises: [
          { name: "Gentle walking", dosage: "10–20 min as comfortable, daily", cues: "Stop if pain or lump changes.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Diaphragmatic breathing with exhale on effort", dosage: "2 × 10 breaths daily; apply during every effort", cues: "Breathe out as you stand or lift; never hold your breath.", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Sit-to-stand", dosage: "2 × 8, comfortable", cues: "Exhale as you rise; stop if you notice a bulge.", figure: { pose: "sit", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Surgical review arranged", "Symptoms stable with no red flags", "Patient understands the emergency signs"]
      },
      {
        name: "Early recovery & wound protection",
        timeframe: "Day 0 to about week 2 after repair",
        goals: ["Control pain and swelling and walk freely", "Return to daily self-care", "Avoid straining at stool and breath-holding", "Recognise wound and haematoma warning signs"],
        precautions: ["Follow the surgeon's instructions. After elective repair, guideline advice is to resume normal activity as soon as comfortable [r3]", "After emergency surgery or bowel resection, follow the surgeon's limits on lifting and trunk movement", "Report spreading redness, discharge, fever, rapidly increasing swelling or a recurrent lump immediately"],
        exercises: [
          { name: "Walking", dosage: "Several short walks daily, building to 20–30 min", cues: "Walk tall; brief rest if pain increases.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Supported sit-to-stand with exhale", dosage: "2 × 8–10, 3 times per day", cues: "Splint the groin with a cushion if helpful.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Gentle diaphragmatic breathing and pelvic floor activation", dosage: "2 × 10 breaths, 3 times per day", cues: "Relax on inhale, gentle brace on exhale.", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Supine heel slides", dosage: "2 × 10 each leg, daily", cues: "Move slowly; stop at pulling pain.", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Bowel care: fluids, fibre, exhale on straining", dosage: "Daily habit", cues: "Avoid straining at stool; seek advice for constipation." }
        ],
        progressionCriteria: ["Walking 20 minutes comfortably", "Wound clean and dry with no signs of infection or expanding haematoma", "Pain at or below about 3/10 with daily tasks", "Cleared by surgeon to progress"]
      },
      {
        name: "Restore trunk and hip control",
        timeframe: "About weeks 2–6",
        goals: ["Restore deep abdominal wall and hip control", "Return to desk or light work and light gym activity", "Rebuild confidence with movement and breathing"],
        precautions: ["No maximal lifts and no heavy loaded carries yet (clinical convention)", "Stop and reassess if a bulge, new groin pain or swelling appears", "Keep exhaling on effort"],
        exercises: [
          { name: "Dead bug (heel taps, then alternating arm and leg)", dosage: "3 × 8 each side, daily", cues: "Ribs down; exhale as you extend.", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Bird dog", dosage: "3 × 8 each side", cues: "Neutral spine; avoid rotation.", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge", dosage: "3 × 10–12", cues: "Ribs down; drive through heels.", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Side-lying clamshell", dosage: "3 × 12 each side", cues: "Hips stacked, move from the hip.", figure: { pose: "ex-clamshell", view: "lateral", props: ["mat"] } },
          { name: "Light cardio (walking, cycling)", dosage: "20–40 min, 3–5 times per week", cues: "Keep pain at or below about 3/10.", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["No groin bulge with exercise or cough", "Pain at or below about 3/10 and settled by the next morning", "Completes dead-bug and bird-dog sets with controlled breathing", "Cleared by the surgeon for resistance work"]
      },
      {
        name: "Progressive loading & return to full activity",
        timeframe: "About weeks 6–12 and beyond (criteria-based)",
        goals: ["Rebuild lower-limb and trunk strength with progressive resistance", "Return to lifting, carrying and full work or sport demands", "Long-term strength and load-monitoring plan"],
        precautions: ["Increase load only when the previous session settled by the next morning (clinical convention)", "Avoid breath-holding at maximal effort", "Stop if a bulge, burning pain or new swelling appears, and refer back to the surgeon", "After emergency surgery or bowel resection, wait for surgeon clearance before heavy loading"],
        exercises: [
          { name: "Goblet squat or leg press", dosage: "3 × 8–10, progress load weekly", cues: "Exhale as you rise; no breath-hold.", figure: { pose: "ex-squat", view: "lateral", props: ["kettlebell"] } },
          { name: "Romanian deadlift", dosage: "3 × 8–10", cues: "Hinge at the hips with a long spine.", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Forearm plank and side plank (progressing from knees)", dosage: "3 × 20–30 s", cues: "Long body, steady breathing; stop at groin pulling.", figure: { pose: "ex-plank", view: "lateral", props: ["mat"] } },
          { name: "Farmer carry", dosage: "3 × 20–30 m, progressing load", cues: "Tall posture; breathe normally.", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["kettlebell"] } },
          { name: "Step-up with controlled lowering", dosage: "3 × 8–10 each leg", cues: "Keep the pelvis level.", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Work or sport simulation: lift, carry and push tasks", dosage: "Progress to full-duty loads over 2–4 weeks", cues: "Leg-driven lifts and exhale on effort.", figure: { pose: "lift-squat", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["No lump, burning pain or swelling with loaded training", "Performs required lifting and carrying tasks with normal breathing", "Pain at or below about 2/10 and settled by the next morning", "Strength approaching pre-injury levels (clinical convention)", "Surgeon clearance for heavy work or sport"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No femoral-hernia-specific return-to-activity criteria were identified in the sources read. HerniaSurge recommends resuming normal activity as soon as comfortable [r3]. The criteria below are clinical convention for heavy work or sport",
      "Wound healed, with no lump, swelling or infection and no recurrence on examination",
      "Pain at or below about 2/10 on provocation and none at rest, with no flare the next morning",
      "Completes lifting, carrying and sport or work simulation with normal breathing and no breath-holding",
      "Strength within about 10% of the other side or pre-injury (clinical convention)",
      "Surgeon clearance, particularly after emergency surgery, bowel resection or laparotomy"
    ],
    tests: ["Cough impulse and lump check of both groins and femoral canals standing", "Pain with resisted sit-up and hip adduction (as relevant)", "Work simulation or sport-specific provocation", "Single-leg squat, hop and trunk endurance tests"]
  },
  prognosis: "Prognosis depends on timing. After elective femoral repair, mortality risk did not exceed that of the general population, while emergency femoral repair carried a 10-fold increase in mortality risk, with bowel resection in 22.7% of emergency cases [r1]. Mortality after groin hernia surgery was about 7-fold higher after emergency operation and 20-fold if bowel was resected [r2]. In elective femoral repair, laparoscopic and open preperitoneal mesh techniques had fewer reoperations than suture repair [r1]. Women had a significantly higher risk of reoperation for recurrence than men after groin hernia repair in one register analysis [r4]. After groin hernia repair, clinically significant chronic pain occurs in around 10–12%, decreasing over time, with female sex a risk factor [r3]. Sickness absence after repair rose with the load lifted at work [r12].",
  prevention: [
    "There is no proven way to prevent a femoral hernia. Avoid sustained rises in abdominal pressure where possible: treat chronic cough and constipation, and use exhale-on-effort lifting (clinical reasoning).",
    "Examine the femoral canal in every groin lump and every patient with bowel obstruction, to avoid missed or delayed diagnosis [r4,r6].",
    "Refer a suspected femoral hernia promptly. Delay raises the chance of emergency presentation, and emergency repair carries markedly higher mortality than elective repair [r1,r8].",
    "Avoid smoking and optimise weight and chronic conditions before surgery (clinical reasoning; not specifically evidenced for femoral hernia).",
    "After repair, return to activity by criteria and avoid sudden heavy loading while the scar remodels. No recurrence-prevention programme has been tested for femoral hernia."
  ],
  clinicalPearls: [
    "Femoral hernia is the groin lump you must not miss. It lies below and lateral to the pubic tubercle, and a small or deep lump can hide in a skin fold, so palpate the femoral canal in every groin examination [r4].",
    "Women with a groin lump have a femoral hernia far more often than men. Femoral repairs were 22.4% of groin hernia operations in women versus 1.1% in men, and 41.6% of women with an apparent inguinal hernia at first operation had a femoral hernia at reoperation [r2,r4].",
    "Painless does not mean safe. Richter hernia can strangulate with innocuous signs and no obstruction [r7].",
    "In any patient with bowel obstruction, examine the groin. In Swedish data, groin examination was not documented in 37% of patients admitted with obstruction who died after hernia surgery, and women and femoral hernia were less likely to be examined [r6].",
    "Watchful waiting does not apply here. HerniaSurge suggests it only for asymptomatic or minimally symptomatic male inguinal hernia patients. Refer a suspected femoral hernia for timely surgery [r1,r3].",
    "After repair, advise a positive, non-restrictive return to normal activity as soon as it is comfortable [r3,r11], but follow the surgeon's limits after emergency surgery, bowel resection or laparotomy."
  ],
  related: ["inguinal-hernia", "inguinal-related-groin-pain", "adductor-related-groin-pain", "umbilical-epigastric-hernia", "incisional-hernia"],

  references: [
    { id: "r1", citation: "Dahlstrand U, Wollert S, Nordin P, et al. Emergency femoral hernia repair: a study based on a national register. Ann Surg. 2009;249(4):672-6.", pmid: "19300219", doi: "10.1097/SLA.0b013e31819ed943", type: "cohort", year: 2009 },
    { id: "r2", citation: "Nilsson H, Stylianidis G, Haapamaki M, et al. Mortality after groin hernia surgery. Ann Surg. 2007;245(4):656-60.", pmid: "17414617", doi: "10.1097/01.sla.0000251364.32698.4b", type: "cohort", year: 2007 },
    { id: "r3", citation: "HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1-165.", pmid: "29330835", doi: "10.1007/s10029-017-1668-x", type: "clinical-practice-guideline", year: 2018 },
    { id: "r4", citation: "Koch A, Edwards A, Haapaniemi S, et al. Prospective evaluation of 6895 groin hernia repairs in women. Br J Surg. 2005;92(12):1553-8.", pmid: "16187268", doi: "10.1002/bjs.5156", type: "cohort", year: 2005 },
    { id: "r5", citation: "Akinci M, Ergul Z, Kulah B, et al. Risk factors related with unfavorable outcomes in groin hernia repairs. Hernia. 2010;14(5):489-93.", pmid: "20524024", doi: "10.1007/s10029-010-0683-y", type: "cohort", year: 2010 },
    { id: "r6", citation: "Nilsson H, Nilsson E, Angeras U, et al. Mortality after groin hernia surgery: delay of treatment and cause of death. Hernia. 2011;15(3):301-7.", pmid: "21267615", doi: "10.1007/s10029-011-0782-4", type: "cohort", year: 2011 },
    { id: "r7", citation: "Kadirov S, Sayfan J, Friedman S, et al. Richter's hernia--a surgical pitfall. J Am Coll Surg. 1996;182(1):60-2.", pmid: "8542091", type: "cohort", year: 1996 },
    { id: "r8", citation: "Ogbuanya AU, Esther AU, Onyeyirichi O, et al. Emergency presentation of groin hernia: severity and outcomes of treatment in a Nigerian tertiary hospital. West Afr J Med. 2020;37(5):468-74.", pmid: "33058121", type: "cohort", year: 2020 },
    { id: "r9", citation: "Tiernan JP, Katsarelis H, Garner JP, et al. Excellent outcomes after emergency groin hernia repair. Hernia. 2010;14(5):485-8.", pmid: "20443125", doi: "10.1007/s10029-010-0667-y", type: "cohort", year: 2010 },
    { id: "r10", citation: "Chen P, Yang W, Zhang J, et al. Analysis of risk factors associated bowel resection in patients with incarcerated groin hernia. Medicine (Baltimore). 2020;99(23):e20629.", pmid: "32502042", doi: "10.1097/MD.0000000000020629", type: "cohort", year: 2020 },
    { id: "r11", citation: "Tolver MA, Rosenberg J, Bisgaard T. Convalescence after laparoscopic inguinal hernia repair: a qualitative systematic review. Surg Endosc. 2016;30(12):5165-72.", pmid: "27059966", doi: "10.1007/s00464-016-4863-4", type: "systematic-review", year: 2016 },
    { id: "r12", citation: "Vad MV, Frost P, Svendsen SW. Occupational mechanical exposures and reoperation after first-time inguinal hernia repair: a prognosis study in a male cohort. Hernia. 2015;19(6):893-900.", pmid: "25537572", doi: "10.1007/s10029-014-1339-0", type: "cohort", year: 2015 },
    { id: "r13", citation: "Kwee RM, Kwee TC. Ultrasonography in diagnosing clinically occult groin hernia: systematic review and meta-analysis. Eur Radiol. 2018;28(11):4550-60.", pmid: "29761361", doi: "10.1007/s00330-018-5489-9", type: "meta-analysis", year: 2018 },
    { id: "r14", citation: "Lockhart K, Dunn D, Teo S, et al. Mesh versus non-mesh for inguinal and femoral hernia repair. Cochrane Database Syst Rev. 2018;9:CD011517.", pmid: "30209805", doi: "10.1002/14651858.CD011517.pub2", type: "systematic-review", year: 2018 },
    { id: "r15", citation: "Shologan A, Farooq O, Bostick G, et al. A pilot randomized controlled trial examining the feasibility of perioperative rehabilitation for inguinal hernia repair surgery. PLoS One. 2025;20(5):e0324907.", pmid: "40403095", doi: "10.1371/journal.pone.0324907", type: "rct", year: 2025 }
  ],

  animation: {
    title: "How a femoral hernia becomes dangerous",
    phases: [
      {
        type: "moi", label: "Straining", duration: 6.5, view: "anterior", environment: "home",
        actors: [{ id: "athlete", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.4, pose: "squat", root: { x: 0 } },
          { t: 3.0, pose: "squat", root: { x: 0 } },
          { t: 4.6, pose: "stand", root: { x: 0 } },
          { t: 6.0, pose: "stand", root: { x: 0 } }
        ],
        forces: [
          { t: [1.6, 4.0], at: "abdomen", dir: "down", label: "Straining raises abdominal pressure" },
          { t: [2.0, 4.4], at: "groinR", dir: "down", label: "Pressure on the femoral ring" }
        ],
        highlights: [{ t: [1.8, 6.5], at: "groinR" }],
        slowmo: [{ t: [1.8, 3.0], rate: 0.5 }],
        captions: [
          { t: 0, text: "A femoral hernia is a surgical-referral condition, and it is most common in women." },
          { t: 1.4, text: "Straining, whether lifting, coughing or at stool, raises the pressure inside the abdomen." },
          { t: 2.6, text: "The pressure pushes on a small opening beneath the inguinal ligament." },
          { t: 4.0, text: "Fat or bowel can slip through into the femoral canal." },
          { t: 5.4, text: "A small lump may appear below and lateral to the pubic tubercle, and it is easy to miss." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "groinR",
        captions: [{ t: 0, text: "Zooming into the right groin from the front." }]
      },
      {
        type: "closeup", label: "Below the ligament", duration: 10, scene: "pelvis-anterior",
        actions: [
          { t: 0, do: "highlight", target: "inguinalLigament" },
          { t: 0.3, do: "label", target: "inguinalLigament", text: "Inguinal ligament: femoral hernias emerge below it" },
          { t: 1.2, do: "arrow", at: "pubicTubercleRight", dir: "inferior", label: "Femoral hernia: below and lateral to the tubercle" },
          { t: 2.6, do: "pressure", target: "inguinalCanal", amount: 0.5, dur: 1.2 },
          { t: 3.0, do: "label", target: "inguinalCanal", text: "Inguinal canal sits above; the femoral canal is not drawn" },
          { t: 4.0, do: "stretch", target: "inguinalLigament", amount: 0.25, dur: 1.2 },
          { t: 5.2, do: "pain", at: "pubicTubercleRight", hold: 3 },
          { t: 5.4, do: "inflame", target: "inguinalLigament", amount: 0.6, dur: 1.4 },
          { t: 7.0, do: "camera", at: "pubicTubercleRight", zoom: 1.7, dur: 1.0 }
        ],
        captions: [
          { t: 0, text: "The inguinal ligament runs from the ASIS to the pubic tubercle." },
          { t: 1.2, text: "A femoral hernia passes below the ligament and lateral to the pubic tubercle." },
          { t: 2.6, text: "This scene has no femoral canal or sac, so pressure in the inguinal canal stands in for the load." },
          { t: 4.0, text: "The neck is narrow and bounded by firm ligament, so contents are easily trapped." },
          { t: 5.4, text: "A trapped, painful lump here is an emergency." },
          { t: 7.0, text: "Femoral hernia: refer urgently, never push." }
        ]
      },
      {
        type: "micro", label: "Strangulation", duration: 10, tissue: "compartment",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "swelling" }, { t: 3.2, stage: "pressure-rise" },
          { t: 5.0, stage: "venous-occlusion" }, { t: 6.8, stage: "ischaemia" }, { t: 8.4, stage: "necrosis" }
        ],
        timeLabels: [{ t: 1.6, text: "Trapped" }, { t: 5.0, text: "Hours" }, { t: 8.4, text: "Emergency" }],
        captions: [
          { t: 0, text: "Schematic (generic compartment model): normal circulation to a loop of bowel." },
          { t: 1.6, text: "When the contents are trapped in the narrow neck, swelling begins." },
          { t: 3.2, text: "Pressure rises inside the trapped segment." },
          { t: 5.0, text: "Venous return is blocked first, then arterial inflow." },
          { t: 6.8, text: "The tissue becomes ischaemic." },
          { t: 8.4, text: "Without surgery it dies. Emergency repair has about 10-fold higher mortality risk than elective repair." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-11", team: "SP4" }
};
