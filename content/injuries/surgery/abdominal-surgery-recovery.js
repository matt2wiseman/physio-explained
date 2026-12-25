export default {
  id: "abdominal-surgery-recovery",
  name: "Major abdominal surgery",
  shortName: "Abdominal surgery",
  aka: ["laparotomy", "laparoscopic surgery", "bowel resection", "colorectal surgery", "upper abdominal surgery", "hepatobiliary surgery", "keyhole surgery recovery", "enhanced recovery after surgery"],
  region: "surgery",
  tissues: ["multiple", "skin", "muscle", "fascia", "lung"],
  onset: "acute",
  mechanismType: ["surgical", "immobility"],
  populations: ["people having elective or emergency operations on the bowel, stomach, liver, pancreas or other abdominal organs", "older and frail adults", "people having cancer surgery"],
  sports: [],
  urgency: "urgent",
  summary: "Open or keyhole surgery inside the abdomen. Physiotherapy starts before the operation, then prevents lung complications, gets the person upright and walking safely, and restores strength.",
  keyFacts: [
    { label: "Prehab", value: "One preoperative physiotherapy session halved lung complications after open upper abdominal surgery" },
    { label: "First stand", value: "Orthostatic intolerance is common on the day of surgery: check before walking" },
    { label: "Wound", value: "Burst abdomen is uncommon but an emergency: cover, do not push back, call for help" },
    { label: "Clots", value: "Risk continues after discharge, so prophylaxis may continue at home" },
    { label: "Lifting", value: "Advice after surgery varies widely and rests on little evidence" }
  ],
  overview: "Major abdominal surgery covers operations on the bowel, stomach, liver, pancreas, spleen and abdominal wall, done through a long incision (laparotomy) or through keyholes (laparoscopic or robotic). Many elective programmes follow an enhanced recovery pathway, a bundle of care before, during and after surgery; the ERAS Society publishes graded recommendations for colorectal surgery [r1].\n\nThe physiotherapist's main jobs are preoperative education and breathing exercise training, early safe mobilisation, respiratory care for those who need it, and rebuilding fitness after discharge.",

  epidemiology: {
    text: "Abdominal operations are among the commonest major procedures in adults. The main complications that concern physiotherapists are lung complications, falls from low blood pressure on standing, venous thromboembolism (VTE), wound problems and deconditioning. Across 255 trials of elective abdominal surgery, postoperative pulmonary complications (PPCs) occurred in 11.7% of participants [r3].",
    riskFactors: {
      intrinsic: [
        "Older age and frailty",
        "Smoking, lung disease and obesity (several are modifiable) [r2]",
        "Anaemia and other illnesses (some modifiable) [r2]",
        "For wound dehiscence: age, sex, chronic lung disease, ascites, jaundice, anaemia [r8]"
      ],
      extrinsic: [
        "Emergency surgery and type of operation [r8]",
        "Upper abdominal incision and open approach (clinical convention)",
        "Wound infection and postoperative coughing, both linked with dehiscence [r8]",
        "Bed rest, poorly controlled pain and nasogastric tubes (modifiable) [r2]"
      ]
    }
  },

  mechanism: {
    summary: "The operation follows a condition such as cancer, inflammatory bowel disease, obstruction or perforation. Surgery and general anaesthesia then create their own problems: a painful wound in the trunk muscles, shallow breathing, fluid shifts, a sluggish bowel and time in bed.",
    sequence: [
      "Disease or injury leads to elective or emergency abdominal surgery.",
      "General anaesthesia lowers lung volumes, and atelectasis follows in most people [r2].",
      "Abdominal wall layers are cut or pierced and the organs are handled or removed.",
      "Pain and guarding restrict deep breathing, coughing and movement.",
      "Fluid shifts, medicines and bed rest make standing harder at first.",
      "The wound, bowel and fitness recover over weeks to months."
    ],
    variants: [
      { name: "Open surgery (laparotomy)", description: "Long midline or oblique incision: more pain and a longer wound to protect." },
      { name: "Laparoscopic or robotic surgery", description: "Small incisions and usually quicker recovery; an extraction wound still needs care." },
      { name: "Emergency laparotomy", description: "Sicker, less prepared people; recovery is slower and complications more likely." },
      { name: "Stoma formation", description: "Bowel is brought out through the abdominal wall; the stoma nurse guides care and parastomal hernia is a later risk." }
    ]
  },

  anatomy: {
    text: "The abdominal wall (rectus abdominis, the obliques, transversus abdominis and their fascial sheaths, joined at the linea alba) braces the trunk and generates cough pressure. The diaphragm sits above the organs and drives quiet breathing, so upper abdominal surgery and pain directly affect the lungs.",
    structures: [
      { name: "Linea alba and fascia", role: "Carry most of the load across a midline wound" },
      { name: "Abdominal muscles", role: "Trunk control and forced expiration for coughing" },
      { name: "Diaphragm", role: "Main muscle of inspiration" },
      { name: "Bowel", role: "Absorbs food and fluid; temporarily slows after surgery (ileus)" },
      { name: "Lung bases", role: "Lowest, most collapse-prone parts of the lungs" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The incision is closed in layers. Skin seals quickly, while fascia regains strength over months, which is why a burst wound tends to happen early and an incisional hernia later (general wound healing principles).\n\nAnaesthesia and neuromuscular blocking drugs change respiratory drive and muscle function and reduce lung volumes; atelectasis develops in more than 75% of people given neuromuscular blockers, and the respiratory system may take 6 weeks to return to its preoperative state after major surgery [r2].",
    structures: [
      { name: "Abdominal wall", effect: "Pain, inhibition and a healing fascial line; risk of dehiscence or hernia" },
      { name: "Lungs", effect: "Atelectasis, sputum retention and pneumonia" },
      { name: "Bowel and join (anastomosis)", effect: "Ileus; leak at a join is a serious complication" },
      { name: "Leg and pelvic veins", effect: "Clot risk that continues after discharge [r9]" }
    ],
    muscles: [
      { name: "Diaphragm and abdominals", effect: "Weaker inspiration and cough while sore and guarded" },
      { name: "Hip and thigh muscles", effect: "Rapid loss of strength with bed rest, most in frail people" },
      { name: "Trunk extensors and shoulder girdle", effect: "Stooped, guarded posture that eases with movement" }
    ],
    cellular: [
      { phase: "Haemostasis and inflammation", timing: "Days 0–5", description: "Platelets and then neutrophils and macrophages fill the wound." },
      { phase: "Proliferation", timing: "About days 4–21", description: "Fibroblasts lay down collagen, new capillaries grow and the skin closes." },
      { phase: "Remodelling", timing: "Weeks 3 to 12 months or more", description: "Collagen is reorganised and strength builds slowly." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Orthostatic intolerance: in one study 65% had it 3 hours after colorectal or bariatric surgery and about 20% the next day [r6]." },
      { system: "Respiratory", effect: "Low lung volumes and weak cough, with raised risk of infection [r2]." },
      { system: "Digestive and metabolic", effect: "Ileus, nausea, and a catabolic response that wastes muscle." },
      { system: "Nervous and psychological", effect: "Pain, sleep loss, delirium in older people, anxiety about the wound or stoma." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Hospital stay ranges from a day or two after simple keyhole surgery to weeks after complicated or emergency operations. Days below are typical clinical ranges.",
    healing: [
      { phase: "Acute ward phase", startDay: 0, endDay: 7, description: "Pain control, breathing, walking, lines and drains, watch for complications" },
      { phase: "Early recovery at home", startDay: 7, endDay: 42, description: "Walking and daily tasks build; wound and clot surveillance" },
      { phase: "Reconditioning", startDay: 42, endDay: 180, description: "Progressive strength and aerobic training, return to work" },
      { phase: "Long-term", startDay: 180, endDay: 365, description: "Fitness, hernia awareness and disease follow-up" }
    ],
    milestones: [
      { label: "Out of bed", day: 0, note: "Day of surgery or next morning when stable (clinical convention)" },
      { label: "Walking the ward", day: 2, note: "Clinical convention" },
      { label: "Heavier lifting often discussed", day: 42, note: "53% of surveyed surgeons advised 6 weeks after open surgery [r11]" }
    ],
    returnToSport: "Walking starts in hospital. Desk work often resumes within weeks; heavy manual work and vigorous sport usually wait until at least 6 weeks after open surgery and the surgeon agrees. Surgeon advice varies widely [r11]."
  },

  clinicalPresentation: {
    symptoms: [
      "Wound pain worse with coughing, rolling and sitting up",
      "Fatigue, poor sleep, nausea and bloating",
      "Dizziness or faintness on standing",
      "Breathlessness or difficulty clearing sputum",
      "Worry about the wound, a stoma or the diagnosis"
    ],
    signs: [
      "Guarded, stooped posture and slow transfers",
      "Shallow, upper-chest breathing with reduced air entry at the bases",
      "Drains, urinary catheter, intravenous lines, nasogastric tube or epidural",
      "Low saturation or a new oxygen requirement",
      "Distended abdomen with few bowel sounds in ileus"
    ]
  },

  assessment: {
    subjective: [
      "Operation done, approach, emergency or elective, and surgeon's instructions",
      "Pre-admission mobility, falls, exercise tolerance, smoking and lung disease",
      "Pain at rest, on cough and on movement, and time of last analgesia",
      "Dizziness, nausea, chest pain, calf pain or new breathlessness",
      "Home setup: stairs, help available, work and lifting demands"
    ],
    observation: [
      "Observations chart and early warning score",
      "Breathing pattern, cough effort and sputum",
      "Dressings, drain output, stoma bag and abdominal shape",
      "Alertness and attention (delirium)"
    ],
    palpation: [
      "Lower rib expansion on each side",
      "Calves for warmth, swelling and tenderness",
      "Do not press on the wound; check around it only when needed"
    ],
    rangeOfMotion: [
      "Hip flexion and trunk movement as needed for sitting, standing and walking",
      "Shoulder range after long operations with arms positioned out"
    ],
    strength: [
      "Sit-to-stand ability and assistance needed",
      "Grip or knee extension strength in frail people",
      "Cough strength, with the wound supported"
    ],
    neuro: ["Leg sensation and power before standing when an epidural or regional block is running"],
    functional: [
      "Rolling to side and sitting up over the edge of the bed",
      "Walking distance and aid needed",
      "Stairs before discharge if required at home",
      "Timed sit-to-stand or six-minute walk test at follow-up"
    ],
    specialTests: [
      {
        name: "Lying-to-standing blood pressure and symptoms",
        purpose: "Detect orthostatic hypotension or intolerance before walking",
        procedure: "Record blood pressure and heart rate lying, then sitting and standing, and ask about dizziness, nausea, blurred vision and feeling hot.",
        positive: "A fall in pressure or presyncopal symptoms; use local thresholds (clinical convention; follow local policy).",
        refs: []
      },
      {
        name: "Chest auscultation and cough assessment",
        purpose: "Screen for atelectasis, secretions and weak cough",
        procedure: "Auscultate with the person upright where possible, then assess a supported cough.",
        positive: "Reduced or added sounds, or an ineffective cough; interpret with temperature, saturation and imaging.",
        refs: []
      }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Six-minute walk test", use: "Exercise capacity before and after surgery" },
      { name: "30-second sit-to-stand", use: "Leg strength and function" },
      { name: "ICU Mobility Scale or ward mobility score", use: "Track daily mobility level" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Fever, falling saturation or new chest signs", findings: "Atelectasis, consolidation or effusion" },
      { modality: "CT abdomen", indication: "Suspected anastomotic leak or collection (surgical decision)", findings: "Free fluid or gas, abscess" },
      { modality: "Blood tests", indication: "Routine monitoring", findings: "Haemoglobin, infection markers, electrolytes" }
    ]
  },

  differentials: [
    { name: "Atelectasis or pneumonia", id: "postoperative-pulmonary-complications", distinguishing: "Breathlessness, low saturation, fever, chest signs." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, chest pain, fast heart rate, collapse." },
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "One swollen, warm or painful calf or thigh." },
    { name: "Anastomotic leak or intra-abdominal sepsis", distinguishing: "Rising pain, fever, fast heart rate, ileus or a person who is 'not right'." },
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Chest, jaw or arm symptoms; pain may be hidden by analgesia." },
    { name: "Incisional hernia", id: "incisional-hernia", distinguishing: "Later bulge at the wound, larger on standing or coughing." }
  ],

  redFlags: [
    "Wound edges parting, sudden gush of pink fluid or bowel visible: lie the person down with knees bent, cover with a saline-moistened sterile dressing, do not push anything back, keep nil by mouth, stay with them and call the surgical team or rapid response urgently (clinical convention).",
    "New severe or rising abdominal pain, fever, fast or newly irregular heart rate, low blood pressure or confusion: possible leak, bleeding or sepsis. Stop and escalate.",
    "Vomiting, increasing distension, or bile-like, cloudy or faecal drain fluid: possible ileus, obstruction or leak; stop, sit the person up or turn them on their side and tell the surgical team (clinical convention).",
    "Dusky, purple or black stoma: urgent surgical review (clinical convention).",
    "New or worsening leg weakness or numbness, severe back pain, or bladder or bowel change with or after an epidural: emergency anaesthetic review for spinal haematoma or abscess (clinical convention).",
    "Sudden breathlessness, chest pain, haemoptysis, collapse, or a swollen calf: possible VTE. Activate the rapid response team or call an ambulance.",
    "Fresh blood in drains or dressings, black stools or vomiting blood: urgent surgical review."
  ],

  management: {
    principles: "Prepare before surgery where time allows, then combine good analgesia, early upright positioning and walking, and targeted respiratory care. Dose activity to the person's observations and symptoms, not to the calendar, and agree goals that matter to them.",
    medical: [
      { name: "Enhanced recovery pathway", description: "Coordinated perioperative care including analgesia, fluids, nutrition and early feeding and mobilisation; the ERAS Society grades each element for colorectal surgery.", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Analgesia, nutrition and lung-protective ventilation", description: "Each reduced PPCs in a large review; thoracic epidural may lower blood pressure and affects mobilising.", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Extended low molecular weight heparin", description: "Continuing injections after discharge (the review studied 14 days or more) reduced VTE without more bleeding in trials [r9]; a recent cohort found very low event rates and uncertain benefit [r10].", evidence: "conflicting", recommendation: "consider", refs: ["r9", "r10"] }
    ],
    physio: [
      { name: "Preoperative education and breathing exercise training", description: "A 30-minute session within 6 weeks before elective open upper abdominal surgery, teaching why to walk early and to breathe deeply as soon as awake, halved PPCs (number needed to treat 7); both groups also had standardised early walking [r4]. Pooled patient data from two trials found 47% lower odds [r5].", evidence: "strong", recommendation: "recommended", refs: ["r4", "r5"] },
      { name: "Early mobilisation", description: "Walk within about 24 hours when safe. Three trials showed fewer PPCs [r3], but reviews of elective and emergency surgery rate the wider evidence as poor or very low certainty [r12,r13].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r12", "r13"] },
      { name: "Breathing exercises after surgery", description: "Deep breaths, holds and supported huff or cough, especially for higher-risk people. Pooled trials favour breathing exercises, with low certainty [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Multimodal prehabilitation", description: "Aerobic, strength and breathing training with nutrition and psychological support over weeks before surgery. Reduces overall complications modestly, with very varied programmes [r14,r15].", evidence: "moderate", recommendation: "consider", refs: ["r14", "r15"] },
      { name: "Incentive spirometry as an add-on", description: "A pooled estimate did not clearly show fewer PPCs [r3]. Do not use it in place of walking or breathing training.", evidence: "limited", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Individualised lifting and activity advice", description: "Blanket restrictions vary widely and have little evidence behind them [r11]. Follow the surgeon's limits, then progress by comfort and wound checks.", evidence: "expert-opinion", recommendation: "consider", refs: ["r11"] },
      { name: "Intensive physiotherapy after emergency laparotomy", description: "Twice-daily coached breathing and 30 minutes of daily supervised exercise was feasible and safe in a 50-person pilot; whether it prevents complications is not yet established [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r16"] }
    ],
    education: [
      "Start your deep breaths as soon as you wake, and keep doing them.",
      "Getting up and walking helps your lungs, bowel and legs.",
      "Hold a pillow or folded towel over the wound when you cough.",
      "Take pain relief so you can breathe and move; tell the nurse if you cannot.",
      "Report a new bulge, wound discharge, fever, calf swelling or breathlessness straight away."
    ]
  },

  rehab: {
    overview: "Progress on criteria: stable observations, controlled pain, safe transfers and a healing wound. Intensity is guided by breathlessness and exertion ratings. Dosages are clinical conventions.",
    stages: [
      {
        name: "Before surgery",
        timeframe: "Days to weeks before",
        goals: ["Teach breathing exercises and supported cough", "Explain early walking", "Build fitness if time allows"],
        precautions: ["Screen heart and lung disease and the surgical indication before exercise"],
        exercises: [
          { name: "Deep breathing practice", dosage: "Sets of slow deep breaths with a hold, hourly once awake after surgery (clinical convention)", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Supported huff and cough", dosage: "Practise 2–3 cycles", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair", "pillow"] } },
          { name: "Walking or cycling", dosage: "20–30 minutes, moderate effort, most days (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand", dosage: "2 × 10, 3 days a week", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Demonstrates breathing and cough technique", "Knows the plan for the first day"]
      },
      {
        name: "Acute ward",
        timeframe: "Days 0–7",
        goals: ["Keep lungs open", "Sit, stand and walk safely", "Independent transfers for discharge"],
        precautions: ["Check orthostatic blood pressure and symptoms before first stand", "Check leg power and sensation with epidural or regional block", "Secure drains, lines and catheter; follow surgeon's limits"],
        exercises: [
          { name: "Deep breaths with hold, then huff", dosage: "5 breaths, every waking hour (clinical convention)", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Log roll to sit on bed edge", dosage: "Each time getting up, wound supported", figure: { pose: "ex-bed-roll", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit out in a chair", dosage: "Build over the day as tolerated", cues: "Upright, feet flat" },
          { name: "Walking", dosage: "Short walks 3–4 times a day, lengthening daily" }
        ],
        progressionCriteria: ["Stable observations on room air or ordered oxygen", "Transfers and walking safe for home", "Stairs managed if needed"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Build walking tolerance", "Return to daily tasks", "Gentle trunk activation"],
        precautions: ["Follow the surgeon's lifting advice", "Stop for wound pain that lingers, a bulge or discharge"],
        exercises: [
          { name: "Walking", dosage: "Build towards 30 minutes a day, able to talk" },
          { name: "Sit-to-stand", dosage: "2–3 × 8–12, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Gentle abdominal setting with breathing", dosage: "10 slow repetitions, 2 times a day, no breath-holding", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Step-ups", dosage: "2 × 8 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Wound healed without infection", "Walks 20–30 minutes", "Pain settles within a day of activity"]
      },
      {
        name: "Reconditioning and return",
        timeframe: "About week 6 onwards",
        goals: ["Restore strength and aerobic fitness", "Return to work, lifting and sport"],
        precautions: ["Surgeon clearance for heavy loads", "Consider hernia and stoma advice"],
        exercises: [
          { name: "Squat progressing to loaded", dosage: "3 × 8–12, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Band or dumbbell row", dosage: "3 × 10, moderate load", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Trunk progression (bird-dog, then plank)", dosage: "2–3 × 8, pain free, no doming", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Cycling or brisk walking", dosage: "Build to 150 minutes a week (general activity guidance)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Meets the lifting demands of work", "No bulge or pain with loaded tasks", "Independent exercise plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgeon clearance and healed wound", "Loads and movements of the task tolerated without pain or bulge", "Exercise tolerance close to preoperative level"],
    tests: ["Six-minute walk test", "30-second sit-to-stand", "Graded lifting trial"]
  },

  prognosis: "Most people regain independence before discharge and fitness over weeks to months; lung effects of anaesthesia can last around 6 weeks [r2]. Emergency surgery, frailty, cancer treatment and complications prolong recovery. Incisional hernia can appear months later.",
  prevention: [
    "Stop smoking and correct anaemia before elective surgery [r2]",
    "Preoperative physiotherapy for upper abdominal surgery [r4]",
    "Early walking and good pain control [r3]"
  ],
  clinicalPearls: [
    "A single well-taught preoperative session is worth more than hoping to catch someone at day one",
    "Ask when the last analgesia was given and time the session around it",
    "Sit at the bed edge and talk for a minute; faintness often shows there first",
    "A new fast heart rate is a reason to stop and tell the nurse, not to push on"
  ],
  related: ["postoperative-pulmonary-complications", "incisional-hernia", "deep-vein-thrombosis", "pulmonary-embolism", "hospital-associated-deconditioning"],

  safety: {
    beforeTreatment: [
      "Operation note, surgeon's mobility, lifting and positioning orders, and overnight events",
      "Heart rate, blood pressure, temperature, respiratory rate, saturation and oxygen order",
      "Haemoglobin, anticoagulant or VTE prophylaxis plan, and any calf or chest symptoms",
      "Lines, drains, catheter, nasogastric tube, epidural or nerve catheter and infusion site",
      "Pain score, analgesia timing, nausea and delirium screen"
    ],
    stopCriteria: [
      "Dizziness, pallor, sweating, nausea or blurred vision on sitting or standing: sit or lie the person down and recheck observations [r6,r7]",
      "Marked blood pressure fall, new irregular or fast pulse, chest pain or falling saturation: stop and call the nurse or rapid response team (clinical convention; follow local policy)",
      "Wound separation, new bleeding or a sudden change in drain output: stop, cover the wound and call the surgical team",
      "New leg weakness or numbness, or severe back pain, with or after an epidural: do not stand; contact the anaesthetic or pain team urgently (clinical convention; follow local policy)",
      "Unusual sleepiness, slow breathing or falling saturation with epidural or other opioids: stop and escalate (clinical convention; follow local policy)",
      "Sudden breathlessness, chest pain or collapse: activate the emergency response",
      "New calf or thigh pain or swelling: do not massage or exercise the limb until assessed (clinical convention)"
    ],
    precautions: [
      "Support the wound for coughing and log roll for getting up; avoid straining and breath-holding",
      "Do not stand someone with motor block; use two staff and a frame for the first stand with an epidural (clinical convention)",
      "Keep drains and catheter bag below the body and lines untangled; check whether suction drains may be disconnected to walk",
      "Do not apply positive pressure, nasal or pharyngeal suction or vigorous manoeuvres after oesophageal, gastric or other upper gastrointestinal joins, or with an undrained pneumothorax, without surgical agreement (clinical convention; follow local policy)",
      "Check epidural catheter removal timing against anticoagulant doses with the nursing team (clinical convention; follow local policy)",
      "Hand hygiene, contact precautions and stoma care"
    ]
  },

  references: [
    { id: "r1", citation: "Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for Perioperative Care in Elective Colorectal Surgery: Enhanced Recovery After Surgery (ERAS®) Society Recommendations: 2018. World J Surg. 2019;43(3):659-695.", pmid: "30426190", doi: "10.1007/s00268-018-4844-y", type: "consensus-statement", year: 2019 },
    { id: "r2", citation: "Miskovic A, Lumb AB. Postoperative pulmonary complications. Br J Anaesth. 2017;118(3):317-334.", pmid: "28186222", doi: "10.1093/bja/aex002", type: "narrative-review", year: 2017 },
    { id: "r3", citation: "Huang C, Zhao X, Geng S, et al. Non-drug perioperative interventions to reduce postoperative pulmonary complications after abdominal surgery: systematic review and meta-analysis. BMJ. 2026;393:e089001.", pmid: "41956522", doi: "10.1136/bmj-2025-089001", type: "meta-analysis", year: 2026 },
    { id: "r4", citation: "Boden I, Skinner EH, Browning L, et al. Preoperative physiotherapy for the prevention of respiratory complications after upper abdominal surgery: pragmatic, double blinded, multicentre randomised controlled trial. BMJ. 2018;360:j5916.", pmid: "29367198", doi: "10.1136/bmj.j5916", type: "rct", year: 2018 },
    { id: "r5", citation: "Boden I, Reeve J, Jernås A, et al. Preoperative physiotherapy prevents postoperative pulmonary complications after major abdominal surgery: a meta-analysis of individual patient data. J Physiother. 2024;70(3):216-223.", pmid: "38472053", doi: "10.1016/j.jphys.2024.02.012", type: "meta-analysis", year: 2024 },
    { id: "r6", citation: "Hardy PYJP, Tavano A, Jacquet SV, et al. The impact of orthostatic intolerance on early ambulation following abdominal surgery in an enhanced recovery programme. Acta Anaesthesiol Scand. 2022;66(4):454-462.", pmid: "35118648", doi: "10.1111/aas.14034", type: "cohort", year: 2022 },
    { id: "r7", citation: "Eriksen JR, Munk-Madsen P, Kehlet H, et al. Orthostatic intolerance in enhanced recovery laparoscopic colorectal resection. Acta Anaesthesiol Scand. 2019;63(2):171-177.", pmid: "30094811", doi: "10.1111/aas.13238", type: "cohort", year: 2019 },
    { id: "r8", citation: "van Ramshorst GH, Nieuwenhuizen J, Hop WC, et al. Abdominal wound dehiscence in adults: development and validation of a risk model. World J Surg. 2010;34(1):20-27.", pmid: "19898894", doi: "10.1007/s00268-009-0277-y", type: "case-control", year: 2010 },
    { id: "r9", citation: "Felder S, Rasmussen MS, King R, et al. Prolonged thromboprophylaxis with low molecular weight heparin for abdominal or pelvic surgery. Cochrane Database Syst Rev. 2019;8(8):CD004318.", pmid: "31449321", doi: "10.1002/14651858.CD004318.pub5", type: "systematic-review", year: 2019 },
    { id: "r10", citation: "EuroSurg Collaborative and STARSurg Collaborative. Extended pharmacological thromboprophylaxis and clinically relevant venous thromboembolism after major abdominal and pelvic surgery: international, prospective, propensity score-weighted cohort study. Br J Surg. 2025;112(3).", pmid: "40067192", doi: "10.1093/bjs/znaf005", type: "cohort", year: 2025 },
    { id: "r11", citation: "Loor MM, Dhanani NH, Trautner BW, et al. Current surgeon practices for postoperative activity restrictions after abdominal surgery vary widely: A survey from the communities on the ACS website. Surgery. 2020;168(5):778-784.", pmid: "32709486", doi: "10.1016/j.surg.2020.05.035", type: "cross-sectional", year: 2020 },
    { id: "r12", citation: "Castelino T, Fiore JF, Niculiseanu P, et al. The effect of early mobilization protocols on postoperative outcomes following abdominal and thoracic surgery: A systematic review. Surgery. 2016;159(4):991-1003.", pmid: "26804821", doi: "10.1016/j.surg.2015.11.029", type: "systematic-review", year: 2016 },
    { id: "r13", citation: "Torfadóttir MS, Degett TH, Olsen IH, et al. The Effect of Early Mobilization as Part of Enhanced Recovery After Surgery on Postoperative Outcomes After Emergency Abdominal Surgery: A Systematic Review and Meta-Analysis. World J Surg. 2026;50(5):1228-1237.", pmid: "41903160", doi: "10.1002/wjs.70334", type: "meta-analysis", year: 2026 },
    { id: "r14", citation: "Jain SR, Kandarpa VL, Yaow CYL, et al. The Role and Effect of Multimodal Prehabilitation Before Major Abdominal Surgery: A Systemic Review and Meta-Analysis. World J Surg. 2023;47(1):86-102.", pmid: "36184673", doi: "10.1007/s00268-022-06761-0", type: "meta-analysis", year: 2023 },
    { id: "r15", citation: "Skořepa P, Ford KL, Alsuwaylihi A, et al. The impact of prehabilitation on outcomes in frail and high-risk patients undergoing major abdominal surgery: A systematic review and meta-analysis. Clin Nutr. 2024;43(3):629-648.", pmid: "38306891", doi: "10.1016/j.clnu.2024.01.020", type: "meta-analysis", year: 2024 },
    { id: "r16", citation: "Boden I, Sullivan K, Hackett C, et al. Intensive physical therapy after emergency laparotomy: Pilot phase of the Incidence of Complications following Emergency Abdominal surgery Get Exercising randomized controlled trial. J Trauma Acute Care Surg. 2022;92(6):1020-1030.", pmid: "35609291", doi: "10.1097/TA.0000000000003542", type: "rct", year: 2022 }
  ],

  animation: {
    title: "Recovering from surgery inside the abdomen",
    phases: [
      {
        type: "moi", label: "After surgery", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine", root: { x: 0 } },
          { t: 2.0, pose: "bed-semi", root: { x: 0 } },
          { t: 3.8, pose: "bed-edge", root: { x: 0 } },
          { t: 5.6, pose: "stand", root: { x: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "drip", type: "drip-stand" }],
        highlights: [{ t: [1.0, 7], at: "abdomen" }],
        captions: [
          { t: 0, text: "Lying flat and sore, the person takes only shallow breaths." },
          { t: 2.0, text: "Sitting up lets the diaphragm and lower lungs work better." },
          { t: 3.8, text: "Pause on the bed edge and check for dizziness." },
          { t: 5.6, text: "Standing and walking start as soon as it is safe." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "abdomen", captions: [{ t: 0, text: "Look inside the abdomen and at the lungs above it." }] },
      {
        type: "closeup", label: "Inside", duration: 10, scene: "abdomen-anterior",
        actions: [
          { t: 0, do: "show", target: "skin", dur: 0.1 },
          { t: 0.3, do: "incise", target: "skin", at: "midlineUpper", to: "midlineLower" },
          { t: 0.8, do: "label", target: "skin", at: "infrarenalAorta", text: "Wound through the wall" },
          { t: 1.4, do: "pain", at: "infrarenalAorta", hold: 1.2 },
          { t: 2.6, do: "fade", target: "skin", to: 0.12 },
          { t: 2.6, do: "highlight", target: "diaphragm" },
          { t: 2.8, do: "label", target: "skin", at: "lungBaseLeft", text: "Pain limits the diaphragm" },
          { t: 4.2, do: "camera", at: "midlineUpper", zoom: 1.06, dur: 0.8 },
          { t: 4.4, do: "collapse", target: "lungBases", amount: 0.6 },
          { t: 4.8, do: "label", target: "lungBases", at: "diaphragmRight", text: "Basal collapse" },
          { t: 6.4, do: "pulse", target: "smallBowel" },
          { t: 6.6, do: "label", target: "smallBowel", text: "Bowel slows (ileus)" },
          { t: 8.2, do: "reset", target: "lungBases" },
          { t: 8.4, do: "label", target: "lungBases", at: "diaphragmRight", text: "Re-expanded" }
        ],
        captions: [
          { t: 0, text: "Layers of the abdominal wall are cut and then closed." },
          { t: 2.6, text: "A sore wound makes breathing shallow and coughing weak." },
          { t: 4.4, text: "The lung bases can collapse and trap secretions." },
          { t: 6.4, text: "The bowel is often slow to restart." },
          { t: 8.2, text: "Upright posture, deep breaths and walking help reopen the lungs." }
        ]
      },
      {
        type: "micro", label: "Wound healing", duration: 9, tissue: "skin",
        stages: [
          { t: 0, stage: "inflammation" }, { t: 2.5, stage: "granulation" }, { t: 5.0, stage: "epithelialisation" }, { t: 7.0, stage: "scar" }
        ],
        captions: [
          { t: 0, text: "Inflammatory cells clean the wound first." },
          { t: 2.5, text: "New vessels and collagen fill the gap." },
          { t: 5.0, text: "The skin surface closes well before deeper layers are strong." },
          { t: 7.0, text: "Scar and fascia keep gaining strength for months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H3" }
};
