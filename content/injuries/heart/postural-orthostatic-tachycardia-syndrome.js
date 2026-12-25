export default {
  id: "postural-orthostatic-tachycardia-syndrome",
  name: "Postural orthostatic tachycardia syndrome (POTS)",
  shortName: "POTS",
  aka: ["POTS", "postural tachycardia syndrome", "orthostatic intolerance", "dysautonomia", "postural orthostatic tachycardia"],
  region: "heart",
  tissues: ["vascular", "heart", "nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["autoimmune", "infective", "functional", "immobility"],
  populations: ["adolescents and young adults, mostly female", "people after a viral illness including COVID-19", "people with hypermobile Ehlers-Danlos syndrome or migraine"],
  sports: [],
  urgency: "routine",
  summary: "A long-lasting disorder in which standing causes a large rise in heart rate and symptoms without a significant blood pressure fall. Education, fluid, salt, compression and graded recumbent exercise help.",
  keyFacts: [
    { label: "Diagnostic heart rate rise", value: "Sustained rise of at least 30 beats/min within 10 minutes of standing or tilt (at least 40 at ages 12–19), without orthostatic hypotension [r1]" },
    { label: "Duration", value: "Symptoms for at least 3 months, with other causes excluded [r1]" },
    { label: "Typical person", value: "Female aged about 12–50, with a female to male ratio above 4:1 [r1]" },
    { label: "Key test", value: "Supine then 10-minute standing test with heart rate and blood pressure [r1]" },
    { label: "Exercise", value: "Start recumbent, progress slowly to upright; symptoms can feel worse in the first weeks [r1]" }
  ],
  overview: "Postural orthostatic tachycardia syndrome (POTS) is a chronic disorder of orthostatic intolerance. On standing, heart rate rises excessively and the person feels light-headed, shaky, weak, foggy or has palpitations, and feels better lying down. Blood pressure does not fall significantly, which separates it from orthostatic hypotension [r1].\n\nIt is more than a fast heart. Fatigue, headache, gut symptoms and exercise intolerance are common, and it can badly disrupt school, work and daily life [r1]. The causes differ between people: low blood volume, pooling of blood in the legs or gut, high sympathetic activity, deconditioning with a small heart and, possibly, immune factors [r1].\n\nPhysiotherapists play a central part through education, pacing, compression advice and a graded program that begins lying or sitting.",

  epidemiology: {
    text: "Prevalence has not been properly studied; estimates of 0.2–1% of the United States population rest largely on clinical experience [r1]. Onset often follows a trigger such as a viral infection, physical trauma including concussion, pregnancy or surgery, or symptoms build slowly. A preceding viral infection is reported in 20–50% of patients [r1]. POTS has been widely reported after COVID-19 [r2,r3]. Migraine, hypermobile Ehlers-Danlos syndrome and autoimmune disease often coexist [r1].",
    riskFactors: {
      intrinsic: ["Female sex [r1]", "Adolescence and young adulthood [r1]", "Hypermobile Ehlers-Danlos syndrome or hypermobility spectrum disorder [r1]", "Family history of POTS or orthostatic intolerance (non-modifiable) [r1]"],
      extrinsic: ["Recent viral infection, including SARS-CoV-2 [r1,r2]", "Prolonged bed rest and deconditioning (modifiable) [r1]", "Concussion, surgery or pregnancy as triggers [r1]", "Low fluid and salt intake, heat, alcohol and large meals worsen symptoms (modifiable; clinical convention)"]
    }
  },

  mechanism: {
    summary: "Standing moves blood into the legs and abdomen, so less returns to the heart. In POTS the blood volume is often low, veins may not constrict well and the heart may be small, so each beat pumps less. The sympathetic system raises heart rate to compensate, and the person feels the strain.",
    sequence: [
      "The person stands up and blood shifts towards the legs and gut.",
      "Venous return and stroke volume fall more than usual.",
      "Baroreceptors increase sympathetic drive.",
      "Heart rate climbs while blood pressure is maintained.",
      "Dizziness, palpitations, tremor, weakness and brain fog appear.",
      "Lying down restores venous return and symptoms ease quickly.",
      "Avoiding upright activity leads to deconditioning, which feeds the cycle."
    ],
    variants: [
      { name: "Low blood volume (hypovolaemic) features", description: "Plasma and red cell volume deficits are common [r1]." },
      { name: "Neuropathic features", description: "Partial loss of sympathetic nerve supply in the legs, causing venous pooling [r1]." },
      { name: "Hyperadrenergic features", description: "Tremor, anxiety, migraine and chest pain with high catecholamines [r1]." },
      { name: "Deconditioning", description: "Small heart and low stroke volume; improves with training [r4]. These features overlap and are not separate diseases [r1]." }
    ]
  },

  anatomy: {
    text: "On standing, the leg and splanchnic veins can hold extra blood. The calf and thigh muscle pumps push it back to the heart, sympathetic nerves tighten the small vessels, and the kidneys with the renin–angiotensin–aldosterone system maintain blood volume. Baroreceptors in the neck and aorta adjust heart rate from beat to beat.",
    structures: [
      { name: "Leg and abdominal veins", role: "Capacity vessels that hold much of the blood volume" },
      { name: "Calf and thigh muscle pump", role: "Returns venous blood to the heart" },
      { name: "Sympathetic nerves and arterioles", role: "Constrict vessels on standing" },
      { name: "Heart", role: "Stroke volume multiplied by heart rate gives cardiac output" },
      { name: "Kidneys and hormones", role: "Hold salt and water to maintain blood volume" }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is no single tissue lesion. Low blood volume, redistribution of blood to the legs or gut, and cardiac deconditioning all reduce stroke volume when upright, and the heart rate rises to compensate [r1].\n\nIn one study of 27 patients compared with 16 healthy controls, left ventricular mass and blood volume were smaller in POTS, and autonomic baroreflex function was similar [r4]. After 3 months of training, ventricular mass rose by about 12% and blood volume by about 7% [r4]. Autoantibodies to autonomic receptors have been reported but a causal role is not established [r1].",
    structures: [
      { name: "Blood volume", effect: "Often lower than expected for body size [r1]" },
      { name: "Heart", effect: "Smaller mass and stroke volume in deconditioned people [r4]" },
      { name: "Small sympathetic fibres", effect: "Reduced in some people, impairing vessel constriction [r1]" }
    ],
    muscles: [
      { name: "Calf and thigh muscles", effect: "Weakness and low bulk reduce the muscle pump" },
      { name: "Cardiac muscle", effect: "Remodels smaller with inactivity and larger again with training [r4,r5]" },
      { name: "Neck, trunk and limb muscles", effect: "Fatigue and pain are common; hypermobility adds joint instability" }
    ],
    cellular: [
      { phase: "Trigger", timing: "Days to weeks", description: "Infection, injury or bed rest may start the disorder." },
      { phase: "Volume and hormone changes", timing: "Ongoing", description: "The kidney and renin–angiotensin system do not expand volume as expected [r1]." },
      { phase: "Deconditioning", timing: "Weeks to months", description: "Less activity reduces blood volume, heart size and muscle pump capacity." },
      { phase: "Training adaptation", timing: "Months", description: "Blood volume and heart mass increase with graded exercise [r4]." }
    ],
    systems: [
      { system: "Autonomic", effect: "Raised sympathetic response to upright posture" },
      { system: "Neurological", effect: "Headache, brain fog, fatigue" },
      { system: "Gastrointestinal", effect: "Nausea, bloating, altered bowel habit and dysmotility [r1]" },
      { system: "Musculoskeletal", effect: "Deconditioning; hypermobility-related pain" },
      { system: "Psychological", effect: "Anxiety and low mood can follow disability; symptoms are not explained by anxiety alone" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "A long-term condition with flares. Some people recover substantially but most report ongoing symptoms with relapses [r1]. Phases below describe a rehabilitation course.",
    healing: [
      { phase: "Stabilise: diagnosis, education, fluids and compression", startDay: 0, endDay: 28, description: "Reduce daily symptom load before raising training." },
      { phase: "Recumbent training", startDay: 7, endDay: 56, description: "Aerobic and leg strength work lying or sitting." },
      { phase: "Progression to upright", startDay: 56, endDay: 180, description: "Gradual return to upright cycling, walking and daily tasks." }
    ],
    milestones: [
      { label: "Tolerates recumbent sessions", day: 28, note: "Typical, not fixed" },
      { label: "Training review", day: 90, note: "Trial programs ran about 3 months [r4,r5]" },
      { label: "Upright activity routine", day: 180 }
    ],
    returnToSport: "Return to study, work and sport is graded and symptom-guided, often over months. There is no set time."
  },

  clinicalPresentation: {
    symptoms: [
      "Light-headedness, palpitations, tremor or weakness when upright, eased by lying down [r1]",
      "Fatigue, brain fog, blurred vision, headache",
      "Exercise intolerance and slow recovery after exertion",
      "Heat, meals, menstruation and long standing make symptoms worse",
      "Nausea and other gut symptoms"
    ],
    signs: [
      "Excessive heart rate rise on standing with maintained blood pressure [r1]",
      "Purple-blue discolouration of the feet on standing in some people",
      "Possible joint hypermobility",
      "Normal heart examination and resting ECG apart from rate"
    ]
  },

  assessment: {
    subjective: [
      "Onset, triggers, and pattern of symptoms in different postures, heat, meals and time of day",
      "Syncope or near-syncope, falls, chest pain, symptoms during (not just after) exertion",
      "Post-exertional symptom worsening lasting a day or more, which changes the exercise approach (screen for ME/CFS)",
      "Medicines: stimulants, some antidepressants and other drugs can raise heart rate [r1]; note midodrine, fludrocortisone, beta-blockers or ivabradine",
      "Fluid and salt intake, sleep, eating, menstrual cycle, pregnancy, hypermobility, migraine and gut symptoms"
    ],
    observation: ["Posture, fidgeting or leg crossing when standing", "Skin colour change in the legs, sweating, pallor", "Fatigue during the session"],
    palpation: ["Pulse rate and rhythm supine and standing", "Peripheral temperature and oedema"],
    rangeOfMotion: ["Beighton score and joint screen for hypermobility"],
    strength: ["Calf, quadriceps, hip extensor and trunk endurance", "Sit-to-stand count if tolerated"],
    neuro: ["Sensation in the feet if small fibre neuropathy is suspected", "Screen for new focal signs, which need medical review"],
    functional: [
      "Standing tolerance time and daily upright time",
      "Recumbent bike or rower test with heart rate and rating of perceived exertion"
    ],
    specialTests: [
      {
        name: "Active stand test (10 minutes)",
        purpose: "Screen for the diagnostic heart rate response and exclude orthostatic hypotension",
        procedure: "Lie quietly, record heart rate and blood pressure, then stand with minimal movement and record at intervals for 10 minutes, noting symptoms (timing of readings is a clinical convention). Have a chair or couch behind and a person alongside.",
        positive: "Sustained rise of at least 30 beats/min (at least 40 at ages 12–19) without a sustained systolic fall of 20 mmHg or more, with symptoms; diagnosis also needs 3 months of symptoms and other causes excluded [r1].",
        refs: ["r1"]
      },
      {
        name: "Head-up tilt table test",
        purpose: "Specialist assessment when standing is not possible or other disorders are suspected",
        procedure: "Performed in an autonomic or cardiology service.",
        positive: "Heart rate criteria met without hypotension [r1].",
        refs: ["r1"]
      }
    ],
    clinicalRules: [
      { name: "Consensus diagnostic criteria", description: "Heart rate rise, no orthostatic hypotension, frequent symptoms relieved by lying, at least 3 months, and no other explanation such as anaemia, hyperthyroidism, phaeochromocytoma, dehydration, infection, fever, pain, drugs that raise heart rate, anorexia nervosa, a primary anxiety disorder or severe deconditioning from bed rest [r1]. Criteria are not established under 12 years [r1]." }
    ],
    outcomeMeasures: [
      { name: "Orthostatic symptom scale (for example the Vanderbilt Orthostatic Symptom Score)", use: "Track symptom burden" },
      { name: "SF-36 or similar quality of life measure", use: "Function; used in exercise trials [r5]" },
      { name: "Daily upright time and activity diary", use: "Participation and pacing" }
    ],
    imaging: [
      { modality: "12-lead ECG", indication: "All suspected cases [r1]", findings: "Excludes arrhythmia and pre-excitation" },
      { modality: "Blood tests", indication: "All suspected cases: blood count, electrolytes, thyroid function [r1]", findings: "Excludes anaemia and thyroid disease. Iron studies are often added, and catecholamine testing if phaeochromocytoma is suspected (clinical convention)" },
      { modality: "Echocardiogram or Holter monitor", indication: "Exertional symptoms, syncope, abnormal ECG or murmur (clinical convention)", findings: "Structural disease or arrhythmia" }
    ]
  },

  differentials: [
    { name: "Orthostatic hypotension", id: "orthostatic-hypotension", distinguishing: "Blood pressure falls on standing; POTS does not [r1]." },
    { name: "Atrial fibrillation or other arrhythmia", id: "atrial-fibrillation", distinguishing: "Abrupt onset, irregular pulse, not tied to posture." },
    { name: "Hypertrophic cardiomyopathy", id: "hypertrophic-cardiomyopathy", distinguishing: "Exertional syncope, family history, abnormal ECG." },
    { name: "Long COVID", id: "long-covid", distinguishing: "Wider symptom cluster after infection; POTS may be part of it [r2,r3]." },
    { name: "Vasovagal syncope", distinguishing: "Episodes with triggers and a fall in blood pressure and heart rate." },
    { name: "Anaemia, hyperthyroidism, phaeochromocytoma, dehydration, medicines, anxiety disorder", distinguishing: "Explain the tachycardia and must be excluded [r1]." }
  ],
  redFlags: [
    "Fainting during exercise, or while lying down: stop and arrange urgent cardiac assessment.",
    "Chest pain, unusual breathlessness, a very fast or irregular pulse that does not settle lying down, or family history of sudden death: call an ambulance or obtain urgent medical review.",
    "A new swollen painful calf or sudden breathlessness: possible deep vein thrombosis or pulmonary embolism. Call an ambulance.",
    "New weakness, speech or vision change: possible stroke. Call an ambulance.",
    "Weight loss, very low food intake, or thoughts of self-harm: urgent medical or mental health referral."
  ],

  management: {
    principles: "Start with a correct diagnosis and clear explanation [r1]. Reduce daily triggers, build blood volume where safe, support venous return and then train gradually from recumbent to upright. Medicines are added for persisting symptoms. Set goals around function, and plan for flares.",
    medical: [
      { name: "Review and withdraw exacerbating medicines", description: "Stimulants and noradrenaline reuptake inhibitors, among others, can worsen tachycardia [r1]. Changes are for the prescriber.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Higher fluid and salt intake", description: "Consensus advice is 2–3 L of fluid a day with extra sodium [r1]. In a crossover trial of 14 patients, 6 days of a high-sodium diet compared with a low-sodium diet raised plasma volume and reduced the standing heart rate rise, but the rise stayed higher than in healthy controls [r6]. Not suitable without medical approval in hypertension, heart or kidney disease, liver disease, oedema or pregnancy (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r1", "r6"] },
      { name: "Medicines for symptoms (midodrine, fludrocortisone, low-dose beta-blocker, ivabradine)", description: "No medicine is approved by the US regulator for POTS and evidence is not robust [r1]. Physio relevance: beta-blockers and ivabradine lower heart rate; midodrine can raise supine blood pressure; fludrocortisone can lower potassium and cause oedema.", evidence: "very-limited", recommendation: "consider", refs: ["r1"] },
      { name: "Routine long-term intravenous saline", description: "Not recommended for routine care because of catheter complications [r1].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Graded recumbent-to-upright exercise", description: "Recumbent bike, rowing or swimming plus leg strength, moving to upright over months. In one program 19 of 25 participants completed 3 months and 10 of those 19 no longer met POTS criteria [r4]. The studies are small and mostly uncontrolled, and completers may differ from those who stop.", evidence: "limited", recommendation: "recommended", refs: ["r1", "r4", "r7"] },
      { name: "Exercise compared with propranolol", description: "In a study of 19 patients who took propranolol or placebo for 4 weeks and then trained for 3 months, both propranolol and training lowered standing heart rate, but quality of life improved after training and not after propranolol [r5]. It was not a parallel randomised comparison of the two.", evidence: "very-limited", recommendation: "consider", refs: ["r5"] },
      { name: "Waist-high and abdominal compression", description: "In a crossover tilt study of 30 people, heart rate during tilt was 109 beats/min with no compression and 92 beats/min with full abdominal and leg compression, with fewer symptoms. Lower leg compression alone did much less (103 beats/min). It measured immediate effects only [r8]. Check arterial supply and skin before use (clinical convention).", evidence: "limited", recommendation: "recommended", refs: ["r8", "r1"] },
      { name: "Education, pacing and trigger management", description: "Attention to heat, large meals and excessive exercise can prevent worsening [r1]. Counter-manoeuvres such as leg crossing and tensing, sitting before standing, and a cool environment are common advice (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Fixed incremental exercise in people with post-exertional symptom worsening", description: "If activity is followed by a delayed flare lasting a day or more, do not push a fixed progression; use energy management and medical review (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Starting with upright treadmill running", description: "Often poorly tolerated early; begin recumbent [r1].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1"] }
    ],
    education: [
      "Your symptoms have a physical basis; a fast heart is compensating for less blood returning.",
      "Exercise helps many people, but it often feels worse for the first few weeks before it helps [r1].",
      "Drink through the day; increase salt only if your doctor agrees.",
      "Rise in stages: sit, move your feet, then stand.",
      "Sit or lie down at the first sign of fainting."
    ]
  },

  rehab: {
    overview: "Begin below the symptom limit, lying or sitting, and add time before intensity and upright posture. Exercise on about 4 days a week for 30 minutes or more is a consensus target to work towards [r1]. Use rating of perceived exertion, because heart rate runs high. Screen for post-exertional worsening before and during the program.",
    stages: [
      {
        name: "Foundations",
        timeframe: "Weeks 0–4",
        goals: ["Understand the condition", "Establish fluid, compression and sleep habits", "Start short horizontal exercise"],
        precautions: ["Salt and fluid targets only with medical approval", "No post-exertional flare lasting into the next day (clinical convention)"],
        exercises: [
          { name: "Ankle pumps before getting up", dosage: "20 reps before each rise", cues: "Then sit for a moment before standing", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Recumbent cycle or rowing, easy", dosage: "5–15 minutes, 3 days a week, RPE 10–12", cues: "Stay reclined or seated; cool room, water nearby", figure: { pose: "ex-row", view: "lateral" } },
          { name: "Bridge", dosage: "2 × 8–10", cues: "Breathe steadily; lower slowly", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Side-lying clamshell", dosage: "2 × 10 each side", cues: "Small controlled range, especially if hypermobile", figure: { pose: "ex-clamshell", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Tolerates 15 minutes without next-day worsening", "No fainting", "Daily symptoms stable"]
      },
      {
        name: "Recumbent build-up",
        timeframe: "Weeks 4–10",
        goals: ["Reach 30 minutes of recumbent aerobic work", "Strengthen legs and trunk twice a week"],
        precautions: ["Cool down lying or sitting; do not stop abruptly upright", "Step back a level during illness or flare"],
        exercises: [
          { name: "Recumbent or semi-reclined cycle", dosage: "20–35 minutes, 3–4 days a week, mostly RPE 12–14", cues: "Add minutes before effort", figure: { pose: "ex-bed-cycle", view: "lateral", props: ["hospital-bed"] } },
          { name: "Seated or lying leg strength (knee extension)", dosage: "2–3 × 10–15", cues: "Avoid breath-holding", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Single-leg bridge", dosage: "2 × 8 each side", cues: "Keep the pelvis level", figure: { pose: "ex-single-leg-bridge", view: "lateral", props: ["mat"] } },
          { name: "Dead bug", dosage: "2 × 8 each side", cues: "Slow and controlled", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["30 minutes recumbent exercise tolerated for 2 weeks", "Recovers by the next day", "Ready to try upright bike"]
      },
      {
        name: "Move upright",
        timeframe: "Months 3–6",
        goals: ["Introduce upright cycling then walking", "Build standing strength"],
        precautions: ["Keep compression on if it helps", "Keep a chair close during standing work"],
        exercises: [
          { name: "Upright static cycle", dosage: "30 minutes, 3–4 days a week", cues: "Alternate with recumbent days at first", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand then squat", dosage: "2–3 × 10", cues: "Exhale on the way up", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Calf raise", dosage: "3 × 12–15", cues: "Hold support; strengthens the muscle pump", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Treadmill walk", dosage: "10 minutes building to 30", cues: "Stop before near-faintness", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } }
        ],
        progressionCriteria: ["Upright exercise tolerated without flare", "Improved standing tolerance", "Confident with self-monitoring"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Maintain training", "Return to study, work and recreation", "Flare plan"],
        precautions: ["After a flare or illness, restart at an earlier stage"],
        exercises: [
          { name: "Mixed aerobic exercise", dosage: "30 minutes or more, 4 days a week [r1]", cues: "Choose enjoyable options", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Lower-body and trunk strength", dosage: "2 days a week", cues: "Progress load slowly", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Sport-specific or recreational activity", dosage: "Graded, symptom-guided", cues: "Hydrate and avoid heat", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Stable routine for 3 months", "Goals met or revised", "Knows when to seek review"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Cardiac causes excluded and no exertional syncope",
      "Tolerates sport-length upright exercise without near-fainting",
      "Recovers by the next day",
      "Athlete checks anti-doping status of medicines such as midodrine or beta-blockers"
    ],
    tests: ["Graded exercise with heart rate, blood pressure and symptoms", "Repeat stand test (symptoms matter as much as the number)"]
  },
  prognosis: "The natural history is poorly studied. A subset recover substantially, but most report chronic symptoms with recurrent exacerbations [r1]. Exercise programs have improved fitness, heart size and blood volume in those who complete them [r4,r7].",
  prevention: [
    "Keep people moving, even lying down, during illness or bed rest (clinical convention)",
    "Recognise orthostatic symptoms early after infection, concussion or surgery",
    "Maintain fluid intake in heat"
  ],
  clinicalPearls: [
    "A lying-to-standing heart rate check takes minutes and is often not done; record blood pressure as well.",
    "Warn people that early training can feel worse before better [r1], but separate that from delayed post-exertional crashes.",
    "Compression to the waist matters more than knee-high stockings [r8].",
    "Hypermobile people need joint-friendly, closed-chain progressions.",
    "Do not tell people it is just anxiety or deconditioning."
  ],
  related: ["orthostatic-hypotension", "long-covid", "concussion", "migraine"],

  safety: {
    beforeTreatment: [
      "Confirm a medical diagnosis with cardiac and other causes excluded, including an ECG and bloods [r1].",
      "Record supine and standing heart rate, blood pressure and symptoms (clinical convention; follow local policy).",
      "Ask about fainting, falls, recent illness, post-exertional worsening, pregnancy, eating, and new medicines (clinical convention).",
      "Before advising salt or fluid loading, check for hypertension, heart, kidney or liver disease, oedema and pregnancy, and get medical approval (clinical convention)."
    ],
    stopCriteria: [
      "Fainting or near-fainting: lie the person down with legs raised, recheck observations and do not resume upright work that day (clinical convention; follow local policy).",
      "Chest pain, unusual breathlessness, irregular pulse, or heart rate that stays very high after lying down: stop and obtain urgent medical assessment or call an ambulance (clinical convention; follow local policy).",
      "A fall in blood pressure on standing or exercise, or new neurological signs: stop and seek medical review (clinical convention; follow local policy)."
    ],
    precautions: [
      "Guard standing tests and early upright exercise; have a couch or chair behind (clinical convention).",
      "Avoid hot rooms; heat is a recognised aggravator [r1]. Take care with hot pools and prolonged still standing (clinical convention).",
      "In pregnancy or when planning it, ask the doctor to review medicines (ivabradine is contraindicated) and salt advice, follow antenatal exercise guidance and avoid long periods flat on the back after mid-pregnancy (clinical convention; check product information).",
      "On midodrine, avoid lying flat for long soon after a dose without medical advice, because of supine hypertension (clinical convention).",
      "Do not use heart-rate targets alone; use perceived exertion, especially with beta-blockers or ivabradine (clinical convention)."
    ]
  },

  references: [
    { id: "r1", citation: "Vernino S, Bourne KM, Stiles LE, et al. Postural orthostatic tachycardia syndrome (POTS): State of the science and clinical care from a 2019 National Institutes of Health Expert Consensus Meeting - Part 1. Auton Neurosci. 2021;235:102828.", pmid: "34144933", doi: "10.1016/j.autneu.2021.102828", type: "consensus-statement", year: 2021 },
    { id: "r2", citation: "Chadda KR, Blakey EE, Huang CL, et al. Long COVID-19 and postural orthostatic tachycardia syndrome- is dysautonomia to be blamed? Front Cardiovasc Med. 2022;9:860198.", pmid: "35355961", doi: "10.3389/fcvm.2022.860198", type: "narrative-review", year: 2022 },
    { id: "r3", citation: "Fedorowski A, Fanciulli A, Raj SR, et al. Cardiovascular autonomic dysfunction in post-COVID-19 syndrome: a major health-care burden. Nat Rev Cardiol. 2024;21(6):379-95.", pmid: "38163814", doi: "10.1038/s41569-023-00962-3", type: "narrative-review", year: 2024 },
    { id: "r4", citation: "Fu Q, Vangundy TB, Galbreath MM, et al. Cardiac origins of the postural orthostatic tachycardia syndrome. J Am Coll Cardiol. 2010;55(25):2858-68.", pmid: "20579544", doi: "10.1016/j.jacc.2010.02.043", type: "cohort", year: 2010 },
    { id: "r5", citation: "Fu Q, Vangundy TB, Shibata S, et al. Exercise training versus propranolol in the treatment of the postural orthostatic tachycardia syndrome. Hypertension. 2011;58(2):167-75.", pmid: "21690484", doi: "10.1161/HYPERTENSIONAHA.111.172262", type: "cohort", year: 2011 },
    { id: "r6", citation: "Garland EM, Gamboa A, Nwazue VC, et al. Effect of high dietary sodium intake in patients with postural tachycardia syndrome. J Am Coll Cardiol. 2021;77(17):2174-84.", pmid: "33926653", doi: "10.1016/j.jacc.2021.03.005", type: "rct", year: 2021 },
    { id: "r7", citation: "Fu Q, Levine BD. Exercise in the postural orthostatic tachycardia syndrome. Auton Neurosci. 2015;188:86-9.", pmid: "25487551", doi: "10.1016/j.autneu.2014.11.008", type: "narrative-review", year: 2015 },
    { id: "r8", citation: "Bourne KM, Sheldon RS, Hall J, et al. Compression garment reduces orthostatic tachycardia and symptoms in patients with postural orthostatic tachycardia syndrome. J Am Coll Cardiol. 2021;77(3):285-96.", pmid: "33478652", doi: "10.1016/j.jacc.2020.11.040", type: "rct", year: 2021 }
  ],

  animation: {
    title: "Why the heart races on standing",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 1.8, actor: "person", pose: "stand", root: { x: 0 } },
          { t: 3.8, actor: "person", pose: "dizzy-sway", root: { x: 0 } },
          { t: 5.5, actor: "person", pose: "sit-head-hold", root: { x: 0 } },
          { t: 7, actor: "person", pose: "sit-head-hold", root: { x: 0 } }
        ],
        props: [{ type: "chair" }],
        highlights: [{ t: [2.5, 5.5], at: "chest" }],
        captions: [
          { t: 0, text: "A young adult stands up from a chair." },
          { t: 2.5, text: "The heart races and they feel shaky and light-headed." },
          { t: 5.2, text: "Sitting or lying down eases the symptoms." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Looking at blood in the leg veins." }] },
      {
        type: "closeup", label: "Leg pooling", duration: 9, scene: "leg-vessels",
        actions: [
          { t: 0, do: "camera", at: "midCalf", zoom: 2.5, dur: 1 },
          { t: 0, do: "fade", target: "calfMuscles", to: 0.1 },
          { t: 0, do: "fade", target: "tibia", to: 0.25 },
          { t: 0, do: "fade", target: "fibula", to: 0.25 },
          { t: 0, do: "fade", target: "tibialArteries", to: 0.15 },
          { t: 0, do: "label", target: "calfVeins", at: "calfVeinSinus", text: "Deep calf veins" },
          { t: 1.5, do: "dilate", target: "calfVeins", amount: 1, dur: 2 },
          { t: 2, do: "dilate", target: "poplitealVein", amount: 1, dur: 2 },
          { t: 3.5, do: "label", target: "calfVeins", at: "calfVeinSinus", text: "Blood pools" },
          { t: 3.5, do: "highlight", target: "calfVeins" },
          { t: 5.7, do: "fade", target: "calfMuscles", to: 1 },
          { t: 5.7, do: "unhighlight", target: "calfVeins" },
          { t: 6, do: "contract", target: "calfMuscles", amount: 0.9 },
          { t: 6.2, do: "flow", target: "femoralVein" },
          { t: 6.2, do: "label", target: "calfMuscles", text: "Muscle pump" }
        ],
        captions: [
          { t: 0, text: "Upright, gravity draws blood into the leg and abdominal veins." },
          { t: 3.5, text: "Less blood returns, so the heart beats faster to keep output up." },
          { t: 6, text: "Leg muscles squeeze blood back; training and compression help." }
        ]
      },
      {
        type: "micro", label: "Vessel tone", duration: 9, tissue: "autonomic-vessel",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "standing" }, { t: 3, stage: "failed-constriction" }, { t: 4.5, stage: "pooling" }, { t: 6, stage: "tachycardia" }, { t: 7.5, stage: "compression-and-training" }
        ],
        captions: [
          { t: 0, text: "Sympathetic nerves set the tone of small vessels." },
          { t: 1.5, text: "On standing they should tighten." },
          { t: 3, text: "In some people with POTS the response in the legs is weak." },
          { t: 4.5, text: "Blood collects below the heart." },
          { t: 6, text: "Heart rate climbs to compensate." },
          { t: 7.5, text: "Compression, fluids and graded training support venous return." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C4" }
};
