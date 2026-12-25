export default {
  id: "asthma",
  name: "Asthma",
  shortName: "Asthma",
  aka: ["asthma", "bronchial asthma", "asthma attack", "asthma flare-up", "exercise-induced bronchoconstriction", "exercise-induced asthma", "reactive airways"],
  region: "lungs",
  tissues: ["airway", "lung", "immune"],
  onset: "acute-or-gradual",
  mechanismType: ["environmental", "genetic"],
  populations: ["children and adolescents", "adults of any age", "people with atopy", "athletes, especially endurance and winter sports", "people exposed to occupational sensitisers"],
  sports: ["running", "swimming", "cross-country skiing", "cycling", "football"],
  urgency: "routine",
  summary: "A long-term airway disease with wheeze, breathlessness, chest tightness and cough that vary over time. Most people can exercise fully once it is controlled.",
  keyFacts: [
    { label: "Course", value: "Variable, long-term; flare-ups can be severe or fatal even in mild disease" },
    { label: "Key test", value: "History plus evidence of variable expiratory airflow limitation" },
    { label: "Core treatment", value: "Inhaled corticosteroid-containing therapy, not reliever inhaler alone (adults and adolescents)" },
    { label: "Exercise", value: "Physical training is well tolerated in stable asthma and improves fitness" },
    { label: "Prevalence", value: "About 260 million people worldwide with asthma (2021 estimate)" },
    { label: "Emergency", value: "Cannot speak in sentences, silent chest, drowsiness or confusion: call an ambulance" }
  ],
  overview: "Asthma is a heterogeneous disease defined by respiratory symptoms (wheeze, shortness of breath, chest tightness and cough) that vary over time and in intensity, together with variable expiratory airflow limitation [r1]. Airway inflammation and hyperresponsiveness are usual, but neither is enough on its own to make the diagnosis [r1].\n\nAn estimated 260 million people had asthma worldwide in 2021 [r2]. Good control depends on correct medicines and inhaler technique, a written action plan and treatment of modifiable risk factors [r1]. People with apparently mild asthma can still have severe or life-threatening exacerbations [r1].\n\nPhysiotherapists help people exercise with confidence, teach breathing retraining where symptoms suggest it, support airway clearance and mobility on the ward when needed, and recognise when symptoms are not from asthma at all. Physical training is well tolerated in stable asthma [r3].",

  epidemiology: {
    text: "A Global Burden of Disease analysis estimated 260 million people with asthma in 2021; age-standardised prevalence fell by 40% between 1990 and 2021 while the number of people affected rose again after 2005 [r2]. About 30% of the global asthma disability burden was attributed to modifiable risk factors, the largest being high body mass index, then occupational sensitisers [r2].",
    riskFactors: {
      intrinsic: [
        "Atopy, eczema and allergic rhinitis, which make asthma more likely in young children with wheeze [r1]",
        "Family history of asthma or allergy (clinical convention)",
        "High body mass index (modifiable) [r2]",
        "Airway hyperresponsiveness (clinical convention)"
      ],
      extrinsic: [
        "Occupational sensitisers and irritants (modifiable) [r2]",
        "Tobacco smoke and air pollution (modifiable) [r1,r2]",
        "Viral respiratory infections, which can trigger severe exacerbations [r1]",
        "Allergens, cold dry air and exercise as triggers [r5]"
      ]
    }
  },

  mechanism: {
    summary: "Asthma attacks come from airways that are inflamed and over-reactive. A trigger (virus, allergen, irritant, cold air or exercise) makes the airway muscle tighten, the lining swell and mucus increase. The narrowing is mainly felt on breathing out and usually reverses with treatment (clinical convention).",
    sequence: [
      "Airways carry ongoing inflammation and are more reactive than usual.",
      "A trigger such as a virus, allergen, smoke or vigorous exercise in dry air reaches the airway.",
      "Airway smooth muscle constricts and the lining swells.",
      "Mucus production rises and can plug smaller airways.",
      "Air is harder to breathe out and becomes trapped, raising the work of breathing.",
      "Wheeze, cough, chest tightness and breathlessness appear, over minutes with exercise or over days with a viral flare-up."
    ],
    variants: [
      { name: "Allergic asthma", description: "Often begins in childhood with atopy; phenotype labels do not map neatly to mechanisms [r1]." },
      { name: "Exercise-induced bronchoconstriction", description: "Acute airway narrowing caused by exercise; common in people with asthma and also seen without known asthma [r5]." },
      { name: "Severe asthma", description: "Uncontrolled despite optimised high-dose combination therapy, or needing it to stay controlled. It must be separated from difficult-to-treat asthma due to technique, adherence or comorbidities [r1]." },
      { name: "Asthma with COPD", description: "Features of both; needs inhaled corticosteroid-containing treatment (clinical convention) and careful assessment." }
    ]
  },

  anatomy: {
    text: "The bronchi branch into bronchioles whose walls contain smooth muscle, mucus glands and a ciliated lining. Muscle tone sets airway calibre. Cilia move mucus towards the throat. The diaphragm and intercostals drive inspiration; quiet expiration is passive, but abdominal muscles help when airways are narrowed.",
    structures: [
      { name: "Airway smooth muscle", role: "Controls airway calibre." },
      { name: "Airway lining and mucus glands", role: "Barrier and mucus production." },
      { name: "Cilia", role: "Move mucus out of the airways." },
      { name: "Alveoli", role: "Gas exchange." },
      { name: "Diaphragm and accessory muscles", role: "Move air, working harder during an attack." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Airway inflammation and hyperresponsiveness are usual features of asthma [r1]. During a flare-up smooth muscle constricts, the wall swells and mucus thickens, so airflow limitation worsens, most on expiration. This limitation is variable, although in some people it later becomes persistent [r1], which may reflect airway remodelling with thicker muscle and wall.\n\nWith exercise, rapid breathing of dry or cold air is thought to dry and cool the airway lining and trigger mediator release, leading to narrowing during or just after effort (clinical convention).",
    structures: [
      { name: "Bronchi and bronchioles", effect: "Narrowed by muscle spasm, oedema and mucus." },
      { name: "Alveolar units", effect: "Uneven ventilation and air trapping; low oxygen in severe attacks." },
      { name: "Diaphragm", effect: "Works from a flatter position when the chest hyperinflates." }
    ],
    muscles: [
      { name: "Accessory inspiratory muscles", effect: "Recruited in attacks, causing neck and shoulder effort." },
      { name: "Abdominal muscles", effect: "Active expiration and cough, sometimes with soreness afterwards." },
      { name: "Limb muscles", effect: "Deconditioning if activity is avoided." }
    ],
    cellular: [
      { phase: "Trigger", timing: "Seconds to hours", description: "Allergen, virus, irritant or drying of the airway activates cells in the airway wall." },
      { phase: "Early constriction", timing: "Minutes", description: "Mediators cause smooth muscle contraction and leak." },
      { phase: "Inflammatory phase", timing: "Hours to days", description: "Inflammatory cells, often eosinophils, add swelling and mucus." },
      { phase: "Remodelling", timing: "Months to years", description: "Repeated inflammation can thicken the wall and reduce reversibility." }
    ],
    systems: [
      { system: "Immune", effect: "Type 2 inflammation in many, linked with allergy [r1]." },
      { system: "Nervous", effect: "Anxiety and altered breathing patterns can amplify symptoms." },
      { system: "Musculoskeletal", effect: "Neck, shoulder and chest wall overuse; bone and muscle effects with repeated oral corticosteroids (clinical convention)." },
      { system: "Psychological", effect: "Fear of attacks can lead to activity avoidance." }
    ]
  },

  grading: {
    system: "GINA assessment: symptom control plus risk of exacerbations; severity is judged by the treatment needed",
    grades: [
      { grade: "Well controlled", description: "Few daytime symptoms or reliever uses, no night waking and no activity limitation over the past 4 weeks (standard GINA control questions) [r1]." },
      { grade: "Partly controlled or uncontrolled", description: "More of those features are present; check technique, adherence, triggers and diagnosis [r1]." },
      { grade: "Severe asthma", description: "Uncontrolled despite optimised high-dose inhaled corticosteroid plus long-acting bronchodilator, or requiring it to stay controlled [r1]." }
    ]
  },

  timeframes: {
    summary: "Asthma is long-term. The phases below describe recovery from a flare-up and a training block; timings are typical clinical ranges.",
    healing: [
      { phase: "Acute flare-up", startDay: 0, endDay: 3, description: "Bronchodilators, corticosteroids and monitoring." },
      { phase: "Settling airway inflammation", startDay: 2, endDay: 28, description: "Symptoms and reactivity settle; return to activity gradually." },
      { phase: "Training adaptation", startDay: 14, endDay: 84, description: "Fitness builds over weeks of regular exercise; trials in the Cochrane review used at least 4 weeks [r3]." }
    ],
    milestones: [
      { label: "Action plan and inhaler technique checked", day: 1 },
      { label: "Gentle activity resumed", day: 5, note: "When symptoms allow" },
      { label: "Full exercise with pre-exercise plan", day: 28 }
    ],
    returnToSport: "Return when symptoms are controlled and the person has a pre-exercise plan; usually days to a few weeks after a flare-up (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Wheeze", "Breathlessness", "Chest tightness", "Cough, often worse at night or early morning", "Symptoms with exercise, laughter, cold air or infections"],
    signs: ["Expiratory wheeze (the chest can sound normal between episodes [r1])", "Prolonged expiration", "Accessory muscle use and raised respiratory rate in attacks", "Silent chest in life-threatening attacks"]
  },

  assessment: {
    subjective: [
      "Symptom pattern over time, triggers, and night waking",
      "The four control questions for the past 4 weeks [r1]",
      "Previous severe attacks, emergency visits, intensive care or oral corticosteroid courses",
      "Inhalers used, adherence, spacer and the written action plan",
      "Exercise symptoms: onset during or after effort, inspiratory noise or throat tightness (think laryngeal obstruction)",
      "Smoking, vaping, work exposures, rhinitis and reflux",
      "Risk factors for asthma death: previous intubation or ventilation, hospital or emergency visit in the past year, poor or no inhaled corticosteroid use, short-acting reliever overuse, current or recent oral corticosteroids, food allergy, psychiatric or psychosocial problems [r1]"
    ],
    observation: ["Respiratory rate, speech length, posture and colour", "Upper-chest or mouth breathing pattern", "Inhaler technique demonstration"],
    palpation: ["Lower rib and abdominal movement", "Neck and accessory muscle tension"],
    rangeOfMotion: ["Thoracic mobility and shoulder movement if stiffness limits breathing"],
    strength: ["General limb strength in deconditioned or steroid-exposed people", "Inspiratory muscle pressure if weakness is suspected [r7]"],
    neuro: [],
    functional: ["Six-minute or shuttle walk test, or a sport-specific test, with peak flow before and after when exercise symptoms are reported", "Stair or running tolerance"],
    specialTests: [
      { name: "Spirometry with bronchodilator reversibility", purpose: "Show variable airflow limitation", procedure: "Spirometry before and after a bronchodilator by trained staff.", positive: "A significant improvement supports asthma; a normal test does not exclude it and other tests may be needed [r1].", refs: ["r1"] },
      { name: "Peak expiratory flow monitoring", purpose: "Show variability and guide the action plan", procedure: "Best of three blows, recorded at set times over weeks.", positive: "Excessive variability supports asthma [r1].", refs: ["r1"] },
      { name: "Bronchial provocation or exercise challenge", purpose: "Show hyperresponsiveness or exercise-induced narrowing", procedure: "Specialist lab test with serial spirometry and rescue medication available.", positive: "Fall in FEV1 beyond the laboratory threshold [r1,r5].", refs: ["r1", "r5"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Asthma Control Test or Asthma Control Questionnaire", use: "Symptom control [r1]" },
      { name: "Asthma Quality of Life Questionnaire", use: "Health-related quality of life [r4]" },
      { name: "Nijmegen Questionnaire", use: "Screen for hyperventilation-type symptoms [r4]" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Atypical features, suspected infection or pneumothorax; not routine", findings: "Usually normal or hyperinflated." },
      { modality: "Allergy tests, exhaled nitric oxide and blood eosinophils", indication: "Phenotype and treatment choice; nitric oxide alone does not diagnose asthma [r1]", findings: "Raised values suggest type 2 inflammation." }
    ]
  },

  differentials: [
    { name: "Inducible laryngeal obstruction", id: "inducible-laryngeal-obstruction", distinguishing: "Throat tightness and inspiratory stridor at peak exercise that settles quickly, with little effect from reliever; an alternative to consider when exertional symptoms are unexplained [r1]." },
    { name: "Breathing pattern disorder", id: "breathing-pattern-disorder", distinguishing: "Air hunger, sighing, tingling and symptoms at rest with normal spirometry; can coexist." },
    { name: "COPD", id: "copd", distinguishing: "Persistent obstruction, usually with smoking or other exposure history." },
    { name: "Heart failure or heart disease", id: "heart-failure", distinguishing: "Orthopnoea, oedema or exertional chest pain." },
    { name: "Bronchiectasis", id: "bronchiectasis", distinguishing: "Daily productive cough and recurrent infections." },
    { name: "Deconditioning or obesity", distinguishing: "Exertional breathlessness without variable airflow limitation; consider before attributing symptoms to exercise-induced bronchoconstriction [r1]." }
  ],
  redFlags: [
    "Drowsiness, confusion or a silent chest [r1], or blue lips, exhaustion or inability to speak a full sentence (clinical convention): call an ambulance or activate the rapid response team, sit the person up and give reliever through a spacer per the action plan while waiting.",
    "Reliever not working or needed again within a few hours: seek urgent medical care (clinical convention; follow the action plan).",
    "Sudden pleuritic pain with breathlessness: consider pneumothorax and arrange emergency assessment.",
    "Stridor, lip or tongue swelling, hoarse voice, collapse or sudden wheeze after a possible allergen: treat as anaphylaxis. Give intramuscular adrenaline first (outer thigh), call an ambulance, then give reliever; lie the person flat, or sit them up if breathing is difficult [r11].",
    "Haemoptysis, weight loss or fevers: refer for medical review."
  ],

  management: {
    principles: "Assess, adjust and review: confirm the diagnosis, control symptoms, reduce exacerbation risk and treat modifiable risk factors [r1]. Every adult and adolescent should have inhaled corticosteroid-containing treatment rather than a short-acting reliever alone [r1]. Exercise is encouraged, not restricted. The GINA report is updated every year, so check the current version and local guidance.",
    medical: [
      { name: "Inhaled corticosteroid-containing therapy", description: "Preferred GINA track uses low-dose ICS-formoterol as reliever, with daily maintenance at higher steps [r1]. Physiotherapists should know which inhaler is the reliever.", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Short-acting reliever alone", description: "Not advised for adults or adolescents because of the risks of overuse and no anti-inflammatory effect [r1].", evidence: "strong", recommendation: "not-recommended", refs: ["r1"] },
      { name: "Written asthma action plan and inhaler training", description: "Personalised plan and repeated technique checks [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Pre-exercise medication for exercise-induced bronchoconstriction", description: "A short-acting bronchodilator before exercise is a strong recommendation for exercise-induced bronchoconstriction [r5], but in adults and adolescents only alongside inhaled corticosteroid-containing treatment, never as the only asthma medicine [r1]. People whose reliever is ICS-formoterol can use that inhaler before exercise if needed [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r5"] },
      { name: "Titrated oxygen in severe attacks", description: "In a randomised trial, high-concentration oxygen raised carbon dioxide more often than oxygen titrated to 93–95% saturation [r6]. GINA targets 93–95% in adults and 94–98% in children aged 6–11 years [r1]; Australasian adult guidance uses a general range of 92–96% [r10]. Follow the prescription.", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r6", "r10"] },
      { name: "Add-on biologics and specialist care", description: "For severe asthma that stays uncontrolled after basics are optimised [r1].", evidence: "strong", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Physical training", description: "Aerobic training at least twice a week improved peak oxygen uptake and was well tolerated, without improving lung function [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Breathing exercises and breathing retraining", description: "Adjunct to medication. May improve quality of life and hyperventilation symptoms; certainty ranges from moderate to very low [r4], and no technique is proven superior or to prevent exacerbations [r9].", evidence: "moderate", recommendation: "consider", refs: ["r4", "r9"] },
      { name: "Warm-up before exercise", description: "Advise a sufficient warm-up, alongside inhaled corticosteroid-containing treatment [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Inspiratory muscle training", description: "Raised inspiratory pressure in small trials; no conclusive evidence of clinical benefit [r7].", evidence: "very-limited", recommendation: "consider", refs: ["r7"] },
      { name: "Manual therapy", description: "Insufficient evidence to support or refute it for asthma [r8]; do not use it instead of proven care.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r8"] },
      { name: "Ward care during an exacerbation", description: "Positioning, breathing control, mobility and airway clearance only if sputum is retained. No forceful techniques during severe bronchospasm. Drowsiness, confusion or a silent chest need immediate intensive care review [r1].", evidence: "expert-opinion", recommendation: "consider", refs: ["r1"] }
    ],
    education: [
      "Your preventer medicine treats the inflammation; take it as planned even when you feel well.",
      "Exercise is good for you. With control and a plan, most people can play any sport.",
      "Know your action plan and carry your reliever.",
      "Ask someone to check your inhaler technique."
    ]
  },

  rehab: {
    overview: "Progress when symptoms are controlled and recovery after exercise is quick. Check the reliever is available before every session.",
    stages: [
      {
        name: "Settle and control (after a flare-up)",
        timeframe: "Days 0–7",
        goals: ["Stable breathing", "Correct inhaler technique", "Gentle mobility"],
        precautions: ["Do not exercise through wheeze or marked breathlessness", "Watch for deterioration"],
        exercises: [
          { name: "Supported forward-lean breathing", dosage: "As needed", cues: "Relax shoulders; breathe out gently", figure: { pose: "tripod-sit", view: "lateral", props: ["chair"] } },
          { name: "Relaxed nose breathing with lower-rib movement", dosage: "5 min, 2–3 times a day", cues: "Quiet, unhurried breaths", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Short walks", dosage: "5–10 min, several times a day", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Symptoms back near usual baseline", "No night waking for several days", "Peak flow near personal best if monitored"]
      },
      {
        name: "Build aerobic fitness",
        timeframe: "Weeks 1–4",
        goals: ["Exercise 3 times a week", "Learn to separate normal exertion from asthma"],
        precautions: ["Follow the pre-exercise plan", "Avoid cold dry or polluted air where possible"],
        exercises: [
          { name: "Graded warm-up", dosage: "10–15 min including a few short harder efforts", cues: "Ease into pace", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Cycling or brisk walking", dosage: "20–30 min, moderate effort (Borg 12–14 of 6–20), 2–3 times a week", cues: "Check breathing every 5 minutes", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand or squat", dosage: "2–3 × 10", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Completes sessions without needing extra reliever", "Recovers within a few minutes"]
      },
      {
        name: "Strength and higher intensity",
        timeframe: "Weeks 4–12",
        goals: ["Full-body strength", "Tolerate intervals and sport demands"],
        precautions: ["Scale back with respiratory infections"],
        exercises: [
          { name: "Interval running or cycling", dosage: "6–10 × 1 min hard, 1–2 min easy", cues: "Stop for wheeze or chest tightness", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Split squat", dosage: "3 × 8–10 each side", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Row", dosage: "3 × 10–12", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Good symptom control over 4 weeks", "Sport-level efforts without attacks"]
      },
      {
        name: "Full participation and self-management",
        timeframe: "Ongoing",
        goals: ["Full sport or activity", "Annual review and action plan current"],
        precautions: ["Reliever and action plan at training and competition; check anti-doping rules for medicines"],
        exercises: [
          { name: "Sport-specific drills", dosage: "As for the sport, after warm-up", figure: { pose: "sprint-drive", view: "lateral" } },
          { name: "Maintenance strength", dosage: "2 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Regular aerobic session with warm-up", dosage: "30 min, 2–3 times a week", cues: "Warm up first; keep the reliever nearby", figure: { pose: "run-midstance", view: "lateral" } }
        ],
        progressionCriteria: ["No activity limitation", "Knows when to seek help"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Symptoms controlled", "Pre-exercise plan agreed", "Reliever carried and coaches aware", "No recent severe attack without medical clearance"],
    tests: ["Sport-specific effort with symptom and peak flow check"]
  },
  prognosis: "Symptoms vary over time and many people achieve good control. Airflow limitation can become persistent in some [r1], and severe exacerbations can occur even with mild or well-controlled disease [r1].",
  prevention: ["Regular inhaled corticosteroid-containing treatment [r1]", "Avoid smoke, pollution and known occupational sensitisers [r1,r2]", "Healthy body weight [r2]", "Vaccination as locally advised [r1]", "Warm up before exercise [r1]"],
  clinicalPearls: [
    "If the reliever does not help exertional symptoms, question the diagnosis: laryngeal obstruction and breathing pattern disorder are common mimics.",
    "A normal chest examination between episodes does not rule asthma out.",
    "Ask about reliever use and night waking at every visit.",
    "Watch the person use their inhaler rather than asking if they know how."
  ],
  related: ["copd", "inducible-laryngeal-obstruction", "breathing-pattern-disorder", "bronchiectasis"],

  safety: {
    beforeTreatment: [
      "Ask about symptoms today, night waking and reliever use in the past 24 hours.",
      "Confirm reliever inhaler (and spacer) is present and the action plan known; on a ward check observations, peak flow and oxygen prescription.",
      "Screen for recent severe attacks, chest pain, infection and allergy history; check that any prescribed adrenaline autoinjector is present.",
      "Do not start exercise if there is wheeze or breathlessness at rest, peak flow is well below personal best or reliever need is above usual; arrange review instead (clinical convention; follow the action plan)."
    ],
    stopCriteria: [
      "Wheeze, chest tightness or cough that builds during exercise: stop, sit up, give reliever per action plan, monitor and do not restart while symptoms persist (clinical convention).",
      "Drowsiness, confusion or silent chest [r1], no prompt relief from reliever, unable to speak in sentences or SpO2 below target (clinical convention; follow local policy): call an ambulance or rapid response team.",
      "Chest pain, faintness or collapse: stop and get emergency help."
    ],
    precautions: [
      "Do not use vigorous airway clearance, head-down positions or challenging breathing drills during an acute attack.",
      "Breath-holding drills (as in some retraining methods) should be gentle and avoided during a flare-up."
    ]
  },

  references: [
    { id: "r1", citation: "Reddel HK, Bacharier LB, Bateman ED, et al. Global Initiative for Asthma Strategy 2021: Executive Summary and Rationale for Key Changes. Am J Respir Crit Care Med. 2022;205(1):17-35.", pmid: "34658302", doi: "10.1164/rccm.202109-2205PP", type: "consensus-statement", year: 2022 },
    { id: "r2", citation: "GBD 2021 Asthma and Allergic Diseases Collaborators. Global, regional, and national burden of asthma and atopic dermatitis, 1990-2021, and projections to 2050: a systematic analysis of the Global Burden of Disease Study 2021. Lancet Respir Med. 2025;13(5):425-446.", pmid: "40147466", doi: "10.1016/S2213-2600(25)00003-7", type: "systematic-review", year: 2025 },
    { id: "r3", citation: "Carson KV, Chandratilleke MG, Picot J, et al. Physical training for asthma. Cochrane Database Syst Rev. 2013;2013(9):CD001116.", pmid: "24085631", doi: "10.1002/14651858.CD001116.pub4", type: "meta-analysis", year: 2013 },
    { id: "r4", citation: "Santino TA, Chaves GS, Freitas DA, et al. Breathing exercises for adults with asthma. Cochrane Database Syst Rev. 2020;3(3):CD001277.", pmid: "32212422", doi: "10.1002/14651858.CD001277.pub4", type: "meta-analysis", year: 2020 },
    { id: "r5", citation: "Parsons JP, Hallstrand TS, Mastronarde JG, et al. An official American Thoracic Society clinical practice guideline: exercise-induced bronchoconstriction. Am J Respir Crit Care Med. 2013;187(9):1016-27.", pmid: "23634861", doi: "10.1164/rccm.201303-0437ST", type: "clinical-practice-guideline", year: 2013 },
    { id: "r6", citation: "Perrin K, Wijesinghe M, Healy B, et al. Randomised controlled trial of high concentration versus titrated oxygen therapy in severe exacerbations of asthma. Thorax. 2011;66(11):937-41.", pmid: "21597111", doi: "10.1136/thx.2010.155259", type: "rct", year: 2011 },
    { id: "r7", citation: "Silva IS, Fregonezi GA, Dias FA, et al. Inspiratory muscle training for asthma. Cochrane Database Syst Rev. 2013;2013(9):CD003792.", pmid: "24014205", doi: "10.1002/14651858.CD003792.pub2", type: "meta-analysis", year: 2013 },
    { id: "r8", citation: "Hondras MA, Linde K, Jones AP. Manual therapy for asthma. Cochrane Database Syst Rev. 2005;2005(2):CD001002.", pmid: "15846609", doi: "10.1002/14651858.CD001002.pub2", type: "systematic-review", year: 2005 },
    { id: "r9", citation: "Crespo-Lessmann A, Vélez-Segovia E, Paz L, et al. Breathing Exercises as Adjunct Therapy in Adult Asthma: A Systematic Review. F1000Res. 2026;15:996.", pmid: "42959049", doi: "10.12688/f1000research.180230.2", type: "systematic-review", year: 2026 },
    { id: "r10", citation: "Beasley R, Chien J, Douglas J, et al. Thoracic Society of Australia and New Zealand oxygen guidelines for acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2015;20(8):1182-91.", pmid: "26486092", doi: "10.1111/resp.12620", type: "clinical-practice-guideline", year: 2015 },
    { id: "r11", citation: "Cardona V, Ansotegui IJ, Ebisawa M, et al. World allergy organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472.", pmid: "33204386", doi: "10.1016/j.waojou.2020.100472", type: "clinical-practice-guideline", year: 2020 }
  ],

  animation: {
    title: "How an asthma attack narrows the airways",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "track",
        actors: [{ id: "p", kit: "athlete" }],
        keyframes: [
          { t: 0, actor: "p", pose: "run-contact", root: { x: -100 } },
          { t: 1.2, actor: "p", pose: "run-toe-off", root: { x: -50 } },
          { t: 2.6, actor: "p", pose: "stand", root: { x: -20 } },
          { t: 3.8, actor: "p", pose: "tripod-stand", root: { x: -20 } },
          { t: 6, actor: "p", pose: "tripod-stand", root: { x: -20 } }
        ],
        highlights: [{ t: [2.6, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Hard breathing of dry or cold air can trigger twitchy airways." },
          { t: 3, text: "Cough, wheeze and chest tightness force the runner to stop." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at the branching airways inside the chest." }] },
      {
        type: "closeup", label: "In the airways", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "hide", target: "heart" },
          { t: 0, do: "fade", target: "pulmonaryArteries", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.1 },
          { t: 0, do: "camera", at: "carina", zoom: 1.7, dur: 1 },
          { t: 0.3, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Open airways" },
          { t: 1.2, do: "constrict", target: "bronchialTree", amount: 0.9, dur: 1.4 },
          { t: 1.6, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Narrowed, swollen" },
          { t: 3.8, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.8 },
          { t: 4.2, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Narrowed, swollen, mucus-filled" },
          { t: 6.3, do: "reset", target: "bronchialTree", dur: 1.5 },
          { t: 6.6, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airways open again" }
        ],
        captions: [
          { t: 0, text: "Airway muscle tightens and the lining swells." },
          { t: 3.8, text: "Mucus adds to the narrowing, so air is hard to breathe out." },
          { t: 6.3, text: "Reliever and anti-inflammatory treatment open the airways again." }
        ]
      },
      {
        type: "micro", label: "Airway wall", duration: 9, tissue: "airway-wall",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "trigger" }, { t: 2.8, stage: "inflammation" }, { t: 4.3, stage: "bronchospasm" },
          { t: 5.8, stage: "mucus-plug" }, { t: 7.3, stage: "bronchodilation" }
        ],
        captions: [
          { t: 0, text: "A healthy airway is wide, with cilia clearing a thin mucus layer." },
          { t: 1.4, text: "A trigger sets off inflammation in the wall." },
          { t: 4.3, text: "Smooth muscle squeezes and thick mucus can plug the passage." },
          { t: 7.3, text: "Treatment relaxes the muscle; regular preventer calms the inflammation." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C7" }
};
