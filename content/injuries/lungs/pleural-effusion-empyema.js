export default {
  id: "pleural-effusion-empyema",
  name: "Pleural effusion and empyema",
  shortName: "Pleural effusion & empyema",
  aka: ["pleural effusion", "empyema", "parapneumonic effusion", "pleural infection", "fluid on the lung", "malignant pleural effusion", "haemothorax"],
  region: "lungs",
  tissues: ["lung", "immune"],
  onset: "acute-or-gradual",
  mechanismType: ["infective", "neoplastic", "vascular"],
  populations: ["people with pneumonia", "older adults", "people with heart, liver or kidney failure", "people with cancer", "people after cardiac, thoracic or upper abdominal surgery"],
  sports: [],
  urgency: "urgent",
  summary: "Fluid (effusion) or pus (empyema) between the lung and chest wall. Doctors find the cause and drain it when needed; physiotherapy restores lung expansion, movement and fitness.",
  keyFacts: [
    { label: "Key test", value: "Dull percussion makes an effusion much more likely; imaging confirms it [r1]" },
    { label: "Imaging", value: "Ultrasound was more sensitive than chest X-ray in ventilated adults in intensive care [r2]" },
    { label: "Infected effusion", value: "Needs antibiotics and usually drainage; antibiotics alone are not enough once complicated [r3]" },
    { label: "Pleural infection risk score", value: "RAPID (urea, age, pus, infection source, albumin) predicts 3-month mortality [r4]" },
    { label: "Physio priority", value: "Mobilise early, support breathing and cough, keep any chest drain safe" }
  ],
  overview: "A pleural effusion is an abnormal collection of fluid in the pleural space, the thin gap between the lung and the chest wall. Fluid may be a transudate (from pressure or protein imbalance, as in heart failure) or an exudate (from inflammation, infection or cancer), and fluid tests help tell them apart [r5].\n\nEmpyema is pus in the pleural space. It sits at the severe end of pleural infection, which most often follows pneumonia [r6,r3]. Physiotherapists meet these people on medical, surgical and intensive care wards, often with a chest drain in place. The fluid itself is treated medically; physiotherapy cannot remove it on demand, but it helps the lung re-expand and keeps the person moving.",

  epidemiology: {
    text: "In France, hospital admissions for pleural empyema rose from 7.15 per 100,000 inhabitants in 2013 to 7.75 in 2017; the mean age was 62 years, 72% were men and overall mortality was 17% [r7]. Mortality was higher in those with cancer or recent lung resection [r7]. After pleural infection, people used more health care and died more often over 5 years than matched controls, in a single-centre cohort [r8].",
    riskFactors: {
      intrinsic: ["Older age", "Cancer", "Other major illness (older age, comorbidity and cancer also predict death from empyema [r7])", "Heart, liver or kidney failure (transudative effusions)"],
      extrinsic: ["Pneumonia, especially if treatment is late or inadequate [r3]", "Recent lung resection [r7]", "Alcohol misuse (modifiable; also predicts death from empyema [r7])", "Chest trauma or thoracic, cardiac or upper abdominal surgery"]
    }
  },

  mechanism: {
    summary: "Fluid gathers when it enters the pleural space faster than it can be drained away. Pressure imbalance, leaky inflamed membranes, blocked lymphatic drainage or bleeding can each cause it; bacteria entering the fluid turn an effusion into pleural infection.",
    sequence: [
      "A cause such as pneumonia, heart failure or cancer disturbs pleural fluid balance.",
      "Fluid collects in the lowest part of the pleural space.",
      "The fluid compresses the lung base and raises the work of breathing.",
      "In pneumonia, inflamed leaky membranes first produce thin, free-flowing fluid [r3].",
      "If bacteria invade, fibrin forms and the fluid can split into pockets (fibrinopurulent stage) [r6,r3].",
      "Untreated, a thick fibrous peel can trap the lung (organising stage) [r6].",
      "Drainage and treatment of the cause allow the lung to re-expand."
    ],
    variants: [
      { name: "Transudative effusion", description: "Low-protein fluid from pressure or protein imbalance, typically heart, liver or kidney failure; often on both sides." },
      { name: "Exudative effusion", description: "Protein-rich fluid from infection, cancer, pulmonary embolism or inflammatory disease; separated from transudate with Light's criteria [r5]." },
      { name: "Parapneumonic effusion and empyema", description: "Effusion beside a pneumonia that may progress from simple to complicated to pus [r6,r3]." },
      { name: "Malignant pleural effusion", description: "Cancer in the pleura; often recurs, and may be managed with an indwelling catheter [r9]." },
      { name: "Haemothorax and chylothorax", description: "Blood or lymph in the pleural space, usually after trauma, surgery or cancer." }
    ]
  },

  anatomy: {
    text: "Two smooth membranes, the visceral pleura on the lung and the parietal pleura on the chest wall and diaphragm, slide on a thin film of fluid. Capillaries supply that fluid and lymphatics in the parietal pleura remove it. The costophrenic angles are the lowest recesses when upright, so free fluid collects there first.",
    structures: [
      { name: "Parietal pleura", role: "Lines the chest wall and diaphragm; pain-sensitive and the main route of lymphatic drainage." },
      { name: "Visceral pleura", role: "Covers the lung surface." },
      { name: "Pleural space", role: "Potential space that lets the lung follow the chest wall." },
      { name: "Lung bases", role: "First to be compressed by dependent fluid." },
      { name: "Diaphragm", role: "Main muscle of breathing; a large effusion flattens or depresses it." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Fluid occupies space the lung needs. The lung beneath collapses partly, and ventilation falls while some blood flow continues. A large collection can push the mediastinum away and lower the diaphragm, which makes each breath less efficient.\n\nIn pleural infection the pleura becomes inflamed and leaky. Bacterial invasion lowers fluid pH and glucose and raises lactate dehydrogenase (a pH below 7.20 and glucose below 60 mg/dL are typical of the fibrinopurulent stage), and fibrin septa create loculations that drain poorly [r3]. Later, fibroblasts lay down a peel that can restrict the lung [r6].",
    structures: [
      { name: "Lung tissue", effect: "Compressive atelectasis next to the fluid." },
      { name: "Pleura", effect: "Inflamed, painful; may thicken, loculate or form a peel [r6]." },
      { name: "Diaphragm", effect: "Loaded or pushed down, with reduced mechanical advantage." },
      { name: "Mediastinum and heart", effect: "A very large effusion can shift them and reduce venous return." }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Works at a disadvantage under the weight of fluid; pain can further limit its movement." },
      { name: "Intercostals and accessory muscles", effect: "Guard around pain and drain sites; accessory muscles work harder when breathless." },
      { name: "Cough muscles", effect: "Pain weakens the cough and secretions may collect." },
      { name: "Limb and trunk muscles", effect: "Lose strength with infection, poor appetite and bed rest." }
    ],
    cellular: [
      { phase: "Exudative", timing: "Early, first days of pleural inflammation", description: "Capillaries leak; free-flowing fluid collects [r3]." },
      { phase: "Fibrinopurulent", timing: "Days, if not controlled", description: "Bacteria and neutrophils accumulate; fibrin forms septa [r6,r3]." },
      { phase: "Organising", timing: "Weeks", description: "Fibroblasts form a fibrous pleural peel that limits expansion [r6]." },
      { phase: "Resolution", timing: "Weeks to months", description: "Infection clears, fluid is reabsorbed and residual thickening may remodel." }
    ],
    systems: [
      { system: "Respiratory", effect: "Breathlessness, restricted lung volumes and sometimes hypoxaemia." },
      { system: "Cardiovascular", effect: "Tachycardia; a very large collection may impair filling. The underlying cause may be cardiac." },
      { system: "Immune", effect: "Fever and systemic inflammation; pleural infection can progress to sepsis." },
      { system: "Metabolic", effect: "Protein loss and poor nutrition; low albumin marks higher risk in pleural infection [r4]." },
      { system: "Musculoskeletal and psychological", effect: "Deconditioning, stiff shoulder on the drain side and anxiety about moving." }
    ]
  },

  grading: {
    system: "RAPID score for adults with pleural infection (renal urea, age, fluid purulence, infection source, dietary albumin) [r4]",
    grades: [
      { grade: "Low risk (0–2)", description: "Lowest predicted mortality.", prognosis: "3-month mortality 2.3% in the validation cohort [r4]" },
      { grade: "Medium risk (3–4)", description: "Intermediate.", prognosis: "3-month mortality 9.2% [r4]" },
      { grade: "High risk (5–7)", description: "Highest; a reason for close review.", prognosis: "3-month mortality 29.3% [r4]" }
    ]
  },

  timeframes: {
    summary: "Depends on the cause. Infected collections usually need drainage and antibiotics over weeks; breathlessness often eases quickly after drainage, while fitness takes longer (clinical convention).",
    healing: [
      { phase: "Diagnosis and drainage", startDay: 0, endDay: 7, description: "Fluid sampling, antibiotics where infected, drain or catheter as needed." },
      { phase: "Re-expansion", startDay: 2, endDay: 21, description: "Lung re-expands; drain removed when output and imaging allow." },
      { phase: "Remodelling and reconditioning", startDay: 14, endDay: 90, description: "Pleural thickening settles and activity returns." }
    ],
    milestones: [
      { label: "Out of bed with drain", day: 1, note: "If observations are stable and the team agrees (clinical convention)" },
      { label: "Drain removal", day: 7, note: "Varies widely with cause and response" },
      { label: "Usual daily activities", day: 30 },
      { label: "Follow-up imaging and fitness review", day: 60 }
    ],
    returnToSport: "Return to exercise and physical work is graded over weeks once infection has settled, the drain site has healed and imaging is reviewed; contact sport and heavy lifting need medical clearance (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness, worse with exertion or lying on the unaffected side for some people", "Pleuritic chest pain or a dull heaviness", "Dry cough", "Fever, sweats and weight loss with infection or cancer", "A small effusion may cause no symptoms"],
    signs: ["Stony dull percussion at the base [r1]", "Reduced breath sounds and vocal fremitus over the fluid [r1]", "Reduced chest expansion on that side", "Raised respiratory rate and heart rate", "Fever that persists despite antibiotics suggests pleural infection"]
  },

  assessment: {
    subjective: [
      "Onset and progression of breathlessness, pain and fever",
      "Recent pneumonia, surgery or trauma; heart, liver, kidney or cancer history",
      "What eases or worsens breathing, preferred position and sleep",
      "Weight loss, night sweats, smoking and asbestos exposure",
      "Usual mobility and activity, home set-up and goals"
    ],
    observation: ["Respiratory rate, effort and SpO2 with oxygen device and flow", "Chest drain or catheter: site, tubing, bottle position, swing, bubbling and output", "Posture and guarding", "Fever, pallor, ankle oedema"],
    palpation: ["Reduced expansion on the affected side", "Reduced tactile vocal fremitus [r1]", "Trachea position (shift suggests a large collection or tension: urgent)", "Calf tenderness or swelling"],
    rangeOfMotion: ["Shoulder range on the side of the drain or incision", "Thoracic extension and side flexion, within pain limits"],
    strength: ["Sit-to-stand and bed transfer assistance", "Grip and quadriceps strength after a long admission", "Cough strength; peak cough flow where useful"],
    neuro: [],
    functional: ["Gait distance, aid and assistance", "Exertional SpO2, heart rate and Borg breathlessness", "30-second sit-to-stand", "Six-minute walk test once stable and drain-free"],
    specialTests: [
      { name: "Chest percussion", purpose: "Detect fluid at the bedside.", procedure: "Percuss down the back comparing sides.", positive: "Dull note over the lower zone. A systematic review found this the most useful sign to rule an effusion in.", lrPositive: "8.7 (95% CI 2.2–33.8)", refs: ["r1"] },
      { name: "Tactile vocal fremitus", purpose: "Help rule an effusion in or out.", procedure: "Place the ulnar borders of the hands on the chest while the person repeats a phrase.", positive: "Reduced vibration on the affected side; normal fremitus makes effusion less likely.", lrNegative: "0.21 (95% CI 0.12–0.37)", refs: ["r1"] },
      { name: "Bedside lung ultrasound (trained users)", purpose: "Confirm fluid, see septations and track change.", procedure: "Scan the posterolateral lower zones above the diaphragm.", positive: "Fluid between the pleural layers; septations suggest complicated effusion [r3].", sensitivity: "91% in ventilated adults in intensive care", specificity: "92%", refs: ["r2"] }
    ],
    clinicalRules: [
      { name: "Light's criteria", description: "Laboratory rule on pleural fluid and blood; when all criteria are absent an exudate is much less likely [r5]." },
      { name: "RAPID score", description: "Baseline mortality risk in pleural infection [r4]." }
    ],
    outcomeMeasures: [
      { name: "Borg CR10 breathlessness", use: "Dose activity and track response to drainage." },
      { name: "ICU Mobility Scale", use: "Highest level of mobility in critical care." },
      { name: "30-second sit-to-stand", use: "Lower limb function during admission." },
      { name: "Six-minute walk test", use: "Exercise capacity at recovery." }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "First test in most people.", findings: "Blunted costophrenic angle, meniscus or a white lower zone; less sensitive than ultrasound in ventilated patients [r2]." },
      { modality: "Thoracic ultrasound", indication: "Confirms fluid and guides needle or drain placement. For pleural disease management see the British Thoracic Society guideline [r10] and local protocol.", findings: "Echo-free or septated, loculated fluid [r3]." },
      { modality: "CT chest", indication: "Unclear cause, suspected cancer, loculation or before surgery.", findings: "Pleural thickening, split-pleura appearance, underlying lung disease." },
      { modality: "Pleural fluid analysis", indication: "Diagnostic aspiration by the medical team.", findings: "pH, glucose, protein, LDH, microbiology and cytology [r5,r3]." }
    ]
  },

  differentials: [
    { name: "Pneumonia with consolidation", id: "pneumonia", distinguishing: "Bronchial breathing and crackles rather than stony dullness; the two often coexist." },
    { name: "Atelectasis or lobar collapse", id: "atelectasis", distinguishing: "Volume loss pulls structures towards the dull side; ultrasound shows collapsed lung without much fluid." },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Resonant, not dull, with absent breath sounds." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Often bilateral effusions with orthopnoea, peripheral oedema and raised jugular venous pressure." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden pleuritic pain and breathlessness with clot risk factors; any effusion is usually small." },
    { name: "Raised hemidiaphragm or pleural thickening", distinguishing: "Looks similar on a plain film; ultrasound or CT separates them." }
  ],

  redFlags: [
    "Sudden or severe breathlessness, tracheal shift, low blood pressure or collapse: possible tension pneumothorax or massive collection; call a medical emergency.",
    "Possible sepsis (fast breathing or heart rate, low blood pressure, new confusion, mottled or clammy skin, little urine, high or low temperature): stop, and escalate at once through the local sepsis pathway.",
    "Persistent cough, chest tightness, breathlessness, frothy sputum or desaturation during or soon after fluid drainage: possible re-expansion pulmonary oedema, rare but with a high reported death rate [r5,r11]; call for urgent medical help.",
    "Coughing up large amounts of pleural-like fluid or a new large air leak with empyema or after lung surgery: possible bronchopleural fistula; no positive pressure, sit up or lie on the affected side and call for help (clinical convention).",
    "Frank blood draining rapidly, or a sudden large rise in bloody output: possible haemorrhage; call for urgent medical help.",
    "Persisting fever, rising inflammatory markers or new confusion despite treatment: possible undrained infection or sepsis; urgent medical review.",
    "Drain fallen out or disconnected: cover the site or reconnect per local protocol, stay with the person and call for help.",
    "Unexplained effusion with weight loss or haemoptysis: needs investigation for cancer or tuberculosis."
  ],

  management: {
    principles: "Find and treat the cause, drain when the fluid is infected or causing symptoms, and prevent the harm of immobility. The medical team decides on aspiration, drains and medicines. Physiotherapy supports lung re-expansion, secretion clearance where needed, shoulder movement and early, graded activity.",
    medical: [
      { name: "Diagnostic aspiration under image guidance", description: "Identifies transudate, exudate and infection [r5]. Pneumothorax occurred after 6% of thoracenteses in a systematic review, so watch for new breathlessness or pain afterwards [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Antibiotics and tube drainage for pleural infection", description: "A complicated parapneumonic effusion or empyema is not cured by antibiotics alone and needs drainage or surgery [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Intrapleural t-PA plus DNase", description: "In a trial of 210 adults with pleural infection the combination improved drainage, with fewer surgical referrals (4% v 16% with placebo) and shorter stay; either drug alone did not help [r12]. A small trial found saline lavage alone gave longer drainage than enzyme therapy [r13]. Bleeding risk needs medical review.", evidence: "moderate", recommendation: "consider", refs: ["r12", "r13"] },
      { name: "Intrapleural streptokinase", description: "A trial of 454 patients found no reduction in death, surgery or length of stay [r14].", evidence: "moderate", recommendation: "not-recommended", refs: ["r14"] },
      { name: "Thoracic surgery", description: "Video-assisted thoracoscopy or decortication when drainage fails (clinical convention). Physiotherapy follows post-thoracic surgery precautions.", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Indwelling pleural catheter for malignant effusion", description: "Allows drainage at home. In the Australasian AMPLE-2 trial, daily and symptom-guided drainage gave similar breathlessness scores; daily drainage led to more spontaneous pleurodesis [r9].", evidence: "moderate", recommendation: "consider", refs: ["r9"] }
    ],
    physio: [
      { name: "Early mobilisation and positioning", description: "Sit out and walk with the drain managed safely; upright positions ease breathing. In a drainage trial, mobilisation with incentive spirometry and airway clearance, without therapeutic positive pressure, did not by itself appear to shorten drainage compared with usual care [r15]; the case for mobilising rests on preventing deconditioning (clinical convention).", evidence: "limited", recommendation: "recommended", refs: ["r15"] },
      { name: "Breathing exercises, incentive spirometry and mobility programme", description: "A single-centre trial of 104 inpatients added deep breathing, mobilisation and incentive spirometry to standard care and reported better spirometry and radiographs and a shorter stay (26.7 v 38.6 days) [r16]. Stays were long, so results may not transfer.", evidence: "limited", recommendation: "consider", refs: ["r16"] },
      { name: "Positive airway pressure with a chest drain in place", description: "In 156 inpatients with a drained pleural collection, adding 15 cmH2O to incentive spirometry, airway clearance and mobilisation shortened drainage and stay and lowered pneumonia rates [r15]. This is one trial. Use only with medical agreement; an undrained pneumothorax is a contraindication, and an air leak or suspected bronchopleural fistula needs a specific medical decision (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r15"] },
      { name: "Airway clearance", description: "Only when there are retained secretions; support the drain site and painful chest during cough (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Activity support for malignant effusion", description: "People with malignant effusion and an indwelling catheter were mostly sedentary, and activity patterns correlated with quality of life [r17]. Set realistic, person-centred activity goals.", evidence: "very-limited", recommendation: "consider", refs: ["r17"] },
      { name: "Manual percussion or vibration to shift fluid", description: "These techniques target airway secretions, not pleural fluid; do not use them to treat an effusion, and avoid near drains (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "The fluid is outside the lung; coughing it up is not possible, so drainage and treating the cause matter.",
      "Moving with a drain is safe and encouraged once the team agrees: keep the bottle upright and below your chest.",
      "Take planned pain relief before exercise so you can breathe deeply and cough.",
      "Seek urgent help for new breathlessness, chest pain, fever or redness and discharge at a drain site."
    ]
  },

  rehab: {
    overview: "Progression follows medical stability, drain status, symptoms and function, not days. Dosages below are clinical conventions; adjust for frailty, cancer, surgery and the underlying heart, liver or kidney disease.",
    stages: [
      {
        name: "Acute: drain in or diagnosis under way",
        timeframe: "Days 0–7",
        goals: ["Keep the unaffected and compressed lung expanding", "Sit out of bed and walk safely", "Protect shoulder movement"],
        precautions: ["Keep the drain bottle upright and below the insertion site; do not clamp or disconnect (clinical convention; follow local policy)", "Check the order for suction before walking away from the wall unit"],
        exercises: [
          { name: "Deep breathing with 3-second hold", dosage: "5 breaths, hourly while awake", cues: "Breathe in slowly and widen the lower ribs", figure: { pose: "ex-deep-breathing" } },
          { name: "Supported cough or huff", dosage: "2–3 efforts after each breathing set", cues: "Hold a pillow against the sore side", figure: { pose: "ex-splint-cough" } },
          { name: "Sit out and walk", dosage: "Sit out 2–3 times a day; short walks 2–3 times a day", cues: "Manage drain and lines first", figure: { pose: "frame-walk-r" } },
          { name: "Assisted shoulder flexion", dosage: "10 reps, 3 times a day", cues: "Within comfort on the drain side", figure: { pose: "ex-shoulder-flexion" } }
        ],
        progressionCriteria: ["Observations stable and oxygen need not rising", "Transfers and short walk tolerated with acceptable pain"]
      },
      {
        name: "Early recovery: re-expansion",
        timeframe: "Weeks 1–3",
        goals: ["Restore independent mobility", "Full shoulder and trunk range"],
        precautions: ["Check the drain site has sealed and follow wound advice after removal"],
        exercises: [
          { name: "Progressive walking", dosage: "5–15 minutes, 2–3 times a day at Borg 3–4", figure: { pose: "walk-heel-strike" } },
          { name: "Sit-to-stand", dosage: "2 × 8–10, daily", figure: { pose: "ex-sit-to-stand" } },
          { name: "Thoracic extension and side reach", dosage: "10 reps each side, twice a day", figure: { pose: "ex-thoracic-extension" } },
          { name: "Deep breathing or incentive spirometry", dosage: "10 slow breaths, 3–4 times a day if still restricted", figure: { pose: "ex-deep-breathing" } }
        ],
        progressionCriteria: ["Independent mobility at or near usual level", "No fever and breathlessness settling"]
      },
      {
        name: "Reconditioning and return to life",
        timeframe: "Weeks 3–12",
        goals: ["Rebuild fitness and strength", "Return to work, exercise and roles"],
        precautions: ["Review new or returning breathlessness, pain or fever before progressing"],
        exercises: [
          { name: "Walking or cycling", dosage: "20–30 minutes, 3–5 days a week at Borg 3–5", figure: { pose: "ex-static-cycle" } },
          { name: "Lower limb strength", dosage: "2–3 × 8–12, twice a week", figure: { pose: "ex-squat" } },
          { name: "Upper limb rows", dosage: "2–3 × 10–12, twice a week", figure: { pose: "ex-row" } },
          { name: "Stair or step training", dosage: "1–3 sets of 1–2 minutes, 3 times a week", figure: { pose: "ex-step-up" } }
        ],
        progressionCriteria: ["Walk distance and strength near pre-illness level", "Has a self-managed activity plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Infection resolved and medical follow-up complete", "Drain or incision site healed", "Symptoms and heart rate recover normally after exercise", "Medical clearance for contact sport, heavy lifting, diving or flying after complicated disease"],
    tests: ["Six-minute walk test", "30-second sit-to-stand"]
  },
  prognosis: "Outcome depends mainly on the cause. Many effusions settle once the cause is treated. Empyema carries a real risk of death (17% mortality in French national hospital data, higher with cancer) [r7], and pleural infection is associated with greater health-care use and mortality over the following 5 years [r8]. Malignant effusion indicates advanced cancer, so goals centre on breathlessness, time at home and quality of life.",
  prevention: ["Early treatment of pneumonia [r3]", "Vaccination according to national schedules", "Reducing harmful alcohol use", "Early mobility and lung expansion after surgery and during admission"],
  clinicalPearls: [
    "A patient with pneumonia whose fever will not settle may have an infected effusion: tell the team.",
    "Before moving, know whether the drain is on suction, swinging or bubbling; a change is information.",
    "Stony dull at one base plus quiet breath sounds is fluid until imaging says otherwise [r1].",
    "After a tap or drain, new breathlessness or pain means stop and check for pneumothorax [r5].",
    "Shoulder stiffness on the drain side is easy to prevent and slow to fix."
  ],
  related: ["pneumonia", "pneumothorax", "atelectasis", "acute-pulmonary-oedema", "lung-cancer-thoracic-surgery", "tuberculosis"],

  safety: {
    beforeTreatment: [
      "Observations and trend, oxygen device and prescribed SpO2 target (usually 92–96%, or 88–92% with a risk of hypercapnia) [r18]",
      "Latest imaging and plan: size of collection, any pneumothorax, weight-bearing and activity orders",
      "Chest drain or catheter: insertion site, connections, swing, bubbling, output volume and colour, suction order",
      "Platelet count, anticoagulation, recent intrapleural enzymes and pain control",
      "Cause of the effusion (heart, kidney, cancer with bone metastases, infection control needs)"
    ],
    stopCriteria: [
      "New or sudden breathlessness, persistent cough, chest pain, or SpO2 below the prescribed target that does not recover with rest: stop and call the nurse or medical emergency team (clinical convention; follow local policy)",
      "Sudden large or bloody drain output, or new continuous bubbling: stop, sit the person and call for help (clinical convention; follow local policy)",
      "Drain dislodged or disconnected: follow the local emergency protocol immediately",
      "Dizziness, fainting, new arrhythmia or a marked fall in blood pressure: stop, make the person safe (recline if breathing allows) and call for help (clinical convention; follow local policy)",
      "Signs of sepsis or new confusion: stop and escalate (clinical convention; follow local policy)"
    ],
    precautions: [
      "Never lift the drain bottle above the chest; do not clamp a drain, especially a bubbling one, and do not strip the tubing (clinical convention; follow local policy)",
      "The medical team may clamp a drain to slow a large drainage: do not alter it, but if the person becomes breathless or has chest pain, open the clamp and call for help (clinical convention; follow local policy)",
      "Drain out: cover the site. Tubing disconnected: reconnect to a sterile water-seal system. Then call for help and follow the local protocol (clinical convention)",
      "Defer exercise while septic or haemodynamically unstable (clinical convention)",
      "Positive pressure is contraindicated with an undrained pneumothorax and needs medical agreement with any drain or air leak (clinical convention)",
      "No manual techniques over the drain site, recent wounds or suspected rib metastases",
      "Use infection precautions until tuberculosis or other transmissible causes are excluded"
    ]
  },

  references: [
    { id: "r1", citation: "Wong CL, Holroyd-Leduc J, Straus SE. Does this patient have a pleural effusion? JAMA. 2009;301(3):309-17.", pmid: "19155458", doi: "10.1001/jama.2008.937", type: "systematic-review", year: 2009 },
    { id: "r2", citation: "Hansell L, Milross M, Delaney A, et al. Lung ultrasound has greater accuracy than conventional respiratory assessment tools for the diagnosis of pleural effusion, lung consolidation and collapse: a systematic review. J Physiother. 2021;67(1):41-48.", pmid: "33353830", doi: "10.1016/j.jphys.2020.12.002", type: "meta-analysis", year: 2021 },
    { id: "r3", citation: "Sorino C, Mondoni M, Lococo F, et al. Optimizing the management of complicated pleural effusion: from intrapleural agents to surgery. Respir Med. 2022;191:106706.", pmid: "34896966", doi: "10.1016/j.rmed.2021.106706", type: "narrative-review", year: 2022 },
    { id: "r4", citation: "Corcoran JP, Psallidas I, Gerry S, et al. Prospective validation of the RAPID clinical risk prediction score in adult patients with pleural infection: the PILOT study. Eur Respir J. 2020;56(5).", pmid: "32675200", doi: "10.1183/13993003.00130-2020", type: "cohort", year: 2020 },
    { id: "r5", citation: "Wilcox ME, Chong CA, Stanbrook MB, et al. Does this patient have an exudative pleural effusion? The Rational Clinical Examination systematic review. JAMA. 2014;311(23):2422-31.", pmid: "24938565", doi: "10.1001/jama.2014.5552", type: "systematic-review", year: 2014 },
    { id: "r6", citation: "McCauley L, Dean N. Pneumonia and empyema: causal, casual or unknown. J Thorac Dis. 2015;7(6):992-8.", pmid: "26150912", doi: "10.3978/j.issn.2072-1439.2015.04.36", type: "narrative-review", year: 2015 },
    { id: "r7", citation: "Bobbio A, Bouam S, Frenkiel J, et al. Epidemiology and prognostic factors of pleural empyema. Thorax. 2021;76(11):1117-1123.", pmid: "33785584", doi: "10.1136/thoraxjnl-2020-215267", type: "cohort", year: 2021 },
    { id: "r8", citation: "Lehtomäki AI, Nevalainen RM, Toikkanen VJ, et al. Pleural infection: an indicator of morbidity and increased burden on health care. Interact Cardiovasc Thorac Surg. 2020;31(4):513-518.", pmid: "32901260", doi: "10.1093/icvts/ivaa147", type: "cohort", year: 2020 },
    { id: "r9", citation: "Muruganandan S, Azzopardi M, Fitzgerald DB, et al. Aggressive versus symptom-guided drainage of malignant pleural effusion via indwelling pleural catheters (AMPLE-2): an open-label randomised trial. Lancet Respir Med. 2018;6(9):671-680.", pmid: "30037711", doi: "10.1016/S2213-2600(18)30288-1", type: "rct", year: 2018 },
    { id: "r10", citation: "Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42.", pmid: "37433578", doi: "10.1136/thorax-2022-219784", type: "clinical-practice-guideline", year: 2023 },
    { id: "r11", citation: "Sunderland N, Maweni R, Akunuri S, et al. Re-expansion pulmonary oedema: a novel emergency therapeutic option. BMJ Case Rep. 2016;2016.", pmid: "27122103", doi: "10.1136/bcr-2016-215076", type: "other", year: 2016 },
    { id: "r12", citation: "Rahman NM, Maskell NA, West A, et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection. N Engl J Med. 2011;365(6):518-26.", pmid: "21830966", doi: "10.1056/NEJMoa1012740", type: "rct", year: 2011 },
    { id: "r13", citation: "Porcel JM, Ferreiro L, Acosta C, et al. Saline lavage alone prolongs drainage compared with intrapleural enzyme therapy in pleural infection: the SCOPE randomised controlled trial. Eur Respir J. 2026;67(6).", pmid: "41713953", doi: "10.1183/13993003.01715-2025", type: "rct", year: 2026 },
    { id: "r14", citation: "Maskell NA, Davies CW, Nunn AJ, et al. U.K. controlled trial of intrapleural streptokinase for pleural infection. N Engl J Med. 2005;352(9):865-74.", pmid: "15745977", doi: "10.1056/NEJMoa042473", type: "rct", year: 2005 },
    { id: "r15", citation: "Dos Santos EDC, da Silva JS, de Assis Filho MTT, et al. Adding positive airway pressure to mobilisation and respiratory techniques hastens pleural drainage: a randomised trial. J Physiother. 2020;66(1):19-26.", pmid: "31843426", doi: "10.1016/j.jphys.2019.11.006", type: "rct", year: 2020 },
    { id: "r16", citation: "Valenza-Demet G, Valenza MC, Cabrera-Martos I, et al. The effects of a physiotherapy programme on patients with a pleural effusion: a randomized controlled trial. Clin Rehabil. 2014;28(11):1087-95.", pmid: "24733648", doi: "10.1177/0269215514530579", type: "rct", year: 2014 },
    { id: "r17", citation: "Peddle-McIntyre CJ, Muruganandan S, McVeigh J, et al. Device assessed activity behaviours in patients with indwelling pleural catheter: a sub-study of the Australasian Malignant PLeural Effusion (AMPLE)-2 randomized trial. Respirology. 2023;28(6):561-570.", pmid: "36642702", doi: "10.1111/resp.14451", type: "cohort", year: 2023 },
    { id: "r18", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand position statement on acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 }
  ],

  animation: {
    title: "How fluid collects around the lung",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-semi" },
          { t: 2, pose: "bed-semi" },
          { t: 3.6, pose: "bed-edge" },
          { t: 5.4, pose: "tripod-sit" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [1.2, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Someone recovering from pneumonia stays feverish and tired." },
          { t: 2, text: "Breathing gets harder and one side hurts on a deep breath." },
          { t: 4, text: "They sit forward, breathing faster than before." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the space around the lung." }] },
      {
        type: "closeup", label: "Pleural space", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "label", target: "rightPleuralSpace", text: "Pleural space" },
          { t: 1.4, do: "consolidate", target: "rightLowerLobe", amount: 0.4, dur: 1.2 },
          { t: 2.8, do: "effuse", target: "rightPleuralSpace", amount: 0.7, dur: 2 },
          { t: 4.4, do: "collapse", target: "rightLowerLobe", amount: 0.55, dur: 1.6 },
          { t: 5.6, do: "label", target: "rightLowerLobe", text: "Compressed lung" },
          { t: 6.5, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 6.6, do: "label", target: "diaphragm", text: "Loaded diaphragm" },
          { t: 8, do: "camera", at: "rightCostophrenicAngle", zoom: 1.5, dur: 1 }
        ],
        captions: [
          { t: 0, text: "A thin film normally lets the lung glide on the chest wall." },
          { t: 1.4, text: "Pneumonia inflames the pleura next to it." },
          { t: 3, text: "Fluid collects at the lowest point of the pleural space." },
          { t: 5, text: "The lung base is squashed and takes in less air." },
          { t: 8, text: "If bacteria grow in the fluid, it usually needs draining." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 9, tissue: "alveolus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "infection" }, { t: 3, stage: "exudate" },
          { t: 4.5, stage: "collapse" }, { t: 6, stage: "recruitment" }, { t: 7.5, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Open air sacs exchange oxygen and carbon dioxide." },
          { t: 1.5, text: "Infection in the lung can spread inflammation to the pleura." },
          { t: 4.5, text: "Pressure from outside collapses nearby air sacs." },
          { t: 6, text: "After drainage, deep breaths and movement help sacs re-open." },
          { t: 7.5, text: "Recovery continues for weeks as the pleura settles." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C10" }
};
