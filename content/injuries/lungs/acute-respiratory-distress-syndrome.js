export default {
  id: "acute-respiratory-distress-syndrome",
  name: "Acute respiratory distress syndrome (ARDS)",
  shortName: "ARDS",
  aka: ["ARDS", "acute lung injury", "shock lung", "adult respiratory distress syndrome", "wet lung of critical illness"],
  region: "lungs",
  tissues: ["lung", "multiple"],
  onset: "acute",
  mechanismType: ["infective", "metabolic", "environmental"],
  populations: ["adults in intensive care with pneumonia or sepsis", "people with major trauma, aspiration or pancreatitis", "people with COVID-19 or influenza"],
  sports: [],
  urgency: "emergency",
  summary: "Sudden inflammatory injury of both lungs causing severe hypoxaemia and stiff, fluid-filled alveoli, usually after pneumonia or sepsis. Care is intensive-care based: lung protection, proning and later rehabilitation.",
  keyFacts: [
    { label: "Key test", value: "Clinical diagnosis: onset within 1 week, bilateral opacities and hypoxaemia (PaO2/FiO2 ≤300, or SpO2/FiO2 ≤315 with SpO2 ≤97%) not mainly due to heart failure or fluid overload [r4]" },
    { label: "Incidence", value: "10.4% of ICU admissions in a 50-country cohort [r1]" },
    { label: "Ventilation", value: "4–8 mL/kg predicted body weight [r2]; plateau pressure 30 cmH2O or less in the landmark trial [r6]" },
    { label: "Proning", value: "Recommended when PaO2/FiO2 is below 150 mmHg despite optimised ventilation [r2]" },
    { label: "Typical recovery", value: "Physical limitation can persist for 5 years even when lung function is near normal [r3]" }
  ],
  overview: "Acute respiratory distress syndrome (ARDS) is an acute, diffuse, inflammatory lung injury. The alveolar–capillary barrier leaks, alveoli flood and collapse, and the lung becomes stiff and hypoxaemic. A 2024 global definition extends the earlier Berlin definition to people on high-flow nasal oxygen of at least 30 L/min, allows SpO2/FiO2 in place of blood gases when SpO2 is 97% or less, and accepts ultrasound for imaging [r4].\n\nARDS is common in intensive care and often missed. In the LUNG SAFE cohort it accounted for 10.4% of ICU admissions and 23.4% of patients needing mechanical ventilation, and clinicians recognised only about half of mild cases [r1].\n\nPhysiotherapy sits inside an intensive care team: supporting positioning and proning, deciding when secretion clearance is truly needed without derecruiting the lung, screening for safe activity, and following the person through ward and community recovery.",

  epidemiology: {
    text: "In LUNG SAFE, 30.0% of ARDS was mild, 46.6% moderate and 23.4% severe by the Berlin bands. Hospital mortality was 34.9%, 40.3% and 46.1% respectively [r1]. In the dataset used to build the Berlin definition, mortality was 27%, 32% and 45% across the same bands [r5].",
    riskFactors: {
      intrinsic: [
        "Older age (among survivors, also linked with slower physical recovery [r3])",
        "Heavy alcohol use and chronic disease are commonly described (clinical convention)"
      ],
      extrinsic: [
        "Pneumonia, including viral pneumonia, and sepsis from any source (common direct and indirect causes)",
        "Aspiration, major trauma, pancreatitis, transfusion, inhalation injury and near drowning",
        "Ventilator-induced lung injury from large tidal volumes, a modifiable driver [r6]"
      ]
    }
  },

  mechanism: {
    summary: "A direct lung insult (pneumonia, aspiration, inhalation) or an indirect one (sepsis, trauma, pancreatitis) sets off inflammation that makes the pulmonary capillaries and alveolar epithelium leaky. Protein-rich fluid fills alveoli, surfactant is lost and dependent lung collapses, producing shunt and hypoxaemia.",
    sequence: [
      "A trigger such as pneumonia or sepsis causes systemic or pulmonary inflammation.",
      "The alveolar–capillary barrier becomes leaky and protein-rich oedema enters the alveoli.",
      "Surfactant is washed out and inactivated, so alveoli collapse, mostly in dependent regions.",
      "Blood passes unventilated alveoli (shunt) and hypoxaemia responds poorly to oxygen alone.",
      "The remaining open lung is small and stiff, so work of breathing rises and ventilator settings can injure it further.",
      "The person is intubated or supported, often sedated, and may be turned prone.",
      "The lung then resolves or lays down fibrous tissue while muscles waste from illness and immobility."
    ],
    variants: [
      { name: "Direct (pulmonary) ARDS", description: "Pneumonia, aspiration or inhalation injury damages the epithelium first." },
      { name: "Indirect (extrapulmonary) ARDS", description: "Sepsis, trauma, pancreatitis or transfusion injures the endothelium first." },
      { name: "Non-intubated ARDS", description: "Under the global definition, people on high-flow oxygen of at least 30 L/min can meet criteria [r4]." }
    ]
  },

  anatomy: {
    text: "Gas exchange happens across a thin barrier between alveolar air and capillary blood. Type II alveolar cells make surfactant, which lowers surface tension and keeps alveoli open. In the supine position the dorsal lung carries much of the tissue weight and tends to collapse, while the ventral lung takes more of each breath. The diaphragm and intercostals generate the pressure change that moves air.",
    structures: [
      { name: "Alveoli and alveolar epithelium", role: "Gas exchange surface and surfactant production" },
      { name: "Pulmonary capillary endothelium", role: "Keeps plasma and protein in the blood vessel" },
      { name: "Surfactant", role: "Reduces surface tension and prevents end-expiratory collapse" },
      { name: "Small airways", role: "Conduct gas to the alveoli; close early in oedematous lung" },
      { name: "Diaphragm", role: "Main inspiratory muscle, which weakens with disuse during ventilation" },
      { name: "Pleural space", role: "Potential space that can fill with air if the lung is over-distended" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Injury to both sides of the alveolar–capillary membrane lets protein-rich fluid and inflammatory cells into the air spaces. Flooding and surfactant loss collapse dependent units, so shunt rises and compliance falls. The ventilated lung is smaller than the predicted lung, which is why tidal volume is scaled to predicted body weight and kept low [r6,r2].\n\nVentilator support can itself injure: large breaths over-distend open units, and repeated opening and collapse adds shear. Prolonged or aggressive recruitment can also harm [r7]. Some people go on to fibroproliferation, which lengthens ventilator dependence.",
    structures: [
      { name: "Alveoli", effect: "Flooded and collapsed, especially dependently" },
      { name: "Capillaries", effect: "Leak and microthrombosis increase dead space" },
      { name: "Lung parenchyma", effect: "Stiff, with low compliance; later fibrosis in some" },
      { name: "Pleura", effect: "Barotrauma can cause pneumothorax; risk rose with recruitment plus PEEP titration [r7]" },
      { name: "Right ventricle", effect: "May fail against raised pulmonary vascular resistance (common critical care concern)" }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Disuse weakness during controlled ventilation and deep sedation (clinical observation)" },
      { name: "Limb muscles", effect: "Rapid wasting and ICU-acquired weakness with immobility, sepsis and neuromuscular blockade" },
      { name: "Accessory respiratory muscles", effect: "Heavily recruited during distress before intubation and during weaning" }
    ],
    cellular: [
      { phase: "Exudative", timing: "About the first week (conventional description)", description: "Epithelial and endothelial injury, neutrophil influx, protein-rich oedema and hyaline membranes." },
      { phase: "Proliferative", timing: "About weeks 1–3", description: "Type II cells multiply and fluid clears; fibroblasts begin to enter." },
      { phase: "Fibrotic (some patients)", timing: "After about 3 weeks", description: "Collagen deposition reduces compliance and prolongs support." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Positive pressure ventilation and sedation can lower blood pressure; pulmonary hypertension strains the right heart" },
      { system: "Neurological and psychological", effect: "Delirium, sleep disruption and later psychological problems in survivors and caregivers [r3]" },
      { system: "Musculoskeletal", effect: "Weakness and joint stiffness limit mobility and function" },
      { system: "Skin and nerves", effect: "Pressure injury, more common with prone positioning [r8]; nerve injury from poor positioning (clinical observation)" },
      { system: "Renal and metabolic", effect: "Sepsis and fluid balance affect the kidneys; catabolism accelerates muscle loss" }
    ]
  },

  grading: {
    system: "Berlin severity bands (PaO2/FiO2, mmHg) with PEEP or CPAP of at least 5 cmH2O; for intubated people the global definition also allows SpO2/FiO2 when SpO2 is 97% or less: mild above 235 to 315, moderate above 148 to 235, severe 148 or less [r4]",
    grades: [
      { grade: "Mild", description: "PaO2/FiO2 above 200 to 300 [r5]", prognosis: "Hospital mortality 34.9% in LUNG SAFE [r1]" },
      { grade: "Moderate", description: "Above 100 to 200 [r5]", prognosis: "40.3% [r1]" },
      { grade: "Severe", description: "100 or below [r5]", prognosis: "46.1% [r1]" }
    ]
  },

  timeframes: {
    summary: "The acute lung injury evolves over days to weeks. Physical, cognitive and psychological recovery runs over months to years and is often incomplete.",
    healing: [
      { phase: "Acute exudative illness", startDay: 0, endDay: 7, description: "Peak hypoxaemia, high ventilator support, proning where indicated" },
      { phase: "Resolution or fibroproliferation", startDay: 7, endDay: 28, description: "Weaning, sedation reduction and early activity as safety allows" },
      { phase: "Ward recovery", startDay: 14, endDay: 90, description: "Rebuilding strength, walking and self-care" },
      { phase: "Long-term recovery", startDay: 90, endDay: 1825, description: "Follow-up to 5 years shows persisting limitation in many survivors [r3]" }
    ],
    milestones: [
      { label: "Screen daily for safe activity", day: 2, note: "Once stable enough; timing is individual" },
      { label: "First out-of-bed activity", day: 7, note: "Highly variable; criteria not calendar" },
      { label: "Post-ICU follow-up", day: 90, note: "Common clinic timing (convention)" },
      { label: "1-year review", day: 365 }
    ],
    returnToSport: "Return to activity, work and driving is individual and can take many months; follow local licensing rules. At 5 years, median 6-minute walk was 436 m, 76% of predicted [r3]."
  },

  clinicalPresentation: {
    symptoms: ["Rapidly worsening breathlessness", "Cough, fever or features of the triggering illness", "Anxiety, agitation or confusion from hypoxaemia"],
    signs: ["High respiratory rate and accessory muscle use", "Low SpO2 that responds poorly to oxygen", "Widespread crackles or bronchial breathing", "Low lung compliance and high airway pressures once ventilated", "Bilateral opacities on chest imaging or ultrasound [r4]"]
  },

  assessment: {
    subjective: ["Cause, date of onset and course from notes and team", "Pre-illness mobility, exercise tolerance, frailty and home set-up (family)", "Today's plan: sedation, proning schedule, weaning, procedures", "Pain, sleep, delirium and what the person finds distressing", "Goals and preferences, including any limitation of treatment"],
    observation: ["Ventilator mode, FiO2, PEEP, tidal volume per predicted body weight and plateau pressure", "Trend in SpO2, heart rate, blood pressure and vasoactive dose", "Lines, airway, drains, dialysis catheters and ECMO cannulae", "Pressure areas, face and eyes, especially after proning"],
    palpation: ["Chest wall expansion and symmetry", "Surgical emphysema (crackling under the skin) suggests air leak", "Calf tenderness or swelling for venous thrombosis"],
    rangeOfMotion: ["Passive range of shoulders, hips, knees and ankles, especially after sedation or prone positioning"],
    strength: ["MRC sum score once awake and able to follow commands (below 48/60 is a common convention for ICU-acquired weakness)", "Handgrip dynamometry"],
    neuro: ["RASS and CAM-ICU for arousal and delirium", "Screen ulnar, peroneal and brachial plexus function after prone or long immobility"],
    functional: ["ICU Mobility Scale", "Sitting and standing balance, transfers", "6-minute walk test after discharge, when safe [r3]"],
    specialTests: [
      { name: "Lung ultrasound (with medical team)", purpose: "Distinguish aeration loss, consolidation, effusion and pneumothorax", procedure: "Scan anterior, lateral and posterior zones with a trained operator.", positive: "B-lines, consolidation or absent sliding depending on the problem.", refs: [] },
      { name: "Readiness-to-mobilise screen", purpose: "Decide whether active activity is safe today", procedure: "Review airway security, FiO2, SpO2, respiratory rate, haemodynamics, neurological state and lines with the team.", positive: "No red criteria; FiO2 below 0.6, SpO2 above 90% and respiratory rate below 30 were agreed as safe if nothing else contraindicates [r9].", refs: ["r9"] }
    ],
    clinicalRules: [{ name: "Traffic-light mobilisation criteria", description: "Consensus safety criteria for mechanically ventilated adults covering respiratory, cardiovascular, neurological and other factors; vasoactive dose had no agreed threshold [r9]." }],
    outcomeMeasures: [
      { name: "ICU Mobility Scale", use: "Highest mobility level each day" },
      { name: "MRC sum score", use: "Limb weakness once cooperative" },
      { name: "6-minute walk test", use: "Exercise capacity after discharge [r3]" },
      { name: "SF-36 or EQ-5D", use: "Health-related quality of life [r3]" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "Diagnosis, lines and complications", findings: "Bilateral opacities; pneumothorax" },
      { modality: "CT chest", indication: "When diagnosis or complications are unclear", findings: "Dependent consolidation with patchy ground-glass change" },
      { modality: "Arterial blood gas and SpO2/FiO2", indication: "Severity and trend", findings: "Low PaO2/FiO2; possible raised PaCO2" },
      { modality: "Echocardiogram", indication: "Exclude cardiac cause and assess right ventricle", findings: "Right ventricular dysfunction in some" }
    ]
  },

  differentials: [
    { name: "Cardiogenic pulmonary oedema", id: "acute-pulmonary-oedema", distinguishing: "Raised filling pressures and cardiac history; echocardiogram helps" },
    { name: "Severe pneumonia without diffuse injury", id: "pneumonia", distinguishing: "More focal, although it can progress to ARDS" },
    { name: "Acute exacerbation of interstitial lung disease", id: "interstitial-lung-disease", distinguishing: "Prior fibrotic lung disease" },
    { name: "Large-volume atelectasis", id: "atelectasis", distinguishing: "Volume loss that improves with re-expansion" },
    { name: "Pulmonary haemorrhage", distinguishing: "Falling haemoglobin and blood in secretions; specialist workup" }
  ],
  redFlags: [
    "Sudden fall in SpO2, rising airway pressure or unilateral loss of breath sounds: suspect pneumothorax or tube displacement and call the ICU team immediately",
    "New hypotension, arrhythmia or cold peripheries: stop and escalate",
    "Blood in secretions or a rapidly rising oxygen requirement: alert the medical team",
    "Painful swollen calf or sudden unexplained deterioration: consider thromboembolism and notify the doctor"
  ],

  management: {
    principles: "Treat the cause, protect the lung from the ventilator, keep fluid balance lean where haemodynamics allow, and begin safe rehabilitation as early as physiology permits. Physiotherapy decisions are made with the ICU team and repeated at least daily, because stability changes quickly. Do not chase oxygen numbers with manoeuvres that lose end-expiratory lung volume.",
    medical: [
      { name: "Low tidal volume ventilation with limited plateau pressure", description: "4–8 mL/kg predicted body weight [r2]. The landmark trial compared 6 with 12 mL/kg and plateau pressure of 30 cmH2O or less, lowering mortality (31.0% vs 39.8%) [r6]. Physiotherapy must not override these settings.", evidence: "strong", recommendation: "recommended", refs: ["r6", "r2"] },
      { name: "Prone positioning", description: "For moderate to severe ARDS with PaO2/FiO2 below 150 despite optimised ventilation [r2]. Sessions of at least 16 hours reduced 28-day mortality from 32.8% to 16.0% in a trial of severe ARDS (PaO2/FiO2 below 150 with FiO2 at least 0.6) [r10].", evidence: "strong", recommendation: "recommended", refs: ["r2", "r10"] },
      { name: "Higher PEEP without recruitment manoeuvres", description: "The ATS suggests higher rather than lower PEEP in moderate to severe disease [r11]; the ESICM could not recommend for or against [r2].", evidence: "conflicting", recommendation: "consider", refs: ["r2", "r11"] },
      { name: "Prolonged high-pressure recruitment manoeuvres", description: "Both guidelines advise against them [r2,r11]. A strategy of recruitment plus PEEP titration increased mortality and pneumothorax [r7].", evidence: "moderate", recommendation: "not-recommended", refs: ["r2", "r11", "r7"] },
      { name: "Neuromuscular blockade", description: "The ATS suggests it in early severe ARDS [r11]; the ESICM advises against routine continuous infusion in non-COVID ARDS [r2]. It removes active movement and adds weakness concerns.", evidence: "conflicting", recommendation: "consider", refs: ["r2", "r11"] },
      { name: "Corticosteroids", description: "Conditionally suggested by the ATS [r11]. Watch glucose and muscle weakness.", evidence: "moderate", recommendation: "consider", refs: ["r11"] },
      { name: "Venovenous ECMO", description: "For selected people with severe ARDS in expert centres [r2,r11]. Activity depends on cannula site and local protocol.", evidence: "moderate", recommendation: "consider", refs: ["r2", "r11"] },
      { name: "Conservative fluid strategy", description: "Improved lung function and shortened ventilation without a mortality difference [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] }
    ],
    physio: [
      { name: "Team-led positioning and proning support", description: "Help plan turns, protect airway and lines, pad pressure points and vary arm position. Prone care is linked with more pressure sores [r8].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Closed-circuit suction only when indicated", description: "Avoid ventilator disconnection, which lost far more lung volume than closed suction in a nine-patient physiological study; closed suction still lost some, so suction only when needed [r13].", evidence: "limited", recommendation: "recommended", refs: ["r13"] },
      { name: "Routine manual hyperinflation or percussion", description: "Not performed routinely: disconnection and large breaths risk derecruitment and barotrauma. Consider only for a specific secretion problem, after discussion with the intensivist.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Safety-screened early activity", description: "Progress from passive care to sitting, standing and walking using daily criteria [r9]. Overview evidence shows short-term benefit of ICU rehabilitation in mixed critical illness [r14].", evidence: "moderate", recommendation: "recommended", refs: ["r9", "r14"] },
      { name: "Intensified mobilisation beyond usual care", description: "In 750 ventilated adults, more early active mobilisation did not add days alive out of hospital and caused more adverse events (9.2% vs 4.1%) [r15]. Dose to the person, not a target.", evidence: "moderate", recommendation: "not-recommended", refs: ["r15"] },
      { name: "Post-discharge exercise rehabilitation", description: "Individualised strength and aerobic training. Effect on exercise capacity and quality of life is uncertain [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r16"] }
    ],
    education: [
      "ARDS is a serious inflammation of the lungs; most of the early work is supporting breathing while the lung heals.",
      "Lying on the front for long periods is a deliberate treatment that helps many people breathe.",
      "Weakness, tiredness, memory and mood problems are common after intensive care; tell your team so they can be addressed.",
      "Recovery is often slow and uneven; progress is measured in months, and help is available."
    ]
  },

  rehab: {
    overview: "Stages follow physiological stability and ability, not days. Each session starts with a safety screen and ends with a check that observations have settled. Effort is guided by Borg breathlessness and exertion, SpO2 and tolerance; heart-rate targets are unreliable with sedatives, vasoactive drugs and beta-blockers.",
    stages: [
      {
        name: "Unstable, sedated or prone",
        timeframe: "Acute ICU phase",
        goals: ["Protect lung, airway, skin, joints and nerves", "Contribute to safe positioning"],
        precautions: ["Do not disconnect the ventilator for treatment", "No passive or active work that raises oxygen demand if SpO2 or blood pressure is unstable", "Follow the local proning protocol; some conditions make prone unsafe"],
        exercises: [
          { name: "Planned position changes with the team", dosage: "Per unit schedule, often 2-hourly when supine (convention)", cues: "Check tube, lines and pressure points", figure: { pose: "lie-prone", view: "lateral" } },
          { name: "Gentle passive range of motion", dosage: "5 slow repetitions per joint, daily if tolerated (convention)", cues: "Watch monitor and ventilator throughout", figure: { pose: "lie-supine", view: "lateral" } },
          { name: "Arm repositioning when prone", dosage: "Alternate head and arm position every 2–4 hours (convention)", cues: "Avoid abduction beyond about 90° (convention)" }
        ],
        progressionCriteria: ["Settled oxygenation and haemodynamics over recent hours", "No paralysis, and able to open eyes or follow a command"]
      },
      {
        name: "Waking and early mobilising",
        timeframe: "Improving ICU phase",
        goals: ["Sit on the edge of the bed", "Begin strengthening without desaturation"],
        precautions: ["Secure airway and lines with enough staff", "Screen with traffic-light criteria each time [r9]", "Check line and ECMO cannula sites with the team before hip flexion or in-bed cycling (clinical convention; follow local policy)"],
        exercises: [
          { name: "Active-assisted limb exercise", dosage: "2 × 5–10 per movement, 1–2 times daily", cues: "Rest if respiratory rate climbs", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "In-bed cycling", dosage: "10–20 min at Borg 2–3 (0–10), as tolerated", figure: { pose: "ex-bed-cycle", view: "lateral", props: ["hospital-bed"] } },
          { name: "Edge-of-bed sitting balance", dosage: "5–15 min, building daily", cues: "Reach in several directions", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Assisted sit-to-stand", dosage: "1–3 sets of 3–5 with 2 staff as needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Sits with minimal support", "Stands with assistance without desaturation below the agreed target"]
      },
      {
        name: "Ward recovery",
        timeframe: "After ICU discharge",
        goals: ["Walk with the least support", "Manage personal care", "Settle oxygen needs"],
        precautions: ["Titrate oxygen to the prescribed target", "Watch for delirium, falls and orthostatic symptoms"],
        exercises: [
          { name: "Walking practice", dosage: "Short bouts, several times daily; Borg 3–4", cues: "Use frame or aid as needed", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Sit-to-stand strengthening", dosage: "2–3 × 8–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Marching and weight shifts", dosage: "3 × 30–60 s", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Breathing control and relaxed deep breathing", dosage: "5 breaths, several times daily", cues: "No straining", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Safe transfers and walking at home level", "Stable observations with exertion on current oxygen"]
      },
      {
        name: "Community and long-term",
        timeframe: "Months after discharge",
        goals: ["Rebuild endurance and strength", "Return to roles, work and community life"],
        precautions: ["Screen for unexplained desaturation or new symptoms", "Pace if post-exertional worsening occurs, particularly after viral illness"],
        exercises: [
          { name: "Aerobic training (walk or static cycle)", dosage: "20–30 min, 3–5 days a week, Borg 3–5", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Progressive resistance training", dosage: "2–3 × 8–12, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups and stairs", dosage: "2 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Balance training", dosage: "3 × 30 s holds, most days", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Improving walk distance and function on repeat testing", "Person can self-manage a home programme"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Medical clearance and stable oxygen saturation on exertion", "Strength and walking capacity sufficient for the task", "Cognitive and psychological readiness, including for driving (follow local licensing rules)", "Gradual return to work or exercise without setback"],
    tests: ["6-minute walk test", "MRC sum score or handgrip", "30-second sit-to-stand"]
  },

  prognosis: "Severity relates to mortality [r1,r5]. Survivors often have near-normal lung function by 5 years yet persisting exercise limitation and lower physical quality of life, with younger people recovering more than older people [r3].",
  prevention: ["Early recognition and treatment of pneumonia and sepsis", "Lung-protective ventilation for people who are ventilated [r6]", "Aspiration precautions for at-risk patients (convention)", "Vaccination against influenza, COVID-19 and pneumococcus"],
  clinicalPearls: [
    "Ask the ventilator, not only the SpO2: tidal volume per predicted body weight, plateau pressure and PEEP tell you what the lung can tolerate.",
    "Any circuit break costs lung volume; if you must disconnect, ask why and agree a plan first.",
    "After prone positioning, check shoulders, nerves and face; small injuries become long-term problems.",
    "A good day is not permission for a big one: increase one variable at a time.",
    "Follow people beyond ICU; exercise limitation can persist even when lung function is near normal [r3]."
  ],
  related: ["pneumonia", "sepsis", "icu-acquired-weakness", "mechanical-ventilation-weaning", "post-intensive-care-syndrome", "acute-respiratory-failure"],

  safety: {
    beforeTreatment: [
      "Medical order or unit protocol for activity; today's goals and ceilings of care",
      "Ventilator settings, FiO2, PEEP, SpO2 target, blood pressure, vasoactive dose trend and arrhythmias",
      "Airway position and security; lines, drains, dialysis and ECMO cannulae; oxygen supply enough for the whole activity",
      "Recent chest imaging for pneumothorax or effusion, and whether an air leak is present",
      "Sedation score, delirium screen, pain, DVT status, platelets and anticoagulation, glucose",
      "Pulse oximetry can miss hypoxaemia, particularly in darker skin and in shock; check a blood gas with the team if the picture does not fit [r4]",
      "Infection isolation and protective equipment, especially for aerosol-generating care"
    ],
    stopCriteria: [
      "SpO2 falls below the prescribed target (commonly below 88–90%) and does not recover quickly (clinical convention; follow local policy)",
      "Respiratory rate persistently above 30, marked distress or ventilator asynchrony (the 30 threshold reflects the consensus readiness criterion [r9])",
      "Marked change in heart rate or blood pressure, new arrhythmia, chest pain or poor perfusion (clinical convention; follow local policy)",
      "Accidental tube, line or drain displacement, or sudden rise in airway pressure: call for help immediately",
      "New agitation, reduced consciousness or signs of severe fatigue"
    ],
    precautions: [
      "Keep lung-protective settings; avoid disconnection and unplanned manual hyperinflation (derecruitment and barotrauma risk)",
      "With pneumothorax, air leak or bronchopleural fistula, discuss any positive-pressure manoeuvre with the doctor first",
      "Proning: check the unit protocol for contraindications such as unstable spine, pelvic or facial fractures, recent sternotomy or tracheal surgery, recent pacemaker insertion, late pregnancy, raised intracranial pressure, massive haemoptysis or haemodynamic instability (clinical convention; follow local policy)",
      "Proning needs a trained team; monitor for tube displacement or obstruction and pressure sores [r8], and protect the eyes and brachial plexus",
      "Before any turn, know the plan for accidental extubation or line loss and for returning the person supine urgently for cardiac arrest (clinical convention; follow local policy)",
      "Do not use passive or active exercise while paralysed or highly unstable if it raises oxygen demand"
    ]
  },

  references: [
    { id: "r1", citation: "Bellani G, Laffey JG, Pham T, et al. Epidemiology, Patterns of Care, and Mortality for Patients With Acute Respiratory Distress Syndrome in Intensive Care Units in 50 Countries. JAMA. 2016;315(8):788-800.", pmid: "26903337", doi: "10.1001/jama.2016.0291", type: "cohort", year: 2016 },
    { id: "r2", citation: "Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. Intensive Care Med. 2023;49(7):727-759.", pmid: "37326646", doi: "10.1007/s00134-023-07050-7", type: "clinical-practice-guideline", year: 2023 },
    { id: "r3", citation: "Herridge MS, Tansey CM, Matté A, et al. Functional disability 5 years after acute respiratory distress syndrome. N Engl J Med. 2011;364(14):1293-304.", pmid: "21470008", doi: "10.1056/NEJMoa1011802", type: "cohort", year: 2011 },
    { id: "r4", citation: "Matthay MA, Arabi Y, Arroliga AC, et al. A New Global Definition of Acute Respiratory Distress Syndrome. Am J Respir Crit Care Med. 2024;209(1):37-47.", pmid: "37487152", doi: "10.1164/rccm.202303-0558WS", type: "consensus-statement", year: 2024 },
    { id: "r5", citation: "ARDS Definition Task Force, Ranieri VM, Rubenfeld GD, et al. Acute respiratory distress syndrome: the Berlin Definition. JAMA. 2012;307(23):2526-33.", pmid: "22797452", doi: "10.1001/jama.2012.5669", type: "consensus-statement", year: 2012 },
    { id: "r6", citation: "Acute Respiratory Distress Syndrome Network, Brower RG, Matthay MA, et al. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. N Engl J Med. 2000;342(18):1301-8.", pmid: "10793162", doi: "10.1056/NEJM200005043421801", type: "rct", year: 2000 },
    { id: "r7", citation: "Writing Group for the Alveolar Recruitment for Acute Respiratory Distress Syndrome Trial (ART) Investigators, Cavalcanti AB, Suzumura ÉA, et al. Effect of Lung Recruitment and Titrated Positive End-Expiratory Pressure (PEEP) vs Low PEEP on Mortality in Patients With Acute Respiratory Distress Syndrome: A Randomized Clinical Trial. JAMA. 2017;318(14):1335-1345.", pmid: "28973363", doi: "10.1001/jama.2017.14171", type: "rct", year: 2017 },
    { id: "r8", citation: "Kopterides P, Siempos II, Armaganidis A. Prone positioning in hypoxemic respiratory failure: meta-analysis of randomized controlled trials. J Crit Care. 2009;24(1):89-100.", pmid: "19272544", doi: "10.1016/j.jcrc.2007.12.014", type: "meta-analysis", year: 2009 },
    { id: "r9", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r10", citation: "Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159-68.", pmid: "23688302", doi: "10.1056/NEJMoa1214103", type: "rct", year: 2013 },
    { id: "r11", citation: "Qadir N, Sahetya S, Munshi L, et al. An Update on Management of Adult Patients with Acute Respiratory Distress Syndrome: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2024;209(1):24-36.", pmid: "38032683", doi: "10.1164/rccm.202311-2011ST", type: "clinical-practice-guideline", year: 2024 },
    { id: "r12", citation: "National Heart, Lung, and Blood Institute Acute Respiratory Distress Syndrome (ARDS) Clinical Trials Network, Wiedemann HP, Wheeler AP, et al. Comparison of two fluid-management strategies in acute lung injury. N Engl J Med. 2006;354(24):2564-75.", pmid: "16714767", doi: "10.1056/NEJMoa062200", type: "rct", year: 2006 },
    { id: "r13", citation: "Maggiore SM, Lellouche F, Pigeot J, et al. Prevention of endotracheal suctioning-induced alveolar derecruitment in acute lung injury. Am J Respir Crit Care Med. 2003;167(9):1215-24.", pmid: "12615633", doi: "10.1164/rccm.200203-195OC", type: "basic-science", year: 2003 },
    { id: "r14", citation: "Connolly B, O'Neill B, Salisbury L, et al. Physical rehabilitation interventions for adult patients during critical illness: an overview of systematic reviews. Thorax. 2016;71(10):881-90.", pmid: "27220357", doi: "10.1136/thoraxjnl-2015-208273", type: "systematic-review", year: 2016 },
    { id: "r15", citation: "TEAM Study Investigators and the ANZICS Clinical Trials Group, Hodgson CL, Bailey M, et al. Early Active Mobilization during Mechanical Ventilation in the ICU. N Engl J Med. 2022;387(19):1747-1758.", pmid: "36286256", doi: "10.1056/NEJMoa2209083", type: "rct", year: 2022 },
    { id: "r16", citation: "Connolly B, Salisbury L, O'Neill B, et al. Exercise rehabilitation following intensive care unit discharge for recovery from critical illness. Cochrane Database Syst Rev. 2015;2015(6):CD008632.", pmid: "26098746", doi: "10.1002/14651858.CD008632.pub2", type: "systematic-review", year: 2015 }
  ],
  animation: {
    title: "How ARDS develops and is supported",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "icu",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-edge" },
          { t: 2.0, pose: "bed-semi" },
          { t: 3.6, pose: "bed-supine" },
          { t: 5.4, pose: "bed-prone" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "mon", type: "monitor" }, { id: "vent", type: "ventilator" }],
        highlights: [{ t: [0, 3], at: "chest" }],
        captions: [
          { t: 0, text: "After pneumonia or sepsis, breathing becomes fast and laboured over hours to days." },
          { t: 2.0, text: "Oxygen levels stay low despite oxygen, and ventilator support is needed." },
          { t: 4.2, text: "For severe hypoxaemia the team turns the person prone for long sessions." }
        ]
      },
      { type: "zoom", label: "To the lungs", duration: 1.4, to: "chest", captions: [{ t: 0, text: "Inside the chest, both lungs are inflamed." }] },
      {
        type: "closeup", label: "Flooded lungs", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0.2, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airways to the alveoli" },
          { t: 1.0, do: "inflame", target: "rightLowerLobe" },
          { t: 1.0, do: "inflame", target: "leftLowerLobe" },
          { t: 2.4, do: "oedema", target: "rightLowerLobe" },
          { t: 2.4, do: "oedema", target: "leftLowerLobe" },
          { t: 3.0, do: "oedema", target: "rightUpperLobe", amount: 0.4 },
          { t: 3.0, do: "oedema", target: "leftUpperLobe", amount: 0.4 },
          { t: 4.2, do: "collapse", target: "rightLowerLobe", amount: 0.4 },
          { t: 4.2, do: "collapse", target: "leftLowerLobe", amount: 0.4 },
          { t: 4.3, do: "label", target: "rightLowerLobe", text: "Fluid and collapse" },
          { t: 7.0, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Smaller open lung" },
          { t: 8.2, do: "recover", target: "rightLowerLobe" },
          { t: 8.2, do: "recover", target: "leftLowerLobe" },
          { t: 8.6, do: "label", target: "rightLowerLobe", text: "Air spaces reopen" }
        ],
        captions: [
          { t: 0, text: "Healthy lungs exchange gas across a very thin barrier." },
          { t: 1.0, text: "Inflammation makes the barrier leaky." },
          { t: 2.6, text: "Protein-rich fluid floods air spaces in both lungs." },
          { t: 4.2, text: "Lower, dependent lung collapses, so blood passes without picking up oxygen." },
          { t: 6.4, text: "Small breaths protect the reduced open lung from over-stretching." },
          { t: 8.2, text: "As inflammation settles, air spaces can reopen." }
        ]
      },
      {
        type: "micro", label: "Alveoli", duration: 10, tissue: "alveolus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "infection" }, { t: 3.0, stage: "oedema" }, { t: 4.4, stage: "surfactant-loss" }, { t: 5.8, stage: "collapse" }, { t: 7.3, stage: "recruitment" }, { t: 8.6, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Healthy alveoli are air-filled and lined with surfactant." },
          { t: 1.6, text: "A trigger such as infection brings in inflammatory cells." },
          { t: 3.0, text: "Fluid and protein leak into the alveoli." },
          { t: 4.4, text: "Surfactant is lost and surface tension rises." },
          { t: 5.8, text: "Alveoli collapse, creating shunt." },
          { t: 7.3, text: "Positive pressure and positioning can help keep units open." },
          { t: 8.6, text: "Fluid clears and type II cells repair the lining, though some people develop scarring." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C11" }
};
