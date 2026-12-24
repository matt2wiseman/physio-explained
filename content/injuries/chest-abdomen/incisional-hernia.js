export default {
  id: "incisional-hernia",
  name: "Incisional hernia",
  shortName: "Incisional hernia",
  aka: ["post-operative hernia", "postoperative ventral hernia", "scar hernia", "laparotomy hernia", "port-site hernia", "trocar-site hernia", "ventral incisional hernia", "wound hernia"],
  region: "chest-abdomen",
  tissues: ["fascia", "muscle"],
  onset: "gradual",
  mechanismType: ["insidious", "compression"],
  populations: ["adults after abdominal surgery", "people with obesity", "older adults", "people with poor nutritional status", "people after laparoscopic surgery with large port sites"],
  sports: [],
  urgency: "urgent",
  summary: "A bulge through a healed abdominal surgical incision, including laparoscopic port sites. It needs surgical assessment. Physios recognise it, screen for red flags, advise on activity and rehabilitate after repair.",
  keyFacts: [
    { label: "Typical recovery", value: "Surgical condition. After repair, activity advice varies from 0 to 12 weeks and there is little trial evidence; light activity is usual within days (clinical convention)" },
    { label: "Key test", value: "Palpable bulge at or near a scar on standing, cough or head-lift; irreducible, tender or discoloured is an emergency" },
    { label: "Imaging", value: "Ultrasound or CT confirms the defect and contents, especially when the person is obese or the hernia is small or complex" },
    { label: "Incidence", value: "Reported 9–20% at 1 year after midline laparotomy; in two prospective trials the rate rose from 12.6% at 1 year to 22.4% at 3 years" },
    { label: "Prevention", value: "Small-bites suture closure (13% versus 21% at 1 year in the STITCH trial) and, in high-risk patients, prophylactic mesh reduce hernia rates" },
    { label: "Evidence", value: "Guideline recommendations on closure are weak; no controlled study shows that restricting lifting prevents an incisional hernia" }
  ],
  overview: "An incisional hernia is a bulge through the fascia at the site of a previous abdominal surgical incision. It is the most frequent long-term complication of abdominal surgery, with reported rates of 9–20% 1 year after midline laparotomy. In two prospective trials of 775 patients the rate rose from 12.6% at 1 year to 22.4% at 3 years, so 1 year of follow-up underestimates it [r1]. Port sites after laparoscopic surgery can also herniate, at the umbilical site in particular.\n\nThe condition is primarily a surgical-referral problem, and prevention is a surgical topic: European Hernia Society guidelines on closure of abdominal wall incisions, first published in 2015 and updated in 2022 with the American Hernia Society, recommend a continuous small-bites technique with a slowly absorbable suture for elective midline laparotomy and consider prophylactic mesh augmentation, although all of the updated recommendations were weak [r2,r3]. HerniaSurge's international guideline covers groin hernia, not incisional hernia [r4]. The physiotherapy role is to recognise the hernia, apply red flags, give honest activity advice and rehabilitate after repair. There is no evidence that exercise, taping or a binder cures an incisional hernia.",

  epidemiology: {
    text: "Incisional hernia is frequent after abdominal surgery. Pooled follow-up of two prospective multicentre trials (ISSAAC and INSECT; 775 patients) found the incisional hernia rate after midline laparotomy rose from 12.6% at 1 year to 22.4% at 3 years [r1]. In a retrospective cohort of ovarian cancer laparotomies, 9.8% had a hernia at 1 year and an additional 7.9% by 2 years [r5]. After laparoscopic surgery a systematic review of 19 adult studies (30,568 adults) reported a trocar-site hernia incidence of 0–5.2%, with 96% at trocar sites of at least 10 mm and 82% at the umbilical region, and higher incidence when the trocar-site fascia was not sutured [r6]. In bariatric surgery, reported trocar-site hernia incidence ranged from 0.5 to 3%, but studies dedicated to detection (often with imaging) reported a pooled 24.5% [r7]. Recurrence after repair and QoL: in a single-centre follow-up (153 attenders), recurrence was associated with a significant reduction in quality of life in all SF-36 dimensions, and surgery reduced pain and physical impairment [r8].",
    riskFactors: {
      intrinsic: [
        "Poor nutritional status (albumin below 3 g/dL) and a large residual tumour burden were associated with early hernia after midline laparotomy for ovarian cancer; age 65 years or older was associated with late hernia [r5]",
        "Higher BMI was associated with a higher incidence of trocar-site hernia in bariatric surgery [r7]",
        "Umbilical location of the port, and a port of at least 10 mm, were over-represented among trocar-site hernias [r6]",
        "Age, obesity, smoking, diabetes and wound infection are widely cited risk factors, but only some were examined in the sources reviewed here (clinical convention otherwise)"
      ],
      extrinsic: [
        "Midline laparotomy compared with non-midline incisions: the guideline recommends non-midline incisions when possible [r2,r3]",
        "Large-bite, non-continuous or rapidly absorbable closure: small bites reduced hernia in an RCT (modifiable by the surgeon) [r9]",
        "Not suturing the fascia at trocar sites of at least 10 mm [r6,r2]",
        "Single-incision laparoscopic surgery and umbilical port sites: the guideline advises closing the fascial defect, especially in these cases [r3]",
        "Emergency laparotomy: the 2015 guideline gave no recommendation on the optimal closure technique [r2]"
      ]
    }
  },

  mechanism: {
    summary: "An incisional hernia forms when the healing fascial scar in the abdominal wall fails to withstand intra-abdominal pressure. After a midline laparotomy the fascial edges at the linea alba are sutured under tension; bites of tissue can cut out, the scar can stretch and a gap can open over weeks to years. Pre-peritoneal fat, omentum or bowel then pass through the gap. At laparoscopic port sites of at least 10 mm, the fascial defect can herniate, most often at the umbilicus [r6]. Closure technique, wound infection and patient factors such as nutrition and BMI shape the risk [r5,r7,r9].",
    sequence: [
      "An abdominal incision is made and closed, with fascial sutures placed along the wound.",
      "In the early weeks the wound is weakest; sutures hold the fascia while collagen is laid down (general wound-healing biology).",
      "Each cough, strain and lift raises intra-abdominal pressure and loads the suture line.",
      "If the fascia is weak, infected, poorly nourished or closed with unfavourable technique, the edges separate (microscopic failure and then a gap) [r5,r9].",
      "Fat, omentum or bowel pass through the gap and form a bulge at the scar, which may only show on standing or cough.",
      "The defect and sac enlarge with time; the hernia rate keeps rising over at least 3 years [r1].",
      "Bowel can become trapped (incarceration) or ischaemic (strangulation), an emergency; in a series of incarcerated hernias, bowel incarceration carried higher major morbidity [r10]."
    ],
    variants: [
      { name: "Midline laparotomy hernia", description: "Defect along the linea alba after open abdominal surgery. The rate rose from 12.6% at 1 year to 22.4% at 3 years in two trials [r1]." },
      { name: "Trocar-site (port-site) hernia", description: "Hernia at a laparoscopic port, usually at least 10 mm and at the umbilical region [r6]. Incidence 0–5.2% in a systematic review, but higher when actively sought with imaging [r6,r7]." },
      { name: "Hernia after emergency laparotomy", description: "No recommendation was made on optimal closure technique for emergency laparotomy in the 2015 guideline [r2]; evidence for prophylactic mesh is limited in contaminated or emergency settings [r11]." },
      { name: "Recurrent incisional hernia", description: "A hernia after previous repair; recurrence is associated with a significant drop in quality of life [r8]." }
    ]
  },

  anatomy: {
    text: "The anterior abdominal wall comprises the paired rectus abdominis muscles in their sheaths either side of the linea alba, with the external oblique, internal oblique and transversus abdominis laterally. Their aponeuroses form the rectus sheath. A midline laparotomy divides the linea alba and the fascial edges are sutured together; lateral and transverse incisions cut through muscle layers. Laparoscopic ports pass through the wall at the umbilicus and at lateral sites. The scar is weakest in the first weeks and strengthens slowly over months (general wound-healing biology, clinical convention).",
    structures: [
      { name: "Linea alba (surgical closure site)", role: "Midline raphe that is incised in a midline laparotomy and re-sutured; site of most incisional hernias. Not drawn in the available anatomy scene." },
      { name: "Rectus abdominis and sheath", role: "Provide anterior wall strength and trunk flexion; mesh may be placed in front of (onlay) or behind (retromuscular) the muscle [r3]" },
      { name: "Oblique and transversus layers", role: "Lateral wall layers that brace the trunk and regulate intra-abdominal pressure" },
      { name: "Surgical scar and fascial suture line", role: "The healing repair that must resist intra-abdominal pressure" },
      { name: "Port sites (umbilical and lateral)", role: "Laparoscopic trocar tracts; most hernias occur at sites of at least 10 mm and at the umbilicus [r6]" },
      { name: "Peritoneum, omentum and bowel", role: "Hernial sac and contents" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Incisional hernia is a failure of the surgical fascial repair. The sutured fascia is weakest in the early weeks. Technique matters: in the STITCH randomised trial of 560 patients, small tissue bites of 5 mm every 5 mm gave a lower 1-year hernia rate than large bites of 1 cm every 1 cm (13% versus 21%; adjusted OR 0.52, 95% CI 0.31–0.87) [r9]. Risk also depends on patient factors, including poor nutritional status and age [r5].\n\nOnce a gap opens, the defect tends to enlarge, and the rate of detection keeps rising for years [r1]. The danger is incarceration: in a retrospective series of emergency surgery for incarcerated hernia (mostly inguinal, femoral and umbilical, not incisional), bowel incarceration was associated with a higher rate of major morbidity (OR 14.04) [r10]. Recurrence after repair lowers quality of life across SF-36 dimensions [r8].",
    structures: [
      { name: "Fascial suture line / scar", effect: "Gap or attenuation allows protrusion; the scar can fail slowly, so detection rates rise over 3 years [r1]" },
      { name: "Hernial sac and contents", effect: "Fat, omentum or bowel protrude; trapped bowel causes obstruction or ischaemia [r10]" },
      { name: "Rectus abdominis and oblique muscles", effect: "Often displaced laterally with a wide defect; muscle function can be altered (loss of an intact anterior wall) in large hernias (clinical convention)" },
      { name: "Subcutaneous tissue and skin", effect: "Thinning over the bulge; wound infection and obesity are associated with poorer healing (clinical convention)" }
    ],
    muscles: [
      { name: "Rectus abdominis", effect: "Anchored to a widened or disrupted midline in large defects, so trunk flexion strength and bracing can be reduced (clinical convention); no trial data in the sources reviewed." },
      { name: "Transversus abdominis and obliques", effect: "Reflex guarding after surgery and pain inhibition reduce activation early; progressive reactivation is part of rehabilitation (clinical convention)." },
      { name: "Diaphragm and pelvic floor", effect: "Share control of intra-abdominal pressure; breath-holding and straining raise pressure on the repair (plausible, not quantified in the sources reviewed)." }
    ],
    cellular: [
      { phase: "Inflammatory (post-incision)", timing: "Days 0–5", description: "Haemostasis, oedema and inflammatory cells; suture line is the main source of strength (general wound biology)." },
      { phase: "Proliferative", timing: "About days 3–42", description: "Fibroblasts lay down collagen; the scar is still weak (general wound biology)." },
      { phase: "Remodelling", timing: "Weeks to a year or more", description: "Collagen is reorganised and strength rises slowly; the scar does not reach the strength of uninjured fascia (general wound biology, clinical convention)." },
      { phase: "Failure of the scar", timing: "Weeks to years", description: "Fascial edges separate and a defect opens; incidence keeps rising for at least 3 years after midline laparotomy [r1]." }
    ],
    systems: [
      { system: "Visceral / gastrointestinal", effect: "Obstruction or strangulation of trapped bowel is a surgical emergency [r10]" },
      { system: "Nutrition and metabolic", effect: "Albumin below 3 g/dL was associated with early hernia after laparotomy for ovarian cancer [r5]; obesity and diabetes are commonly cited as risk factors (clinical convention)." },
      { system: "Infection and inflammation", effect: "Surgical-site infection impairs wound healing and is a recognised risk factor (clinical convention). A small pilot RCT found fewer early SSIs with an abdominal binder, but this needs confirmation [r12]." },
      { system: "Nervous system and pain", effect: "Chronic wound pain can follow mesh use; prophylactic mesh was associated with more chronic wound pain in one meta-analysis (not in the other sources reviewed here) [r13]." },
      { system: "Psychological and behavioural", effect: "Fear of lifting and fear of recurrence can limit activity; advice on activity after surgery varies widely, which can confuse patients [r14]." }
    ]
  },

  grading: {
    system: "No single accepted grading is used by physios. Surgeons classify incisional hernias by location and defect width (EHS classification), which was not read in full in the sources reviewed.",
    grades: [
      { grade: "Midline laparotomy hernia", description: "Defect along the linea alba after open surgery; the most common type [r1]", prognosis: "Rate rises over at least 3 years [r1]" },
      { grade: "Trocar-site hernia", description: "Defect at a port site, usually at least 10 mm and often at the umbilicus [r6]", prognosis: "Closing the fascia at ports of at least 10 mm is advised by the guideline [r2,r3]" },
      { grade: "Complicated hernia", description: "Incarcerated or strangulated bowel with irreducibility, pain, vomiting or discolouration", prognosis: "Emergency surgery; bowel incarceration was associated with higher morbidity (OR 14.04) in a mixed series of incarcerated hernias [r10]" }
    ]
  },

  timeframes: {
    summary: "Hernias after laparotomy appear over years: the rate was 12.6% at 1 year and 22.4% at 3 years in two trials [r1]. After repair, tissue healing runs over months. Rehabilitation timings are clinical convention and surgical advice on activity restriction varies from 0 to 12 weeks [r15].",
    healing: [
      { phase: "Inflammatory (post-operative)", startDay: 0, endDay: 5, description: "Haemostasis, oedema and pain; walk and protect the wound (general wound biology)" },
      { phase: "Proliferative", startDay: 3, endDay: 42, description: "Fibroblasts lay down collagen; repair is weak (general wound biology)" },
      { phase: "Remodelling", startDay: 21, endDay: 365, description: "Collagen reorganises and strengthens slowly (general wound biology)" },
      { phase: "Hernia emergence after laparotomy", startDay: 0, endDay: 1095, description: "Incidence kept rising from 12.6% at 1 year to 22.4% at 3 years [r1]" }
    ],
    milestones: [
      { label: "Walking and light daily activity", day: 1, note: "No evidence against immediate mobilisation in a survey of surgeons [r14]" },
      { label: "Return to light work (varies)", day: 14, note: "Clinical convention; depends on operation and job" },
      { label: "Lifting limit commonly reviewed (reduced activity up to 4 weeks after open surgery)", day: 28, note: "A survey found no evidence against reduced activity and lifting for up to 4 weeks after open abdominal and incisional or ventral hernia repair in standard cases; it concluded that controlled studies are needed [r14]" },
      { label: "Progressive resistance and trunk loading", day: 42, note: "Clinical convention; criteria-based" },
      { label: "Full unrestricted loading, if criteria are met", day: 84, note: "Clinical convention; surgeon-dependent" },
      { label: "Hernia detection window (3 years)", day: 1095, note: "A hernia may declare itself up to 3 years after laparotomy [r1]" }
    ],
    returnToSport: "Criteria-based after surgeon clearance. Light activity is usually resumed within days to weeks. Heavy lifting and maximal bracing are usually resumed at about 6–12 weeks after repair (clinical convention); recommendations in the literature range from 0 to 12 weeks and controlled studies are lacking [r14,r15]."
  },

  clinicalPresentation: {
    symptoms: [
      "A bulge at or near a previous surgical scar, including port sites, that appears on standing, coughing or lifting",
      "Local ache or pulling at the scar, worse with activity",
      "A sense of weakness or instability in the abdominal wall during trunk movement or lifting",
      "Sometimes no symptoms: found incidentally on examination or imaging",
      "Pain, vomiting or constipation with a firm tender lump (red flag for incarceration or strangulation)"
    ],
    signs: [
      "Palpable defect or ring in the scar and a bulge that increases with cough, Valsalva or head-lift",
      "Reducible soft lump at rest, or a firm, tender irreducible lump if trapped",
      "Skin thinning, redness or discolouration over a complicated hernia (urgent)",
      "Wide midline separation or abdominal wall laxity with large hernias",
      "Visible scar changes, previous wound infection or chronic wound pain at the site"
    ]
  },

  assessment: {
    subjective: [
      "Type, date and site of the previous operation: open midline, other incision, laparoscopic with port size, emergency or elective",
      "When the lump first appeared, change over time and whether it reduces lying down",
      "Pain: severity, whether constant, and any recent change toward tenderness (red flag)",
      "Bowel symptoms: vomiting, distension, constipation or no flatus",
      "Post-operative course: wound infection, delayed healing, collection or mesh use",
      "Risk factors: poor nutrition and older age [r5]; higher BMI [r7]; smoking, diabetes, chronic cough and constipation are commonly cited (clinical convention)",
      "What activity advice the surgeon gave, and the person's work and lifting demands"
    ],
    observation: [
      "Scar and surrounding abdomen standing and supine, at rest and with head-lift or Valsalva",
      "Bulge location relative to the scar and ports (umbilicus, lateral port sites) [r6]",
      "Skin colour, thinning and signs of infection over the bulge",
      "Body habitus and midline contour (doming or ridging suggests concurrent rectus diastasis)"
    ],
    palpation: [
      "Palpate the full length of the scar and each port site for a defect, ring or tenderness",
      "Assess reducibility gently; do not use force",
      "Repeat standing and during cough or head-lift; small defects may only appear with raised pressure",
      "Note scar tenderness: chronic wound pain or neuroma can mimic a hernia"
    ],
    rangeOfMotion: [
      "Trunk flexion, rotation and side flexion: note pain or bulge provocation",
      "Hip flexion and thoracolumbar mobility for lifting tasks"
    ],
    strength: [
      "Abdominal wall endurance and strength are not diagnostic; assess for rehabilitation planning only",
      "Observe the repair site during curl-up or leg-lowering; a bulge is a reason to stop and refer, not to train through"
    ],
    neuro: [],
    functional: [
      "Bed mobility, sit-to-stand, cough and strain with the wound supported",
      "Lifting and carrying tasks relevant to the person's job: breath-hold versus exhale on effort",
      "Walking tolerance and general fitness"
    ],
    specialTests: [
      { name: "Standing cough and Valsalva with palpation along the scar", purpose: "Detect a small or reducible hernia at the scar", procedure: "With the person standing, palpate over the scar and each port site while they cough or perform a Valsalva manoeuvre. Repeat supine with a head-lift. Standard examination; formal accuracy figures were not identified in the sources reviewed.", positive: "A bulge or expansile impulse at the scar, reducing at rest", refs: [] },
      { name: "Supine head-lift observation and palpation", purpose: "Identify midline defects and concurrent diastasis", procedure: "In supine, the person lifts the head and shoulders while the physio inspects and palpates the scar and linea alba for a focal bulge, ring or ridge.", positive: "Focal bulge with a palpable ring suggests hernia; a long ridge suggests diastasis; both can coexist", refs: [] },
      { name: "Reducibility and tenderness check", purpose: "Triage urgency", procedure: "Gently attempt reduction in lying; note whether the lump is soft, firm, tender or discoloured. Do not force.", positive: "Irreducible, tender, firm or discoloured: emergency referral (red flags)", refs: [] }
    ],
    clinicalRules: [
      { name: "No validated clinical rule identified", description: "No validated clinical prediction rule for diagnosing incisional hernia, or for predicting incarceration, was identified in the sources reviewed. Detection depends on examination technique: dedicated detection (often with imaging) reported much higher trocar-site hernia rates (24.5%) than routine reporting (0.5–3%) in bariatric surgery [r7]." }
    ],
    outcomeMeasures: [
      { name: "Pain numeric rating scale (0–10)", use: "Rest and activity pain before and after repair" },
      { name: "SF-36 or similar quality-of-life measure", use: "SF-36 has been used to show lower quality of life after recurrence [r8]" },
      { name: "Activities Assessment Scale or work-return status", use: "The Activities Assessment Scale was used to measure functional outcome after ventral hernia mesh repair [r8]" },
      { name: "Patient-reported function (e.g. PSFS) and return-to-work", use: "Track the tasks that matter to the person; no hernia-specific physio measure was identified in the sources reviewed" }
    ],
    imaging: [
      { modality: "Ultrasound", indication: "Small or unclear hernias, obese patients, and to look for diastasis", findings: "Fascial defect, sac and contents; dynamic during Valsalva. Dedicated detection with imaging gave higher trocar-site hernia rates than clinical follow-up [r7]." },
      { modality: "CT", indication: "Complicated, recurrent, or complex hernia; suspected obstruction or strangulation; surgical planning", findings: "Defect size, contents and bowel changes" },
      { modality: "Surgical review", indication: "All symptomatic or enlarging incisional hernias; urgent if red flags", findings: "Repair decision and mesh plan (for example sublay is preferred for open elective repair in an expert consensus [r16])" }
    ]
  },

  differentials: [
    { name: "Umbilical or epigastric hernia", id: "umbilical-epigastric-hernia", distinguishing: "Primary midline defect with no previous incision at that site." },
    { name: "Rectus diastasis", id: "diastasis-recti", distinguishing: "Broad longitudinal midline bulge on head-lift without a focal fascial ring; can coexist with a hernia." },
    { name: "Inguinal hernia", id: "inguinal-hernia", distinguishing: "Groin lump above the inguinal ligament with groin cough impulse; may follow a groin incision." },
    { name: "Femoral hernia", id: "femoral-hernia", distinguishing: "Lump below and lateral to the pubic tubercle; high risk of strangulation." },
    { name: "Rectus abdominis strain", id: "rectus-abdominis-strain", distinguishing: "Muscle belly pain with resisted trunk flexion after an acute episode; no reducible lump." },
    { name: "Seroma, haematoma or abscess at the wound", distinguishing: "Fluctuant swelling with or without erythema and fever, typically early after surgery; no cough impulse (clinical convention); confirmed on ultrasound." },
    { name: "Parastomal hernia", distinguishing: "Bulge around a stoma; has its own EHS classification (clinical convention)." },
    { name: "Scar neuroma or chronic post-surgical wound pain", distinguishing: "Focal scar tenderness with a positive Tinel-type response; no defect or cough impulse (clinical convention)." },
    { name: "Recurrent intra-abdominal pathology, adhesions or tumour", distinguishing: "New pain with weight loss, altered bowel habit or a mass; refer medically." }
  ],
  redFlags: [
    "A hernia that is irreducible, newly tender, hard or fixed: possible incarceration. Arrange same-day emergency surgical assessment; never force reduction (clinical convention).",
    "Overlying skin red, purple or dusky with severe constant pain: possible strangulated bowel. Send to the emergency department immediately (clinical convention).",
    "Vomiting, abdominal distension, absolute constipation (no stool or flatus) or colicky pain with a hernia: possible bowel obstruction. Same-day emergency referral.",
    "Fever, rapid pulse, hypotension or feeling systemically unwell with a tender lump: possible strangulation with sepsis. Emergency department.",
    "Fever, redness, discharge or swelling of the wound after recent surgery or mesh repair: possible infection or collection. Same-day surgical review.",
    "A rapidly enlarging hernia, or a new hernia with weight loss or a change in bowel habit: urgent medical and surgical review."
  ],

  management: {
    principles: "Incisional hernias do not heal with exercise. Recognise the hernia, apply the red-flag list and send complicated hernias to emergency care the same day. Others go to a surgeon, who weighs symptoms, size and risk; watchful waiting appears safe for some patients with ventral hernias [r17]. Prevention sits with the surgical team: small-bites continuous closure of elective midline laparotomy, closure of fascial defects at ports of at least 10 mm, and consideration of prophylactic mesh in high-risk patients [r2,r3]. Physios give honest advice on activity: there are no controlled data showing that restricting lifting prevents incisional hernia, and surveys of surgeons show large variation [r14,r15]. After repair, rehabilitate in criteria-based stages and follow the surgeon's instructions.",
    medical: [
      { name: "Small-bites continuous fascial closure at elective midline laparotomy", description: "In the STITCH RCT of 560 patients, 13% of the small-bites group had a hernia at 1 year versus 21% with large bites (adjusted OR 0.52, 95% CI 0.31–0.87) with no difference in adverse events [r9]. A 2025 meta-analysis of 7 RCTs (2299 patients) found a relative risk of 0.46 (0.35–0.60) for incisional hernia [r18]. The 2022 guideline suggests continuous small-bites with a slowly absorbable suture (weak recommendation) [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r9", "r18", "r3"] },
      { name: "Prophylactic mesh augmentation at midline laparotomy", description: "A meta-analysis of 12 RCTs (1815 patients) found a risk ratio of 0.35 (0.21–0.57) for incisional hernia, with onlay or retromuscular mesh; seroma was higher with onlay mesh and surgical-site infection was not increased [r19]. A meta-analysis of 15 trials (2344 patients) found OR 0.29 for hernia with no significant increase in surgical-site occurrence [r20]. A 2025 meta-analysis of 8 RCTs of retromuscular mesh found OR 0.37 (0.17–0.80) with high heterogeneity (I2 74%) and limited evidence in contaminated or emergency settings [r11]. The 2022 guideline says mesh augmentation can be considered, with permanent synthetic mesh in the onlay or retromuscular position (weak recommendation) [r3]. A different meta-analysis noted a possible increase in chronic wound pain [r13].", evidence: "moderate", recommendation: "consider", refs: ["r19", "r20", "r11", "r3", "r13"] },
      { name: "Fascial closure of trocar sites of at least 10 mm; laparoscopic and non-midline approaches where safe", description: "The 2015 and 2022 guidelines advise suturing fascial defects of trocars of at least 10 mm, especially after single-incision laparoscopic surgery and at the umbilicus, and suggest non-midline and laparoscopic approaches when safe and feasible (weak recommendations) [r2,r3]. Trocar-site hernia was more frequent when fascia was not sutured [r6].", evidence: "limited", recommendation: "recommended", refs: ["r2", "r3", "r6"] },
      { name: "Elective surgical repair of symptomatic or enlarging incisional hernia", description: "Surgery reduced pain and physical impairment in a single-centre follow-up, but recurrence reduced quality of life [r8]. In an expert consensus, sublay mesh was preferred for open elective incisional hernia repair, and open IPOM had poorer outcomes than laparoscopic IPOM [r16]. Watchful waiting appeared safe in a cohort of ventral hernias (about 19% later needed repair at 5 years) [r17].", evidence: "limited", recommendation: "recommended", refs: ["r8", "r16", "r17"] },
      { name: "Emergency surgery for incarcerated or strangulated hernia", description: "Needed for irreducible, obstructed or ischaemic hernias; bowel incarceration was associated with major morbidity (OR 14.04) in a series of incarcerated inguinal, femoral and umbilical hernias [r10].", evidence: "limited", recommendation: "recommended", refs: ["r10"] },
      { name: "Pre-operative optimisation (weight, smoking, diabetes, nutrition, respiratory function)", description: "A single-surgeon series concluded that patient optimisation is key, with attention to pre-operative weight loss, diabetic control and smoking cessation [r21]. Poor nutrition was associated with early hernia in a cohort [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r21", "r5"] },
      { name: "Abdominal binder after open repair", description: "In a pilot RCT of 51 patients (40 per-protocol) a binder for 2 weeks did not change pain or seroma; early SSI was lower (4.8% versus 27.8%) but needs confirmation. It is not a treatment for the hernia [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] }
    ],
    physio: [
      { name: "Recognition, red-flag screening and referral", description: "Examine standing and supine with cough and head-lift, apply the red-flag list, and refer non-urgent hernias for surgical opinion and urgent ones to emergency care.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Education and symptom-led activity modification while awaiting review", description: "Explain that exercise does not close the defect. Keep activity that does not provoke a bulge or pain, teach exhaling on effort and manage cough, constipation and weight. No trial in the sources reviewed tested this.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Honest activity advice after abdominal surgery", description: "No evidence against early mobilisation and reduced lifting for up to 2 weeks after laparoscopic surgery and up to 4 weeks after open surgery in uncomplicated cases, according to a survey of surgeons; recommendations varied widely and the authors call for controlled studies [r14]. Standard post-hernia-repair activity restriction ranges from 0 to 12 weeks with low-certainty evidence [r15]. In a review of laparoscopic inguinal hernia repair (a different operation), short non-restrictive advice shortened convalescence without increasing pain, complications or recurrence [r22]. There is no controlled evidence on whether lifting restriction prevents incisional hernia after laparotomy.", evidence: "very-limited", recommendation: "consider", refs: ["r14", "r15", "r22"] },
      { name: "Post-operative graded rehabilitation (walking, trunk activation, progressive loading)", description: "Criteria-based progression after surgeon clearance. Doses and timings are clinical convention.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Breathing and bracing strategy (exhale on effort)", description: "Plausible to reduce peak pressure on the repair; trial evidence of benefit on hernia outcome was not identified.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Exercise, taping or binder as treatment for the hernia", description: "No source reviewed shows that exercise, taping, a truss or a binder closes or cures an incisional hernia. Stop any exercise that bulges the defect.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Prolonged strict rest or fear-based activity avoidance", description: "No evidence that prolonged complete rest prevents hernia; surveys found no evidence against early mobilisation in uncomplicated cases [r14].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r14"] }
    ],
    education: [
      "An incisional hernia is a gap in the healed scar. Exercise and supports do not close it. A surgeon decides on repair.",
      "Go to the emergency department straight away if the lump becomes hard, very painful or discoloured, cannot be pushed back, or you start vomiting or cannot pass wind or stool.",
      "Keep walking and stay active at a level that does not bring out a bulge or pain. Breathe out when you lift and avoid straining.",
      "Advice on how long to avoid lifting after surgery varies between surgeons, and no study has shown that avoiding lifting prevents a hernia. Follow your surgeon's instructions.",
      "If you are due for abdominal surgery, stopping smoking, improving nutrition and weight, and good diabetes control improve healing (surgeon-led).",
      "A hernia can appear up to about 3 years after surgery. Report a new lump near a scar or port site."
    ]
  },

  rehab: {
    overview: "These stages apply to people cleared by a surgeon: pre-operatively as modification and optimisation, and after repair as progressive loading. They do not treat the hernia. Progression is criteria-based and the operating surgeon's instructions take precedence. Evidence for activity restriction is weak and varies between 0 and 12 weeks [r15]; a survey found no evidence against reduced activity and lifting for up to 4 weeks after open abdominal and incisional or ventral hernia repair in standard cases [r14]. All timings and doses below are clinical convention, not trial-derived.",
    stages: [
      {
        name: "Pre-operative modification and optimisation",
        timeframe: "Until surgery or surgical review",
        goals: ["Maintain general fitness without provoking the hernia", "Lower peak abdominal pressure with breathing and lifting strategy", "Address modifiable factors (smoking, weight, nutrition, diabetes, cough, constipation)", "Prepare the person for surgery and recovery"],
        precautions: ["Any red flag: stop and send to emergency care", "Stop exercise that bulges or hurts the defect", "No forceful reduction", "Exercise is not a substitute for surgical review"],
        exercises: [
          { name: "Walking", dosage: "20–30 min most days, at a level that does not provoke a bulge or pain", cues: "Conversational pace", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Diaphragmatic breathing with exhale on effort", dosage: "5 min once or twice daily; practise on a light lift", cues: "Breathe out as the effort starts; avoid breath-holding" },
          { name: "Light squat lift with exhalation", dosage: "2 × 8–10 with a load that causes no bulge", cues: "Spine long, breathe out on the lift", figure: { pose: "lift-squat", view: "lateral" } },
          { name: "Glute bridge", dosage: "2 × 10–12", cues: "Gentle brace; stop if the scar domes", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["No bulge or pain with planned exercises", "Understands red flags and who to call", "Surgical review completed or surgery scheduled"]
      },
      {
        name: "Early post-operative: protect and mobilise",
        timeframe: "Days 0–14 (surgeon-directed)",
        goals: ["Walk daily and restore independence", "Control pain and swelling", "Learn log-roll, splinted cough and safe transfers", "Maintain breathing and bowel function"],
        precautions: ["Follow the surgeon's lifting limit (a light load only is common; clinical convention)", "Report fever, increasing redness, discharge, new swelling or severe pain", "Avoid constipation and straining", "No curl-ups or resisted trunk exercise yet"],
        exercises: [
          { name: "Short frequent walks", dosage: "5–10 min every 1–2 h, increasing as tolerated", cues: "Upright, relaxed breathing", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Splinted cough and sneeze", dosage: "As needed", cues: "Support the wound with a pillow or hand; exhale gently" },
          { name: "Log-roll to sit up", dosage: "Each transfer", cues: "Roll to the side, push up with the arms" },
          { name: "Gentle diaphragmatic breathing", dosage: "5 min, 3–4 times daily", cues: "Relaxed belly, no breath-hold", figure: { pose: "lie-supine", view: "lateral" } }
        ],
        progressionCriteria: ["Wound healing with surgeon agreement to progress", "Walking 20–30 min without increased pain", "Pain controlled with simple analgesia", "Independent bed mobility and transfers"]
      },
      {
        name: "Return to function and gentle trunk activation",
        timeframe: "Weeks 2–6 (criteria-based)",
        goals: ["Resume daily tasks and light work", "Introduce gentle trunk activation without scar doming", "Restore light carrying", "Build aerobic fitness"],
        precautions: ["Keep to the surgeon's lifting limit", "Stop and reassess if a bulge, wound pain or swelling appears", "Avoid sustained Valsalva and heavy straining"],
        exercises: [
          { name: "Transversus abdominis activation in supine", dosage: "2 × 10, 5 s hold, daily", cues: "Gentle brace, keep breathing", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Dead bug (heel taps)", dosage: "2 × 8 each side, slow", cues: "Ribs down; stop if the scar domes", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge", dosage: "2 × 12", cues: "Smooth tempo, steady breath", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Light carry (shopping-bag load)", dosage: "3 × 20 m", cues: "Stand tall, exhale on pick-up", figure: { pose: "carry", view: "lateral" } },
          { name: "Cycling or brisk walking", dosage: "20–40 min, 3–5 times per week", cues: "Moderate effort, no pain" }
        ],
        progressionCriteria: ["No bulge, wound pain or swelling with these activities", "Daily tasks independent with pain at or below about 2/10", "Surgeon clearance to add resistance work"]
      },
      {
        name: "Progressive loading",
        timeframe: "Weeks 6–12 (criteria-based)",
        goals: ["Rebuild abdominal wall endurance and strength", "Restore lifting capacity with good bracing", "Return to normal work duties", "Return to gym training"],
        precautions: ["Add load gradually, one variable at a time", "Stop if the repair site bulges or becomes tender", "Avoid maximal breath-held lifts until criteria are met"],
        exercises: [
          { name: "Plank progressions (knees, then full)", dosage: "3 × 20–30 s", cues: "Neutral spine; no doming at the scar", figure: { pose: "ex-plank", view: "lateral", props: ["mat"] } },
          { name: "Side plank", dosage: "3 × 15–20 s each side", cues: "Hips lifted, steady breath", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Bird-dog", dosage: "3 × 8 each side", cues: "Slow, hips level", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Squat and hinge with dumbbell or kettlebell", dosage: "3 × 8–10, building load weekly", cues: "Exhale on the lift", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Farmer carry", dosage: "3 × 20–30 m, building load", cues: "Tall posture, steady breathing", figure: { pose: "ex-farmer-carry", view: "lateral" } }
        ],
        progressionCriteria: ["Lifts and carries work loads without a bulge or pain", "Plank 30–60 s with no doming (clinical convention)", "Surgeon clearance for heavy lifting", "Confidence with lifting and bracing"]
      },
      {
        name: "Return to heavy work, lifting and sport",
        timeframe: "From about weeks 10–16 (criteria-based)",
        goals: ["Return to full work duties", "Return to heavy lifting or sport", "Keep a long-term load, weight and fitness plan", "Know recurrence warning signs"],
        precautions: ["Increase load in small steps", "Stop and review if a bulge returns or pain develops", "Recurrence signs: lump at the scar, new pain or contour change"],
        exercises: [
          { name: "Squat or deadlift variants", dosage: "3–4 × 5–8, building load over weeks", cues: "Brace with exhalation control", figure: { pose: "ex-squat", view: "lateral", props: ["barbell"] } },
          { name: "Loaded carries (suitcase and farmer)", dosage: "3–4 × 30 m, heavy", cues: "Resist lean, stay tall", figure: { pose: "ex-farmer-carry", view: "lateral" } },
          { name: "Work-specific lifting tasks", dosage: "Stepwise, around 10–20% load or volume increase per week (clinical convention)", cues: "Stop if the site bulges or hurts" },
          { name: "Sport-specific drills", dosage: "Graded exposure over 2–4 weeks", cues: "Log load and symptoms" }
        ],
        progressionCriteria: ["Full work or sport tasks with no bulge, tenderness or pain", "Strength and endurance adequate for demands (clinical convention)", "Surgeon clearance and a monitoring plan"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Surgical clearance has been given; wound healed with no recurrence signs",
      "No bulge at the repair site with Valsalva, head-lift or loaded tasks",
      "Pain at or below about 2/10 with work or sport tasks (clinical convention)",
      "Able to lift and brace for the required loads with controlled breathing",
      "Progressive exposure tolerated for at least 2 weeks without symptoms (clinical convention)",
      "No validated hernia-specific return-to-sport criteria were identified in the sources reviewed; these criteria are clinical convention"
    ],
    tests: ["Standing and supine inspection and palpation of the scar during cough, Valsalva and head-lift", "Progressive lifting test while watching the repair site", "Plank and side plank endurance without doming", "Pain numeric rating scale during task-specific loading"]
  },
  prognosis: "Incisional hernia is common and keeps emerging: the rate after midline laparotomy rose from 12.6% at 1 year to 22.4% at 3 years in two trials [r1]. Recurrence after repair is associated with a significant reduction in quality of life, and surgery reduces pain and physical impairment [r8]. In a Danish cohort, about 19% of incisional hernia patients managed by watchful waiting later needed repair at 5 years, and 4% needed emergency repair [r17]. Complications of incarceration carry high morbidity (OR 14.04 for major morbidity with bowel incarceration, in a series of incarcerated inguinal, femoral and umbilical hernias) [r10].",
  prevention: [
    "Surgical teams can reduce risk with continuous small-bites fascial closure using a slowly absorbable suture for elective midline laparotomy (weak recommendation; RCT and meta-analysis support) [r3,r9,r18].",
    "Prophylactic mesh augmentation can be considered, especially in high-risk patients (weak recommendation; meta-analyses of RCTs show lower hernia rates, with more seroma with onlay mesh) [r3,r19].",
    "Suture the fascia at trocar sites of at least 10 mm, especially at the umbilicus and after single-incision laparoscopic surgery [r2,r3,r6].",
    "Choose non-midline or laparoscopic approaches when safe and feasible [r2,r3].",
    "Optimise smoking, weight, nutrition and diabetes before elective surgery (expert opinion) [r21,r5].",
    "There is no controlled evidence that restricting lifting after surgery prevents incisional hernia; give measured advice and follow the surgeon [r14,r15]."
  ],
  clinicalPearls: [
    "The rate rises for years: ask about hernia up to 3 years after laparotomy, and always palpate the whole scar and each port site standing [r1].",
    "Umbilical port sites are the commonest trocar-site hernias; ask about laparoscopic surgery as well as open surgery [r6].",
    "Surveys of surgeons give very different lifting limits after surgery, and the evidence is weak. Do not state a fixed restriction as if proven; follow the surgeon and use criteria [r14,r15].",
    "Do not train through a bulge. If the scar domes during an abdominal exercise, stop and reassess.",
    "Binders may be prescribed after repair for comfort; in a pilot RCT they did not change pain or seroma, and the lower early SSI needs confirmation [r12].",
    "HerniaSurge's guideline is about groin hernia; for incisional hernia prevention, the relevant guidance is the EHS and AHS closure guideline [r4,r3]."
  ],
  related: ["umbilical-epigastric-hernia", "diastasis-recti", "inguinal-hernia", "femoral-hernia", "rectus-abdominis-strain"],

  references: [
    { id: "r1", citation: "Fink C, Baumann P, Wente MN, et al. Incisional hernia rate 3 years after midline laparotomy. Br J Surg. 2014;101(2):51-4.", pmid: "24281948", doi: "10.1002/bjs.9364", type: "cohort", year: 2014 },
    { id: "r2", citation: "Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1-24.", pmid: "25618025", doi: "10.1007/s10029-014-1342-5", type: "clinical-practice-guideline", year: 2015 },
    { id: "r3", citation: "Deerenberg EB, Henriksen NA, Antoniou GA, et al. Updated guideline for closure of abdominal wall incisions from the European and American Hernia Societies. Br J Surg. 2022;109(12):1239-50.", pmid: "36026550", doi: "10.1093/bjs/znac302", type: "clinical-practice-guideline", year: 2022 },
    { id: "r4", citation: "HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1-165.", pmid: "29330835", doi: "10.1007/s10029-017-1668-x", type: "clinical-practice-guideline", year: 2018 },
    { id: "r5", citation: "Spencer RJ, Hayes KD, Rose S, et al. Risk factors for early-occurring and late-occurring incisional hernias after primary laparotomy for ovarian cancer. Obstet Gynecol. 2015;125(2):407-13.", pmid: "25568995", doi: "10.1097/AOG.0000000000000610", type: "cohort", year: 2015 },
    { id: "r6", citation: "Helgstrand F, Rosenberg J, Bisgaard T. Trocar site hernia after laparoscopic surgery: a qualitative systematic review. Hernia. 2011;15(2):113-21.", pmid: "21152941", doi: "10.1007/s10029-010-0757-x", type: "systematic-review", year: 2011 },
    { id: "r7", citation: "Karampinis I, Lion E, Grilli M, et al. Trocar site hernias in bariatric surgery: an underestimated issue: a qualitative systematic review and meta-analysis. Obes Surg. 2019;29(3):1049-57.", pmid: "30659465", doi: "10.1007/s11695-018-03687-2", type: "systematic-review", year: 2019 },
    { id: "r8", citation: "Langbach O, Bukholm I, Benth JŠ, et al. Long-term quality of life and functionality after ventral hernia mesh repair. Surg Endosc. 2016;30(11):5023-33.", pmid: "26969665", doi: "10.1007/s00464-016-4850-9", type: "cohort", year: 2016 },
    { id: "r9", citation: "Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254-60.", pmid: "26188742", doi: "10.1016/S0140-6736(15)60459-7", type: "rct", year: 2015 },
    { id: "r10", citation: "Venara A, Hubner M, Le Naoures P, et al. Surgery for incarcerated hernia: short-term outcome with or without mesh. Langenbecks Arch Surg. 2014;399(5):571-7.", pmid: "24789811", doi: "10.1007/s00423-014-1202-x", type: "cohort", year: 2014 },
    { id: "r11", citation: "Lagger M, Sguinzi R, Buhler L, et al. Retromuscular prophylactic mesh reinforcement after midline laparotomy: a systematic review and meta-analysis. Hernia. 2026;30(1):45.", pmid: "41454018", doi: "10.1007/s10029-025-03533-2", type: "meta-analysis", year: 2026 },
    { id: "r12", citation: "Ortiz PR, Lorenz E, Meyer F, et al. The effect of an abdominal binder on postoperative outcome after open incisional hernia repair in sublay technique: a multicenter, randomized pilot trial (ABIHR-II). Hernia. 2023;27(5):1263-71.", pmid: "37466732", doi: "10.1007/s10029-023-02838-4", type: "rct", year: 2023 },
    { id: "r13", citation: "Borab ZM, Shakir S, Lanni MA, et al. Does prophylactic mesh placement in elective, midline laparotomy reduce the incidence of incisional hernia? A systematic review and meta-analysis. Surgery. 2017;161(4):1149-63.", pmid: "28040255", doi: "10.1016/j.surg.2016.09.036", type: "meta-analysis", year: 2017 },
    { id: "r14", citation: "Schaaf S, Schwab R, Güsgen C, et al. Recommendations on postoperative activities after abdominal operations and incisional hernia repair: a national and international survey. Front Surg. 2021;8:713138.", pmid: "34660675", doi: "10.3389/fsurg.2021.713138", type: "cross-sectional", year: 2021 },
    { id: "r15", citation: "Boettge KR, Croner R, Lefering R, et al. Comparison of different durations of physical activity restrictions following incisional hernia repair in sublay technique, the 3N6 trial: a prospective clinical trial. Int J Surg Protoc. 2020;22:6-9.", pmid: "32518883", doi: "10.1016/j.isjp.2020.05.001", type: "other", year: 2020 },
    { id: "r16", citation: "Köckerling F, Lammers B. Open intraperitoneal onlay mesh (IPOM) technique for incisional hernia repair. Front Surg. 2018;5:66.", pmid: "30406110", doi: "10.3389/fsurg.2018.00066", type: "consensus-statement", year: 2018 },
    { id: "r17", citation: "Kokotovic D, Sjølander H, Gögenur I, et al. Watchful waiting as a treatment strategy for patients with a ventral hernia appears to be safe. Hernia. 2016;20(2):281-7.", pmid: "26838293", doi: "10.1007/s10029-016-1464-z", type: "cohort", year: 2016 },
    { id: "r18", citation: "Alrashidi A, Hageen AW, Rifai M, et al. Small bites versus large bites for closure of midline abdominal incisions: a systematic review and meta-analysis with trial sequential analysis of randomized controlled trials. World J Surg. 2025;49(6):1449-65.", pmid: "40354104", doi: "10.1002/wjs.12619", type: "meta-analysis", year: 2025 },
    { id: "r19", citation: "Jairam AP, López-Cano M, Garcia-Alamino JM, et al. Prevention of incisional hernia after midline laparotomy with prophylactic mesh reinforcement: a meta-analysis and trial sequential analysis. BJS Open. 2020;4(3):357-68.", pmid: "32057193", doi: "10.1002/bjs5.50261", type: "meta-analysis", year: 2020 },
    { id: "r20", citation: "Lozada Hernández EE, Maldonado Barrios IL, Amador Ramírez S, et al. Surgical site occurrence after prophylactic use of mesh for prevention of incisional hernia in midline laparotomy: systematic review and meta-analysis of randomized clinical trials. Surg Endosc. 2024;38(2):942-56.", pmid: "37932603", doi: "10.1007/s00464-023-10509-9", type: "meta-analysis", year: 2024 },
    { id: "r21", citation: "Slater K, Ajjikuttira AA. Is simultaneous panniculectomy an ideal approach to repair a ventral hernia: a general surgeon's experience. Hernia. 2022;26(1):139-47.", pmid: "34392437", doi: "10.1007/s10029-021-02483-9", type: "cohort", year: 2022 },
    { id: "r22", citation: "Tolver MA, Rosenberg J, Bisgaard T. Convalescence after laparoscopic inguinal hernia repair: a qualitative systematic review. Surg Endosc. 2016;30(12):5165-72.", pmid: "27059966", doi: "10.1007/s00464-016-4863-4", type: "systematic-review", year: 2016 }
  ],

  animation: {
    title: "How an incisional hernia develops",
    phases: [
      {
        type: "moi", label: "Loading the scar", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.2, pose: "lift-stoop", root: { x: 0 } },
          { t: 2.8, pose: "lift-stoop", root: { x: 0 }, joints: { trunk: 20 } },
          { t: 4.2, pose: "stand", root: { x: 0 }, ease: "out" },
          { t: 5.4, pose: "carry", root: { x: 0 } },
          { t: 6.6, pose: "carry", root: { x: 0 } }
        ],
        props: [{ id: "bell", type: "kettlebell", attach: "handR" }],
        forces: [
          { t: [1.6, 4.4], at: "abdomen", dir: "forward", label: "Pressure loads the healing scar" },
          { t: [2.0, 4.0], at: "handR", dir: "down", label: "Load" },
          { t: [5.2, 6.8], at: "abdomen", dir: "forward", label: "Cough, strain or lift" }
        ],
        highlights: [{ t: [1.6, 7], at: "abdomen" }],
        slowmo: [{ t: [2.6, 3.8], rate: 0.5 }],
        captions: [
          { t: 0, text: "After abdominal surgery the sutured fascia is the strongest part of the repair for some weeks." },
          { t: 1.4, text: "Every lift, cough and strain raises the pressure inside the abdomen and loads the scar." },
          { t: 2.8, text: "If the fascial scar is weak, infected or closed under tension, the edges can separate." },
          { t: 4.4, text: "A gap opens over weeks to years, and fat or bowel pass through it." },
          { t: 5.6, text: "A bulge appears at the scar, often only on standing or coughing." },
          { t: 6.4, text: "Exercise does not close the gap; the person needs a surgical opinion." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "abdomen",
        captions: [{ t: 0, text: "Zooming into the front of the abdominal wall." }]
      },
      {
        type: "closeup", label: "Abdominal wall", duration: 9, scene: "pelvis-anterior",
        actions: [
          { t: 0, do: "camera", at: "umbilicus", zoom: 0.8, dur: 0.05 },
          { t: 0, do: "highlight", target: "lineaAlba" },
          { t: 0, do: "show", target: "rectusAbdominis" },
          { t: 0, do: "show", target: "rectusAbdominisLeft" },
          { t: 0.3, do: "label", target: "lineaAlba", at: "umbilicus", text: "Sutured scar in the linea alba" },
          { t: 0.6, do: "move", target: "rectusAbdominis", dir: "lateral", amount: 0.18, dur: 1.2 },
          { t: 0.6, do: "move", target: "rectusAbdominisLeft", dir: "medial", amount: 0.18, dur: 1.2 },
          { t: 2.8, do: "arrow", at: "umbilicus", dir: "anterior", label: "Pressure loads the scar", size: "l", hold: 1.6 },
          { t: 4.2, do: "tear", target: "lineaAlba", grade: 2, at: "umbilicus", dur: 1.0 },
          { t: 4.6, do: "move", target: "herniaSac", dir: "anterior", amount: 1.05, dur: 1.6 },
          { t: 5.4, do: "label", target: "herniaSac", text: "Fat or bowel bulges through the scar defect" },
          { t: 6.4, do: "camera", at: "umbilicus", zoom: 1.35, dur: 1.0 }
        ],
        captions: [
          { t: 0, text: "A midline laparotomy divides the linea alba, and the fascial edges are then sutured together." },
          { t: 1.4, text: "Deeper layers, including transversus abdominis, brace the trunk and control abdominal pressure." },
          { t: 2.8, text: "Pressure loads the suture line with each cough, strain or lift." },
          { t: 4.4, text: "If the scar gives way, a defect opens and fat or bowel bulges through." },
          { t: 5.8, text: "The bulge sits in front of the muscle wall and grows when pressure rises." },
          { t: 7.2, text: "A trapped, tender or discoloured bulge needs emergency care." }
        ]
      },
      {
        type: "micro", label: "Scar fascia", duration: 9, tissue: "fascia", variant: "generic",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.0, stage: "microtears" }, { t: 4.4, stage: "degeneration" }, { t: 6.6, stage: "remodelling" }],
        timeLabels: [{ t: 2.0, text: "Incision and sutures" }, { t: 4.4, text: "Weeks to years" }, { t: 6.6, text: "After repair" }],
        captions: [
          { t: 0, text: "Healthy fascia: tightly woven collagen fibres bear the load of the abdominal wall." },
          { t: 2.0, text: "Schematic: the incision and suture line damage fibres and the wound is weakest in the early weeks." },
          { t: 4.4, text: "If healing fails, the scar attenuates and the edges separate, and the hernia rate keeps rising for years." },
          { t: 6.6, text: "After surgical repair, collagen is laid down and slowly remodelled; the scar stays weaker than uninjured fascia." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP4" }
};
