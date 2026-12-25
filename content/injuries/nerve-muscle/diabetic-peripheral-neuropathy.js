export default {
  id: "diabetic-peripheral-neuropathy",
  name: "Diabetic peripheral neuropathy",
  shortName: "Diabetic neuropathy",
  aka: ["DPN", "distal symmetric polyneuropathy", "DSPN", "diabetic polyneuropathy", "painful diabetic neuropathy", "numb feet from diabetes"],
  region: "nerve-muscle",
  tissues: ["nerve", "vascular"],
  onset: "gradual",
  mechanismType: ["metabolic", "vascular"],
  populations: ["adults with type 1 or type 2 diabetes", "people with long-standing or poorly controlled diabetes", "some people with prediabetes"],
  sports: [],
  urgency: "routine",
  summary: "Gradual, length-dependent nerve damage from diabetes, starting in the feet. It causes numbness, pain and unsteadiness, and raises the risk of foot ulcers and falls. Often silent, so test for it.",
  keyFacts: [
    { label: "Lifetime risk", value: "Affects nearly half of adults with diabetes over their lifetime" },
    { label: "Silent disease", value: "Up to half of cases may cause no symptoms" },
    { label: "Key test", value: "10 g monofilament with vibration, pinprick or temperature testing" },
    { label: "Key danger", value: "Unfelt injury leading to foot ulcer, infection and amputation" },
    { label: "Exercise", value: "Weight-bearing activity can be built up after foot assessment, footwear and education" }
  ],
  overview: "Diabetic peripheral neuropathy (DPN) is usually a distal symmetric polyneuropathy: the longest sensory fibres fail first, so symptoms begin in the toes and feet and later reach the hands [r1]. It accounts for about 75% of the diabetic neuropathies, and up to half of people with it may have no symptoms [r1]. It eventually affects nearly half of adults with diabetes [r2].\n\nThere is no treatment shown to restore lost sensation, so care centres on glucose and vascular risk factors, pain management, foot protection, balance and fitness [r1]. The physiotherapist's safety job is wider than the feet: autonomic neuropathy can blunt the warning signs of hypoglycaemia and of cardiac ischaemia and can upset heart rate and blood pressure responses [r1,r3].",

  epidemiology: {
    text: "Published prevalence among adults with diabetes ranges from 6% to 51%, depending on age, diabetes duration, glucose control and diabetes type [r2]. It may already be present in at least 10–15% of people newly diagnosed with type 2 diabetes, rising to 50% after 10 years [r1]. It is also reported in 10–30% of people with impaired glucose tolerance or metabolic syndrome [r1].",
    riskFactors: {
      intrinsic: ["Longer duration of diabetes [r2]", "Older age [r2]", "Type of diabetes [r2]"],
      extrinsic: ["Poor glucose control (modifiable) [r2,r4]", "Vascular risk factors such as hypertension, dyslipidaemia and obesity (modifiable) [r1]", "Smoking (modifiable; clinical convention)"]
    }
  },

  mechanism: {
    summary: "Years of high glucose and disordered lipids, with microvascular damage, injure nerve fibres and their blood supply [r1]. The longest axons are affected first, giving a stocking then glove pattern.",
    sequence: [
      "Diabetes or prediabetes exposes nerves to high glucose and altered lipid metabolism over years.",
      "Small fibres carrying pain and temperature are often affected early: burning, tingling or numbness in the toes.",
      "Large fibres follow: vibration sense, position sense and ankle reflexes decline.",
      "Numbness climbs the legs and later involves the fingers.",
      "Balance worsens, especially in the dark or on uneven ground.",
      "An injury or pressure area goes unnoticed and can become an ulcer."
    ],
    variants: [
      { name: "Painful neuropathy", description: "Burning, stabbing or electric pain, often worse at night; neuropathic pain occurs in up to 25% of people with distal symmetric polyneuropathy [r1]." },
      { name: "Painless, insensate neuropathy", description: "Little or no complaint but loss of protective sensation: the highest-risk group for unnoticed foot injury [r1]." },
      { name: "Autonomic neuropathy", description: "Cardiovascular, gut, bladder, sexual and sweating functions may be affected [r1]." },
      { name: "Atypical and focal neuropathies", description: "Radiculoplexus neuropathy (proximal thigh pain and weakness), cranial and compression mononeuropathies; these need medical work-up (clinical convention)." }
    ]
  },

  anatomy: {
    text: "Peripheral nerves bundle large myelinated fibres (vibration, joint position, motor), thin fibres (pain, temperature) and autonomic fibres, supplied by small vessels called the vasa nervorum. The longest axons run from the lumbosacral roots to the toes, which is why the feet are affected first.",
    structures: [
      { name: "Large sensory fibres", role: "Vibration, joint position and light touch used for balance." },
      { name: "Small sensory fibres", role: "Pain and temperature: the protective warning system." },
      { name: "Motor fibres", role: "Drive the small foot muscles and, later, the ankle muscles." },
      { name: "Autonomic fibres", role: "Control heart rate, blood pressure, sweating and gut function." },
      { name: "Vasa nervorum", role: "Supply oxygen and nutrients to the nerve." }
    ]
  },

  pathophysiology: {
    tissueDamage: "High glucose and disordered lipid metabolism, together with impaired microvascular supply, produce oxidative and inflammatory stress in neurones and Schwann cells, with progressive loss of nerve fibres, longest first [r1].\n\nLoss of axons is slow to reverse. Glucose control mainly prevents or delays damage: in type 1 diabetes intensive control markedly lowers the risk of neuropathy, while in type 2 diabetes the reduction in clinical neuropathy was smaller and not statistically significant. In both types, intensive control raises the risk of severe hypoglycaemia [r4].",
    structures: [
      { name: "Distal axons", effect: "Length-dependent degeneration with sensory loss [r1]." },
      { name: "Myelin and Schwann cells", effect: "Secondary dysfunction and slowed conduction." },
      { name: "Autonomic nerves", effect: "Resting tachycardia, orthostatic hypotension and altered sweating [r1]." },
      { name: "Skin and foot", effect: "Dry skin, callus and pressure areas that may not hurt." }
    ],
    muscles: [
      { name: "Intrinsic foot muscles", effect: "Wasting and weakness with clawed toes and higher forefoot pressure (clinical convention)." },
      { name: "Ankle dorsiflexors and plantarflexors", effect: "Later weakness that adds to imbalance [r1]." },
      { name: "Ankle and toe joint tissues", effect: "Stiffness; combined exercise programmes can gain some ankle range [r5]." }
    ],
    cellular: [
      { phase: "Metabolic stress", timing: "Years, often before symptoms", description: "Glucose and lipid overload stress neurones, Schwann cells and small vessels [r1]." },
      { phase: "Small-fibre dysfunction", timing: "Often early", description: "Pain, tingling and reduced temperature and pinprick sense [r1]." },
      { phase: "Large-fibre loss", timing: "Progressive", description: "Vibration and position sense and reflexes are lost [r1]." },
      { phase: "Fibre drop-out", timing: "Late", description: "Widespread distal axon loss with limited regrowth." }
    ],
    systems: [
      { system: "Nervous", effect: "Sensory ataxia, neuropathic pain, disturbed sleep and mood [r1,r6]." },
      { system: "Cardiovascular", effect: "Cardiovascular autonomic neuropathy is linked to mortality, arrhythmia and silent ischaemia [r1,r7]." },
      { system: "Metabolic", effect: "Impaired awareness of hypoglycaemia in autonomic neuropathy [r1]." },
      { system: "Skin and musculoskeletal", effect: "Ulceration, infection and, less often, Charcot neuro-osteoarthropathy." },
      { system: "Psychological", effect: "Fear of falling and reduced activity [r8]." }
    ]
  },

  grading: {
    system: "Foot ulcer risk category, as commonly based on the IWGDF system (clinical convention; check the current guideline)",
    grades: [
      { grade: "0 — very low", description: "No loss of protective sensation and no peripheral artery disease." },
      { grade: "1 — low", description: "Loss of protective sensation or peripheral artery disease." },
      { grade: "2 — moderate", description: "A combination, such as loss of sensation with artery disease or foot deformity." },
      { grade: "3 — high", description: "Loss of sensation or artery disease with previous ulcer, amputation or end-stage kidney disease." }
    ]
  },

  timeframes: {
    summary: "A long-term condition with no healing timeline. The days below describe a course of rehabilitation and habit change (clinical convention).",
    healing: [
      { phase: "Assessment and foot protection", startDay: 0, endDay: 14, description: "Screen feet, heart and balance; set up footwear and self-checks." },
      { phase: "Supervised exercise", startDay: 7, endDay: 84, description: "Balance, strength and aerobic training built gradually." },
      { phase: "Long-term self-management", startDay: 84, endDay: 365, description: "Keep active, check feet daily, attend annual review [r1]." }
    ],
    milestones: [
      { label: "Daily foot checks established", day: 7, note: "Clinical convention" },
      { label: "Reassess balance and walking tolerance", day: 84, note: "Clinical convention" },
      { label: "Annual neuropathy and foot review", day: 365, note: "At least annually [r1]" }
    ],
    returnToSport: "Activity is encouraged, not withdrawn. Choose activities by foot risk, balance and heart health; an open ulcer or active Charcot foot means no weight-bearing exercise on that foot (clinical convention). Driving follows local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Numbness or a feeling of walking on cotton wool", "Burning, stabbing or tingling pain, often worse at night [r1]", "Unsteadiness, especially in the dark", "Dizziness on standing or exercise intolerance when autonomic nerves are involved [r1]", "Often no symptoms at all [r1]"],
    signs: ["Reduced vibration, pinprick, temperature or monofilament sensation in a stocking pattern [r1]", "Reduced or absent ankle reflexes [r1]", "Dry skin, callus, clawed toes or ulcer", "Wide-based or cautious gait and poor single-leg balance", "Resting tachycardia or postural blood pressure fall in autonomic neuropathy [r1]"]
  },

  assessment: {
    subjective: [
      "Diabetes type, duration, recent HbA1c, medicines (insulin or sulfonylureas raise hypoglycaemia risk).",
      "SGLT2 inhibitors (ketoacidosis can occur without very high glucose [r3]) and beta-blockers (heart rate and hypoglycaemia warning signs are unreliable [r3]).",
      "Hypoglycaemia: frequency, awareness and usual treatment.",
      "Previous ulcer, amputation, Charcot foot, vascular or kidney disease, eye disease and recent eye treatment [r3].",
      "Chest symptoms, unexplained breathlessness, palpitations, faintness on standing.",
      "Falls, near falls, pain, sleep, footwear and who checks the feet.",
      "B12 status (long-term metformin can lower it; clinical convention), alcohol and other causes of neuropathy, especially if the pattern is atypical (clinical convention)."
    ],
    observation: ["Remove shoes and socks at the first visit and whenever load changes: ulcers, blisters, redness, callus, deformity, nail problems.", "Wear pattern and objects inside shoes.", "Gait, turning and reliance on vision."],
    palpation: ["Skin temperature side to side; a hot swollen foot needs urgent review for Charcot foot or infection.", "Dorsalis pedis and posterior tibial pulses and capillary refill."],
    rangeOfMotion: ["Ankle dorsiflexion, subtalar and first metatarsophalangeal extension, which affect forefoot pressure [r5]."],
    strength: ["Toe flexors and extensors, ankle and hip muscle strength.", "Sit-to-stand repetitions as a functional strength measure."],
    neuro: ["Temperature or pinprick (small fibre) and 128 Hz tuning fork vibration (large fibre) [r1].", "10 g monofilament, ankle reflexes and joint position sense [r1].", "Lying and standing blood pressure and heart rate [r1]."],
    functional: ["Single-leg stance eyes open and closed.", "Timed Up and Go, 10 m walk and Berg Balance Scale.", "6-minute walk test once feet and heart are cleared."],
    specialTests: [
      { name: "10 g monofilament", purpose: "Detect loss of protective sensation and screen for neuropathy", procedure: "Eyes closed; apply to plantar sites until the filament bends. Test the sites your foot protocol specifies, such as the hallux and first, third and fifth metatarsal heads [r1].", positive: "Sites not felt. In one diabetes clinic study, five or more wrong of eight trials at the great toe was abnormal and one or none was normal; results in between are indeterminate [r9].", sensitivity: "0.53 pooled against nerve conduction studies (95% CI 0.32–0.74) [r10]", specificity: "0.88 (95% CI 0.78–0.94) [r10]", refs: ["r1", "r9", "r10"] },
      { name: "128 Hz tuning fork (on–off method)", purpose: "Large-fibre sensation", procedure: "Apply to the bony dorsum of the great toe; the person reports when vibration starts and when it is stopped.", positive: "Five or more wrong of eight trials; the negative likelihood ratio applies to one or none wrong [r9].", lrPositive: "26.6 [r9]", lrNegative: "0.33 [r9]", refs: ["r9"] },
      { name: "Superficial pain (pinprick)", purpose: "Small-fibre sensation", procedure: "Neurotip on the dorsum of the great toe, sharp versus dull, eyes closed.", positive: "Five or more wrong of eight trials; the negative likelihood ratio applies to one or none wrong [r9].", lrPositive: "9.2 [r9]", lrNegative: "0.50 [r9]", refs: ["r9"] },
      { name: "Lying and standing blood pressure", purpose: "Orthostatic hypotension from autonomic neuropathy", procedure: "Measure after rest lying down and again after standing.", positive: "Fall of more than 20 mmHg systolic or 10 mmHg diastolic without an adequate heart rate rise [r1].", refs: ["r1"] }
    ],
    clinicalRules: [
      { name: "Screening schedule", description: "Assess from diagnosis of type 2 diabetes and from 5 years after diagnosis of type 1, then at least yearly [r1]." }
    ],
    outcomeMeasures: [
      { name: "Michigan Neuropathy Screening Instrument", use: "Symptoms and foot examination score." },
      { name: "Falls Efficacy Scale – International", use: "Fear of falling [r8]." },
      { name: "Berg Balance Scale and Timed Up and Go", use: "Balance and mobility change [r11,r12]." },
      { name: "Numeric pain rating and sleep diary", use: "Painful neuropathy." }
    ],
    imaging: [
      { modality: "Nerve conduction studies", indication: "Atypical, asymmetrical, rapid or motor-predominant picture [r1]", findings: "Length-dependent sensorimotor neuropathy; can be normal in pure small-fibre disease." },
      { modality: "Bloods", indication: "Exclude other causes (clinical convention)", findings: "Vitamin B12, renal and thyroid function, protein studies." },
      { modality: "Foot X-ray or MRI", indication: "Hot swollen foot, deep or non-healing ulcer", findings: "Charcot changes, fracture or osteomyelitis." },
      { modality: "Ankle–brachial or toe pressures", indication: "Weak pulses or ulcer", findings: "Peripheral artery disease; calcified arteries can falsely raise ankle readings." }
    ]
  },

  differentials: [
    { name: "Peripheral arterial disease", id: "peripheral-arterial-disease", distinguishing: "Exertional calf pain, weak pulses, cool foot; often coexists." },
    { name: "Lumbar spinal stenosis", id: "lumbar-spinal-stenosis", distinguishing: "Posture-dependent leg symptoms on walking or standing." },
    { name: "Chronic inflammatory demyelinating polyradiculoneuropathy", id: "cidp", distinguishing: "Prominent proximal and distal weakness, early areflexia, progression over months; needs neurology." },
    { name: "Tarsal tunnel syndrome", id: "tarsal-tunnel-syndrome", distinguishing: "Unilateral plantar symptoms with local tenderness." },
    { name: "Vitamin B12 deficiency, alcohol, hypothyroidism, kidney disease, chemotherapy", distinguishing: "History and blood tests (clinical convention)." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Brisk reflexes, hand clumsiness and gait change." }
  ],
  redFlags: [
    "Hot, red, swollen foot, with or without pain: possible Charcot foot or infection. Stop weight-bearing and refer the same day (clinical convention).",
    "New ulcer, spreading redness, pus, black tissue or fever: same-day foot team or emergency department.",
    "Cold, pale or newly painful foot with absent pulses: call an ambulance.",
    "Chest pain, unexplained breathlessness, sweating, nausea or collapse: call an ambulance; ischaemia can be silent in autonomic neuropathy [r1].",
    "Confusion, sweating, shakiness or odd behaviour: check glucose and treat hypoglycaemia; call an ambulance if not able to swallow safely.",
    "Rapidly progressive, asymmetrical or mainly motor weakness: urgent neurological review."
  ],

  management: {
    principles: "Look after the whole person: glucose and vascular risk, pain and sleep, feet, balance and fitness. Keep people moving, with protection matched to their foot risk, rather than advising rest because sensation is reduced [r13,r14].",
    medical: [
      { name: "Glucose control", description: "Prevents neuropathy clearly in type 1 diabetes; in type 2 the effect on clinical neuropathy is smaller and uncertain. Severe hypoglycaemia increases with intensive targets, so targets are individual [r4].", evidence: "strong", recommendation: "recommended", refs: ["r4", "r1"] },
      { name: "Medicines for painful neuropathy", description: "Tricyclics, serotonin–noradrenaline reuptake inhibitors, gabapentinoids or sodium channel blockers, with a switch of class if ineffective or poorly tolerated [r6]. Physio note: sedation and dizziness can raise falls risk [r1]; tricyclics can also worsen postural blood pressure fall and raise heart rate, and gabapentinoids with opioids or lung disease can depress breathing (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r1"] },
      { name: "Opioids for neuropathic pain", description: "The AAN guideline advises against them [r6].", evidence: "moderate", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Integrated foot care and therapeutic footwear", description: "Screening, treatment of pre-ulcer lesions and fitted footwear for moderate to high risk feet [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r13"] },
      { name: "Nerve decompression to prevent foot ulcers", description: "The IWGDF suggests not using it [r13].", evidence: "limited", recommendation: "not-recommended", refs: ["r13"] }
    ],
    physio: [
      { name: "Balance and sensorimotor training", description: "Improves balance measures and mobility tests [r11,r12]. Trial evidence has not yet shown that falls themselves are reduced [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r11", "r12", "r8"] },
      { name: "Combined aerobic and resistance training", description: "A combination of endurance and sensorimotor training is favoured in a meta-analysis [r11]; adults with type 2 diabetes are advised to do both aerobic and resistance exercise [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r11", "r3"] },
      { name: "Graded weight-bearing activity and walking", description: "In a 12-month trial of 79 people, promoting weight-bearing activity did not significantly increase foot ulcers [r14]. The IWGDF advises that an extra 1000 steps a day is likely safe for ulcer risk [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r14", "r13"] },
      { name: "Foot and ankle exercise programme", description: "Consider a supervised programme in low to moderate risk feet to reduce ulcer risk factors [r13]. It can gain ankle range [r5]; do not rely on it alone to prevent falls [r12].", evidence: "limited", recommendation: "consider", refs: ["r13", "r5", "r12"] },
      { name: "Foot education and self-inspection", description: "Daily checks, never walking without suitable protection, and early reporting of lesions [r13].", evidence: "limited", recommendation: "recommended", refs: ["r13"] },
      { name: "Walking aids, home safety and lighting", description: "Reduce reliance on failing foot sensation.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Hot packs, hot foot soaks or unsupervised heat on insensate feet", description: "Burns may not be felt; avoid (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Check both feet every day; use a mirror or ask someone to help.",
      "Do not walk barefoot, and check inside shoes before putting them on [r13].",
      "Staying active is good for you; add steps gradually and look at your feet afterwards.",
      "Know your signs of low glucose and carry fast-acting carbohydrate if you use insulin or sulfonylureas; lows can come on hours after exercise [r3].",
      "Numb feet can still be injured even when nothing hurts."
    ]
  },

  rehab: {
    overview: "Clear the feet, heart and glucose first, then progress balance, strength and aerobic load by tolerance and skin response. Doses below are clinical conventions unless a source is given.",
    stages: [
      {
        name: "Protect and baseline",
        timeframe: "Weeks 0–2",
        goals: ["Foot risk known and footwear checked", "Safe exercise plan agreed", "Baseline balance and walking"],
        precautions: ["Inspect feet before and after each session", "No weight-bearing on a foot with a plantar ulcer or suspected Charcot foot"],
        exercises: [
          { name: "Ankle pumps and circles", dosage: "2 × 10 each way, daily", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Sit-to-stand", dosage: "2 × 8, moderate effort", cues: "Chair against a wall, shoes on.", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported feet-together stance", dosage: "3 × 30 s beside a bench", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Seated cycling", dosage: "10 minutes, comfortable pace", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Skin unchanged after sessions", "Glucose and blood pressure responses acceptable", "Completes exercises with safe technique"]
      },
      {
        name: "Build balance and strength",
        timeframe: "Weeks 2–12",
        goals: ["Better static and dynamic balance", "Stronger ankles and hips", "Longer walking tolerance"],
        precautions: ["Support within reach for balance work", "Add one variable at a time"],
        exercises: [
          { name: "Tandem stance and tandem walk", dosage: "3 × 30 s or 3 × 10 steps, 2–3 days a week", figure: { pose: "ex-tandem-walk", view: "anterior" } },
          { name: "Reaching and weight shifting", dosage: "2 × 10 each direction", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Calf raises with support", dosage: "2–3 × 8–12, only with intact skin and suitable shoes", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Step-ups", dosage: "2 × 8 each leg, rail available", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Walking programme", dosage: "Short bouts, adding up to about 1000 extra steps a day as skin allows [r13]", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Balance tests improving", "No new skin lesions", "Walking increases tolerated"]
      },
      {
        name: "Fitness and long-term activity",
        timeframe: "Week 12 onwards",
        goals: ["Meet activity guidance as able", "Self-managed foot and exercise routine"],
        precautions: ["Low-impact options if foot risk is high; limit activities likely to cause foot trauma [r3]", "No swimming or aquatic exercise with an unhealed plantar ulcer [r3]"],
        exercises: [
          { name: "Aerobic exercise (cycle, walk or swim)", dosage: "Build toward 150–300 minutes a week of moderate activity, on 3–7 days with no more than 2 days off in a row, as able [r3]", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Resistance programme", dosage: "2–3 non-consecutive days a week, 1–3 sets of 10–15 reps for the major muscle groups, moderate to vigorous load [r3]", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Obstacle and dual-task walking", dosage: "10 minutes, 2 days a week", figure: { pose: "ex-step-over", view: "lateral" } }
        ],
        progressionCriteria: ["Maintains routine independently", "Knows when to stop and seek review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Feet intact with suitable footwear", "Heart symptoms assessed; medical clearance where autonomic neuropathy or vascular disease is present [r3]", "Glucose plan for activity", "Balance adequate for the chosen activity"],
    tests: ["Foot inspection", "Single-leg stance", "6-minute walk test"]
  },
  prognosis: "Usually slowly progressive. Prevention and slowing through risk-factor control matter most, especially early [r1,r4]. Loss of protective sensation carries a lasting risk of ulcer and amputation [r2].",
  prevention: ["Individualised glucose control [r4]", "Lifestyle change and management of vascular risk factors [r1]", "Screening at least yearly to find loss of protective sensation early [r1,r13]"],
  clinicalPearls: [
    "A normal monofilament does not exclude neuropathy [r10]; add vibration and pinprick or temperature.",
    "Take the shoes off: the person may not know there is an ulcer.",
    "In autonomic neuropathy heart rate may be high at rest and blunted at peak, so use rating of perceived exertion [r3].",
    "New unsteadiness is not automatically neuropathy: check reflexes, hands, eyes, medicines and blood pressure."
  ],
  related: ["diabetic-foot-disease", "type-2-diabetes", "peripheral-arterial-disease", "orthostatic-hypotension", "frailty-falls"],

  safety: {
    beforeTreatment: [
      "Inspect both feet and footwear: ulcer, blister, hot swollen area or new deformity.",
      "Glucose and recent hypoglycaemia; ask when insulin or sulfonylurea was taken and whether carbohydrate is at hand.",
      "Screen for autonomic neuropathy and vascular disease; the ACSM advises medical pre-exercise screening where these are known or suspected [r3].",
      "Lying and standing blood pressure and resting heart rate if dizzy or autonomic neuropathy is suspected [r1].",
      "Eye status: ask about proliferative retinopathy or recent laser treatment [r3]."
    ],
    stopCriteria: [
      "Glucose above 13.9 mmol/L with moderate or high ketones: do not start exercise and contact the medical team [r3]. Above 16.7 mmol/L without excess ketones: proceed only with caution, hydrated and feeling well [r3].",
      "Glucose below 4 mmol/L or symptoms of hypoglycaemia: stop and treat (clinical convention; follow local policy). Insulin users starting below about 5 mmol/L should take carbohydrate first (clinical convention).",
      "Chest pain, unexplained breathlessness, sweating, nausea, faintness or new palpitations: stop and call for emergency help (clinical convention; follow local policy).",
      "Symptomatic fall in blood pressure on standing: sit or lie down and escalate if it persists (clinical convention).",
      "On an SGLT2 inhibitor with nausea, vomiting, abdominal pain, unusual breathlessness or feeling unwell: do not exercise and get same-day medical review for ketoacidosis, even if glucose is not very high [r3] (action: clinical convention).",
      "New blister, redness or broken skin: stop loading that foot and arrange foot review (clinical convention)."
    ],
    precautions: [
      "Exercise is contraindicated with unstable or untreated proliferative retinopathy, recent panretinal photocoagulation or other recent surgical eye treatment; with severe retinopathy avoid breath-holding, heavy lifting and head-down or jarring activity [r3].",
      "Insensate feet: no heat or ice on the feet, and no barefoot exercise (clinical convention).",
      "Autonomic neuropathy: expect blunted heart rate, abnormal blood pressure responses, poor temperature control and more hypoglycaemia [r3].",
      "Guard balance exercises with a rail or bench."
    ]
  },

  references: [
    { id: "r1", citation: "Pop-Busui R, Boulton AJ, Feldman EL, et al. Diabetic Neuropathy: A Position Statement by the American Diabetes Association. Diabetes Care. 2017;40(1):136-154.", pmid: "27999003", doi: "10.2337/dc16-2042", type: "consensus-statement", year: 2017 },
    { id: "r2", citation: "Hicks CW, Selvin E. Epidemiology of Peripheral Neuropathy and Lower Extremity Disease in Diabetes. Curr Diab Rep. 2019;19(10):86.", pmid: "31456118", doi: "10.1007/s11892-019-1212-8", type: "narrative-review", year: 2019 },
    { id: "r3", citation: "Kanaley JA, Colberg SR, Corcoran MH, et al. Exercise/Physical Activity in Individuals with Type 2 Diabetes: A Consensus Statement from the American College of Sports Medicine. Med Sci Sports Exerc. 2022;54(2):353-368.", pmid: "35029593", doi: "10.1249/MSS.0000000000002800", type: "consensus-statement", year: 2022 },
    { id: "r4", citation: "Callaghan BC, Little AA, Feldman EL, et al. Enhanced glucose control for preventing and treating diabetic neuropathy. Cochrane Database Syst Rev. 2012;2012(6):CD007543.", pmid: "22696371", doi: "10.1002/14651858.CD007543.pub2", type: "systematic-review", year: 2012 },
    { id: "r5", citation: "Lepesis V, Marsden J, Rickard A, et al. Systematic review and meta-analysis of the effects of foot and ankle physical therapy, including mobilisations and exercises, in people with diabetic peripheral neuropathy on range of motion, peak plantar pressures and balance. Diabetes Metab Res Rev. 2023;39(8):e3692.", pmid: "37431167", doi: "10.1002/dmrr.3692", type: "meta-analysis", year: 2023 },
    { id: "r6", citation: "Price R, Smith D, Franklin G, et al. Oral and Topical Treatment of Painful Diabetic Polyneuropathy: Practice Guideline Update Summary: Report of the AAN Guideline Subcommittee. Neurology. 2022;98(1):31-43.", pmid: "34965987", doi: "10.1212/WNL.0000000000013038", type: "clinical-practice-guideline", year: 2022 },
    { id: "r7", citation: "Spallone V, Ziegler D, Freeman R, et al. Cardiovascular autonomic neuropathy in diabetes: clinical impact, assessment, diagnosis, and management. Diabetes Metab Res Rev. 2011;27(7):639-53.", pmid: "21695768", doi: "10.1002/dmrr.1239", type: "consensus-statement", year: 2011 },
    { id: "r8", citation: "de Oliveira Lima RA, Piemonte GA, Nogueira CR, et al. Efficacy of exercise on balance, fear of falling, and risk of falls in patients with diabetic peripheral neuropathy: a systematic review and meta-analysis. Arch Endocrinol Metab. 2021;65(2):198-211.", pmid: "33905633", doi: "10.20945/2359-3997000000337", type: "meta-analysis", year: 2021 },
    { id: "r9", citation: "Perkins BA, Olaleye D, Zinman B, et al. Simple screening tests for peripheral neuropathy in the diabetes clinic. Diabetes Care. 2001;24(2):250-6.", pmid: "11213874", doi: "10.2337/diacare.24.2.250", type: "diagnostic-accuracy", year: 2001 },
    { id: "r10", citation: "Wang F, Zhang J, Yu J, et al. Diagnostic Accuracy of Monofilament Tests for Detecting Diabetic Peripheral Neuropathy: A Systematic Review and Meta-Analysis. J Diabetes Res. 2017;2017:8787261.", pmid: "29119118", doi: "10.1155/2017/8787261", type: "meta-analysis", year: 2017 },
    { id: "r11", citation: "Streckmann F, Balke M, Cavaletti G, et al. Exercise and Neuropathy: Systematic Review with Meta-Analysis. Sports Med. 2022;52(5):1043-1065.", pmid: "34964950", doi: "10.1007/s40279-021-01596-6", type: "meta-analysis", year: 2022 },
    { id: "r12", citation: "Wang D, Pang X, Shen P, et al. Effectiveness of various exercise types in reducing fall risk among older adults with diabetic peripheral neuropathy: A systematic review and meta-analysis. J Exerc Sci Fit. 2025;23(3):157-166.", pmid: "40242133", doi: "10.1016/j.jesf.2025.03.005", type: "meta-analysis", year: 2025 },
    { id: "r13", citation: "Bus SA, Sacco ICN, Monteiro-Soares M, et al. Guidelines on the prevention of foot ulcers in persons with diabetes (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3651.", pmid: "37302121", doi: "10.1002/dmrr.3651", type: "clinical-practice-guideline", year: 2024 },
    { id: "r14", citation: "Lemaster JW, Mueller MJ, Reiber GE, et al. Effect of weight-bearing activity on foot ulcer incidence in people with diabetic peripheral neuropathy: feet first randomized controlled trial. Phys Ther. 2008;88(11):1385-98.", pmid: "18801859", doi: "10.2522/ptj.20080019", type: "rct", year: 2008 }
  ],

  animation: {
    title: "How diabetic neuropathy develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: 15 } },
          { t: 2, actor: "person", pose: "walk-push-off", root: { x: 35 } },
          { t: 3.8, actor: "person", pose: "stand", joints: { neck: 28, trunk: 8 }, root: { x: 45 } },
          { t: 5.4, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 7, actor: "person", pose: "sit", joints: { neck: 30, trunk: 25 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1, 7], at: "footR" }, { t: [1, 7], at: "footL" }],
        captions: [
          { t: 0, text: "Over years, the feet slowly lose feeling, often without any pain." },
          { t: 2.4, text: "Without clear signals from the feet, balance relies on watching the ground." },
          { t: 4.8, text: "A blister or cut can go unnoticed, so the feet need a daily look." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Zooming in to a long nerve running to the foot." }] },
      {
        type: "closeup", label: "Nerve", duration: 9, scene: "peripheral-nerve",
        actions: [
          { t: 0, do: "label", target: "nerve", at: "distalNerve", text: "Long nerve" },
          { t: 1.5, do: "label", target: "vasaNervorum", text: "Small blood vessels" },
          { t: 2.8, do: "narrow", target: "vasaNervorum" },
          { t: 3.8, do: "camera", at: "distalNerve", zoom: 1.6, dur: 1.2 },
          { t: 4.6, do: "degenerate", target: "nerve", at: "distalNerve", amount: 0.8 },
          { t: 4.6, do: "label", target: "nerve", at: "distalNerve", text: "Far ends fail first" },
          { t: 7, do: "irritate", target: "nerve", at: "distalNerve" }
        ],
        captions: [
          { t: 0, text: "The longest nerve fibres reach all the way to the toes." },
          { t: 1.8, text: "High glucose and fats harm the nerve and its tiny blood vessels." },
          { t: 4.6, text: "Fibres are lost from the far end, so numbness starts in the feet." },
          { t: 7, text: "Damaged fibres can also fire abnormally, causing burning pain." }
        ]
      },
      {
        type: "micro", label: "Fibre damage", duration: 9, tissue: "nerve",
        stages: [{ t: 0, stage: "healthy" }, { t: 3.6, stage: "wallerian-degeneration" }],
        captions: [
          { t: 0, text: "Healthy axons carry signals, fed by small vessels." },
          { t: 2.2, text: "Poor supply and metabolic stress weaken the fibres." },
          { t: 4.4, text: "Axons are injured and signals fade." },
          { t: 6.8, text: "Lost fibres regrow poorly, so protecting feet and staying active matter." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N12" }
};
