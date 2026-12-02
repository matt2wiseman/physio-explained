export default {
  id: "chronic-exertional-compartment-syndrome",
  name: "Chronic exertional compartment syndrome",
  shortName: "CECS (compartment syndrome)",
  aka: ["CECS", "chronic compartment syndrome", "exercise-induced compartment syndrome", "exertional compartment syndrome", "chronic anterior compartment syndrome", "exercise-related leg pain", "functional compartment syndrome"],
  region: "lower-leg",
  tissues: ["muscle", "fascia"],
  onset: "gradual",
  mechanismType: ["overuse"],
  populations: ["young active adults aged 15–25", "runners", "military personnel", "athletes in running and jumping sports"],
  sports: ["running", "athletics", "soccer", "australian football", "basketball", "netball", "military training"],
  urgency: "routine",
  summary: "Reproducible exertional leg pain and tightness from raised compartment pressure, settling quickly with rest. The anterior compartment is most often involved. Treatment is gait retraining or fasciotomy.",
  keyFacts: [
    { label: "Typical recovery", value: "No reliable timeline. A 6-week running-style program gave gains in small series; fasciotomy helped about two-thirds of young athletes" },
    { label: "Return to sport", value: "Symptom-guided graded running after gait retraining; after fasciotomy, per the surgeon's protocol and symptom response" },
    { label: "Key test", value: "Dynamic intracompartmental pressure testing, though the pressure criteria overlap the range in healthy people" },
    { label: "Imaging", value: "Exercise MRI, near-infrared spectroscopy and pressure testing have similar sensitivity; imaging also excludes other causes" },
    { label: "Peak age", value: "15–25 years in one review; mean age 26.6 in a surgical systematic review" },
    { label: "Compartments", value: "Anterior 51%, lateral 33%, deep posterior 13%, superficial posterior 3% in surgical series" }
  ],
  overview: "Chronic exertional compartment syndrome (CECS) is exercise-related leg pain, tightness and sometimes weakness or paraesthesia that builds at a reproducible point in exercise and settles quickly after stopping. It is thought to result from an exercise-related rise in pressure within one or more fascial compartments, which compromises circulation and muscle function [r1,r2]. It mainly affects young, physically active people aged 15–25 and is under-diagnosed [r2].\n\nThe cause is not fully understood [r3]. The pressure criteria used for diagnosis overlap the range found in healthy people, which challenges both the diagnostic thresholds and the underlying pathophysiology [r4]. In surgical series the anterior compartment was most often involved (51%), then the lateral (33%), the deep posterior (13%) and the superficial posterior (3%) compartment [r5]. Conservative options include activity modification, gait retraining and botulinum toxin injections, and fasciotomy is used for persistent symptoms [r3,r2]. Outcomes after surgery are good in many but not all athletes: about two-thirds of young athletic patients had a successful result in a systematic review [r5], and in a large military cohort nearly half reported symptom recurrence [r6].",

  epidemiology: {
    text: "A systematic review of 24 surgical studies (1,596 patients) found a mean age of 26.6 years, with 70% male patients; the groups were mostly military personnel (54%) and athletes (29%), of whom 83% were recreational. The anterior compartment was involved in 51%, the lateral in 33%, the deep posterior in 13% and the superficial posterior in 3% [r5]. In a cohort of 611 military patients who had fasciotomy, the average age was 28.0 years and 91.8% were male [r6]. A recent review describes CECS as under-diagnosed, affecting people aged 15–25, and typically bilateral [r2]. The male predominance in surgical series probably reflects the military populations studied, and true population incidence has not been well defined in the sources reviewed.",
    riskFactors: {
      intrinsic: [
        "Young age, typically 15–25 years [r2]",
        "Male sex in surgical and military series (70% and 91.8%), although these samples are skewed toward military populations [r5,r6]",
        "Bilateral involvement is typical, which may reflect shared anatomical or mechanical factors [r2]",
        "Muscle herniae through the fascia on examination (45.9% of patients with CECS versus 12.9% of those without in a retrospective study) [r7]"
      ],
      extrinsic: [
        "Running and other repetitive high-impact exercise: CECS occurs almost exclusively with running [r1]",
        "Military training and marching, where large numbers of cases are reported [r5]",
        "Heel-strike running mechanics (modifiable): a shift to forefoot running lowered intracompartmental pressure in small series, which suggests mechanics contribute [r1,r8]"
      ]
    }
  },

  mechanism: {
    summary: "CECS develops over weeks of repeated exercise rather than from a single injury. During exercise, intramuscular pressure rises within a compartment bounded by bone, interosseous membrane and deep fascia. The rise compromises circulation, limits muscle function and causes pain [r1]. The precise cause is unknown, and the commonly used pressure criteria do not clearly separate patients from healthy people [r3,r4]. Symptoms subside quickly after stopping [r2].",
    sequence: [
      "The athlete starts a run or march at normal pace; the leg muscles work with each stride and the foot strike repeatedly loads the lower leg.",
      "Muscle blood flow and volume rise during sustained exertion inside a closed fascial compartment that cannot expand much.",
      "Intramuscular pressure climbs and stays high; pressure after exercise is the basis of the commonly used diagnostic criteria [r7].",
      "Raised pressure compromises circulation and muscle function [r1].",
      "Tightness, pain, cramping, weakness and sometimes paraesthesia develop [r3], typically at a reproducible time or distance into exercise (clinical presentation).",
      "The athlete stops, pressure falls and symptoms subside quickly [r2].",
      "The same pattern repeats in the next session until the mechanics, load or compartment are changed."
    ],
    variants: [
      { name: "Anterior compartment CECS (most common)", description: "Tibialis anterior, extensor digitorum longus and extensor hallucis longus; involved in 51% of surgical cases. The deep peroneal nerve runs within the compartment, so numbness in the first web space and weak dorsiflexion can occur (anatomical inference; paraesthesia and weakness are listed as CECS features in [r3]) [r5]." },
      { name: "Lateral compartment CECS", description: "Peroneal muscles; involved in 33% of surgical cases and often together with the anterior compartment [r5]." },
      { name: "Deep posterior compartment CECS", description: "Tibialis posterior, flexor digitorum longus and flexor hallucis longus; involved in 13% of surgical cases. Its symptoms overlap with medial tibial stress syndrome and are difficult to separate clinically [r5,r9]." },
      { name: "Superficial posterior compartment CECS", description: "Gastrocnemius and soleus; the least common (3% of surgical cases) [r5]." }
    ]
  },

  anatomy: {
    text: "The lower leg has four fascial compartments bounded by the tibia, fibula, interosseous membrane and deep crural fascia. The anterior compartment contains tibialis anterior, extensor digitorum longus, extensor hallucis longus, the anterior tibial artery and the deep peroneal nerve. The lateral compartment contains peroneus longus and brevis with the superficial peroneal nerve. The superficial posterior compartment contains gastrocnemius and soleus, and the deep posterior compartment contains tibialis posterior, flexor digitorum longus and flexor hallucis longus with the posterior tibial neurovascular bundle. Surgical series show the anterior compartment is involved most often, followed by the lateral compartment [r5].",
    structures: [
      { name: "Anterior compartment", role: "Ankle and toe dorsiflexors; the compartment most often affected in CECS (51% of surgical cases) [r5]" },
      { name: "Lateral compartment", role: "Evertors of the foot (peroneals); involved in about one-third of surgical cases [r5]" },
      { name: "Deep posterior compartment", role: "Foot inverters and toe flexors; symptoms overlap with medial tibial stress syndrome [r9]" },
      { name: "Superficial posterior compartment", role: "Gastrocnemius and soleus, the main plantarflexors; least often affected [r5]" },
      { name: "Deep crural fascia", role: "Fibrous sleeve that limits compartment expansion; fascial defects through which muscle herniates are more common in CECS [r7]" },
      { name: "Deep peroneal nerve and anterior tibial artery", role: "Run within the anterior compartment, so raised pressure can cause paraesthesia and weakness [r3]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The accepted model is that exercise raises pressure within a compartment and that this pressure compromises circulation and muscle function, which causes pain [r1]. Pedowitz and colleagues proposed diagnostic criteria based on intramuscular pressures recorded before and after exercise: a pre-exercise pressure of 15 mmHg or more, a 1-minute post-exercise pressure of 30 mmHg or more, or a 5-minute post-exercise pressure of 20 mmHg or more [r7]. A systematic review of 38 studies found that, except for relaxation pressure, these criteria overlap the ranges recorded in healthy subjects, and several studies reported mean pressures that would be called positive in people with no symptoms [r4].\n\nThe pathophysiology is therefore poorly understood [r4,r3]. In a prospective study of 50 patients, intracompartmental pressure at a 35 mmHg cutoff had a sensitivity of 77%, near-infrared spectroscopy 85%, and MRI had similar sensitivity, with lower specificity at a given sensitivity [r10]. These findings suggest that raised pressure is part of the picture but that other mechanisms, such as fascial properties, muscle changes and perfusion, may contribute. Unlike acute compartment syndrome, CECS is reversible and does not usually cause necrosis; symptoms settle with rest (clinical convention).",
    structures: [
      { name: "Muscle within the affected compartment", effect: "Swells with exertion inside a closed compartment; pressure rises and perfusion is compromised [r1]" },
      { name: "Deep crural fascia", effect: "Limits expansion; fascial hernias are found more often in CECS (45.9% versus 12.9%) [r7]" },
      { name: "Deep peroneal nerve (anterior compartment)", effect: "Irritated by raised pressure: paraesthesia and weakness of dorsiflexion [r3]" },
      { name: "Vessels", effect: "Circulation is compromised while pressure is high [r1]" }
    ],
    muscles: [
      { name: "Tibialis anterior, EDL and EHL (anterior)", effect: "Tightness, cramping and weakness of dorsiflexion at a reproducible point in exercise; weakness of dorsiflexion can accompany nerve involvement [r3]" },
      { name: "Peroneals (lateral)", effect: "Lateral leg tightness; usually together with anterior symptoms [r5]" },
      { name: "Tibialis posterior and long toe flexors (deep posterior)", effect: "Deep medial leg pain overlapping with MTSS [r9]" },
      { name: "Gastrocnemius and soleus (superficial posterior)", effect: "Calf tightness, uncommon as a CECS site [r5]" },
      { name: "Muscle activation changes", effect: "Data on inhibition, atrophy or altered recruitment in CECS were not found in the sources reviewed; forefoot running shifted load away from the anterior compartment in small series [r1]." }
    ],
    cellular: [
      { phase: "Exertion and muscle swelling", timing: "Minutes into exercise", description: "Muscle blood flow and volume rise within the compartment and the fascial sleeve limits expansion (accepted physiology; not stated in the cited abstracts)." },
      { phase: "Pressure rise", timing: "During sustained exercise", description: "Intramuscular pressure rises and stays elevated after exercise, in many patients above the commonly used thresholds [r7,r4]." },
      { phase: "Impaired circulation and symptoms", timing: "At symptom onset", description: "Circulation and muscle function are compromised, causing pain and tightness; nerve irritation adds paraesthesia [r1,r3]." },
      { phase: "Recovery", timing: "Minutes after stopping", description: "Pressure falls and symptoms subside quickly [r2]; unlike acute compartment syndrome there is no sustained ischaemia (clinical convention)." }
    ],
    systems: [
      { system: "Vascular", effect: "Raised pressure compromises circulation during exercise; arterial entrapment syndromes mimic CECS and need exclusion [r9]." },
      { system: "Nervous", effect: "Compression of nerves within the compartment causes paraesthesia and weakness; first web space numbness suggests the deep peroneal nerve [r3]." },
      { system: "Biomechanical chain", effect: "A 6-week program to modify running style (forefoot strike) lowered post-run intracompartmental pressure by 36% and increased running distance by 43% in 19 patients (uncontrolled) [r8]." },
      { system: "Behavioural and psychological", effect: "Reproducible pain limits training and may lead to avoidance; surgical failure was associated with perioperative complications, activity limitations and persistence of pre-operative symptoms (and, in univariate analysis, bilateral involvement) [r6]." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "There is no validated natural history or recovery timeline. In small uncontrolled series, a 6-week program to modify running style produced gains in running distance and symptoms [r8]. After fasciotomy, return depends on the technique and the surgeon's protocol, and results vary. The phases below are typical clinical ranges, not trial-derived timelines.",
    healing: [
      { phase: "Diagnostic work-up and activity modification", startDay: 0, endDay: 42, description: "Confirm the diagnosis and exclude look-alikes; reduce provoking volume and keep fitness with non-impact work" },
      { phase: "Gait retraining program", startDay: 14, endDay: 56, description: "Six-week program to modify running style in small series, with symptom-guided progression [r8,r1]" },
      { phase: "Graded running with symptom monitoring", startDay: 42, endDay: 126, description: "Build run distance and intensity while tracking where symptoms start" },
      { phase: "Decision point or post-fasciotomy rehabilitation", startDay: 90, endDay: 180, description: "If conservative care fails, consider fasciotomy; early rehabilitation follows the surgeon's protocol [r5]" }
    ],
    milestones: [
      { label: "Diagnosis confirmed and look-alikes excluded", day: 21, note: "Clinical assessment with testing as needed [r9]" },
      { label: "6-week running-style program complete", day: 42, note: "Small series reported 43% greater running distance and 36% lower post-run intracompartmental pressure [r8]" },
      { label: "Symptom-free 30 min run", day: 84, note: "Typical clinical target, not trial-derived" },
      { label: "Surgical decision if conservative care has failed", day: 120, note: "Typical clinical range after an adequate conservative trial; confirm the diagnosis before surgery [r4]" }
    ],
    returnToSport: "Criteria-based and highly variable. Conservative care allowed symptom-free running after a 6-week running-style program in small series [r8], while fasciotomy is successful in about two-thirds of young athletes, with 27.7% of military patients unable to return to full activity [r5,r6]."
  },

  clinicalPresentation: {
    symptoms: [
      "Pain and tightness in the lower leg that builds at a reproducible time or distance into running or marching, then settles quickly after stopping [r2]",
      "Often bilateral [r2]",
      "Cramping, a sense of fullness or tightness, and weakness during exercise [r3]",
      "Paraesthesia or numbness in the foot or first web space in anterior compartment CECS [r3]",
      "Symptoms that are absent at rest and in daily walking in the early stages"
    ],
    signs: [
      "Usually normal at rest; examine immediately after provocative exercise",
      "Palpable tension or tenderness over the involved compartment after exercise",
      "Muscle herniae through the fascia (45.9% of patients with CECS versus 12.9% of those without) [r7]",
      "Transient sensory loss or weak dorsiflexion immediately after exercise",
      "Normal pulses, no focal bony tenderness and no calf swelling or warmth"
    ]
  },

  assessment: {
    subjective: [
      "Provocation: the exact time, distance or speed at which symptoms start, and the sport or surface that triggers them",
      "Location: anterior, lateral, deep medial or posterior leg; one or both legs [r2]",
      "Relief: symptoms settling quickly after stopping, rather than lingering for hours [r2]",
      "Neurological features: paraesthesia, numbness or weakness, and whether they resolve fully with rest [r3]",
      "Running style, footwear, training load and previous leg injuries such as MTSS or stress fracture [r9]",
      "Symptoms that suggest alternatives: back pain or leg symptoms with walking (spinal), pain with a cool foot (arterial), or a recent fracture or crush injury (acute compartment syndrome)"
    ],
    observation: [
      "Running gait on treadmill or video: foot strike pattern, overstride and cadence [r1]",
      "Visible muscle herniae or bulges in the leg [r7]",
      "Foot posture and calf bulk"
    ],
    palpation: [
      "Compartment tension and tenderness, assessed at rest and again within minutes of provocative exercise",
      "Fascial defects or herniae over the anterior and lateral compartments [r7]",
      "Bony tenderness along the tibia, mapped to separate MTSS or stress fracture"
    ],
    rangeOfMotion: [
      "Ankle dorsiflexion and plantarflexion; passive stretch should not reproduce the symptoms at rest",
      "Subtalar and hip range, as contributing factors to running mechanics"
    ],
    strength: [
      "Dorsiflexion and great toe extension strength before and immediately after exercise [r3]",
      "Single-leg calf raise endurance",
      "Hip abductor and trunk strength"
    ],
    neuro: [
      "Sensation in the first web space, dorsum of the foot and lateral leg before and after provocation (deep and superficial peroneal nerves) [r3]",
      "Distal pulses at rest and in plantarflexion or dorsiflexion if a vascular cause is possible [r9]",
      "Lumbar screen: slump test, reflexes and back movements when leg pain does not follow a compartment pattern"
    ],
    functional: [
      "Provocative treadmill or track run to symptom onset with a pain rating, then immediate re-examination for tension, herniae and neurological change",
      "Single-leg hop and calf raise tests to exclude bone stress injury and measure capacity",
      "Running video analysis for foot strike and cadence [r1]"
    ],
    specialTests: [
      {
        name: "Dynamic intracompartmental pressure measurement", purpose: "Measure compartment pressure before and after provocative exercise",
        procedure: "A needle or slit catheter is placed in the compartment under local anaesthesia. Pressure is recorded at rest, after exercise at 1 and 5 minutes, and during relaxation.",
        positive: "Pedowitz criteria: pre-exercise 15 mmHg or more, 1-minute post-exercise 30 mmHg or more, or 5-minute post-exercise 20 mmHg or more [r7]. These thresholds overlap the range in healthy subjects, except for relaxation pressure [r4], so interpret in context.",
        sensitivity: "77% (95% CI 67–86) at a 35 mmHg cutoff",
        refs: ["r7", "r4", "r10"]
      },
      {
        name: "Near-infrared spectroscopy (NIRS)", purpose: "Non-invasive measure of muscle oxygenation during exercise",
        procedure: "A sensor is placed over the muscle and oxygenation is recorded during and after exercise on a treadmill.",
        positive: "Abnormal oxygenation pattern defined by the study protocol. In a prospective study of 50 patients its sensitivity was clinically equivalent to that of pressure measurement [r10].",
        sensitivity: "85% (95% CI 76–92)",
        refs: ["r10"]
      },
      {
        name: "In-scanner exercise MRI", purpose: "Non-invasive screening for anterior compartment CECS",
        procedure: "T2-weighted MRI is acquired before and after in-scanner exercise, and a T2 intensity ratio is calculated for the compartment.",
        positive: "A T2 intensity ratio of 1.54 or higher was used as the threshold in the validation study (anterior compartments) [r11].",
        sensitivity: "96% (95% CI 79–99) against the final clinical impression; 87% against needle manometry",
        specificity: "87% (95% CI 75–94) against the final clinical impression; 62% against needle manometry",
        refs: ["r11"]
      },
      {
        name: "Exercise provocation with immediate re-examination", purpose: "Reproduce symptoms and document the signs at the time",
        procedure: "The athlete runs on a treadmill or track to symptom onset. Within minutes, examine compartment tension, sensation, dorsiflexion strength and pulses, then re-check at rest.",
        positive: "Symptoms, tension or neurological change at exercise that settle with rest. Accuracy was not found in the sources reviewed; some reviews regard the clinical diagnosis as the reference standard [r3].",
        refs: ["r3"]
      }
    ],
    clinicalRules: [
      { name: "Pedowitz intramuscular pressure criteria", description: "In the presence of appropriate clinical findings, one or more of a pre-exercise pressure of 15 mmHg or more, a 1-minute post-exercise pressure of 30 mmHg or more, or a 5-minute post-exercise pressure of 20 mmHg or more is considered diagnostic [r7]. A systematic review found these criteria overlap the healthy range, so protocol-specific upper confidence limits are recommended to guide diagnosis after failed conservative management [r4]." }
    ],
    outcomeMeasures: [
      { name: "Lower Leg Outcome Survey (LLOS)", use: "Patient-reported function and symptoms of the lower leg; used in a gait retraining series [r8]" },
      { name: "Single Assessment Numeric Evaluation (SANE)", use: "Single-item rating of overall leg condition [r8]" },
      { name: "Patient Specific Complaints (PSC)", use: "Individual rating of the most limiting activities [r8]" },
      { name: "Global Rating of Change (GROC)", use: "Overall change after intervention [r8]" },
      { name: "Running distance or time to symptom onset", use: "Practical measure of response; running distance rose 43% after a 6-week program in one series [r8]" }
    ],
    imaging: [
      { modality: "Exercise MRI", indication: "Non-invasive screening or when pressure measurement is not available [r11]", findings: "Increased T2 signal ratio in the affected compartment after exercise; sensitivity 96% and specificity 87% in a validation study of anterior compartments [r11]" },
      { modality: "Standard MRI or radiograph", indication: "Exclude stress fracture, tumour, muscle or fascial tear, and other causes of exercise-induced leg pain [r9]", findings: "Normal in CECS; used to exclude other causes" },
      { modality: "MR angiography", indication: "Suspected functional popliteal artery entrapment, which can mimic CECS [r9]", findings: "Arterial compression with plantarflexion or dorsiflexion" },
      { modality: "Shear wave elastography and ultrasound", indication: "Emerging tools mentioned in reviews; not yet established [r3]", findings: "Increased muscle stiffness; diagnostic accuracy was not found in the sources reviewed" }
    ]
  },

  differentials: [
    { name: "Medial tibial stress syndrome", id: "medial-tibial-stress-syndrome", distinguishing: "Diffuse tenderness along the posteromedial tibial border; deep posterior CECS overlaps with MTSS and the two can coexist [r9]." },
    { name: "Tibial stress fracture", id: "tibial-stress-fracture", distinguishing: "Focal bony tenderness, pain on hopping, and pain that lingers after stopping (clinical convention); MRI is the mainstay for diagnosing bone stress injury [r9]." },
    { name: "Functional popliteal artery entrapment", distinguishing: "Claudication-like calf pain that eases quickly with rest, with possible pulse loss on plantarflexion or dorsiflexion; MR angiography is the primary investigation [r9]." },
    { name: "Nerve entrapment (common or superficial peroneal)", id: "common-peroneal-nerve-injury", distinguishing: "Burning or numbness in a nerve distribution, often with a local tender point or entrapment site; conservative treatment is preferred [r9]." },
    { name: "Lumbar radicular pain or spinal stenosis", id: "lumbar-spinal-stenosis", distinguishing: "Back involvement, neurological signs, symptoms with walking and relief with flexion or sitting rather than at a set exercise intensity. Spinal pathologies are a recognised differential for exercise-related leg pain [r2]." },
    { name: "Calf muscle strain", id: "calf-strain", distinguishing: "Clear onset during activity, local muscle tenderness and pain with resisted contraction or stretch rather than a reproducible exercise threshold." },
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Usually acute onset after fracture, crush or direct injury (it can also follow severe exertion), with tense swelling, escalating pain on passive stretch and no relief with rest. This is a surgical emergency [r12]." }
  ],
  redFlags: [
    "Severe, escalating leg pain with a tense swollen compartment, pain on passive stretch of the toes or new paraesthesia, particularly after fracture, direct blow or crush: acute compartment syndrome. Surgical emergency; send to the emergency department immediately [r12]. Treat exertional pain that does not settle within minutes of stopping, or is escalating, the same way even without trauma, and do not assume it is CECS (clinical convention).",
    "Claudication-like pain, a cool or pale foot, or reduced pulses on exertion: refer for vascular assessment for popliteal artery entrapment [r9].",
    "Weakness or foot drop that does not recover within minutes of stopping: urgent neurological or vascular review.",
    "Focal bony tenderness, night pain or pain at rest: stress fracture work-up with MRI before further running [r9].",
    "Dark urine, severe muscle swelling and pain after very hard exertion: exertional rhabdomyolysis; urgent medical assessment.",
    "Unilateral calf swelling, warmth and tenderness: same-day assessment for deep vein thrombosis."
  ],

  management: {
    principles: "Confirm the diagnosis and exclude look-alikes first, because the pressure criteria overlap the healthy range and the diagnosis is often delayed [r4,r2]. Conservative options include activity modification, gait retraining, compression, dry needling and botulinum toxin injections, with fasciotomy for persistent symptoms [r2,r3]. Evidence for conservative care is limited to small uncontrolled series [r1,r8]. Surgery is effective in many but not all patients: success was about two-thirds in young athletes, and in 611 military patients 44.7% reported recurrent symptoms and 27.7% could not return to full activity [r5,r6]. Counsel realistically and share the decision.",
    medical: [
      { name: "Diagnostic testing (dynamic intracompartmental pressure, NIRS or exercise MRI)", description: "Confirm the diagnosis before invasive treatment. Dynamic pressure testing with provocative exercise is often regarded as the reference test, but its criteria overlap healthy values; use protocol-specific upper limits after failed conservative management [r9,r4]. NIRS and MRI have comparable sensitivity [r10,r11].", evidence: "limited", recommendation: "recommended", refs: ["r9", "r4", "r10", "r11"] },
      { name: "Fasciotomy (open or endoscopically assisted)", description: "Release of the involved compartments after failed conservative care. In 24 studies (1,596 patients) the operation was successful in about two-thirds of young athletic patients, 84% were satisfied, 6% needed revision and the complication rate was 13% [r5]. In 611 military patients, 44.7% had symptom recurrence, 15.7% had complications and 17.3% were referred for medical discharge [r6]. Surgery provides the best outcome in some reviews, but evidence is observational [r9].", evidence: "limited", recommendation: "consider", refs: ["r5", "r6", "r9"] },
      { name: "Botulinum toxin injection", description: "Injection of the involved muscle is described as a conservative option in recent reviews [r3,r2]. Controlled trials were not identified in the sources reviewed.", evidence: "very-limited", recommendation: "consider", refs: ["r3", "r2"] }
    ],
    physio: [
      { name: "Gait retraining to a forefoot or midfoot strike", description: "A 6-week program to modify running style: in two cases, intracompartmental pressure fell and running distance and speed rose without symptoms [r1]. In 19 patients, post-run pressure fell 36% and running distance rose 43%; home-based training did not differ significantly from centre-based training [r8]. Uncontrolled, small studies.", evidence: "limited", recommendation: "consider", refs: ["r1", "r8"] },
      { name: "Activity modification and cross-training", description: "Reduce the exercise that provokes symptoms and keep fitness with cycling or swimming [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Soft-tissue therapy, dry needling and compression stockings", description: "Listed among conservative options [r2]. No trials in CECS were identified in the sources reviewed.", evidence: "very-limited", recommendation: "consider", refs: ["r2"] },
      { name: "Strength and capacity work for the lower limb", description: "General leg, hip and trunk strengthening to optimise running biomechanics, alongside gait retraining (clinical convention; strengthening was not described in the cited abstracts).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Education and expectation setting", description: "Explain that raised pressure is a recognised mechanism, that symptoms are reproducible and not dangerous, and that surgery has meaningful failure rates [r6].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r6"] }
    ],
    education: [
      "CECS is a pressure problem inside the leg compartments during exercise. It is not a muscle tear or a fracture, and the symptoms settle with rest.",
      "A trial of changing how you run (landing nearer the middle or front of the foot) helped some people in small studies, and it is worth trying before surgery.",
      "Surgery works well for many people, but not everyone; more than one in four military patients in one large study did not return to full activity, so confirm the diagnosis first.",
      "Stop if you get severe, constant pain, a hard swollen leg or numbness that does not settle; that is an emergency.",
      "Keep fit with cycling or swimming while you work on your running."
    ]
  },

  rehab: {
    overview: "Progression is symptom-guided: confirm the diagnosis, modify load and fitness, then run a structured gait retraining program, then rebuild running with close tracking of where symptoms start. The gait program in the published series lasted 6 weeks [r8]. After fasciotomy, follow the surgeon's protocol; the stages below suit both non-operative and post-operative care once wounds have healed. Dosages are typical clinical ranges, not trial-derived. As working rules, keep exercise symptoms at 3/10 or less and settled quickly after stopping (clinical convention).",
    stages: [
      {
        name: "Confirm and modify load",
        timeframe: "Weeks 0–4",
        goals: ["Confirm the diagnosis and exclude look-alikes", "Reduce provoking volume without losing fitness", "Start strength and mobility work", "Baseline measures of symptom onset and LLOS"],
        precautions: ["Refer if any red flag is present", "Do not run through severe pain or numbness", "After surgery, no impact until wounds are healed and the surgeon clears loading"],
        exercises: [
          { name: "Cycling or swimming", dosage: "30–45 min, 3–5 days a week at an effort that stays below symptom onset", cues: "Maintain fitness without the repeated foot strike" },
          { name: "Ankle range of motion (seated)", dosage: "3 × 20 each direction, twice daily", cues: "Move smoothly through the full range", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Double-leg calf raise", dosage: "3 × 12–15, slow tempo, daily", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Bodyweight squat", dosage: "3 × 12, 3 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Single-leg balance", dosage: "3 × 30 s each leg", figure: { pose: "ex-single-leg-balance", view: "anterior" } }
        ],
        progressionCriteria: ["Diagnosis confirmed or alternative diagnoses excluded", "Pain-free walking and daily activity", "Baseline running tolerance recorded (time to symptom onset)"]
      },
      {
        name: "Gait retraining",
        timeframe: "Weeks 2–8 (a 6-week program in published series)",
        goals: ["Change to a midfoot or forefoot strike", "Raise step rate and shorten stride", "Reduce provoking load per stride", "Build calf and foot capacity to cope with the new pattern"],
        precautions: ["Increase forefoot loading gradually to protect the calf and Achilles", "Stop if calf pain or new symptoms appear"],
        exercises: [
          { name: "Forefoot strike drills (walking and short jogs)", dosage: "10–15 min, 3–4 days a week, with video or mirror feedback (clinical convention)", cues: "Land under the hips on the ball of the foot, heel kissing the ground", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Step-rate cueing", dosage: "Raise cadence with a metronome during drills; about 5–10% is a typical increase (clinical convention). Step rate rose after forefoot training in [r1]", cues: "Shorter, quicker, quieter steps" },
          { name: "Single-leg calf raise", dosage: "3 × 8–15, 3 s up and 3 s down, 3 days a week", figure: { pose: "ex-single-leg-calf-raise", view: "lateral" } },
          { name: "Step-down", dosage: "3 × 10 each leg", figure: { pose: "ex-step-down", view: "lateral", props: ["step"] } },
          { name: "Split squat", dosage: "3 × 8–10 each leg", figure: { pose: "ex-split-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Consistent forefoot or midfoot landing at drill pace", "Calf raise endurance sufficient for the new pattern, with no calf pain", "Short runs symptom-free"]
      },
      {
        name: "Graded running with symptom monitoring",
        timeframe: "Weeks 6–14",
        goals: ["Build run time and distance below symptom onset", "Extend the symptom-free threshold progressively", "Keep strength training", "Maintain the new running style at fatigue"],
        precautions: ["Record symptom onset every run", "Do not push through exercise-limiting tightness or numbness", "Hold the load if symptoms return earlier than the previous run"],
        exercises: [
          { name: "Walk–run or short interval runs", dosage: "Alternate days, starting at about 60–70% of the symptom-free time and extending by about 10% a week", cues: "Stop before symptoms begin to build", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Cadence-controlled easy runs", dosage: "2–3 sessions a week, steady effort", cues: "Hold the step rate when tired" },
          { name: "Single-leg hop on the spot", dosage: "3 × 10 each leg", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Jump squats", dosage: "3 × 5–8, twice a week", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Strength maintenance (calf, hip, trunk)", dosage: "2 sessions a week" }
        ],
        progressionCriteria: ["Symptom-free 30 min of continuous running on two consecutive runs", "Symptom threshold moved beyond the pre-treatment baseline", "No neurological change after running"]
      },
      {
        name: "Return to sport and maintenance",
        timeframe: "Months 3–6",
        goals: ["Return to usual training and sport demands", "Retain gait changes under fatigue and at speed", "Monitor symptoms and load", "Decide on surgical referral if symptoms persist"],
        precautions: ["If symptoms persist despite an adequate trial, repeat assessment and consider surgical referral after confirming the diagnosis [r4]", "After fasciotomy, progress to impact only as the surgeon allows"],
        exercises: [
          { name: "Progressive run volume then intensity", dosage: "Build distance first, then hills and intervals over several weeks", cues: "Watch symptom onset" },
          { name: "Sport-specific drills", dosage: "Cutting, accelerations and sport drills added in steps", cues: "Quality over volume" },
          { name: "Heavy strength maintenance", dosage: "2 sessions a week, 3–4 × 5–8", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Gait refreshers", dosage: "Weekly short sessions with video feedback", cues: "Check landing and cadence when tired" }
        ],
        progressionCriteria: ["Full training week without exercise-limiting symptoms", "Running tolerance matches sport demands", "LLOS and SANE improved from baseline [r8]", "Gait pattern maintained under fatigue"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Symptom-free running at the distance and intensity required by the sport on at least two or three consecutive sessions (clinical convention)",
      "No tightness, numbness or weakness during or after exercise [r3]",
      "Symmetrical calf raise endurance and single-leg hop (about 90%, clinical convention)",
      "Gait changes maintained under fatigue",
      "After fasciotomy: wounds healed, surgeon clearance and graded loading [r5]"
    ],
    tests: ["Graded running test with symptom-onset timing", "Post-exercise examination of tension and sensation", "Single-leg hop and calf raise endurance", "LLOS and SANE questionnaires [r8]"]
  },
  prognosis: "Conservative care has only small uncontrolled series behind it. In 19 patients a 6-week running-style program lowered post-run intracompartmental pressure by 36% and increased running distance by 43%, with continued improvement in self-reported scores at 4 months [r8]. After surgery, about two-thirds of young athletic patients had a successful result and 84% were satisfied, with a 6% revision rate and a 13% complication rate [r5]. In 611 military patients, 44.7% reported symptom recurrence, 27.7% were unable to return to full activity, 5.9% needed revision and 17.3% were referred for medical discharge; failure was associated with perioperative complications, activity limitations and persistence of pre-operative symptoms (and, in univariate analysis, bilateral involvement) [r6]. Long-term outcomes of conservative care were not found in the sources reviewed.",
  prevention: [
    "No strategy to prevent CECS has been tested in the sources reviewed.",
    "Changing to a forefoot or midfoot strike reduced symptoms in small series, but it has not been tested as prevention [r8,r1].",
    "Early recognition of reproducible exertional leg pain shortens the delay to diagnosis, which is a recognised problem [r2]."
  ],
  clinicalPearls: [
    "Pain that begins at a reproducible point in exercise and settles quickly after stopping points to CECS rather than bone stress injury [r2,r9].",
    "Examine immediately after provocation. Compartment tension and neurological change are often absent at rest (clinical convention); muscle herniae were the only history or examination feature that differed between groups in one retrospective study [r7].",
    "Do not rely on a single pressure value: the criteria overlap the healthy range, so use protocol-specific limits, NIRS or MRI as supporting information [r4,r10,r11].",
    "Deep posterior CECS overlaps with MTSS and the two can coexist, so assess for both [r9].",
    "Set honest expectations about surgery: about two-thirds of young athletes succeed, and more than one in four military patients (27.7%) could not return to full activity [r5,r6].",
    "Try gait retraining before surgery, but acknowledge that the evidence is from small, uncontrolled series [r8]."
  ],
  related: ["medial-tibial-stress-syndrome", "tibial-stress-fracture", "acute-compartment-syndrome", "common-peroneal-nerve-injury", "exertional-rhabdomyolysis", "calf-strain"],

  references: [
    { id: "r1", citation: "Diebal AR, Gregory R, Alitz C, et al. Effects of forefoot running on chronic exertional compartment syndrome: a case series. Int J Sports Phys Ther. 2011;6(4):312-21.", pmid: "22163093", type: "other", year: 2011 },
    { id: "r2", citation: "Hirschmuller A, Recktenwald K, Gahwiler R, et al. [Chronic exertional compartment syndrome - an overlooked diagnosis of exercise related leg pain]. Ther Umsch. 2024;81(7):245-8.", pmid: "40079717", doi: "10.23785/TU.2024.07.003", type: "narrative-review", year: 2024 },
    { id: "r3", citation: "Tarabishi MM, Almigdad A, Almonaie S, et al. Chronic exertional compartment syndrome in athletes: an overview of the current literature. Cureus. 2023;15(10):e47797.", pmid: "38022185", doi: "10.7759/cureus.47797", type: "narrative-review", year: 2023 },
    { id: "r4", citation: "Roberts A, Franklyn-Miller A. The validity of the diagnostic criteria used in chronic exertional compartment syndrome: a systematic review. Scand J Med Sci Sports. 2012;22(5):585-95.", pmid: "22092446", doi: "10.1111/j.1600-0838.2011.01386.x", type: "systematic-review", year: 2012 },
    { id: "r5", citation: "Campano D, Robaina JA, Kusnezov N, et al. Surgical management for chronic exertional compartment syndrome of the leg: a systematic review of the literature. Arthroscopy. 2016;32(7):1478-86.", pmid: "27020462", doi: "10.1016/j.arthro.2016.01.069", type: "systematic-review", year: 2016 },
    { id: "r6", citation: "Waterman BR, Laughlin M, Kilcoyne K, et al. Surgical treatment of chronic exertional compartment syndrome of the leg: failure rates and postoperative disability in an active patient population. J Bone Joint Surg Am. 2013;95(7):592-6.", pmid: "23553293", doi: "10.2106/JBJS.L.00481", type: "cohort", year: 2013 },
    { id: "r7", citation: "Pedowitz RA, Hargens AR, Mubarak SJ, et al. Modified criteria for the objective diagnosis of chronic compartment syndrome of the leg. Am J Sports Med. 1990;18(1):35-40.", pmid: "2301689", doi: "10.1177/036354659001800106", type: "cohort", year: 1990 },
    { id: "r8", citation: "Helmhout PH, Diebal AR, van der Kaaden L, et al. The effectiveness of a 6-week intervention program aimed at modifying running style in patients with chronic exertional compartment syndrome: results from a series of case studies. Orthop J Sports Med. 2015;3(3):2325967115575691.", pmid: "26665032", doi: "10.1177/2325967115575691", type: "cohort", year: 2015 },
    { id: "r9", citation: "Lohrer H, Malliaropoulos N, Korakakis V, et al. Exercise-induced leg pain in athletes: diagnostic, assessment, and management strategies. Phys Sportsmed. 2019;47(1):47-59.", pmid: "30345867", doi: "10.1080/00913847.2018.1537861", type: "systematic-review", year: 2019 },
    { id: "r10", citation: "van den Brand JGH, Nelson T, Verleisdonk EJMM, et al. The diagnostic value of intracompartmental pressure measurement, magnetic resonance imaging, and near-infrared spectroscopy in chronic exertional compartment syndrome: a prospective study in 50 patients. Am J Sports Med. 2005;33(5):699-704.", pmid: "15722275", doi: "10.1177/0363546504270565", type: "diagnostic-accuracy", year: 2005 },
    { id: "r11", citation: "Ringler MD, Litwiller DV, Felmlee JP, et al. MRI accurately detects chronic exertional compartment syndrome: a validation study. Skeletal Radiol. 2013;42(3):385-92.", pmid: "22790836", doi: "10.1007/s00256-012-1487-1", type: "diagnostic-accuracy", year: 2013 },
    { id: "r12", citation: "Wall CJ, Lynch J, Harris IA, et al. Clinical practice guidelines for the management of acute limb compartment syndrome following trauma. ANZ J Surg. 2010;80(3):151-6.", pmid: "20575916", doi: "10.1111/j.1445-2197.2010.05213.x", type: "clinical-practice-guideline", year: 2010 }
  ],

  animation: {
    title: "How chronic exertional compartment syndrome develops",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "track",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -80 } },
          { t: 0.9, pose: "run-midstance", root: { x: -55 } },
          { t: 1.8, pose: "run-toe-off", root: { x: -30 } },
          { t: 2.7, pose: "run-contact", root: { x: 0 } },
          { t: 3.6, pose: "run-midstance", root: { x: 25 } },
          { t: 4.5, pose: "run-toe-off", root: { x: 50 } },
          { t: 5.4, pose: "run-contact", root: { x: 75 } }
        ],
        forces: [
          { t: [0.1, 1.0], at: "footR", dir: "up", label: "Repetitive foot strike" },
          { t: [2.8, 3.7], at: "footR", dir: "up", label: "Repetitive foot strike" }
        ],
        highlights: [{ t: [1.5, 6], at: "shinR" }],
        slowmo: [{ t: [0.5, 1.8], rate: 0.5 }],
        captions: [
          { t: 0, text: "A runner sets off at a normal training pace." },
          { t: 1.2, text: "The leg muscles work with every stride." },
          { t: 2.4, text: "As the run goes on, blood flow to the muscles and their volume rise." },
          { t: 3.6, text: "Tightness and pain build in the shin at a predictable point in the run." },
          { t: 4.8, text: "Stopping brings relief within minutes." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "shinR",
        captions: [{ t: 0, text: "Zooming into the right shin, viewed from the front." }]
      },
      {
        type: "closeup", label: "Inside the leg", duration: 10, scene: "lower-leg-anterior",
        actions: [
          { t: 0, do: "highlight", target: "tibialisAnterior" },
          { t: 0.3, do: "label", target: "tibialisAnterior", text: "Anterior compartment muscles" },
          { t: 1.2, do: "contract", target: "tibialisAnterior", amount: 0.3 },
          { t: 2.2, do: "swell", target: "tibialisAnterior", amount: 0.4 },
          { t: 2.4, do: "pressure", target: "anteriorCompartment", amount: 0.6 },
          { t: 2.6, do: "label", target: "anteriorCompartment", text: "Compartment pressure rises" },
          { t: 3.6, do: "compress", target: "anteriorTibialArtery", at: 0.5 },
          { t: 3.8, do: "label", target: "anteriorTibialArtery", text: "Circulation compromised" },
          { t: 4.4, do: "compress", target: "deepPeronealNerve", at: 0.5 },
          { t: 4.6, do: "label", target: "deepPeronealNerve", text: "Paraesthesia, weakness" },
          { t: 5.4, do: "pain", at: "midShaftTibia" },
          { t: 6.6, do: "reset", target: "anteriorCompartment", label: "Rest: pressure falls, symptoms settle" },
          { t: 6.6, do: "reset", target: "tibialisAnterior" },
          { t: 6.6, do: "reset", target: "anteriorTibialArtery" },
          { t: 6.6, do: "reset", target: "deepPeronealNerve" }
        ],
        captions: [
          { t: 0, text: "The anterior compartment holds tibialis anterior, EDL, EHL, the deep peroneal nerve and an artery." },
          { t: 1.2, text: "With running, the muscles work hard and swell inside a space bounded by bone and fascia." },
          { t: 2.4, text: "Pressure rises because the fascia cannot expand." },
          { t: 3.6, text: "Circulation is compromised and the nerve is irritated: pain, tightness and paraesthesia." },
          { t: 5.4, text: "Symptoms build at a predictable point in the run." },
          { t: 6.6, text: "On stopping, pressure falls and symptoms settle within minutes." },
          { t: 8.2, text: "If conservative care fails, fasciotomy releases the compartment." }
        ]
      },
      {
        type: "micro", label: "Compartment", duration: 10, tissue: "compartment",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "swelling" }, { t: 4.0, stage: "pressure-rise" }, { t: 6.0, stage: "venous-occlusion" }
        ],
        captions: [
          { t: 0, text: "Resting compartment: muscle fibres and capillaries sit inside a tight fascial sleeve." },
          { t: 1.8, text: "With exercise, muscle blood flow and volume rise and the compartment swells." },
          { t: 4.0, text: "Pressure rises because the fascia cannot stretch." },
          { t: 6.0, text: "Higher pressure impairs venous outflow and perfusion, a proposed cause of pain and tightness." },
          { t: 8.2, text: "At rest, pressure falls and symptoms settle quickly; this is not the sustained ischaemia of acute compartment syndrome." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL8" }
};
