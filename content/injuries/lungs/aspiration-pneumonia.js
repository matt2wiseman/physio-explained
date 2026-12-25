export default {
  id: "aspiration-pneumonia",
  name: "Aspiration pneumonia",
  shortName: "Aspiration pneumonia",
  aka: ["aspiration pneumonia", "aspiration chest infection", "inhalation pneumonia", "aspiration lower respiratory tract infection", "aspiration"],
  region: "lungs",
  tissues: ["lung", "airway", "immune"],
  onset: "acute",
  mechanismType: ["infective", "immobility"],
  populations: ["frail older people", "residents of aged care homes", "people with dysphagia after stroke or with neurological disease", "people with reduced consciousness", "people who are tube fed or dependent for feeding and mouth care", "critically ill and ventilated patients"],
  sports: [],
  urgency: "urgent",
  summary: "Lung infection after saliva, food, fluid or stomach contents carrying bacteria enter the airways. Care combines antibiotics with swallow safety, mouth care, positioning and early movement.",
  keyFacts: [
    { label: "Main risks", value: "Dependence for feeding and mouth care, decayed teeth, tube feeding, multiple illnesses and medicines, and smoking, with dysphagia [r1]" },
    { label: "Key test", value: "Bedside water swallow screen, then specialist and instrumental swallow assessment [r2]" },
    { label: "Antibiotics", value: "Extra anaerobic cover is not routinely advised unless abscess or empyema is suspected [r3]" },
    { label: "Physio priority", value: "Upright positioning, early mobility and cough support; early rehabilitation is linked with lower mortality in severe cases [r4]" }
  ],
  overview: "Aspiration pneumonia is an infection that develops after material from the mouth, throat or stomach enters the lower airways [r5]. It differs from aspiration pneumonitis, which is a chemical injury from inhaled stomach contents and is not necessarily infected [r6].\n\nSmall amounts of saliva are aspirated by many people without harm. Illness becomes likely when the amount or bacterial load is high and the cough, immune defences and mobility are poor. That is why it is managed by a team: medical, nursing, speech pathology, dietetics, dentistry and physiotherapy.",

  epidemiology: {
    text: "Aspiration pneumonia is a major cause of illness and death in older people in hospital and residential aged care [r1]. In a prospective study of 189 older people, dependence for feeding was the dominant risk factor (odds ratio 19.98 in a model excluding tube-fed people), and dysphagia was important but usually not enough on its own [r1].",
    riskFactors: {
      intrinsic: ["Dysphagia [r1]", "Reduced consciousness, stroke, dementia or Parkinson disease", "Weak or poorly coordinated cough", "Decayed teeth and several medical conditions [r1]", "Gastro-oesophageal reflux or vomiting"],
      extrinsic: ["Dependence on others for feeding and mouth care (modifiable through technique) [r1]", "Poor oral hygiene (modifiable) [r7]", "Sedating medicines and multiple medications [r1]", "Lying flat, especially during and after meals or tube feeds", "Smoking [r1]", "Bed rest"]
    }
  },

  mechanism: {
    summary: "Colonised secretions, food, drink or refluxed stomach contents pass the vocal folds into the trachea. If cough and clearance fail to remove them, bacteria multiply and cause inflammation in the dependent parts of the lungs.",
    sequence: [
      "Bacteria collect in the mouth and throat, especially with poor oral hygiene.",
      "Swallowing is delayed, weak or poorly coordinated, or consciousness is reduced.",
      "Material passes through the vocal folds, sometimes without any cough (silent aspiration).",
      "Cough and mucociliary clearance fail to remove it.",
      "Material settles in gravity-dependent lung segments.",
      "Inflammation and infection fill alveoli, causing fever and low oxygen levels.",
      "Illness further weakens swallow, cough and mobility, raising the risk of another episode."
    ],
    variants: [
      { name: "Micro-aspiration", description: "Small, often unnoticed volumes of colonised oral or throat secretions, including overnight." },
      { name: "Large-volume aspiration", description: "Food, fluid or vomit seen or suspected entering the airway, with sudden coughing or distress." },
      { name: "Chemical pneumonitis", description: "Injury from acidic stomach contents; infection may or may not follow [r6]." },
      { name: "Ventilator-associated", description: "Secretions pool above and leak past the tracheal tube cuff." }
    ]
  },

  anatomy: {
    text: "Air and food share the pharynx. During a swallow the larynx lifts, the epiglottis tilts and the vocal folds close while breathing pauses. The right main bronchus is wider and more vertical than the left, so aspirated material often goes right. Which segment is affected depends on posture: lower lobes when upright, posterior segments when lying flat.",
    structures: [
      { name: "Tongue and pharynx", role: "Propel food and fluid towards the oesophagus." },
      { name: "Larynx, epiglottis and vocal folds", role: "Close and protect the airway during swallowing and generate cough." },
      { name: "Bronchial tree", role: "Cough and cilia clear material that enters." },
      { name: "Dependent lung segments", role: "Where aspirated material tends to settle." },
      { name: "Diaphragm and abdominal muscles", role: "Power deep breaths and an effective cough." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Aspirated bacteria trigger neutrophil-rich inflammation in the airways and alveoli, with exudate and consolidation [r5]. Acid can also injure the lining directly [r6].\n\nPoor clearance and repeated episodes may lead to abscess, empyema or bronchiectatic damage. In frail people the illness often causes a rapid loss of function that outlasts the infection [r8].",
    structures: [
      { name: "Alveoli", effect: "Consolidation and collapse in dependent segments." },
      { name: "Airways", effect: "Plugging by secretions and food particles." },
      { name: "Larynx", effect: "Reduced sensation or closure allows further aspiration." },
      { name: "Pleura", effect: "Parapneumonic effusion or empyema in some cases." }
    ],
    muscles: [
      { name: "Swallowing muscles", effect: "Weaker with illness, disuse and poor nutrition." },
      { name: "Expiratory and abdominal muscles", effect: "Weak cough limits clearance." },
      { name: "Trunk and postural muscles", effect: "Slumped sitting impairs safe swallowing and ventilation." },
      { name: "Leg muscles", effect: "Rapid wasting with bed rest." }
    ],
    cellular: [
      { phase: "Entry", timing: "At aspiration", description: "Colonised or acidic material reaches the lower airway." },
      { phase: "Inflammation", timing: "Hours to days", description: "Neutrophils and fluid fill alveoli." },
      { phase: "Infection established", timing: "Days", description: "Bacteria multiply where clearance is poor." },
      { phase: "Resolution or complication", timing: "Weeks", description: "Debris clears, or abscess or empyema forms." }
    ],
    systems: [
      { system: "Respiratory", effect: "Hypoxaemia and increased work of breathing; possible acute respiratory distress." },
      { system: "Nervous", effect: "Delirium and drowsiness further impair swallowing." },
      { system: "Digestive and nutrition", effect: "Reduced intake, malnutrition and dehydration." },
      { system: "Musculoskeletal", effect: "Deconditioning and hospital-acquired disability [r8]." },
      { system: "Psychological", effect: "Fear of eating and drinking, and loss of mealtime enjoyment." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "The acute infection is usually treated over days to a couple of weeks, but swallowing and function can take much longer and the risk of recurrence remains while the causes remain.",
    healing: [
      { phase: "Acute illness", startDay: 0, endDay: 7, description: "Fever, hypoxaemia, antibiotics, swallow screening and a safe feeding plan." },
      { phase: "Recovery and swallow rehabilitation", startDay: 3, endDay: 28, description: "Diet and fluid review, mobility and strength work." },
      { phase: "Longer-term risk management", startDay: 28, endDay: 180, description: "Mouth care, mealtime positioning and activity to reduce recurrence." }
    ],
    milestones: [
      { label: "Swallow screen", day: 0, note: "Before food, drink or oral medicines when risk is suspected" },
      { label: "Physiotherapy rehabilitation started", day: 3, note: "Within 3 days was the definition of early in a cohort study [r4]" },
      { label: "Return to usual transfers and walking", day: 21, note: "Highly variable" },
      { label: "Review of swallow and diet", day: 42, note: "Or sooner if recovery changes" }
    ],
    returnToSport: "Not a sport injury. Return to usual activity and social mealtimes is guided by breathing, fatigue and swallow safety; some people do not regain previous function."
  },

  clinicalPresentation: {
    symptoms: ["Cough, especially during or after eating or drinking", "Breathlessness", "Fever or feeling unwell", "Food sticking or changes in eating", "New confusion, drowsiness or falls in older people"],
    signs: ["Wet or gurgly voice", "Crackles, often at the bases or in dependent areas", "Raised respiratory rate and low SpO2", "Food or secretions pooled in the mouth", "Fever, which may be absent in frail people"]
  },

  assessment: {
    subjective: [
      "Coughing, choking or voice change with meals, drinks or tablets (ask the person, family and staff)",
      "Previous chest infections, stroke, neurological or reflux disease",
      "Current diet and fluid texture, feeding help needed and mouth care routine",
      "Usual mobility, sitting tolerance and posture",
      "Goals of care and preferences about eating and drinking"
    ],
    observation: ["Alertness and ability to follow instructions", "Head, neck and trunk posture in bed or chair", "Respiratory rate, oxygen, SpO2 and work of breathing", "Oral cleanliness, dentures, drooling and feeding tubes"],
    palpation: ["Chest expansion and symmetry", "Secretions felt over the upper chest", "Calf tenderness or swelling"],
    rangeOfMotion: ["Cervical flexion and head control for safe mealtime positioning", "Trunk and hip range for upright sitting"],
    strength: ["Cough strength and voluntary cough", "Trunk control in sitting", "Sit-to-stand ability; MRC sum score if critically ill"],
    neuro: ["Level of consciousness and cognition", "Stroke signs, tone and facial weakness"],
    functional: ["Bed mobility and transfers", "Sitting balance and tolerance", "Walking distance and aid", "SpO2 and breathlessness with activity"],
    specialTests: [
      { name: "Bedside water swallow test (by trained staff)", purpose: "Screen for aspiration risk.", procedure: "Give measured water by single small sips or consecutive larger volume according to the local protocol, watching for cough, choking or voice change.", positive: "Airway response or wet voice. In a meta-analysis, single 1–5 mL sips were 71% sensitive and 90% specific; consecutive 90–100 mL were 91% sensitive and 53% specific [r2]. A pass does not exclude silent aspiration. Do not test someone who is drowsy or cannot sit up (clinical convention).", sensitivity: "71% (small sips); 91% (90–100 mL)", specificity: "90% (small sips); 53% (90–100 mL)", refs: ["r2"] },
      { name: "Videofluoroscopy or fibreoptic endoscopic evaluation of swallowing", purpose: "See the swallow and detect silent aspiration.", procedure: "Performed by speech pathology with radiology or an endoscopist.", positive: "Material entering the airway, residue or delayed swallow.", refs: [] },
      { name: "Chest auscultation", purpose: "Locate secretions and consolidation and track change.", procedure: "Listen over all zones, especially posterior and basal.", positive: "Crackles or reduced breath sounds; not diagnostic alone.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Penetration–Aspiration Scale", use: "Rates airway entry on instrumental swallow studies." },
      { name: "Functional Oral Intake Scale", use: "Tracks progress of eating and drinking." },
      { name: "Barthel Index or de Morton Mobility Index", use: "Function and mobility in older inpatients." },
      { name: "Peak cough flow", use: "Cough effectiveness where the person can cooperate." }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Suspected aspiration pneumonia.", findings: "Opacity, often in dependent segments." },
      { modality: "CT chest", indication: "Suspected abscess, empyema or unclear diagnosis.", findings: "Cavity, effusion or other cause." },
      { modality: "Instrumental swallow study", indication: "Unsafe or unclear swallow.", findings: "Aspiration, residue and effect of positions or textures." },
      { modality: "Bloods and cultures", indication: "According to severity.", findings: "Inflammatory markers, kidney function, hydration and organisms." }
    ]
  },

  differentials: [
    { name: "Community- or hospital-acquired pneumonia without aspiration", id: "pneumonia", distinguishing: "No clear aspiration risk or dependent-segment pattern." },
    { name: "Chemical aspiration pneumonitis", distinguishing: "Sudden illness after witnessed inhalation of stomach contents; may settle without infection [r6]." },
    { name: "Acute pulmonary oedema", id: "acute-pulmonary-oedema", distinguishing: "Cardiac history, orthopnoea and bilateral signs." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness with clot risk, often with little on chest examination." },
    { name: "Atelectasis", id: "atelectasis", distinguishing: "After surgery or immobility, without infective features." }
  ],
  redFlags: [
    "Choking with inability to speak, cough or breathe: treat as airway obstruction and call for emergency help.",
    "Falling SpO2, rapid breathing, cyanosis or exhaustion: urgent medical review or rapid response call.",
    "Low blood pressure, mottling or new confusion: possible sepsis; escalate immediately.",
    "Persisting fever, foul-smelling sputum or new pleuritic pain: possible abscess or empyema.",
    "New swallowing difficulty with facial droop, limb weakness or speech change: possible stroke; call an ambulance, or activate the stroke or rapid response team in hospital."
  ],

  management: {
    principles: "Treat the infection, then deal with why it happened. Combine antibiotics and oxygen with swallow assessment, a shared feeding plan, mouth care, upright positioning and early rehabilitation. Avoid leaving people nil by mouth without a reason and a review date, and respect informed choices about eating and drinking.",
    medical: [
      { name: "Antibiotics", description: "Chosen as for pneumonia from setting and risk; the ATS/IDSA guideline suggests no routine extra anaerobic cover for suspected aspiration unless abscess or empyema is suspected [r3].", evidence: "very-limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Oxygen, suction and escalation of care", description: "Titrated to a prescribed target; airway suction and higher-level care when needed, within agreed goals of care.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Speech pathology swallow management", description: "Assessment, safe textures and therapy. Behavioural swallowing therapy after stroke may reduce chest infection (odds ratio 0.45, low certainty) [r9].", evidence: "limited", recommendation: "recommended", refs: ["r9"] },
      { name: "Nutrition, hydration and feeding route", description: "Dietitian review; unnecessary nil-by-mouth orders may worsen swallowing and prolong treatment [r8]. Tube feeding does not remove aspiration risk [r1].", evidence: "limited", recommendation: "consider", refs: ["r1", "r8"] },
      { name: "Oral and dental care", description: "Brushing teeth, tongue and dentures daily. In nursing homes, professional oral care may reduce pneumonia deaths, but its effect on getting pneumonia is unclear compared with usual care [r10].", evidence: "limited", recommendation: "recommended", refs: ["r7", "r10"] }
    ],
    physio: [
      { name: "Early rehabilitation", description: "Mobility and exercise started within 3 days (the study counted courses of at least 7 days). In 68,584 older inpatients it was associated with lower 30-day mortality (5.1% v 7.1%), mainly in severe pneumonia; observational data cannot prove cause [r4].", evidence: "limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Upright and semi-recumbent positioning", description: "Sit fully upright for meals and for a period afterwards. In ventilated patients, head-of-bed elevation reduces clinically suspected ventilator-associated pneumonia compared with lying flat, with more pressure injury at higher angles [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r11"] },
      { name: "Airway clearance and assisted cough", description: "For retained secretions or weak cough: positioning, breathing exercises, huff, assisted cough or suction. Trials in pneumonia generally are very uncertain [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Routine percussion and vibration for all", description: "Not supported for pneumonia in general [r12]; head-down drainage adds reflux and aspiration risk.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r12"] },
      { name: "Sitting balance, trunk control and posture", description: "Work on head and trunk control with occupational therapy and speech pathology so the person can sit safely for meals.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Team prevention plan", description: "Positioning chart, mouth care, daily out-of-bed goals and family or carer training.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Sit upright, take small mouthfuls and avoid rushing or talking with food in the mouth.",
      "Clean teeth, mouth and dentures twice a day, with help if needed.",
      "Follow the agreed food and drink textures and ask for a review if they are hard to manage.",
      "Report coughing at meals, a wet voice, fever or breathing changes early."
    ]
  },

  rehab: {
    overview: "Progress by alertness, breathing stability and safe posture. Coordinate sessions with meals and tube feeds: avoid vigorous or flat positioning soon after eating (clinical convention).",
    stages: [
      {
        name: "Acute protection",
        timeframe: "Typically days 0–3",
        goals: ["Protect the airway", "Clear secretions", "Upright positioning and first mobilisation"],
        precautions: ["Check nil-by-mouth or texture orders before offering anything", "Pause or time tube feeds with nursing staff before lying flat", "Keep suction available where risk is high"],
        exercises: [
          { name: "Semi-upright bed positioning", dosage: "Head of bed at least 30° at rest, more upright for meals", cues: "Hips at the bend of the bed, chin neutral", figure: { pose: "bed-semi", props: ["hospital-bed"] } },
          { name: "Side-lying position changes", dosage: "Every 2 hours if unable to move, head of bed raised", figure: { pose: "bed-side", props: ["hospital-bed"] } },
          { name: "Deep breathing", dosage: "5 breaths with a 3 s hold, hourly while awake", figure: { pose: "ex-deep-breathing", props: ["chair"] } },
          { name: "Huff and cough", dosage: "2–3 huffs then cough, as needed", cues: "Sit forward with support", figure: { pose: "ex-huff", props: ["chair"] } },
          { name: "Edge-of-bed sitting", dosage: "5–15 min, 1–3 times daily with assistance as needed", figure: { pose: "bed-edge", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["SpO2 stable on prescribed oxygen", "Alert enough to take part", "Tolerates sitting"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Typically days 2–14",
        goals: ["Sit out for meals", "Rebuild transfers and walking", "Stronger cough"],
        precautions: ["Falls precautions", "Stop if coughing or desaturation suggests fresh aspiration"],
        exercises: [
          { name: "Reaching in sitting", dosage: "2–3 sets of 5–10 each direction, daily", cues: "Return to tall midline", figure: { pose: "ex-edge-sit-balance", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2–3 sets of 5, 2 times daily with assistance", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Walking with aid", dosage: "Short walks 2–3 times daily, adding distance, Borg 3–4/10", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Expiratory muscle training", dosage: "Low resistance, 5 sets of 5 breaths, 5 days a week, only if prescribed and safe (clinical convention)", cues: "Lips sealed, blow hard and short", figure: { pose: "ex-imt", props: ["chair"] } }
        ],
        progressionCriteria: ["Off or weaning oxygen", "Sits out for meals safely", "Transfers with stable observations"]
      },
      {
        name: "Return home or to aged care",
        timeframe: "About weeks 2–8",
        goals: ["Regain usual mobility", "Carers trained in positioning and activity"],
        precautions: ["Keep to the current swallow plan"],
        exercises: [
          { name: "Daily walking", dosage: "Little and often, building towards 20–30 min total a day", figure: { pose: "stick-walk", props: ["walking-stick"] } },
          { name: "Sit-to-stand strength", dosage: "3 × 5–10, 3 days a week", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Marching and weight shift", dosage: "2 × 30 s each, daily with support", figure: { pose: "ex-march" } }
        ],
        progressionCriteria: ["Mobility at or near usual level", "Plan in place for mouth care, meals and review"]
      },
      {
        name: "Long-term prevention",
        timeframe: "Ongoing",
        goals: ["Stay active and upright", "Notice deterioration early"],
        precautions: [],
        exercises: [
          { name: "Out of bed every day", dosage: "All main meals sitting in a chair where possible", figure: { pose: "wheelchair-sit" } },
          { name: "Walking or seated cycling", dosage: "Most days, 10–20 min as tolerated", figure: { pose: "ex-arm-cycle", props: ["chair"] } },
          { name: "Balance and leg strength", dosage: "2–3 days a week", figure: { pose: "ex-tandem-stand" } }
        ],
        progressionCriteria: ["No recurrence", "Function maintained at review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Breathing and temperature back to the person's usual level", "Safe swallow plan understood by the person and carers", "Mobility plan suited to the discharge setting", "Follow-up arranged with speech pathology and the doctor"],
    tests: []
  },
  prognosis: "Outcome depends on frailty, severity and whether the causes can be changed. Older people often lose function and may have difficulty returning home [r8]. Recurrence is common when dysphagia, dependency or poor oral health persist (clinical experience). Early discussion of goals of care, including palliative care, is appropriate for people near the end of life.",
  prevention: ["Screen swallowing early after stroke and in other high-risk admissions [r13]", "Daily mouth and denture care [r7]", "Upright mealtimes and trained feeding assistance", "Daily mobilisation", "Head-of-bed elevation for ventilated patients [r11]", "Review sedating medicines"],
  clinicalPearls: [
    "No cough does not mean no aspiration.",
    "Ask who feeds the person and who cleans their teeth: both matter [r1].",
    "Time physiotherapy around meals and tube feeds.",
    "A slumped posture is something physiotherapy can change today.",
    "Comfort feeding decisions belong to the person and their family with the team; support their choice safely."
  ],
  related: ["pneumonia", "ischaemic-stroke", "parkinsons-disease", "frailty-falls", "hospital-associated-deconditioning", "tracheostomy"],

  safety: {
    beforeTreatment: [
      "Swallow status and diet or fluid orders",
      "Time of last meal, drink or tube feed, and any vomiting",
      "Observations, conscious level, early warning score and oxygen target (usually SpO2 92–96%, or 88–92% with a risk of hypercapnia) [r14]",
      "New coughing at meals or an unscreened swallow: nothing by mouth until screened, and refer to speech pathology (clinical convention; follow local policy)",
      "Suction availability, lines, feeding tubes and goals-of-care documentation"
    ],
    stopCriteria: [
      "Coughing, choking, wet voice or vomiting suggesting new aspiration: stop, sit upright and call nursing or medical staff (clinical convention; follow local policy)",
      "SpO2 below the prescribed target or falling 4% or more without quick recovery (clinical convention; follow local policy)",
      "Marked drowsiness, chest pain or haemodynamic instability (clinical convention; follow local policy)"
    ],
    precautions: [
      "No head-down positioning",
      "Do not give food, drink or oral medicines against swallow orders",
      "Use infection-control precautions for suction and cough procedures",
      "Check contraindications before manual techniques or nasal suction (low platelets, anticoagulation, facial or skull-base injury)"
    ]
  },

  references: [
    { id: "r1", citation: "Langmore SE, Terpenning MS, Schork A, et al. Predictors of aspiration pneumonia: how important is dysphagia? Dysphagia. 1998;13(2):69-81.", pmid: "9513300", doi: "10.1007/PL00009559", type: "cohort", year: 1998 },
    { id: "r2", citation: "Brodsky MB, Suiter DM, González-Fernández M, et al. Screening accuracy for aspiration using bedside water swallow tests: a systematic review and meta-analysis. Chest. 2016;150(1):148-63.", pmid: "27102184", doi: "10.1016/j.chest.2016.03.059", type: "meta-analysis", year: 2016 },
    { id: "r3", citation: "Metlay JP, Waterer GW, Long AC, et al. Diagnosis and treatment of adults with community-acquired pneumonia. An official clinical practice guideline of the American Thoracic Society and Infectious Diseases Society of America. Am J Respir Crit Care Med. 2019;200(7):e45-e67.", pmid: "31573350", doi: "10.1164/rccm.201908-1581ST", type: "clinical-practice-guideline", year: 2019 },
    { id: "r4", citation: "Momosaki R, Yasunaga H, Matsui H, et al. Effect of early rehabilitation by physical therapists on in-hospital mortality after aspiration pneumonia in the elderly. Arch Phys Med Rehabil. 2015;96(2):205-9.", pmid: "25301440", doi: "10.1016/j.apmr.2014.09.014", type: "cohort", year: 2015 },
    { id: "r5", citation: "Mandell LA, Niederman MS. Aspiration pneumonia. N Engl J Med. 2019;380(7):651-663.", pmid: "30763196", doi: "10.1056/NEJMra1714562", type: "narrative-review", year: 2019 },
    { id: "r6", citation: "Marik PE. Aspiration pneumonitis and aspiration pneumonia. N Engl J Med. 2001;344(9):665-71.", pmid: "11228282", doi: "10.1056/NEJM200103013440908", type: "narrative-review", year: 2001 },
    { id: "r7", citation: "Khadka S, Khan S, King A, et al. Poor oral hygiene, oral microorganisms and aspiration pneumonia risk in older people in residential aged care: a systematic review. Age Ageing. 2021;50(1):81-87.", pmid: "32677660", doi: "10.1093/ageing/afaa102", type: "systematic-review", year: 2021 },
    { id: "r8", citation: "Momosaki R. Rehabilitative management for aspiration pneumonia in elderly patients. J Gen Fam Med. 2017;18(1):12-15.", pmid: "29263982", doi: "10.1002/jgf2.25", type: "narrative-review", year: 2017 },
    { id: "r9", citation: "Wilkinson G, Everton LF, Bath PM, et al. Swallowing therapy for dysphagia in acute and subacute stroke. Cochrane Database Syst Rev. 2026;8(8):CD000323.", pmid: "42573047", doi: "10.1002/14651858.CD000323.pub4", type: "systematic-review", year: 2026 },
    { id: "r10", citation: "Cao Y, Liu C, Lin J, et al. Oral care measures for preventing nursing home-acquired pneumonia. Cochrane Database Syst Rev. 2022;11(11):CD012416.", pmid: "36383760", doi: "10.1002/14651858.CD012416.pub3", type: "systematic-review", year: 2022 },
    { id: "r11", citation: "Jiang W, Chen Y, Li X, et al. Semi-recumbent position for the prevention of ventilator-associated pneumonia in adults requiring mechanical ventilation. Cochrane Database Syst Rev. 2026;9(9):CD009946.", pmid: "42765454", doi: "10.1002/14651858.CD009946.pub3", type: "systematic-review", year: 2026 },
    { id: "r12", citation: "Chen X, Jiang J, Wang R, et al. Chest physiotherapy for pneumonia in adults. Cochrane Database Syst Rev. 2022;9(9):CD006338.", pmid: "36066373", doi: "10.1002/14651858.CD006338.pub4", type: "systematic-review", year: 2022 },
    { id: "r13", citation: "Yang S, Choo YJ, Chang MC. The preventive effect of dysphagia screening on pneumonia in acute stroke patients: a systematic review and meta-analysis. Healthcare (Basel). 2021;9(12):1764.", pmid: "34946490", doi: "10.3390/healthcare9121764", type: "meta-analysis", year: 2021 },
    { id: "r14", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand position statement on acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 }
  ],

  animation: {
    title: "How aspiration leads to pneumonia",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6.5, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "slump-right", joints: { shoulderL: 16, elbowL: 102 } },
          { t: 2.0, pose: "slump-right", joints: { shoulderL: 30, elbowL: 128, neck: 4 } },
          { t: 3.0, pose: "cough" },
          { t: 4.2, pose: "slump-right" },
          { t: 6.0, pose: "tripod-sit" }
        ],
        props: [{ id: "chair", type: "chair" }, { id: "cup", type: "cup", attach: "handL" }],
        highlights: [{ t: [2.0, 3.6], at: "neck" }, { t: [4, 6.5], at: "chest" }],
        captions: [
          { t: 0, text: "A frail person with a weak side drinks while slumped in the chair." },
          { t: 2.0, text: "Fluid enters the airway; the cough may be weak or absent." },
          { t: 4.2, text: "Hours to days later they are drowsy, feverish and breathing faster." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Following the material down the airway." }] },
      {
        type: "closeup", label: "Down the airway", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "fade", target: "diaphragm", to: 0.3 },
          { t: 0, do: "fade", target: "rightMiddleLobe", to: 0.1 },
          { t: 0, do: "label", target: "trachea", at: "carina", text: "Windpipe" },
          { t: 0.8, do: "aspirate", target: "trachea", amount: 0.6, dur: 1 },
          { t: 2.0, do: "aspirate", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.8, dur: 1.2 },
          { t: 2.4, do: "label", target: "rightLowerLobe", at: "rightCostophrenicAngle", text: "Common landing site" },
          { t: 4.0, do: "inflame", target: "rightLowerLobe", amount: 0.7, dur: 1.5 },
          { t: 5.6, do: "consolidate", target: "rightLowerLobe", amount: 0.8, dur: 2 },
          { t: 6.0, do: "label", target: "rightLowerLobe", at: "rightBase", text: "Consolidation" },
          { t: 8.4, do: "camera", at: "rightBase", zoom: 1.5, dur: 1 }
        ],
        captions: [
          { t: 0, text: "Material that passes the vocal folds travels down the windpipe." },
          { t: 2.0, text: "The right main airway is wider and steeper, so material often goes right." },
          { t: 4.0, text: "Bacteria carried from the mouth inflame the lung." },
          { t: 5.8, text: "Air sacs fill and oxygen levels fall." },
          { t: 8.4, text: "Posture decides which part of the lung is lowest." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 9, tissue: "alveolus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "infection" }, { t: 3.2, stage: "exudate" },
          { t: 5.0, stage: "collapse" }, { t: 6.4, stage: "recruitment" }, { t: 7.8, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Healthy air sacs pass oxygen into the blood." },
          { t: 1.5, text: "Inhaled bacteria arrive with saliva or food." },
          { t: 3.2, text: "Immune cells and fluid fill the sacs." },
          { t: 5.0, text: "Blocked and filled units stop exchanging gas." },
          { t: 6.4, text: "Upright sitting, movement and clearance help air return." },
          { t: 7.8, text: "Mouth care and safer swallowing lower the chance of it happening again." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C9" }
};
