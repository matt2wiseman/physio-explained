export default {
  id: "spinal-surgery",
  name: "Spinal surgery (discectomy, decompression and fusion)",
  shortName: "Spinal surgery",
  aka: ["microdiscectomy", "discectomy", "laminectomy", "lumbar decompression", "spinal fusion", "ACDF", "back surgery", "neck surgery"],
  region: "surgery",
  tissues: ["disc", "nerve", "bone", "ligament", "muscle"],
  onset: "acute",
  mechanismType: ["surgical", "degenerative", "compression"],
  populations: ["adults with sciatica from disc herniation", "older adults with spinal stenosis", "people with spondylolisthesis or instability", "people with cervical nerve root or cord compression"],
  sports: [],
  urgency: "routine",
  summary: "Surgery to free compressed nerves (discectomy, decompression) or join vertebrae (fusion). Physiotherapy mobilises early, watches the neurology and wound, and rebuilds activity.",
  keyFacts: [
    { label: "Discectomy for sciatica", value: "Faster leg pain relief than continued non-surgical care, but similar outcomes at 1 year" },
    { label: "Activity limits", value: "A trial found 2 weeks of restrictions after microdiscectomy gave no better 1-year outcome" },
    { label: "Braces", value: "Meta-analyses show no clear benefit after lumbar fusion for degenerative conditions" },
    { label: "Wound infection", value: "Pooled incidence about 3% after spine surgery" },
    { label: "Red flags", value: "New weakness, saddle numbness, bladder change, rising pain, positional headache, fever; neck swelling or breathing difficulty after neck surgery" }
  ],
  overview: "Spinal surgery mostly aims to take pressure off a nerve root, the cauda equina or the spinal cord. A discectomy removes herniated disc material, a decompression (for example laminectomy) removes bone and ligament that narrow the canal, and a fusion joins two or more vertebrae with bone graft and implants. This page concentrates on lumbar operations, with notes for the neck.\n\nSurgery is one option. In people with severe sciatica for 6–12 weeks, early microdiscectomy gave faster leg pain relief than prolonged conservative care with surgery if needed, but disability over the first year did not differ significantly and 95% in both groups reported perceived recovery by 1 year [r1]. For lumbar stenosis, adding fusion to decompression did not improve outcomes in one trial [r2], and decompression alone was noninferior for degenerative spondylolisthesis over 2 years in another [r3].",

  epidemiology: {
    text: "Lumbar microdiscectomy, decompression and fusion are common operations in adults. A meta-analysis of 27 studies with 22,475 patients found a pooled surgical site infection rate of 3.1%, higher with instrumentation (4.4% versus 1.4% without) and with posterior than anterior approaches [r4]. In the Swedish stenosis trial, further lumbar surgery occurred in 22% after fusion and 21% after decompression alone over a mean of 6.5 years [r2].",
    riskFactors: {
      intrinsic: [
        "Smoking, obesity and diabetes, which impair wound and bone healing (modifiable)",
        "Osteoporosis, which weakens implant fixation",
        "Older age, frailty and several medical conditions",
        "Long-standing neurological deficit, high distress or fear of movement, which can limit recovery"
      ],
      extrinsic: [
        "Multilevel, revision or instrumented surgery",
        "Anticoagulant or antiplatelet medicines, and other bleeding risk",
        "Dural tear during surgery"
      ]
    }
  },

  mechanism: {
    summary: "A herniated disc, thickened ligament, enlarged facet joints or a slipped vertebra narrow the space around nerves. Surgery removes the compressing tissue and, when stability is a concern, fuses the segment.",
    sequence: [
      "Disc material herniates, or degeneration narrows the canal and nerve exits.",
      "The nerve root or cauda equina is compressed and inflamed, causing leg pain, numbness or weakness.",
      "Non-surgical care is tried unless there is an emergency or a progressing deficit.",
      "The surgeon reaches the spine through the back (or the front of the neck or abdomen).",
      "Disc fragment, bone or ligament is removed to free the nerve.",
      "For fusion, implants and graft hold the vertebrae while bone grows across over months.",
      "The person mobilises early under surgical orders."
    ],
    variants: [
      { name: "Microdiscectomy", description: "Small posterior opening to remove the herniated fragment." },
      { name: "Decompression or laminectomy", description: "Removes bone and ligament for stenosis." },
      { name: "Instrumented or interbody fusion", description: "Screws, rods or cages with graft, by posterior, lateral or anterior routes." },
      { name: "Anterior cervical discectomy and fusion", description: "Approach through the front of the neck; swallowing, voice and airway need watching." },
      { name: "Emergency surgery", description: "For cauda equina syndrome, cord compression, fracture, infection or tumour." }
    ]
  },

  anatomy: {
    text: "Each motion segment has a disc in front and two facet joints behind, with the ligamentum flavum and lamina forming the back wall of the canal. Below about the first lumbar level the canal holds the cauda equina, inside the dural sac. Multifidus and erector spinae are retracted during posterior approaches.",
    structures: [
      { name: "Intervertebral disc", role: "Shares load; herniation can press on a root" },
      { name: "Lamina and ligamentum flavum", role: "Back wall of the canal, partly removed to decompress" },
      { name: "Facet joints", role: "Guide and limit movement" },
      { name: "Dura and cauda equina", role: "Contain cerebrospinal fluid and the roots to legs, bladder and bowel" },
      { name: "Multifidus", role: "Segmental control; affected by surgical retraction" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Compression and chemical irritation disturb blood flow and conduction in the nerve root. Decompression removes the pressure, but pain, sensation and strength recover at different rates, and long-compressed nerves may not recover fully.\n\nPosterior surgery injures and denervates some paraspinal muscle. A fusion relies on living bone bridging the segment, a process like fracture healing that takes months; smoking and poor nutrition slow it, and non-union (pseudarthrosis) can occur.",
    structures: [
      { name: "Nerve root", effect: "Freed from pressure; temporary irritation or new numbness can occur" },
      { name: "Dura", effect: "A tear can leak cerebrospinal fluid, causing positional headache or wound fluid" },
      { name: "Epidural space", effect: "A haematoma can compress the cauda equina or cord; an emergency" },
      { name: "Disc", effect: "Further fragment can herniate after discectomy" },
      { name: "Adjacent segments", effect: "May take more load after fusion" }
    ],
    muscles: [
      { name: "Multifidus and erector spinae", effect: "Pain inhibition, wasting and fatty change after retraction and disuse" },
      { name: "Trunk and hip muscles", effect: "Deconditioning, often present before surgery" },
      { name: "Leg muscles of the affected root", effect: "Weakness such as ankle dorsiflexion (L4–5) or plantarflexion (S1) may persist" }
    ],
    cellular: [
      { phase: "Haemostasis and inflammation", timing: "Days 0–7", description: "Haematoma and inflammatory cells at wound and bone surfaces." },
      { phase: "Soft tissue repair", timing: "Weeks 1–6", description: "Fascia and skin gain strength; scar forms around the dura and root." },
      { phase: "Bone graft incorporation", timing: "Weeks 6 to 12+ months", description: "New bone and remodelling bridge a fused segment." }
    ],
    systems: [
      { system: "Nervous", effect: "Persisting pain can reflect nerve injury and sensitised pain processing, not only structure." },
      { system: "Respiratory and vascular", effect: "Anaesthesia and immobility raise the risk of chest infection and venous clots." },
      { system: "Gastrointestinal and urinary", effect: "Ileus and urine retention can follow surgery and opioids; retention can also signal cauda equina compression." },
      { system: "Psychological", effect: "Fear of damaging the repair and low mood can restrict recovery." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Most people walk the day of surgery or the next. Soft tissues settle over weeks; a fusion needs months. The ranges are typical guides; surgeon protocols differ.",
    healing: [
      { phase: "Acute recovery", startDay: 0, endDay: 14, description: "Pain control, wound healing, walking and neurological checks" },
      { phase: "Soft tissue healing", startDay: 14, endDay: 90, description: "Activity, strength and fitness build" },
      { phase: "Fusion consolidation", startDay: 90, endDay: 365, description: "Bone bridges the fused level; checked by the surgeon" }
    ],
    milestones: [
      { label: "First walk", day: 0, note: "Same or next day when safe (clinical convention)" },
      { label: "Exercise programme starts or progresses", day: 35, note: "Trials of disc surgery often began 4–6 weeks after [r5]" },
      { label: "Desk work", day: 28, note: "Highly variable; microdiscectomy often sooner than fusion (clinical convention)" },
      { label: "Heavy work after fusion", day: 180, note: "Surgeon clearance (clinical convention)" }
    ],
    returnToSport: "Return to work and sport is individual and criteria-based. After microdiscectomy it is often weeks to a few months; after fusion, months. Contact sport after fusion needs surgical advice. Follow local driving rules."
  },

  clinicalPresentation: {
    symptoms: ["Wound and back or neck pain", "Changing leg or arm pain, numbness or pins and needles", "Stiffness and fatigue", "Worry about bending or lifting", "Sore throat or swallowing difficulty after anterior neck surgery"],
    signs: ["Guarded movement and slow transfers", "Pre-existing weakness or sensory loss in a root pattern", "Dressing, and possibly a drain", "Reduced walking tolerance"]
  },

  assessment: {
    subjective: [
      "Operation, levels, approach, dural tear, drain and surgeon's restrictions",
      "Leg or arm symptoms now compared with before surgery",
      "Bladder, bowel and saddle sensation",
      "Headache that is worse upright, calf pain, chest symptoms, fever",
      "Home, work, goals, fears and expectations"
    ],
    observation: ["Wound ooze, swelling or clear fluid on the dressing", "Posture and willingness to move", "Breathing; for neck surgery, neck swelling, voice and swallow"],
    palpation: ["Around (not on) the wound for heat or tense swelling", "Calves"],
    rangeOfMotion: ["Functional spinal movement within restrictions; do not force end range early", "Hip and knee range for transfers"],
    strength: ["Myotomes of both legs (or arms) on day 0 before standing, then daily", "Calf raises, heel walking when safe"],
    neuro: ["Dermatomes including saddle sensation if symptoms suggest", "Reflexes", "Compare every finding with the pre-operative record"],
    functional: ["Bed mobility by log roll or comfortable method", "Sit-to-stand, walking, stairs", "Sitting tolerance"],
    specialTests: [
      { name: "Serial neurological examination", purpose: "Detect new compression from haematoma, fragment or implant", procedure: "Repeat myotomes, dermatomes and reflexes with the same method and record against baseline.", positive: "Any new or worsening deficit; escalate at once.", refs: [] },
      { name: "Post-operative slump or straight leg raise", purpose: "Monitor nerve mechanosensitivity once comfortable", procedure: "Gentle test within comfort, later in recovery and only with surgeon agreement.", positive: "Familiar leg symptoms; interpret cautiously after surgery (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Oswestry Disability Index", use: "Low back disability [r6]" },
      { name: "Leg and back pain scales", use: "Separate limb pain from spinal pain" },
      { name: "Timed up and go or walking test", use: "Mobility and capacity" },
      { name: "Neck Disability Index", use: "Cervical surgery" }
    ],
    imaging: [
      { modality: "Urgent MRI", indication: "New neurological deficit, saddle numbness or bladder change", findings: "Haematoma, recurrent fragment, residual compression or abscess" },
      { modality: "Plain radiograph or CT", indication: "Fusion follow-up, suspected implant problem or fall", findings: "Screw or cage position and bone bridging" }
    ]
  },

  differentials: [
    { name: "Cauda equina syndrome", id: "cauda-equina-syndrome", distinguishing: "New saddle numbness, bladder or bowel change, or leg weakness: an emergency after any lumbar surgery." },
    { name: "Recurrent disc herniation", id: "lumbar-disc-herniation", distinguishing: "Return of the old leg pain after a pain-free interval." },
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Swollen, warm or tender calf, not following a dermatome." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, chest pain or collapse." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Clumsy hands and unsteady gait with upper motor neurone signs." },
    { name: "Peripheral nerve injury from positioning", id: "peripheral-nerve-injury", distinguishing: "Single-nerve pattern, such as ulnar or fibular, rather than a root." }
  ],
  redFlags: [
    "New or worsening limb weakness, saddle numbness, bladder or bowel change (including new inability to pass urine or new incontinence): emergency; call the surgical team or rapid response now",
    "Severe or rapidly rising back, neck, arm or leg pain, especially with new numbness: possible epidural haematoma; urgent surgical call without waiting for weakness",
    "After neck surgery: neck swelling, stridor, voice change or breathing or swallowing difficulty: emergency airway call. In a small series, neurological deterioration from epidural haematoma began 2–19 hours after anterior cervical surgery [r7]",
    "Headache worse sitting or standing, with nausea, or clear fluid or a soft swelling at the wound: suspect cerebrospinal fluid leak; after lumbar surgery lie flat (after neck or thoracic surgery position as the surgeon orders) and tell the surgeon",
    "Fever with severe headache, neck stiffness, light sensitivity or new confusion: possible meningitis, especially with a leak; emergency medical review",
    "Fever, increasing wound pain, redness or discharge, or new worsening spinal pain weeks later: possible wound or deep (disc space or implant) infection; same-day surgical review",
    "After an anterior or side approach to the lumbar spine: a cold, pale or pulseless leg, or increasing abdominal pain or swelling: emergency surgical call",
    "New blurred vision or loss of vision after surgery done face down: emergency medical call",
    "Calf swelling, chest pain or sudden breathlessness: possible clot; urgent medical response"
  ],

  management: {
    principles: "Know the operation and the surgeon's orders, check neurology before and after mobilising, then get the person moving and confident. Use the fewest restrictions the surgeon considers safe. Explain that pain and nerve symptoms settle unevenly and that activity is part of recovery.",
    medical: [
      { name: "Enhanced recovery pathway", description: "Education, multimodal analgesia and early mobilisation; an ERAS Society consensus provides recommendations for lumbar fusion [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Fusion added to decompression", description: "Not routinely better for stenosis with or without spondylolisthesis in the trials above; selected people with instability may still benefit [r2,r3].", evidence: "moderate", recommendation: "consider", refs: ["r2", "r3"] },
      { name: "Lumbar brace after fusion", description: "Meta-analyses of small randomised trials found no clear gain in pain, function, complications or fusion rate [r9,r10]. Wear one if the surgeon orders it for a specific reason.", evidence: "moderate", recommendation: "not-recommended", refs: ["r9", "r10"] },
      { name: "Management of a dural tear", description: "A meta-analysis of 704 patients found mobilising within 24 hours had fewer pulmonary complications than longer bed rest, without a significant difference in leak or repeat surgery [r11]. The surgeon decides.", evidence: "limited", recommendation: "consider", refs: ["r11"] }
    ],
    physio: [
      { name: "Early walking and transfers", description: "Short frequent walks from day of surgery or next day, within orders.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Exercise programme after disc surgery", description: "Starting 4–6 weeks after surgery may speed improvement in pain and disability; higher intensity may be slightly faster. Evidence is low to very low quality, and trials did not report more reoperations after first-time surgery [r5].", evidence: "limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Supervised rather than unsupervised exercise", description: "A 2023 review favoured supervision for pain and disability after disc surgery, on low-quality evidence [r12]; the older Cochrane review found no clear difference from home exercise [r5].", evidence: "conflicting", recommendation: "consider", refs: ["r12", "r5"] },
      { name: "Comfort-guided activity after microdiscectomy", description: "In a trial of 200 people, limiting sitting, lifting and strenuous activity for 2 weeks did not improve 1-year outcome; reherniation was 10.1% with restrictions and 14.1% without (not significantly different). Adherence to restrictions was poor, so the contrast was small [r6].", evidence: "limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Blanket long-term 'no bend, no lift, no twist' advice", description: "Not supported after microdiscectomy and may feed fear [r6]. Fusion restrictions come from the surgeon.", evidence: "limited", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Aggressive manipulation of an operated or fused segment", description: "Avoid high-velocity thrust or forceful end-range techniques at the operated level.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Walking little and often is the best early exercise.",
      "Some leg or arm tingling can come and go while a nerve settles; new weakness or numbness is different and urgent.",
      "Follow your surgeon's limits, and ask when each one ends.",
      "Stopping smoking helps the wound and any fusion."
    ]
  },

  rehab: {
    overview: "Progress by neurology, wound, symptoms and surgical orders. Dosages are clinical conventions. After fusion, delay loaded end-range and high-impact work until cleared.",
    stages: [
      {
        name: "Hospital",
        timeframe: "Days 0–3",
        goals: ["Stable neurology", "Safe transfers and walking", "Clear chest and circulation"],
        precautions: ["Check orders: brace, flat bed rest, drain, lifting limits", "Dural tear: follow the surgeon's position and activity orders; avoid slump and straining until cleared", "Do not mobilise with a new deficit, positional headache or unstable observations", "Do not move a drain or lift the person under the arms"],
        exercises: [
          { name: "Ankle pumps and deep breathing", dosage: "10 of each hourly when awake", figure: { pose: "ex-bed-ankle-pump", view: "lateral" } },
          { name: "Log roll to sit", dosage: "Practise at each transfer", cues: "Shoulders and pelvis move together", figure: { pose: "ex-bed-roll", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "3–5 repetitions, 3 times daily", cues: "Hinge from the hips, push with the legs", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short walks", dosage: "5–10 min, 4–6 times daily as tolerated" }
        ],
        progressionCriteria: ["Neurology unchanged or better", "Independent or safely assisted mobility and stairs as needed", "Pain controlled and wound dry"]
      },
      {
        name: "Early home",
        timeframe: "Weeks 1–6",
        goals: ["Walking 30 minutes", "Normal daily movement with less fear"],
        precautions: ["Surgeon's lifting and movement limits, especially after fusion", "Report wound change, fever or new symptoms"],
        exercises: [
          { name: "Progressive walking", dosage: "Daily, adding about 5 min every few days" },
          { name: "Gentle trunk control: bridge", dosage: "2 × 8–10, daily", cues: "Lift only as far as comfortable; after fusion, only if the surgeon allows", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Sciatic nerve glide", dosage: "1–2 × 10, gentle, if the surgeon agrees", cues: "Symptoms should settle immediately; omit after a dural tear until the surgeon clears it", figure: { pose: "ex-slump-glide", view: "lateral", props: ["chair"] } },
          { name: "Calf raises", dosage: "2–3 × 10", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Wound healed", "Walking tolerance rising", "No new neurological signs; surgeon review where planned"]
      },
      {
        name: "Strength and fitness",
        timeframe: "Weeks 6–12 (later after fusion)",
        goals: ["Trunk and hip strength", "Aerobic fitness", "Lifting technique and graded exposure"],
        precautions: ["After fusion, load and range as cleared by the surgeon"],
        exercises: [
          { name: "Bird-dog", dosage: "3 × 6–8 each side, 5 s hold", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Squat", dosage: "3 × 8–12, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Hip hinge with light weight", dosage: "3 × 8, progressing load", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Stationary cycling", dosage: "20–30 min at RPE 11–13, 3 days a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Lifts daily loads confidently", "Pain does not flare for more than 24 hours", "Works or exercises to plan"]
      },
      {
        name: "Return to work and sport",
        timeframe: "Months 3–12",
        goals: ["Task capacity", "Sustained independent exercise"],
        precautions: ["Contact and collision sport after fusion only with surgical clearance"],
        exercises: [
          { name: "Work or sport simulation lifts", dosage: "3 × 5–8 at rising load", figure: { pose: "lift-squat", view: "lateral", props: ["box"] } },
          { name: "Loaded carry", dosage: "3–5 × 20–40 m", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Running or impact progression if relevant", dosage: "Walk–run intervals, 2–3 days a week" }
        ],
        progressionCriteria: ["Meets job or sport demands without flare", "Independent progression plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgeon clearance, with fusion healing confirmed where relevant (clinical convention)", "Stable or recovered neurology", "Task capacity and confidence demonstrated"],
    tests: ["Task-specific lifting and endurance", "Myotome strength", "Walking or running tolerance"]
  },
  prognosis: "Many people improve, particularly in limb pain, but back pain, numbness or weakness can persist. After early or delayed discectomy for sciatica, perceived recovery was similar at 1 year [r1]. After stenosis or spondylolisthesis surgery, further operations occur in a meaningful minority: 12.5% after decompression alone and 9.1% after fusion within 2 years in one trial [r3].",
  prevention: [
    "Stop smoking and optimise diabetes, weight and nutrition before planned surgery",
    "Prehabilitation education about walking, transfers and expectations (clinical convention; the ERAS group excluded prehabilitation for lack of quality evidence [r8])",
    "Keep active and strong afterwards"
  ],
  clinicalPearls: [
    "Do a neurological check before the first stand, not only after a complaint.",
    "A headache that goes away lying flat is a dural leak until proven otherwise.",
    "Rising pain with new numbness in the first hours is a haematoma until excluded.",
    "Restrictions vary between surgeons; read the operation note rather than relying on habit.",
    "After neck surgery, watch the airway and swallow before worrying about range."
  ],
  related: ["lumbar-disc-herniation", "lumbar-spinal-stenosis", "spondylolisthesis", "cauda-equina-syndrome", "degenerative-cervical-myelopathy", "cervical-radiculopathy"],

  safety: {
    beforeTreatment: [
      "Operation note and orders: brace, bed-rest, lifting and movement limits, dural tear, drain",
      "Observations, haemoglobin, anticoagulation and clot prophylaxis, pain and sedation, epidural or patient-controlled analgesia",
      "Neurology of the limbs (and saddle area if relevant) compared with baseline",
      "Wound and drain output; neck, voice and swallow after anterior cervical surgery"
    ],
    stopCriteria: [
      "New weakness, numbness, saddle or bladder change: stop and call the surgeon or rapid response immediately (clinical convention; follow local policy)",
      "Breathing difficulty, stridor or expanding neck swelling: emergency call; keep the person sitting up, not lying flat (clinical convention; follow local policy)",
      "Positional headache or clear wound leakage: stop; after lumbar surgery lie the person flat (otherwise follow surgical orders) and inform the surgeon (clinical convention; follow local policy)",
      "Chest pain, sudden breathlessness, syncope or marked drop in blood pressure or SpO2: stop and escalate (clinical convention; follow local policy)",
      "Wound dehiscence or sudden large drain output: cover and report (clinical convention; follow local policy)"
    ],
    precautions: [
      "Surgeon-specific brace and movement restrictions override general guidance",
      "No manipulation or forceful mobilisation at the operated level",
      "Falls precautions with opioids, nerve block effects or leg weakness"
    ]
  },

  references: [
    { id: "r1", citation: "Peul WC, van Houwelingen HC, van den Hout WB, et al. Surgery versus prolonged conservative treatment for sciatica. N Engl J Med. 2007;356(22):2245-2256.", pmid: "17538084", doi: "10.1056/NEJMoa064039", type: "rct", year: 2007 },
    { id: "r2", citation: "Försth P, Ólafsson G, Carlsson T, et al. A randomized, controlled trial of fusion surgery for lumbar spinal stenosis. N Engl J Med. 2016;374(15):1413-1423.", pmid: "27074066", doi: "10.1056/NEJMoa1513721", type: "rct", year: 2016 },
    { id: "r3", citation: "Austevoll IM, Hermansen E, Fagerland MW, et al. Decompression with or without fusion in degenerative lumbar spondylolisthesis. N Engl J Med. 2021;385(6):526-538.", pmid: "34347953", doi: "10.1056/NEJMoa2100990", type: "rct", year: 2021 },
    { id: "r4", citation: "Zhou J, Wang R, Huo X, et al. Incidence of surgical site infection after spine surgery: a systematic review and meta-analysis. Spine (Phila Pa 1976). 2020;45(3):208-216.", pmid: "31464972", doi: "10.1097/BRS.0000000000003218", type: "meta-analysis", year: 2020 },
    { id: "r5", citation: "Oosterhuis T, Costa LO, Maher CG, et al. Rehabilitation after lumbar disc surgery. Cochrane Database Syst Rev. 2014;(3):CD003007.", pmid: "24627325", doi: "10.1002/14651858.CD003007.pub3", type: "systematic-review", year: 2014 },
    { id: "r6", citation: "Roadley J, Daly C, Rogers M, et al. Lumbar microdiscectomy and postoperative activity restrictions: a randomized controlled trial. Spine (Phila Pa 1976). 2026;51(13):901-909.", pmid: "42023774", doi: "10.1097/BRS.0000000000005720", type: "rct", year: 2026 },
    { id: "r7", citation: "Liao Y, Tian Y, Ye R, et al. Risk and treatment of symptomatic epidural hematoma after anterior cervical spine surgery: a retrospective clinical study. Medicine (Baltimore). 2020;99(2):e18711.", pmid: "31914081", doi: "10.1097/MD.0000000000018711", type: "cohort", year: 2020 },
    { id: "r8", citation: "Debono B, Wainwright TW, Wang MY, et al. Consensus statement for perioperative care in lumbar spinal fusion: Enhanced Recovery After Surgery (ERAS®) Society recommendations. Spine J. 2021;21(5):729-752.", pmid: "33444664", doi: "10.1016/j.spinee.2021.01.001", type: "consensus-statement", year: 2021 },
    { id: "r9", citation: "Feng AP, Yu SF, Zhu MT, et al. Impact of postoperative bracing following spinal fusion for degenerative lumbar conditions: an updated meta-analysis of randomized controlled trials. Int J Spine Surg. 2024;18(5):540-550.", pmid: "38744484", doi: "10.14444/8598", type: "meta-analysis", year: 2024 },
    { id: "r10", citation: "Jones JJ, Oduwole S, Feinn R, et al. Postoperative bracing on pain, disability, complications, and fusion rate following 1-3+ level lumbar fusion in degenerative conditions: a meta-analysis. Clin Spine Surg. 2021;34(2):56-62.", pmid: "33633057", doi: "10.1097/BSD.0000000000001060", type: "meta-analysis", year: 2021 },
    { id: "r11", citation: "Gomes FC, Larcipretti ALL, Elvir FAR, et al. Early ambulation versus prolonged bed rest for incidental durotomies in spine procedures: a systematic review and meta-analysis. Neurosurg Rev. 2023;46(1):310.", pmid: "37989906", doi: "10.1007/s10143-023-02201-2", type: "meta-analysis", year: 2023 },
    { id: "r12", citation: "Manni T, Ferri N, Vanti C, et al. Rehabilitation after lumbar spine surgery in adults: a systematic review with meta-analysis. Arch Physiother. 2023;13(1):21.", pmid: "37845718", doi: "10.1186/s40945-023-00175-4", type: "meta-analysis", year: 2023 }
  ],

  animation: {
    title: "Freeing a trapped nerve",
    phases: [
      {
        type: "moi", label: "After surgery", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 1.2, pose: "bed-side" },
          { t: 2.2, pose: "bed-side" },
          { t: 3.4, pose: "bed-edge" },
          { t: 4.8, pose: "stand" },
          { t: 6.2, pose: "walk-heel-strike", root: { x: 40 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [0.5, 6], at: "lowBack" }],
        captions: [
          { t: 0, text: "Check leg strength and sensation before getting up after back surgery." },
          { t: 1.2, text: "Rolling to the side, then sitting up, is a comfortable way out of bed." },
          { t: 4.6, text: "Short, frequent walks start early, within the surgeon's orders." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "lowBack", captions: [{ t: 0, text: "Zooming into the lower lumbar spine." }] },
      {
        type: "closeup", label: "Decompression", duration: 11, scene: "lumbar-axial",
        actions: [
          { t: 0, do: "highlight", target: "disc" },
          { t: 0.2, do: "camera", at: "posterolateralRight", zoom: 1.5, dur: 1 },
          { t: 0.3, do: "label", target: "disc", text: "Disc" },
          { t: 0.8, do: "unhighlight", target: "disc" },
          { t: 0.6, do: "herniate", target: "disc", grade: "extrusion", dir: "posterolateral-right" },
          { t: 1.2, do: "compress", target: "nerveRootRight", at: 0.25 },
          { t: 1.8, do: "irritate", target: "nerveRootRight", at: 0.25 },
          { t: 1.8, do: "label", target: "nerveRootRight", text: "Compressed L5 root" },
          { t: 4, do: "reset", target: "disc", dur: 1 },
          { t: 4.2, do: "reset", target: "nerveRootRight", dur: 1 },
          { t: 4.4, do: "label", target: "disc", at: "posterolateralRight", text: "Fragment removed" },
          { t: 5.2, do: "label", target: "nerveRootRight", text: "L5 root has room" },
          { t: 6.2, do: "camera", at: "central", zoom: 1.5, dur: 0.8 },
          { t: 6.6, do: "bleed", target: "thecalSac" },
          { t: 7.2, do: "compress", target: "caudaEquina", at: 0.5 },
          { t: 7.2, do: "label", target: "caudaEquina", text: "Haematoma: emergency" },
          { t: 9.6, do: "reset", target: "thecalSac" },
          { t: 9.6, do: "reset", target: "caudaEquina" }
        ],
        captions: [
          { t: 0, text: "A disc fragment pushes back and presses on the nerve root." },
          { t: 4, text: "Surgery removes the compressing tissue and gives the nerve room." },
          { t: 6.6, text: "Rarely, bleeding collects in the canal and squeezes the nerves." },
          { t: 9.6, text: "New weakness or numbness needs an immediate surgical call." }
        ]
      },
      {
        type: "micro", label: "Fusion healing", duration: 9, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "haematoma" }, { t: 2, stage: "inflammation" }, { t: 4, stage: "soft-callus" }, { t: 5.8, stage: "hard-callus" }, { t: 7.4, stage: "remodelling" }
        ],
        captions: [
          { t: 0, text: "A fusion heals much like a broken bone, starting with clot around the graft." },
          { t: 2, text: "Inflammatory cells clear debris and signal repair." },
          { t: 4, text: "Soft tissue and cartilage begin to bridge the gap while implants hold it." },
          { t: 5.8, text: "New woven bone joins the two levels." },
          { t: 7.4, text: "Bone remodels over months and responds to graded activity." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H4" }
};
