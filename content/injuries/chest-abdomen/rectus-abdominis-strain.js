export default {
  id: "rectus-abdominis-strain",
  name: "Rectus abdominis strain",
  shortName: "Rectus abdominis strain",
  aka: ["abdominal muscle strain", "rectus abdominis tear", "abdominal wall strain", "torn abdominal muscle", "rectus abdominis injury", "rectus abdominis haematoma", "abs strain"],
  region: "chest-abdomen",
  tissues: ["muscle", "vascular"],
  onset: "acute-or-gradual",
  mechanismType: ["non-contact", "overuse", "contact"],
  populations: ["tennis players", "handball and volleyball athletes", "rotational and overhead athletes", "gym and weightlifting participants", "older adults on anticoagulants (haematoma risk)"],
  sports: ["tennis", "handball", "volleyball", "rowing", "gymnastics", "weightlifting", "wrestling", "swimming"],
  urgency: "routine",
  summary: "A strain or tear of the rectus abdominis, often from forceful trunk flexion, rotation or an overhead serve. A rectus sheath haematoma is the complication to rule out, especially in people on anticoagulants.",
  keyFacts: [
    { label: "Typical recovery", value: "Weeks. Five elite handball players with ruptured rectus abdominis returned to play in 16–22 days (mean 18.2); a case of bilateral grade 2 tears had a full recovery by 8 weeks" },
    { label: "Return to sport", value: "Criteria-based. No validated criteria; a tennis-specific program emphasising eccentric and plyometric abdominal loading has been proposed" },
    { label: "Key test", value: "Focal abdominal wall tenderness plus pain on resisted trunk flexion (curl-up). A tender mass or growing swelling, especially on anticoagulants, needs urgent assessment" },
    { label: "Imaging", value: "Ultrasound shows fibre disruption with haematoma; MRI maps the tear; CT is generally the modality of choice for suspected rectus sheath haematoma" },
    { label: "Peak age", value: "Athletes in tennis, handball and similar sports; rectus sheath haematoma is more typical in older patients on anticoagulants (median age 63.5 in one 11-patient series)" },
    { label: "Incidence", value: "Not well defined. Abdominal muscle injury rates up to 0.71 per 1000 player-hours were reported in NCAA wrestling competition" }
  ],
  overview: "The rectus abdominis is the paired, strap-like flexor of the anterior abdominal wall. Abdominal wall muscles are injured by direct blows or by sudden or repetitive trunk rotation or flexion and extension [r1]. In tennis the accepted mechanism is eccentric overload followed by a forced contraction of the non-dominant rectus abdominis during the cocking phase of the serve [r2]. Imaging in elite tennis players shows tears of the deep fibres of the rectus below the umbilicus on the side opposite the dominant arm [r3]. Treatment of most abdominal wall muscle strains is non-operative, with symptoms guiding rehabilitation and return to play [r1].\n\nThe complication that matters is a rectus sheath haematoma (RSH): blood accumulating within the sheath of the rectus abdominis, from a muscle tear or a ruptured epigastric artery, after trauma or spontaneously [r4]. RSH is strongly associated with abdominal trauma and anticoagulation, and is often misdiagnosed, with misdiagnosis capable of leading to unnecessary laparotomy or death [r5]. Recognising an expanding haematoma, and separating abdominal wall pain from hernia and from the pubic-, inguinal- and adductor-related groin pain syndromes defined in the Doha agreement [r6], is the main clinical task. The evidence base for athletic rectus abdominis strain is mainly case series and imaging descriptions, so the management below is built from limited evidence and clinical convention.",

  epidemiology: {
    text: "The epidemiology of rectus abdominis strain is poorly defined. A review noted that abdominal muscle injuries were reported at up to 0.71 per 1000 player-hours in NCAA wrestling competition, and as low as 0.01 per 1000 player-hours in autumn football practices, and that British professional soccer clubs reported torso injuries of up to 7% of all injuries; the author attributes the discrepancy to differing injury definitions [r1]. Rectus abdominis strains are described as common in competitive tennis players [r2], and a case series of five elite handball players with ruptured rectus abdominis noted that this injury is, as in tennis and volleyball, associated with contralateral abdominal hypertrophy [r7]. In eight professional male tennis players, MRI found rectus abdominis volume 58% greater than in controls, and 35% greater on the non-dominant than the dominant side, with the asymmetry increasing toward the pubic symphysis; whether this raises injury risk was not determined [r8]. For rectus sheath haematoma, anticoagulant therapy was a major risk factor in an 11-patient series [r9], and incidence is thought to be rising with anticoagulant use and an ageing population [r10].",
    riskFactors: {
      intrinsic: [
        "Asymmetric rectus development in rotational and overhead athletes: the non-dominant rectus is larger, especially lower down, and is the side usually torn in tennis [r8,r3]",
        "Previous abdominal wall injury: recurrent contralateral injury and a haematoma were described in a tennis athlete after a serve [r11]",
        "Anticoagulant therapy (for rectus sheath haematoma, not for athletic strain): a major risk factor in an 11-patient series [r9] and associated with the condition in a review [r5]",
        "Age and comorbidity: blood dyscrasias, atherosclerosis and hypertension are associated with higher risk of rectus sheath haematoma [r10]"
      ],
      extrinsic: [
        "Serving and other cocking, rotation and trunk flexion movements with high abdominal wall demand (tennis, handball, volleyball) [r2,r7]",
        "Strenuous trunk exercise: a bilateral grade 2 tear was diagnosed in an amateur bodybuilder after strenuous exercise [r12]",
        "Direct blows to the abdomen and sudden or repetitive trunk flexion, extension or rotation [r1]",
        "Abdominal trauma, and iatrogenic causes such as abdominal procedures, which are not uncommon causes of rectus sheath haematoma [r5,r10]"
      ]
    }
  },

  mechanism: {
    summary: "In sport the rectus abdominis is most often strained by rapid loading while lengthened and active: the non-dominant rectus is eccentrically overloaded and then contracts forcefully during the cocking phase of a tennis serve [r2]. The deep fibres below the umbilicus are the usual site in tennis players, on the side opposite the dominant arm [r3]. Other mechanisms are direct blows and sudden or repetitive trunk flexion, extension or rotation [r1]. A tear can bleed into the rectus sheath, and the inferior epigastric artery can be injured; this is a rectus sheath haematoma [r4].",
    sequence: [
      "The athlete extends and rotates the trunk, for example in the trophy position of a tennis serve, which lengthens the non-dominant rectus abdominis.",
      "The rectus abdominis acts eccentrically to control trunk extension and rotation, so its fibres are lengthened under load [r2].",
      "A forced contraction follows as the trunk flexes and rotates toward the ball, adding a sudden high load to a lengthened muscle [r2].",
      "The deep fibres fail below the umbilicus, on the side opposite the dominant arm [r3].",
      "Bleeding collects in the muscle. On ultrasound the fibrillar pattern is disrupted with haematoma [r7].",
      "If the epigastric artery or a large vessel is torn, blood fills the rectus sheath and can expand into a rectus sheath haematoma [r4,r5]."
    ],
    variants: [
      { name: "Tennis serve injury", description: "Eccentric overload then forced contraction of the non-dominant rectus during cocking; tears of the deep fibres below the umbilicus [r2,r3]." },
      { name: "Handball and volleyball", description: "Five elite handball players with ruptured rectus abdominis showed the same pattern of contralateral abdominal hypertrophy as tennis and volleyball players [r7]." },
      { name: "Gym and weightlifting", description: "Strenuous exercise can cause a bilateral tear; one amateur bodybuilder had a grade 2 bilateral tear [r12]." },
      { name: "Direct blow", description: "A direct blow to the abdomen can contuse or tear the muscle, and in the extreme produce a haematoma [r1]." },
      { name: "Rectus sheath haematoma", description: "Blood accumulates within the sheath from a muscular tear or a ruptured epigastric artery, spontaneously (for example after coughing) or after trauma; anticoagulation is a major risk factor [r4,r9]." },
      { name: "Insertional injury at the pubis", description: "Disruption of the rectus tendon insertion to the pubis is part of the athletic pubalgia (inguinal-related groin pain) picture, not a simple belly strain [r13]." }
    ]
  },

  anatomy: {
    text: "The rectus abdominis runs from the pubic crest and symphysis up to the fifth to seventh costal cartilages and xiphoid process. It is divided by tendinous intersections and lies within the rectus sheath, formed by the aponeuroses of the external oblique, internal oblique and transversus abdominis. Below the arcuate line the posterior sheath is deficient, which is why a haematoma here lies directly on the transversalis fascia. The inferior and superior epigastric arteries run behind the muscle within the sheath, and a torn vessel bleeds into this closed space [r4]. At the pubis the rectus tendon blends with the adductor aponeurosis, and disruption of this insertion is a part of the athletic pubalgia picture [r13]. The pubis acts as the pivot between the abdominal muscles and the adductors [r14].",
    structures: [
      { name: "Rectus abdominis", role: "Flexes the trunk, tilts the pelvis posteriorly and braces the anterior abdominal wall. Its deep, lower fibres are the usual tennis injury site [r3]" },
      { name: "Rectus sheath", role: "Fibrous compartment formed by the oblique and transversus aponeuroses; a closed space where blood can collect [r4]" },
      { name: "Inferior and superior epigastric arteries", role: "Supply the rectus within the sheath; injury of the epigastric artery can cause a rectus sheath haematoma [r4]" },
      { name: "Tendinous intersections and linea alba", role: "Divide the muscle into segments and form the midline; a diastasis widens the linea alba without a tear" },
      { name: "Pubic insertion (rectus–adductor aponeurosis)", role: "Attachment of the rectus to the pubis, continuous with the adductor tendons; involved in pubic- and inguinal-related groin pain [r13,r14]" },
      { name: "Oblique and transversus muscles", role: "Lateral layers that form the sheath and co-contract with the rectus; injured in a side strain [r15]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "A rectus abdominis strain is a muscle fibre tear loaded while lengthened and active. Ultrasound shows a disruption of the fibrillar pattern with haematic suffusion invading the whole lesion; MRI complements ultrasound in some cases [r7]. In tennis players the tears involve the deep fibres below the umbilicus on the non-dominant side [r3]. The muscle is a strap-like, segmented structure and, unlike a typical hamstring injury, it does not fully fit the usual rule that muscle injuries occur in two-joint muscles with a high proportion of type II fibres [r7].\n\nBleeding is the key variable. A haematoma within the muscle belly is usually contained, but a torn epigastric artery can bleed into the sheath and expand [r4]. Rectus sheath haematoma is a significant cause of acute abdominal pain and is often misdiagnosed [r5]. Complications described include haemodynamic instability, abdominal compartment syndrome and multiorgan dysfunction [r16], recurrent bleeding, hypovolaemic shock, myonecrosis and infection [r10].",
    structures: [
      { name: "Rectus abdominis muscle fibres", effect: "Tear with disruption of the fibrillar pattern and haematoma, typically in the deep fibres below the umbilicus in tennis [r7,r3]" },
      { name: "Rectus sheath", effect: "Contains the bleeding; may fill and expand when an epigastric vessel is torn (rectus sheath haematoma) [r4]" },
      { name: "Epigastric arteries", effect: "A ruptured epigastric artery can produce a large, expanding sheath haematoma [r4]" },
      { name: "Pubic insertion", effect: "Disruption of the rectus insertion at the pubis belongs to the athletic pubalgia spectrum rather than a muscle belly strain [r13]" }
    ],
    muscles: [
      { name: "Rectus abdominis (injured side)", effect: "Pain-related inhibition and weakness in trunk flexion; guarding with coughing, sit-ups or rotation" },
      { name: "Contralateral rectus, obliques and transversus", effect: "Altered trunk stabilisation and compensation. In tennis, asymmetric hypertrophy means the non-dominant side normally works harder [r8]." },
      { name: "Hip flexors and adductors", effect: "Share load across the pubic pivot [r14]; in osteitis pubis, pain may also be felt in the adductor region and lower abdominal muscles [r17]" }
    ],
    cellular: [
      { phase: "Injury and haematoma", timing: "0–5 days (typical muscle biology)", description: "Sarcolemma and sarcomere disruption at the tear with bleeding into the muscle; inflammatory cells arrive and clear debris." },
      { phase: "Inflammation and early repair", timing: "Days to about 3 weeks", description: "Macrophages remove damaged fibres while satellite cells activate and fibroblasts start to lay down matrix." },
      { phase: "Regeneration and scar", timing: "Weeks 2–6 and beyond", description: "New myofibres form and a connective-tissue scar bridges the tear. Larger tears are expected to heal with more scar." },
      { phase: "Remodelling", timing: "Weeks to months", description: "Scar and fibres reorganise along the line of load with progressive loading. Return to play in a small handball series took 16–22 days [r7]." }
    ],
    systems: [
      { system: "Nervous system and pain processing", effect: "Acute pain with trunk flexion, coughing and laughing; guarding. Abdominal wall pain can also arise from cutaneous nerve entrapment, so palpation with the wall tensed is useful (clinical convention)." },
      { system: "Vascular and haematological", effect: "Bleeding from muscle and epigastric vessels; anticoagulation, antiplatelet use and blood dyscrasias raise the risk of a large sheath haematoma [r5,r10]." },
      { system: "Respiratory", effect: "The abdominal muscles help with forced expiration, coughing and sneezing, so these are painful early." },
      { system: "Musculoskeletal chain", effect: "Rectus injuries can coexist with groin and pubic pain because the pubis is the pivot between the abdominal muscles and the adductors [r14]." },
      { system: "Psychological and workload", effect: "Delayed diagnosis and repeated emergency visits were described in a bodybuilder before ultrasound confirmed the tear [r12]." }
    ]
  },

  grading: {
    system: "Ultrasound/MRI muscle strain grading (I–III), extrapolated from muscle injury practice; no validated rectus-specific system",
    grades: [
      { grade: "Grade I", description: "Fibre stretch or microtear with little or no loss of fibre continuity; pain with trunk flexion but near-normal strength.", prognosis: "Typically settles over days to a few weeks (clinical convention)" },
      { grade: "Grade II", description: "Partial tear with a visible fibre disruption and haematoma on ultrasound or MRI; a bilateral grade 2 tear was reported in a bodybuilder who recovered fully by 8 weeks [r12].", prognosis: "Weeks; a handball series of ruptured rectus returned in 16–22 days [r7]" },
      { grade: "Grade III", description: "Complete rupture or a large haematoma with loss of continuity; rare, and a rectus sheath haematoma must be excluded.", prognosis: "Longer and less predictable; urgent assessment if the haematoma is expanding" }
    ]
  },

  timeframes: {
    summary: "Return to play in five elite handball players with ruptured rectus abdominis ranged from 16 to 22 days (mean 18.2) [r7]. In single cases, pain-free function was achieved by 4 weeks in a tennis player [r11] and full recovery by 8 weeks in a bodybuilder with a bilateral grade 2 tear [r12]. Rectus sheath haematoma recovery depends on its size and any intervention.",
    healing: [
      { phase: "Acute pain and haematoma", startDay: 0, endDay: 7, description: "Bleeding and inflammation at the tear; pain with trunk flexion, coughing and rotation (typical muscle biology)" },
      { phase: "Early repair", startDay: 3, endDay: 21, description: "Debris cleared, satellite cells and fibroblasts active; protected loading as pain allows (clinical convention)" },
      { phase: "Regeneration and scar maturation", startDay: 14, endDay: 56, description: "Myofibre regeneration and scar bridging; progressive trunk loading including eccentric work [r2]" },
      { phase: "Remodelling and sport-specific loading", startDay: 28, endDay: 120, description: "Scar remodels with load; sport-specific loading before return (clinical convention)" }
    ],
    milestones: [
      { label: "Normal breathing, coughing and daily activity pain-free", day: 7, note: "Typical clinical target, not drawn from a cited study" },
      { label: "Return to play: elite handball players (mean)", day: 18, note: "Range 16–22 days in five players, with no re-injury at 15 months [r7]" },
      { label: "Pain-free function in a tennis athlete (case report)", day: 28, note: "Reached by the fourth week after treatment and serve modification [r11]" },
      { label: "Full recovery in a bodybuilder (case report)", day: 56, note: "Bilateral grade 2 tear; rehabilitation focused on trunk and core stability [r12]" }
    ],
    returnToSport: "Criteria-based. Five handball players returned in 16–22 days [r7]; single cases returned by 4 weeks [r11] and 8 weeks [r12]. These are small uncontrolled series, so use them as a rough guide, not a prediction."
  },

  clinicalPresentation: {
    symptoms: [
      "Sudden sharp pain in the anterior abdominal wall during a twist, sit-up or lift, or a gradual overuse onset; in tennis, during the cocking phase of the serve [r2]",
      "Pain with trunk flexion, sit-ups, coughing, laughing, sneezing and getting out of bed",
      "Localised pain, often to one side of the midline and below the umbilicus in tennis [r3]",
      "Possible sensation of a tear or pop, and a bruise appearing over hours to days",
      "Severe, rapidly worsening abdominal pain, or a swelling that is growing, suggests haematoma [r4,r5]"
    ],
    signs: [
      "Focal tenderness over the rectus belly, deep to the skin, often below the umbilicus",
      "Pain on resisted trunk flexion or a curl-up",
      "Possible palpable defect, firmness or swelling over the muscle; bruising may track later",
      "Pain reproduced by contraction of the muscle with the head raised (muscle tenderness persists, or increases, when the abdominal wall is tensed)",
      "A tender, expanding mass, especially with tachycardia, pallor or hypotension, indicates a rectus sheath haematoma [r10,r5]"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: serve or overhead movement, sit-up or lift, direct blow, or a cough or sneeze in someone with no sporting event [r2,r4]",
      "Onset and course: sudden pain with a tear sensation, or gradual build-up; whether swelling or bruising is increasing",
      "Anticoagulant or antiplatelet use and bleeding history, which raise the risk of a sheath haematoma [r5,r16]",
      "Relationship to groin, pubic and adductor pain, which suggests pubic-, inguinal- or adductor-related groin pain [r6,r14]",
      "Bulge with cough or straining, which suggests hernia, and any bowel, urinary or gynaecological symptoms",
      "Sport, workload, season timing and previous abdominal wall injury [r11]"
    ],
    observation: [
      "Abdominal contour, bruising or visible swelling over the rectus, and asymmetry (note that asymmetric rectus hypertrophy is normal in tennis players) [r8]",
      "Bulges on standing, cough or Valsalva that suggest a hernia or diastasis (clinical)",
      "Posture and trunk movement, guarding, and the serve or throwing action once pain allows [r2]"
    ],
    palpation: [
      "Rectus abdominis along its length from the pubis to the costal margin, comparing sides; the deep lower fibres below the umbilicus are the usual tennis site [r3]",
      "Pubic tubercle, symphysis and the rectus insertion; pain here suggests pubic- or inguinal-related groin pain [r14,r17]",
      "Carnett-type test: compare tenderness with the abdominal wall relaxed and tensed (head raised). Tenderness that persists or worsens when the wall is tensed points to the wall rather than a visceral cause (clinical convention)",
      "Inguinal canal, femoral canal and umbilicus for hernia (impulse on cough; clinical convention)"
    ],
    rangeOfMotion: [
      "Trunk extension and rotation: pain when lengthening the rectus (clinical)",
      "Hip extension and adductor range, to look for related groin involvement (clinical)"
    ],
    strength: [
      "Resisted curl-up or sit-up: pain on the injured side; symptoms can also be reproduced by a resisted sit-up in athletic pubalgia, which does not separate the two conditions [r14]",
      "Resisted trunk rotation and side flexion for the oblique muscles (a side strain gives pain here; clinical convention)",
      "Trunk flexor endurance and strength symmetry, compared with the other side"
    ],
    neuro: [
      "Skin sensation along the abdominal wall dermatomes: a localised small area of tenderness with altered sensation suggests anterior cutaneous nerve entrapment (clinical)",
      "Lower limb neuro screen if lumbar referral is possible"
    ],
    functional: [
      "Trunk curl-up, dead bug, and plank tolerance",
      "Medicine ball overhead throw, serve simulation and rotational throws, in graded stages [r2]",
      "Sport-specific tasks: full serve or throwing action, repeated overhead hitting"
    ],
    specialTests: [
      { name: "Resisted curl-up (resisted sit-up)", purpose: "Load the rectus abdominis in its main action", procedure: "With the knees bent, the athlete performs a partial curl-up against light resistance applied at the shoulders. Rate pain 0–10 and note the site.", positive: "Reproduction of the familiar anterior abdominal wall pain. This is a clinical convention; a resisted sit-up also reproduces symptoms in athletic pubalgia, so it does not distinguish the two [r14].", refs: ["r14"] },
      { name: "Palpation of the rectus belly", purpose: "Localise the injury to the muscle and map the site", procedure: "With the athlete supine and relaxed, palpate along the rectus and compare with the other side, then repeat with the head raised.", positive: "Focal tenderness and possibly a gap or firm mass. In tennis the deep fibres below the umbilicus on the non-dominant side are the usual site; no accuracy data were reported [r3].", refs: ["r3"] },
      { name: "Carnett sign (abdominal wall tensing test)", purpose: "Distinguish abdominal wall pain from visceral pain", procedure: "Locate the tender spot with the wall relaxed, then repeat with the patient raising the head or legs to tense the wall.", positive: "Pain that is the same or worse when tensed suggests the abdominal wall; pain that decreases suggests a visceral source. This is clinical convention; no accuracy figures from the sources read.", refs: [] },
      { name: "Cough impulse and standing Valsalva", purpose: "Screen for hernia as a differential", procedure: "With the patient standing, palpate the inguinal canal, femoral canal and umbilicus during a cough and strain.", positive: "A palpable impulse or bulge suggests hernia and requires medical review. No accuracy data from the sources read.", refs: [] }
    ],
    clinicalRules: [
      { name: "Doha groin pain classification", description: "A consensus taxonomy for groin pain in athletes: adductor-related, iliopsoas-related, inguinal-related and pubic-related groin pain; hip-related groin pain; and other causes. It is based on history and physical examination [r6]. Use it to separate belly strains from groin syndromes." }
    ],
    outcomeMeasures: [
      { name: "Pain on resisted curl-up and trunk rotation (NRS 0–10)", use: "Track irritability and progression through rehab stages" },
      { name: "Trunk flexor and rotator strength and endurance symmetry", use: "Plank and curl-up endurance times, side to side; handheld or isokinetic testing if available" },
      { name: "Palpable defect or swelling size", use: "Monitor with serial palpation and, if needed, ultrasound; an increasing swelling needs urgent review" },
      { name: "Tolerance of graded sport volume", use: "Count serves, throws or reps and record next-day pain" }
    ],
    imaging: [
      { modality: "Ultrasound (including point of care)", indication: "First-line dynamic assessment of a suspected rectus tear or haematoma", findings: "Disruption of the fibrillar pattern with haematic suffusion [r7]. A bilateral grade 2 tear in a bodybuilder was diagnosed with point-of-care ultrasound after three emergency visits [r12]." },
      { modality: "MRI", indication: "When the diagnosis is unclear, in elite athletes, or to assess the pubic insertion and related groin findings", findings: "Shows the extent of the tear and associated findings; MRI can show strains of the rectus abdominis or adductor tendons in athletic pubalgia [r14]." },
      { modality: "CT abdomen", indication: "Suspected rectus sheath haematoma, particularly with anticoagulation, expanding swelling or haemodynamic changes", findings: "CT is generally the modality of choice to identify and characterise a rectus sheath haematoma and plan management [r10,r16]." }
    ]
  },

  differentials: [
    { name: "Rectus sheath haematoma", distinguishing: "Rapidly worsening pain, a firm tender mass or enlarging swelling, often after cough or trauma, with anticoagulant use or low blood pressure and tachycardia. Confirm with CT [r5,r16,r10]." },
    { name: "Inguinal-related groin pain (sports hernia, athletic pubalgia)", id: "inguinal-related-groin-pain", distinguishing: "Groin and lower abdominal pain without a clinically detectable hernia; pain on exertion, with a resisted sit-up, cough or sneeze, and tenderness over the posterior inguinal wall or rectus insertion [r13,r14,r6]." },
    { name: "Pubic-related groin pain (osteitis pubis)", id: "pubic-related-groin-pain", distinguishing: "Pain centred on the pubic symphysis, aggravated by running, adduction and loading of the rectus; MRI may show pubic bone stress [r17,r6]." },
    { name: "Adductor-related groin pain", id: "adductor-related-groin-pain", distinguishing: "Adductor tenderness and pain on resisted adduction and adductor squeeze, rather than rectus belly tenderness [r6]." },
    { name: "Iliopsoas-related groin pain", id: "iliopsoas-related-groin-pain", distinguishing: "Anterior hip or groin pain on resisted hip flexion and hip flexor stretch, rather than abdominal flexion [r6]." },
    { name: "Inguinal hernia", id: "inguinal-hernia", distinguishing: "Groin bulge or impulse on cough, with a dragging or aching groin pain; assessed by examination of the inguinal canal and confirmed by imaging when uncertain (clinical convention)." },
    { name: "Femoral hernia", id: "femoral-hernia", distinguishing: "Lump below the inguinal ligament, more often in women, with a risk of strangulation; urgent review if tender, irreducible or associated with bowel symptoms." },
    { name: "Umbilical or epigastric hernia", id: "umbilical-epigastric-hernia", distinguishing: "Midline bulge at or above the umbilicus that enlarges on straining or standing, rather than a tender muscle belly." },
    { name: "Diastasis recti abdominis", id: "diastasis-recti", distinguishing: "Painless midline bulge or widened linea alba with a coning or doming when curling up; no focal tenderness or tear." },
    { name: "Side strain (internal oblique)", id: "side-strain", distinguishing: "Pain in the lateral lower chest wall and flank, where imaging typically shows a tear of the internal oblique from the lower ribs [r15], rather than anterior abdominal wall pain; pain on resisted side flexion is a clinical convention. Oblique strains are listed among atraumatic trunk injuries in athletes [r18]." },
    { name: "Anterior cutaneous nerve entrapment or visceral pain", distinguishing: "A small localised tender spot with altered sensation that persists when the wall is tensed (nerve), or pain not changed by wall tension with systemic or bowel, urinary or gynaecological symptoms (visceral)." }
  ],
  redFlags: [
    "A rapidly enlarging, tender abdominal mass or swelling, severe worsening pain, pallor, dizziness, tachycardia or low blood pressure, especially on anticoagulants or after trauma: suspect an expanding rectus sheath haematoma. Send to emergency for urgent CT and haemodynamic assessment [r5,r16,r10].",
    "A history of anticoagulant or antiplatelet therapy, blood dyscrasia, or coughing with sudden abdominal pain in an older adult: consider haematoma before assuming a simple strain [r5,r9].",
    "Pain not influenced by muscle tension (Carnett negative), fever, vomiting, jaundice, haematuria, bowel change, or gynaecological symptoms: suspect visceral pathology. Refer for same-day medical assessment.",
    "A hard, irreducible, tender lump in the groin or umbilicus, or vomiting with abdominal distension: suspect an obstructed or strangulated hernia and arrange emergency care.",
    "Blunt abdominal trauma with tenderness, guarding or haemodynamic change: assess for solid organ or bowel injury before attributing the pain to the muscle. Refer for emergency care.",
    "Persistent groin pain with exertional abdominal wall pain or a bulge that does not respond to rehabilitation: consider athletic pubalgia or hernia and refer to a sports physician or surgeon [r14,r13]."
  ],

  management: {
    principles: "First exclude a rectus sheath haematoma and other serious causes, then manage the strain as a muscle injury. Treatment of abdominal wall muscle strains is mostly non-operative, with symptoms guiding rehabilitation and return to play, except for the rare haematoma that does not self-tamponade [r1]. Evidence for rehabilitation is limited to case series and tennis-specific recommendations [r2,r7]. Protect briefly, restore pain-free trunk function, then progress through eccentric and plyometric loading and sport-specific work [r2]. For haematoma, management is medical and supportive: anticoagulation is usually suspended acutely and most patients are managed conservatively [r16,r9].",
    medical: [
      { name: "Urgent medical assessment and CT for suspected rectus sheath haematoma", description: "Early diagnosis helps prevent haemodynamic instability, abdominal compartment syndrome and multiorgan dysfunction. The diagnosis can be made clinically and confirmed by CT [r16,r5,r10].", evidence: "limited", recommendation: "recommended", refs: ["r16", "r5", "r10"] },
      { name: "Conservative haematoma care (suspend anticoagulation, supportive care, transfusion if needed)", description: "Most patients can be managed conservatively, with the anticoagulant suspended in the acute setting; resuming anticoagulation afterwards is not contraindicated once the patient is stable [r16]. In an 11-patient series of spontaneous haematoma, 8 were managed with transfusion and medical therapy, 2 with surgery and drainage and 1 with arterial embolisation; there was no mortality [r9].", evidence: "limited", recommendation: "recommended", refs: ["r16", "r9"] },
      { name: "Surgery or arterial embolisation (for expanding, non-tamponading haematoma)", description: "Reserved for haematomas that continue to expand despite conservative care [r1,r9]. This is not part of routine management of an athletic strain.", evidence: "very-limited", recommendation: "consider", refs: ["r1", "r9"] },
      { name: "Analgesia (paracetamol, short NSAID course if appropriate)", description: "Short-term pain control for breathing, sleep and movement. Avoid NSAIDs when a haematoma is suspected or the patient is anticoagulated. Evidence of effect on recovery in rectus strain was not identified.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Injection of a proprietary multi-component preparation (Traumeel)", description: "One tennis case report described a short injection course with pain-free function by the fourth post-treatment week while the serve was also modified. A single uncontrolled report cannot show effectiveness [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Surgical repair of an acute belly strain", description: "Not indicated for an uncomplicated strain: the treatment of abdominal wall strains is non-operative except for the rare haematoma that does not self-tamponade [r1].", evidence: "limited", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Education, relative rest and activity modification", description: "Explain the injury, avoid painful sit-ups and forceful serving or throwing initially, keep walking and maintaining fitness. Teach the haematoma warning signs, especially for anyone on anticoagulants.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Tennis-specific rehabilitation emphasising eccentric and plyometric abdominal loading", description: "A rehabilitation program emphasising eccentric and plyometric strengthening of the abdominal wall contributed to complete functional recovery in tennis players, and could help reduce recurrences; the study was an uncontrolled cohort [r2].", evidence: "limited", recommendation: "recommended", refs: ["r2"] },
      { name: "Unified graded rehabilitation protocol", description: "A unified rehabilitation protocol returned five elite handball players with ruptured rectus abdominis in 16–22 days, with no re-injury at 15 months [r7]. This is a small, uncontrolled series.", evidence: "very-limited", recommendation: "consider", refs: ["r7"] },
      { name: "Trunk and core stability rehabilitation", description: "A bilateral grade 2 tear in a bodybuilder recovered fully by 8 weeks with rehabilitation focused on trunk and core stability (single case report) [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Technique and workload review (serve, throwing, lifting)", description: "Technique was modified in a tennis case with recurrent abdominal injury [r11]. Review technique, volume and recovery, and avoid sudden jumps in workload (clinical reasoning).", evidence: "expert-opinion", recommendation: "consider", refs: ["r11"] },
      { name: "Manual therapy, soft tissue work and electrophysical agents", description: "May ease pain early but no studies of their effect on recovery in rectus strain were identified; they should not replace progressive loading.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Early aggressive sit-ups or maximal loading while painful", description: "Loading a haematoma-filled, healing tear before it settles risks re-injury or bleeding; staged loading is preferred.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "A rectus strain is a tear within the abdominal muscle. It usually heals with a staged return over weeks, but some tears take longer.",
      "Gentle walking and breathing exercises are fine early on. Avoid sit-ups, forceful rotation and serving or throwing until the physio says it is safe.",
      "Bruising may appear and track downwards over several days. This is common. Rapidly growing swelling or severe pain is not.",
      "If you take blood thinners, tell your doctor about any abdominal pain after a cough or fall. Seek urgent care for a rapidly enlarging tender lump, dizziness or fainting [r5,r16].",
      "Return to sport is based on strength and function, not the calendar. A gradual build-up and a maintenance trunk program lower the chance of the injury coming back [r2]."
    ]
  },

  rehab: {
    overview: "No validated rectus abdominis rehabilitation protocol exists. This program draws on a tennis-specific recommendation that emphasises eccentric and plyometric strengthening of the abdominal wall [r2], a unified protocol used in handball players [r7], and clinical convention. Progression is criteria-based: pain behaviour, objective strength and tolerance of graded loading decide the stage, not the number of weeks. As a working rule, pain during exercise should stay at or below about 3/10 and settle within 24 hours (clinical convention). Doses are typical clinical ranges, not figures from the cited sources. Return in the handball series took 16–22 days [r7], but larger tears or a haematoma will take longer.",
    stages: [
      {
        name: "Protect and settle",
        timeframe: "Days 0–7 (or until pain with breathing and daily activity settles)",
        goals: ["Control pain and allow normal breathing and sleep", "Confirm there is no expanding haematoma", "Maintain general and lower-body fitness", "Educate on warning signs and the staged plan"],
        precautions: ["Avoid sit-ups, forceful rotation and heavy lifting with a Valsalva", "Stop and refer for rapidly growing swelling, rising pain, dizziness or pallor [r5]", "Avoid NSAIDs if haematoma is suspected or the patient is anticoagulated"],
        exercises: [
          { name: "Diaphragmatic breathing", dosage: "2 × 5 slow breaths, several times per day", cues: "Breathe into the lower ribs and belly without forcing pain", figure: { pose: "lie-supine", view: "lateral", props: ["mat"] } },
          { name: "Transversus abdominis isometric hold (gentle draw-in)", dosage: "10 × 5–10 s, twice daily", cues: "Gentle brace with normal breathing; pain-free", figure: { pose: "lie-supine", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge", dosage: "2 × 10, daily", cues: "Ribs down, drive through the heels", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Walking or stationary cycling", dosage: "20–30 min, daily, below the pain threshold", cues: "Keep arms relaxed; no trunk strain" }
        ],
        progressionCriteria: ["Pain at rest and with normal breathing at or below 2/10", "No increase in swelling or bruising and stable observations", "Able to cough and roll over without sharp pain", "Pain-free isometric trunk bracing"]
      },
      {
        name: "Restore trunk control",
        timeframe: "Weeks 1–3",
        goals: ["Progress isometric and low-load trunk flexor and rotator strength", "Restore pain-free trunk range", "Maintain lower-limb strength and conditioning", "Begin low-load eccentric abdominal work"],
        precautions: ["Keep pain at or below about 3/10 and settled within 24 hours (clinical convention)", "Avoid full-range loaded sit-ups and rotation at speed until isometrics are pain-free", "Avoid serving or throwing"],
        exercises: [
          { name: "Dead bug", dosage: "3 × 8 each side, slow", cues: "Ribs down, lower back flat, steady breathing", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Forearm plank", dosage: "3 × 20–30 s, building duration", cues: "Neutral spine, no sagging", figure: { pose: "ex-plank", view: "lateral", props: ["mat"] } },
          { name: "Side plank from the knees, then feet", dosage: "3 × 15–30 s each side", cues: "Hips high, shoulders stacked", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Bird dog", dosage: "3 × 8 each side, 3 s hold", cues: "Pelvis level, no rotation", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Anti-rotation band hold (Pallof)", dosage: "3 × 20–30 s each side", cues: "Resist rotation, ribs over pelvis" }
        ],
        progressionCriteria: ["Plank at least 30–45 s with pain at or below 2/10", "Resisted curl-up pain at or below 2/10", "No next-day flare after sessions", "Pain-free walking, stairs and daily tasks"]
      },
      {
        name: "Eccentric and strength loading",
        timeframe: "Weeks 2–6",
        goals: ["Build rectus abdominis capacity with controlled eccentric loading", "Restore trunk strength symmetry", "Introduce low-velocity loaded rotation and anti-extension", "Reintroduce running and general sport conditioning"],
        precautions: ["Progress load only if the previous session settled within 24 hours", "Add speed after control is established", "Avoid unrestricted overhead hitting or throwing"],
        exercises: [
          { name: "Slow curl-up with controlled lowering (eccentric)", dosage: "3 × 6–10, 3–4 s lowering", cues: "Control the descent; stop short of pain" },
          { name: "Ab-wheel or long-lever plank roll-out (progressing range)", dosage: "3 × 6–8", cues: "Ribs down, no lumbar sag" },
          { name: "Hanging or lying leg lowering (low level)", dosage: "3 × 6–8, slow", cues: "Back flat; stop if the abdomen cramps or pain rises" },
          { name: "Cable or band chop and lift", dosage: "3 × 8–10 each side", cues: "Rotate through the trunk with hips stable" },
          { name: "Farmer's carry or suitcase carry", dosage: "3 × 20–30 m each side", cues: "Stay tall and resist leaning", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Pain on curl-up, rotation and palpation at or below 1/10", "Trunk flexor strength and endurance within about 90% of pre-injury or the other side (clinical convention)", "No next-day flare after eccentric work", "Tolerates running at near full pace"]
      },
      {
        name: "Plyometric and sport-specific loading",
        timeframe: "Weeks 4–8+ (criteria-based, longer for larger tears)",
        goals: ["Plyometric abdominal loading (rebound throws, catches)", "Sport-specific serve, throw or swing at full intensity", "Graded return to training and competition", "Maintenance trunk programme"],
        precautions: ["Build volume in steps and track next-day pain", "Stop if swelling, bruising or pain increases", "Do not return to full competition before criteria are met"],
        exercises: [
          { name: "Medicine ball rebound throws (overhead and chest, then rotational)", dosage: "3 × 6–8, progressing speed", cues: "Catch and throw quickly; keep ribs down" },
          { name: "Serve or overhead simulation without a ball, then with a ball", dosage: "3 × 6–8 at 50% effort, then progress", cues: "Controlled trunk extension and flexion", figure: { pose: "serve-trophy", view: "lateral" } },
          { name: "Graded hitting or throwing programme (effort and volume)", dosage: "Start at about 50% effort and low volume, build in steps over sessions (clinical convention)", cues: "Log serves and next-day pain", figure: { pose: "overhead-reach", view: "lateral" } },
          { name: "Plyometric sit-up catch (partner or rebound)", dosage: "3 × 5–8", cues: "Quick and controlled; stop if sharp pain" },
          { name: "Maintenance trunk strength (plank variations, carries, chops)", dosage: "2 times per week, ongoing", cues: "Keep the loads heavy and the control high" }
        ],
        progressionCriteria: ["Full-intensity sport session completed with no pain during or the next day", "Trunk strength and endurance symmetric", "Completes match-simulation workload without symptoms", "Athlete confidence and agreement with the coach and medical team"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport (RTS) criteria for rectus abdominis strain were identified; the criteria below reflect clinical convention and small published series [r2,r7]",
      "No resting pain, no tenderness on palpation, and no swelling or expanding haematoma",
      "Pain-free resisted curl-up and trunk rotation, with trunk flexor strength and endurance close to the other side or pre-injury (clinical convention)",
      "Tolerates eccentric and plyometric abdominal loading (rebound throws) with no next-day flare [r2]",
      "Completes a graded serve, throw or swing programme to full intensity and match workload with no pain during or the next day",
      "Athlete confident and agreed with the coach and clinician; anticoagulated patients with a haematoma cleared by their doctor"
    ],
    tests: ["Palpation and resisted curl-up", "Plank and side plank endurance, side to side", "Medicine ball rebound throw tolerance", "Graded serve or throw programme logbook (volume and next-day pain)", "Ultrasound check if there was a large tear or haematoma (clinical judgement)"]
  },
  prognosis: "Most athletic rectus abdominis strains recover with non-operative care. Five elite handball players with ruptured rectus abdominis returned in 16–22 days (mean 18.2), with no re-injury or residual discomfort at 15 months [r7]. A tennis-specific program emphasising eccentric and plyometric loading contributed to full functional recovery and could help reduce recurrences [r2]. In single cases, one tennis player had recurrent injury and a haematoma before pain-free function was reached by the fourth post-treatment week [r11], and a bodybuilder with bilateral grade 2 tears recovered fully by 8 weeks [r12]. Recurrence rates and long-term outcomes were not found in the sources read. Rectus sheath haematoma carries a different prognosis: most patients are managed conservatively [r16] and no deaths occurred in an 11-patient series [r9], but complications such as bleeding, shock and compartment syndrome can occur [r10], and a later hernia into the space left by a treated haematoma has been reported [r10].",
  prevention: [
    "No intervention has been proven to prevent rectus abdominis strain. The tennis-specific program that emphasises eccentric and plyometric abdominal strength could help reduce recurrences (limited evidence) [r2].",
    "Build abdominal wall capacity progressively for rotational and overhead sports, including the non-dominant side, which carries high load in the serve despite hypertrophy [r8,r2].",
    "Manage serving, throwing and trunk-loading workload and avoid sudden rises (clinical reasoning).",
    "Review technique after a recurrent injury: one tennis athlete modified her serve after recurrence [r11].",
    "For patients on anticoagulants, be aware of the risk of rectus sheath haematoma with coughing and trauma, and seek early assessment of unexplained abdominal wall pain [r5,r10]."
  ],
  clinicalPearls: [
    "Always ask about anticoagulants and bleeding risk before treating abdominal wall pain; a haematoma is the one complication that can be dangerous, and it is often misdiagnosed [r5,r16].",
    "In tennis the injury is usually on the side opposite the dominant arm, in the deep fibres below the umbilicus, so palpate there first [r3,r2].",
    "A resisted sit-up and a cough hurt in both rectus strain and athletic pubalgia. Palpate the belly and the pubic insertion separately to tell them apart [r14,r6].",
    "Use the Carnett test to separate wall pain from visceral pain: pain that persists or worsens when the wall is tensed points to the wall (clinical convention).",
    "Ultrasound is an accessible first-line tool and can show the tear and haematoma; CT is the investigation for suspected sheath haematoma [r7,r12,r10].",
    "Rehabilitate the rectus eccentrically and with plyometrics for tennis athletes, not only with isometric planks [r2]."
  ],
  related: ["side-strain", "inguinal-related-groin-pain", "pubic-related-groin-pain", "adductor-related-groin-pain", "inguinal-hernia", "diastasis-recti"],

  references: [
    { id: "r1", citation: "Johnson R. Abdominal wall injuries: rectus abdominis strains, oblique strains, rectus sheath hematoma. Curr Sports Med Rep. 2006;5(2):99-103.", pmid: "16529681", doi: "10.1007/s11932-006-0038-8", type: "narrative-review", year: 2006 },
    { id: "r2", citation: "Maquirriain J, Ghisi JP, Kokalj AM. Rectus abdominis muscle strains in tennis players. Br J Sports Med. 2007;41(11):842-8.", pmid: "17957025", doi: "10.1136/bjsm.2007.036129", type: "cohort", year: 2007 },
    { id: "r3", citation: "Connell D, Ali K, Javid M, et al. Sonography and MRI of rectus abdominis muscle strain in elite tennis players. AJR Am J Roentgenol. 2006;187(6):1457-61.", pmid: "17114537", doi: "10.2214/AJR.04.1929", type: "cohort", year: 2006 },
    { id: "r4", citation: "Gupta J, Tahir S, Oshikoya A, et al. Rectus sheath hematoma. Cureus. 2024;16(6):e61488.", pmid: "38952600", doi: "10.7759/cureus.61488", type: "other", year: 2024 },
    { id: "r5", citation: "Hatjipetrou A, Anyfantakis D, Kastanakis M. Rectus sheath hematoma: a review of the literature. Int J Surg. 2015;13:267-71.", pmid: "25529279", doi: "10.1016/j.ijsu.2014.12.015", type: "narrative-review", year: 2015 },
    { id: "r6", citation: "Weir A, Brukner P, Delahunt E, et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med. 2015;49(12):768-74.", pmid: "26031643", doi: "10.1136/bjsports-2015-094869", type: "consensus-statement", year: 2015 },
    { id: "r7", citation: "Balius R, Pedret C, Pacheco L, et al. Rectus abdominis muscle injuries in elite handball players: management and rehabilitation. Open Access J Sports Med. 2011;2:69-73.", pmid: "24198573", doi: "10.2147/OAJSM.S17504", type: "cohort", year: 2011 },
    { id: "r8", citation: "Sanchis-Moysi J, Idoate F, Dorado C, et al. Large asymmetric hypertrophy of rectus abdominis muscle in professional tennis players. PLoS One. 2010;5(12):e15858.", pmid: "21209832", doi: "10.1371/journal.pone.0015858", type: "case-control", year: 2010 },
    { id: "r9", citation: "Koyuncu A, Vardar YM. Rectus sheath hematoma as a revisited and rare cause of abdominal pain? Ann Ital Chir. 2022;93:410-4.", pmid: "36155938", type: "cohort", year: 2022 },
    { id: "r10", citation: "Dulberger A, Streiff M, Myers SD, et al. Hernia following rectus sheath hematoma. Cureus. 2022;14(9):e28795.", pmid: "36225418", doi: "10.7759/cureus.28795", type: "other", year: 2022 },
    { id: "r11", citation: "Natsis K, Lyrtzis C, Papathanasiou E, et al. Rectus abdominis overuse injury in a tennis athlete treated with traumeel. Am J Case Rep. 2012;13:3-6.", pmid: "23569472", doi: "10.12659/AJCR.882235", type: "other", year: 2012 },
    { id: "r12", citation: "Sanoja AJ, Shalaby M. Use of point-of-care ultrasound to diagnose rectus abdominis strain in the acute setting: a case report. Clin Pract Cases Emerg Med. 2024;8(2):159-62.", pmid: "38869342", doi: "10.5811/cpcem.1670", type: "other", year: 2024 },
    { id: "r13", citation: "Elattar O, Choi HR, Dills VD, et al. Groin injuries (athletic pubalgia) and return to play. Sports Health. 2016;8(4):313-23.", pmid: "27302153", doi: "10.1177/1941738116653711", type: "narrative-review", year: 2016 },
    { id: "r14", citation: "Drager J, Rasio J, Newhouse A. Athletic pubalgia (sports hernia): presentation and treatment. Arthroscopy. 2020;36(12):2952-3.", pmid: "33276883", doi: "10.1016/j.arthro.2020.09.022", type: "narrative-review", year: 2020 },
    { id: "r15", citation: "Nealon AR, Kountouris A, Cook JL. Side strain in sport: a narrative review of pathomechanics, diagnosis, imaging and management for the clinician. J Sci Med Sport. 2017;20(3):261-6.", pmid: "27616432", doi: "10.1016/j.jsams.2016.08.016", type: "narrative-review", year: 2017 },
    { id: "r16", citation: "Osinbowale O, Bartholomew JR. Rectus sheath hematoma. Vasc Med. 2008;13(4):275-9.", pmid: "18940904", doi: "10.1177/1358863X08094767", type: "other", year: 2008 },
    { id: "r17", citation: "Hiti CJ, Stevens KJ, Jamati MK, et al. Athletic osteitis pubis. Sports Med. 2011;41(5):361-76.", pmid: "21510714", doi: "10.2165/11586820-000000000-00000", type: "narrative-review", year: 2011 },
    { id: "r18", citation: "Gundersen A, Borgstrom H, McInnis KC. Trunk injuries in athletes. Curr Sports Med Rep. 2021;20(3):150-6.", pmid: "33655996", doi: "10.1249/JSR.0000000000000819", type: "narrative-review", year: 2021 }
  ],

  animation: {
    title: "How a rectus abdominis strain happens",
    phases: [
      {
        type: "moi", label: "Tennis serve", duration: 7, view: "lateral", environment: "court",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.2, pose: "serve-trophy", root: { x: 0 } },
          { t: 2.4, pose: "overhead-reach", root: { x: 0 }, ease: "out" },
          { t: 3.4, pose: "throw-follow-through", root: { x: 5 } },
          { t: 5.5, pose: "stand", root: { x: 5 } }
        ],
        props: [{ id: "racquet", type: "racquet", attach: "handR" }],
        forces: [
          { t: [1.2, 2.0], at: "abdomen", dir: "forward", label: "Trunk extension lengthens the rectus" },
          { t: [2.2, 3.0], at: "abdomen", dir: "backward", label: "Forced contraction into flexion" }
        ],
        highlights: [{ t: [2.2, 7], at: "abdomen" }],
        impacts: [{ t: 2.6, at: "abdomen" }],
        slowmo: [{ t: [2.0, 3.2], rate: 0.35 }],
        captions: [
          { t: 0, text: "A tennis player prepares to serve." },
          { t: 1.2, text: "In the trophy position the trunk extends and rotates, lengthening the non-dominant rectus abdominis." },
          { t: 2.2, text: "The muscle is loaded eccentrically, then contracts forcefully to drive the trunk forward." },
          { t: 3.4, text: "This overload tears the deep fibres of the rectus below the umbilicus, on the side opposite the racquet arm." },
          { t: 4.8, text: "Pain with trunk flexion follows. Any rapidly growing swelling is a red flag for haematoma." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "abdomen",
        captions: [{ t: 0, text: "Zooming into the lower abdominal wall." }]
      },
      {
        type: "closeup", label: "Inside the wall", duration: 10, scene: "pelvis-anterior",
        actions: [
          { t: 0, do: "fade", target: "rectusAbdominis", to: 1, dur: 0.4 },
          { t: 0, do: "highlight", target: "rectusAbdominis" },
          { t: 0.3, do: "label", target: "rectusAbdominis", text: "Rectus abdominis" },
          { t: 1.0, do: "arrow", at: "rectusInsertion", dir: "inferior", label: "Pubic anchor", size: "m" },
          { t: 1.4, do: "stretch", target: "rectusAbdominis", amount: 0.35, dur: 1.0 },
          { t: 2.8, do: "strain", target: "rectusAbdominis", grade: 2, at: 0.3 },
          { t: 2.8, do: "impact", at: "rectusInsertion" },
          { t: 3.3, do: "pain", at: "rectusInsertion", hold: 3 },
          { t: 4.0, do: "haematoma", target: "rectusAbdominis", at: 0.3 },
          { t: 5.2, do: "label", target: "rectusAbdominis", text: "Tear with haematoma in the muscle" },
          { t: 6.6, do: "camera", at: "rectusInsertion", zoom: 1.6, dur: 1.0 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The rectus abdominis runs from the pubis up to the lower ribs, inside the rectus sheath." },
          { t: 1.0, text: "In the serve it is lengthened while the trunk extends, then loaded hard." },
          { t: 2.8, text: "The fibres tear, most often the deep fibres below the umbilicus." },
          { t: 4.0, text: "Bleeding collects inside the muscle. A torn epigastric artery can fill the whole sheath." },
          { t: 6.0, text: "A contained haematoma settles with staged rehab. An expanding one needs urgent medical review." },
          { t: 7.8, text: "Always ask about anticoagulants before treating abdominal wall pain." }
        ]
      },
      {
        type: "micro", label: "Muscle repair", duration: 10, tissue: "muscle",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "contracting" }, { t: 2.0, stage: "eccentric-overstretch" }, { t: 3.0, stage: "sarcomere-disruption" },
          { t: 4.0, stage: "haematoma" }, { t: 5.0, stage: "inflammation" }, { t: 6.0, stage: "satellite-activation" }, { t: 7.2, stage: "regeneration" }, { t: 8.6, stage: "scar" }
        ],
        timeLabels: [{ t: 4.0, text: "0–5 days" }, { t: 6.0, text: "Days to weeks" }, { t: 7.2, text: "Weeks" }, { t: 8.6, text: "Weeks to months" }],
        captions: [
          { t: 0, text: "Healthy muscle: aligned fibres with sarcomeres in series." },
          { t: 2.0, text: "Lengthening under load overstretches the fibres." },
          { t: 3.0, text: "Sarcomeres and fibres are disrupted at the tear." },
          { t: 4.0, text: "Blood collects at the tear, then inflammatory cells clear debris." },
          { t: 6.0, text: "Satellite cells activate and begin to form new fibres." },
          { t: 7.2, text: "Regeneration bridges the tear, with some scar." },
          { t: 8.6, text: "Scar remodels with progressive eccentric loading." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP4" }
};
