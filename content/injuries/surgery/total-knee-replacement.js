export default {
  id: "total-knee-replacement",
  name: "Total knee replacement",
  shortName: "Knee replacement",
  aka: ["TKR", "total knee arthroplasty", "TKA", "knee arthroplasty", "new knee", "knee prosthesis"],
  region: "surgery",
  tissues: ["bone", "cartilage", "ligament", "tendon", "muscle"],
  onset: "acute",
  mechanismType: ["surgical", "degenerative"],
  populations: ["older adults with knee osteoarthritis", "people with inflammatory or post-traumatic arthritis"],
  sports: [],
  urgency: "routine",
  summary: "The worn surfaces of the knee are replaced with metal and plastic parts. Physiotherapy starts within a day to restore movement, quadriceps strength and walking.",
  keyFacts: [
    { label: "Quadriceps", value: "Strength fell 62% about a month after surgery, mostly from failed activation" },
    { label: "Start", value: "Physiotherapy should begin within 24 hours of surgery" },
    { label: "Persisting pain", value: "About 20% had an unfavourable long-term pain outcome in the best studies" },
    { label: "Do not use", value: "Routine continuous passive motion after uncomplicated surgery" },
    { label: "Red flags", value: "Calf swelling, breathlessness, fever, wound discharge, sudden loss of straight leg raise" }
  ],
  overview: "A total knee replacement resurfaces the end of the femur and top of the tibia, often the back of the patella, with metal components and a polyethylene insert. It reduces pain and improves function for most people, but a meaningful minority keep having pain [r1], so expectations matter.\n\nPhysiotherapists work before and after surgery on movement, quadriceps activation, strength, walking and confidence, guided by the surgeon's operation note.",

  epidemiology: {
    text: "Knee replacement is one of the most common joint operations, mainly for osteoarthritis in older adults. In the best quality studies, about 20% of people reported an unfavourable long-term pain outcome after knee replacement, with a range of 10–34% across cohorts [r1].",
    riskFactors: {
      intrinsic: [
        "Higher body mass index, linked to more complications including infection and deep vein thrombosis [r2]",
        "Diabetes, smoking and immunosuppression (commonly reported infection risks; clinical convention)",
        "Low preoperative strength, range and mood (modifiable; clinical convention)"
      ],
      extrinsic: ["Revision surgery or previous knee surgery", "Surgical technique and implant alignment", "Limited support at home"]
    }
  },

  mechanism: {
    summary: "Cartilage loss and bone change cause pain, stiffness and deformity. Surgery removes the damaged surfaces and resurfaces the joint through a cut at the front of the knee.",
    sequence: [
      "Arthritis, often worse on the inner side, causes pain and limits walking despite non-surgical care.",
      "The person and surgeon agree on surgery.",
      "The joint is opened beside the kneecap and the extensor mechanism is moved aside.",
      "Thin slices of femur and tibia are removed and ligaments balanced.",
      "Femoral and tibial components and a polyethylene insert are fixed, often with cement.",
      "The wound is closed and walking starts soon after."
    ],
    variants: [
      { name: "Unicompartmental replacement", description: "Only one side of the knee is replaced; recovery is usually quicker (not covered in detail here)." },
      { name: "Patella resurfacing", description: "The back of the kneecap may or may not be replaced." },
      { name: "Revision surgery", description: "May involve bone grafts, longer stems and weight-bearing limits." }
    ]
  },

  anatomy: {
    text: "The knee is formed by the femur, tibia and patella. The collateral ligaments keep it stable side to side, and the quadriceps, through the quadriceps tendon, patella and patellar tendon, straighten it.",
    structures: [
      { name: "Femoral and tibial surfaces", role: "Replaced by metal components and a polyethylene insert" },
      { name: "Medial and lateral collateral ligaments", role: "Side-to-side stability after balancing" },
      { name: "Quadriceps and patellar tendon", role: "Straighten the knee; often inhibited after surgery" },
      { name: "Common peroneal nerve", role: "Runs by the fibular head; lifts the foot" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Surgery cuts skin, capsule and bone and causes swelling. The joint effusion and pain reduce the brain's ability to switch on the quadriceps. About a month after surgery, quadriceps strength was 62% lower than before, activation 17% lower and muscle cross-section 10% smaller in a study of 20 people, with activation failure contributing nearly twice as much as wasting [r3].",
    structures: [
      { name: "Bone", effect: "Cut surfaces heal against cement or implant" },
      { name: "Capsule and soft tissue", effect: "Swell and scar; stiffness if movement is delayed" },
      { name: "Extensor mechanism", effect: "Moved aside; rupture is an uncommon serious complication" },
      { name: "Leg veins", effect: "Clot risk during and after admission [r4]" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Marked activation failure and atrophy early after surgery [r3]" },
      { name: "Hamstrings and calf", effect: "Guarding and stiffness; weakness from disuse" },
      { name: "Hip abductors", effect: "Often weak before surgery and relevant to gait" }
    ],
    cellular: [
      { phase: "Inflammation", timing: "Days 0–7", description: "Effusion, pain and warmth; clot at cut bone." },
      { phase: "Proliferation", timing: "Weeks 1–6", description: "Scar forms in capsule and skin; movement guides it." },
      { phase: "Remodelling", timing: "Weeks 6 to 12 months", description: "Swelling and warmth settle slowly and tissues gain strength." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Orthostatic intolerance on first standing is common [r5]." },
      { system: "Nervous", effect: "Nerve blocks and spinal anaesthesia can affect leg power and sensation." },
      { system: "Psychological", effect: "Pain worry and low mood can slow progress and predict persisting pain (clinical convention)." },
      { system: "Respiratory", effect: "Low activity and opioids can reduce lung volumes." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Walking starts on the day of surgery or the next. Movement and strength improve fastest in the first three months and continue for a year or more. Days are typical and vary widely.",
    healing: [
      { phase: "Acute recovery", startDay: 0, endDay: 14, description: "Swelling, wound, walking and movement" },
      { phase: "Early rehabilitation", startDay: 14, endDay: 90, description: "Range, strength and gait" },
      { phase: "Late recovery", startDay: 90, endDay: 365, description: "Strength, endurance and activity" }
    ],
    milestones: [
      { label: "First walk", day: 0, note: "Within 24 hours of surgery where safe [r2]" },
      { label: "Flexion about 90–110°", day: 42, note: "Common target (clinical convention)" },
      { label: "Return to low-impact sport", day: 140, note: "Mean about 20 weeks in one review [r6]" }
    ],
    returnToSport: "In a systematic review, 82% returned to sport at a mean of 20.1 weeks: 76% for low-intensity and 35% for high-intensity sport [r6]. Driving depends on surgeon advice, emergency braking ability and local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Pain, swelling and warmth around the knee", "Stiffness, especially flexion", "Difficulty straight leg raising", "Poor sleep and fatigue"],
    signs: ["Effusion and bruising", "Extensor lag", "Limited flexion and extension", "Antalgic gait with walking aid"]
  },

  assessment: {
    subjective: [
      "Operation note: implant, any ligament or extensor problem, weight-bearing and range orders",
      "Pre-operative range, function, falls, home and stairs",
      "Pain, nausea, dizziness, calf and chest symptoms",
      "Goals and expectations, mood and support"
    ],
    observation: ["Dressing, drain and bruising", "Swelling and skin colour", "Resting knee position", "Gait aid and pattern"],
    palpation: ["Calf warmth and tenderness", "Tense effusion or spreading warmth", "Distal pulses"],
    rangeOfMotion: ["Active flexion and extension with goniometer", "Extension lag during straight leg raise"],
    strength: ["Quadriceps set and straight leg raise", "Ankle dorsiflexion (common peroneal nerve check)", "Later dynamometry or sit-to-stand"],
    neuro: ["Sensation and power before first stand, especially after blocks or spinal", "Foot drop or numbness over the foot top"],
    functional: ["Transfers and walking with aid", "Stairs", "Timed up and go", "30-second sit-to-stand"],
    specialTests: [
      {
        name: "Lying-to-standing observations",
        purpose: "Check readiness for the first stand",
        procedure: "Measure blood pressure and heart rate and ask about symptoms lying, sitting and standing.",
        positive: "A fall in pressure or dizziness, nausea or blurred vision; follow local thresholds.",
        refs: ["r5"]
      },
      {
        name: "Straight leg raise and extensor lag",
        purpose: "Judge quadriceps control and extensor integrity",
        procedure: "Lift the straight leg from supine and watch the knee.",
        positive: "Knee bends during the lift; a new inability to lift needs surgical review.",
        refs: []
      }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Oxford Knee Score or KOOS Joint Replacement", use: "Patient-reported pain and function" },
      { name: "Timed up and go", use: "Mobility and fall risk" },
      { name: "30-second sit-to-stand", use: "Lower limb strength" }
    ],
    imaging: [
      { modality: "Knee X-ray", indication: "Routine check, a fall, sudden pain or deformity", findings: "Alignment, loosening, periprosthetic fracture" },
      { modality: "Blood tests and aspiration", indication: "Suspected infection (surgeon-led)", findings: "Inflammatory markers and organisms" },
      { modality: "Duplex ultrasound or CT pulmonary angiogram", indication: "Suspected VTE", findings: "Thrombus" }
    ]
  },

  differentials: [
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Calf swelling, warmth and tenderness." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, chest pain, collapse." },
    { name: "Prosthetic joint infection", distinguishing: "Discharge, fever, increasing warmth or persisting rest pain [r7]." },
    { name: "Extensor mechanism rupture", id: "patellar-tendon-rupture", distinguishing: "Sudden loss of straight leg raise after a fall or strong load." },
    { name: "Complex regional pain syndrome", id: "complex-regional-pain-syndrome", distinguishing: "Pain out of proportion with colour, temperature and sweating change." },
    { name: "Common peroneal nerve palsy", id: "common-peroneal-nerve-injury", distinguishing: "Foot drop and numbness over the top of the foot." }
  ],

  redFlags: [
    "Swollen painful calf, sudden breathlessness, chest pain or haemoptysis: emergency assessment for VTE.",
    "Fever, spreading redness, wound discharge, wound edges opening or rising pain: contact the surgical team the same day.",
    "Sudden inability to lift the straight leg, a fall with deformity or inability to weight bear: urgent surgical review.",
    "New foot drop, a cold pale foot, or severe tense calf pain out of proportion: emergency (possible nerve, vessel or compartment problem). Tell the surgeon immediately; they may ask for tight dressings to be loosened and the knee to be flexed (clinical convention).",
    "New severe pain or inability to weight bear, even without a fall: stop weight bearing and arrange same-day surgical review and X-ray for periprosthetic fracture (clinical convention).",
    "Fever with low blood pressure, fast pulse or new confusion: possible sepsis; emergency escalation (clinical convention).",
    "New or worsening leg weakness or numbness, severe back pain, or bladder or bowel change after a spinal or epidural: emergency anaesthetic review for spinal haematoma or abscess (clinical convention).",
    "Flexion stalled or falling, for example well under 90° at about 6 weeks: contact the surgeon promptly, as timing matters for manipulation (clinical convention) [r10]."
  ],

  management: {
    principles: "Start early, restore extension and flexion, wake up and then strongly load the quadriceps, and pace by swelling and pain. Keep expectations honest.",
    medical: [
      { name: "Venous thromboembolism prophylaxis", description: "Drug and duration set by the surgeon. In an Australian trial of hip and knee replacement, symptomatic VTE (mostly below-knee DVT) was 3.45% with aspirin and 1.82% with enoxaparin over 90 days [r4]. Guidelines and surgeons differ: follow the prescription.", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Multimodal analgesia and regional block", description: "Adductor canal blocks preserve more quadriceps strength than femoral nerve blocks in trials [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Enhanced recovery pathway", description: "Reduces length of stay with little effect on complications.", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "Manipulation under anaesthetic", description: "Surgeon option for persistent stiffness; in mostly observational data, early manipulation (often within 3 months) gave larger flexion gains and fewer complications than late, with similar final flexion.", evidence: "limited", recommendation: "consider", refs: ["r10"] }
    ],
    physio: [
      { name: "Early mobility and gait training", description: "Start within 24 hours and before discharge; walking aid, stairs and transfers.", evidence: "limited", recommendation: "recommended", refs: ["r2"] },
      { name: "High-intensity progressive strengthening", description: "Guideline advises starting in the first 7 days, progressed to response.", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Neuromuscular electrical stimulation", description: "Adds to quadriceps strength after surgery, although clinical importance is uncertain [r11,r2]. Not with a pacemaker or defibrillator without clearance, over an unhealed wound, or on a limb with suspected DVT (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r11", "r2"] },
      { name: "Balance, gait and movement symmetry training", description: "Guideline includes motor function training; a meta-analysis found balance training not superior to conventional training overall [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r12"] },
      { name: "Cryotherapy", description: "Small early reductions in pain and better range; ice packs did as well as cold-flow devices. Protect and check the skin, especially while a block or spinal leaves sensation reduced, and take care with vascular disease (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r13", "r2"] },
      { name: "Continuous passive motion", description: "No clinically important effect on flexion, pain or function; not for uncomplicated replacement.", evidence: "moderate", recommendation: "not-recommended", refs: ["r14", "r2"] },
      { name: "Preoperative exercise", description: "Guideline advises it; a later review found benefits but high risk of bias in most trials.", evidence: "limited", recommendation: "consider", refs: ["r2", "r15"] },
      { name: "Home program versus inpatient rehabilitation", description: "After uncomplicated surgery, 10 days of inpatient rehabilitation added no mobility benefit over a monitored home program.", evidence: "moderate", recommendation: "recommended", refs: ["r16"] }
    ],
    education: [
      "Move and walk often in short bouts; ice and elevate for swelling.",
      "Work towards a fully straight knee as well as bending.",
      "Some warmth and swelling can last months; sudden increases need checking.",
      "Persisting pain is possible; ask for review rather than giving up."
    ]
  },

  rehab: {
    overview: "Criteria-based progression from activation and safe walking to strong, high-effort strengthening and return to activities. Dosages are clinical conventions.",
    stages: [
      {
        name: "Before surgery",
        timeframe: "Weeks before",
        goals: ["Build quadriceps and hip strength", "Keep range", "Learn the plan and walking aid"],
        precautions: ["Pain that settles within a day is acceptable", "Screen heart, lung and skin problems"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2–3 × 8–10, 3 days a week", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Knee extension", dosage: "2–3 × 10, moderate load", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Static cycling", dosage: "10–20 minutes, 3 days a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Knows warning signs and plan", "Safe with walking aid"]
      },
      {
        name: "Hospital",
        timeframe: "Days 0–3",
        goals: ["First stand and walk safely", "Activate the quadriceps", "Begin range of movement"],
        precautions: ["Check blood pressure, symptoms, leg power and sensation before standing", "Do not walk with a buckling knee from a block; use knee support if advised", "First stand with help and a frame (clinical convention)", "If the extensor mechanism or a ligament was repaired, do straight leg raise, extension loading and flexion only as ordered"],
        exercises: [
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Quadriceps set", dosage: "10 × 5 s, hourly while awake", figure: { pose: "ex-quad-set", view: "lateral" } },
          { name: "Straight leg raise", dosage: "1–3 × 5–10, as able", figure: { pose: "ex-straight-leg-raise", view: "lateral" } },
          { name: "Heel slide", dosage: "10, 3–4 times a day", figure: { pose: "ex-heel-slide", view: "lateral" } },
          { name: "Walking with a frame or crutches", dosage: "Short walks 3–4 times a day" }
        ],
        progressionCriteria: ["Stable observations", "Safe transfers, walking and stairs for home", "Wound dry or surgeon content"]
      },
      {
        name: "Early home rehabilitation",
        timeframe: "Weeks 1–6",
        goals: ["Full or near full extension", "Flexion progressing to about 110°", "Walk further with less aid"],
        precautions: ["Ease load if swelling or pain stays up the next day", "No scar or heat treatment over an unhealed wound"],
        exercises: [
          { name: "Sit-to-stand", dosage: "3 × 8–12, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Loaded knee extension", dosage: "3 × 8–12 at a hard but tolerable effort, 2–3 days a week", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Step-ups", dosage: "2–3 × 8 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Static cycling", dosage: "10–20 minutes; full turns when range allows", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Straight leg raise with no lag", "Walks household and short community distances safely", "Swelling stable"]
      },
      {
        name: "Strength and activity",
        timeframe: "Weeks 6–16 and beyond",
        goals: ["Strong symmetrical legs", "Stairs step over step", "Return to hobbies and work"],
        precautions: ["Build impact and kneeling gradually; some people never kneel comfortably"],
        exercises: [
          { name: "Squat or leg press", dosage: "3 × 8–12, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-downs", dosage: "3 × 8 each leg", figure: { pose: "ex-step-down", view: "lateral", props: ["box"] } },
          { name: "Single-leg balance", dosage: "3 × 30 s each leg", figure: { pose: "ex-single-leg-balance", view: "lateral" } },
          { name: "Walking or cycling", dosage: "30 minutes most days" }
        ],
        progressionCriteria: ["No limp over 15–20 minutes", "Stairs with alternate legs", "Activity tasks tolerated next day"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgeon clearance and healed wound", "Good quadriceps strength without lag", "No increase in swelling after activity", "Low-impact choice preferred"],
    tests: ["30-second sit-to-stand", "Timed up and go", "Step-down control"]
  },

  prognosis: "Most people have less pain and better function, but some have persisting pain [r1] and quadriceps weakness can persist a year after surgery [r3].",
  prevention: ["Optimise weight, glucose and smoking before surgery", "Prehabilitation strength work", "Falls prevention and long-term activity"],
  clinicalPearls: [
    "Loss of extension is easy to miss and hard to regain; check it every session",
    "A quadriceps that will not switch on needs activation work and load, not just walking",
    "Flexion that stalls or falls needs early surgical discussion, not months of forcing",
    "Do not leave a pillow under the knee as a habit: it risks losing extension (clinical convention)"
  ],
  related: ["total-hip-replacement", "deep-vein-thrombosis", "pulmonary-embolism", "complex-regional-pain-syndrome", "common-peroneal-nerve-injury", "patellar-tendon-rupture"],

  safety: {
    beforeTreatment: [
      "Operation note: weight-bearing, range limits, ligament or extensor repair",
      "Heart rate, blood pressure, temperature, saturation, haemoglobin and fluid status",
      "Nerve block, spinal or epidural; leg power and sensation",
      "Anticoagulation plan, calf and chest symptoms",
      "Drain, dressing and infusions"
    ],
    stopCriteria: [
      "Dizziness, pallor, nausea or blurred vision on standing: sit or lie and recheck observations [r5]",
      "Marked blood pressure fall, chest pain, new irregular pulse or breathlessness: stop and escalate (clinical convention; follow local policy)",
      "Knee buckling or numb, weak leg from a block",
      "Wound edges opening or heavy bleeding",
      "Sudden pop, deformity or loss of straight leg raise",
      "New calf pain or swelling: do not massage or exercise the limb until assessed (clinical convention)",
      "New foot drop or altered sensation: stop and tell the surgeon immediately"
    ],
    precautions: [
      "Follow surgeon weight-bearing and range orders",
      "Resting with the knee in some flexion (30–90°) in the first 7 days may reduce blood loss and swelling [r2]. Use it only if local or surgeon practice allows, alternate with full-extension resting and check heel skin (clinical convention)",
      "Do not force passive flexion; stop for sudden pain or wound tension or opening (clinical convention)",
      "Fall precautions while sensation or quadriceps power is reduced"
    ]
  },

  references: [
    { id: "r1", citation: "Beswick AD, Wylde V, Gooberman-Hill R, et al. What proportion of patients report long-term pain after total hip or knee replacement for osteoarthritis? A systematic review of prospective studies in unselected patients. BMJ Open. 2012;2(1):e000435.", pmid: "22357571", doi: "10.1136/bmjopen-2011-000435", type: "systematic-review", year: 2012 },
    { id: "r2", citation: "Jette DU, Hunter SJ, Burkett L, et al. Physical Therapist Management of Total Knee Arthroplasty. Phys Ther. 2020;100(9):1603-1631.", pmid: "32542403", doi: "10.1093/ptj/pzaa099", type: "clinical-practice-guideline", year: 2020 },
    { id: "r3", citation: "Mizner RL, Petterson SC, Stevens JE, et al. Early quadriceps strength loss after total knee arthroplasty. The contributions of muscle atrophy and failure of voluntary muscle activation. J Bone Joint Surg Am. 2005;87(5):1047-1053.", pmid: "15866968", doi: "10.2106/JBJS.D.01992", type: "cohort", year: 2005 },
    { id: "r4", citation: "CRISTAL Study Group, Sidhu VS, Kelly TL, et al. Effect of Aspirin vs Enoxaparin on Symptomatic Venous Thromboembolism in Patients Undergoing Hip or Knee Arthroplasty: The CRISTAL Randomized Trial. JAMA. 2022;328(8):719-727.", pmid: "35997730", doi: "10.1001/jama.2022.13416", type: "rct", year: 2022 },
    { id: "r5", citation: "Hristovska AM, Andersen LB, Grentoft M, et al. Orthostatic intolerance after fast-track knee arthroplasty: Incidence and hemodynamic pathophysiology. Acta Anaesthesiol Scand. 2022;66(8):934-943.", pmid: "35680697", doi: "10.1111/aas.14098", type: "cohort", year: 2022 },
    { id: "r6", citation: "Pasqualini I, Emara AK, Rullan PJ, et al. Return to Sports and Return to Work After Total Knee Arthroplasty: A Systematic Review and Meta-Analysis. JBJS Rev. 2023;11(7).", pmid: "37499045", doi: "10.2106/JBJS.RVW.22.00250", type: "meta-analysis", year: 2023 },
    { id: "r7", citation: "Tande AJ, Patel R. Prosthetic joint infection. Clin Microbiol Rev. 2014;27(2):302-345.", pmid: "24696437", doi: "10.1128/CMR.00111-13", type: "narrative-review", year: 2014 },
    { id: "r8", citation: "Wang D, Yang Y, Li Q, et al. Adductor canal block versus femoral nerve block for total knee arthroplasty: a meta-analysis of randomized controlled trials. Sci Rep. 2017;7:40721.", pmid: "28079176", doi: "10.1038/srep40721", type: "meta-analysis", year: 2017 },
    { id: "r9", citation: "Morrell AT, Layon DR, Scott MJ, et al. Enhanced Recovery After Primary Total Hip and Knee Arthroplasty: A Systematic Review. J Bone Joint Surg Am. 2021;103(20):1938-1947.", pmid: "34166275", doi: "10.2106/JBJS.20.02169", type: "systematic-review", year: 2021 },
    { id: "r10", citation: "Akhtar M, Razick D, Seibel A, et al. Outcomes of Early Versus Delayed Manipulation Under Anesthesia for Stiffness Following Total Knee Arthroplasty: A Systematic Review and Meta-Analysis. J Arthroplasty. 2024;39(11):2872-2879.", pmid: "38797451", doi: "10.1016/j.arth.2024.05.059", type: "meta-analysis", year: 2024 },
    { id: "r11", citation: "Peng L, Wang K, Zeng Y, et al. Effect of Neuromuscular Electrical Stimulation After Total Knee Arthroplasty: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Front Med (Lausanne). 2021;8:779019.", pmid: "34926522", doi: "10.3389/fmed.2021.779019", type: "meta-analysis", year: 2021 },
    { id: "r12", citation: "Qu H, Zhen Q, Li H, et al. Effects of Balance and Proprioceptive Training on Rehabilitation After Total Knee and Total Hip Replacement: A Systematic Review and Meta-Analysis. J Aging Phys Act. 2026;34(1):82-90.", pmid: "40957586", doi: "10.1123/japa.2024-0390", type: "meta-analysis", year: 2026 },
    { id: "r13", citation: "Liang Z, Ding Z, Wang D, et al. Cryotherapy for Rehabilitation After Total Knee Arthroplasty: A Comprehensive Systematic Review and Meta-Analysis. Orthop Surg. 2024;16(12):2897-2915.", pmid: "39402654", doi: "10.1111/os.14266", type: "meta-analysis", year: 2024 },
    { id: "r14", citation: "Harvey LA, Brosseau L, Herbert RD. Continuous passive motion following total knee arthroplasty in people with arthritis. Cochrane Database Syst Rev. 2014;2014(2):CD004260.", pmid: "24500904", doi: "10.1002/14651858.CD004260.pub3", type: "systematic-review", year: 2014 },
    { id: "r15", citation: "Adebero T, Omana H, Somerville L, et al. Effectiveness of prehabilitation on outcomes following total knee and hip arthroplasty for osteoarthritis: a systematic review and meta-analysis of randomized controlled trials. Disabil Rehabil. 2024;46(24):5771-5790.", pmid: "38349251", doi: "10.1080/09638288.2024.2313128", type: "meta-analysis", year: 2024 },
    { id: "r16", citation: "Buhagiar MA, Naylor JM, Harris IA, et al. Effect of Inpatient Rehabilitation vs a Monitored Home-Based Program on Mobility in Patients With Total Knee Arthroplasty: The HIHO Randomized Clinical Trial. JAMA. 2017;317(10):1037-1046.", pmid: "28291891", doi: "10.1001/jama.2017.1224", type: "rct", year: 2017 }
  ],

  animation: {
    title: "A worn knee is resurfaced, then walking begins",
    phases: [
      {
        type: "moi", label: "Before and after", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -60 } },
          { t: 2.0, pose: "walk-push-off", root: { x: -20 } },
          { t: 4.0, pose: "stand", root: { x: 0 } },
          { t: 5.0, pose: "frame-walk-r", root: { x: 10 } },
          { t: 6.5, pose: "frame-walk-l", root: { x: 40 } }
        ],
        props: [{ id: "frame", type: "walking-frame" }],
        highlights: [{ t: [0, 7], at: "kneeR" }],
        captions: [
          { t: 0, text: "Arthritis makes walking painful and the knee stiff." },
          { t: 4.0, text: "After surgery the person stands, with checks on blood pressure and leg power." },
          { t: 5.0, text: "Walking with a frame starts within a day." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR", captions: [{ t: 0, text: "The worn surfaces of the knee are replaced." }] },
      {
        type: "closeup", label: "The new knee", duration: 10, scene: "knee-replacement",
        actions: [
          { t: 0, do: "lesion", target: "femoralCartilage", at: "medialCompartment", depth: "full" },
          { t: 0.2, do: "label", target: "femoralCartilage", at: "medialCompartment", text: "Worn medial side" },
          { t: 2.0, do: "hide", target: "femoralCartilage" },
          { t: 2.2, do: "label", target: "femoralCartilage", at: "femoralCut", text: "Worn surface cut away" },
          { t: 3.0, do: "show", target: "femoralComponent" },
          { t: 3.0, do: "insert", target: "femoralComponent" },
          { t: 3.6, do: "label", target: "femoralComponent", text: "Metal femoral part" },
          { t: 4.0, do: "show", target: "tibialTray" },
          { t: 4.0, do: "insert", target: "tibialTray" },
          { t: 4.6, do: "label", target: "tibialTray", text: "Metal tibial tray" },
          { t: 5.0, do: "show", target: "polyethyleneInsert" },
          { t: 5.0, do: "insert", target: "polyethyleneInsert" },
          { t: 5.8, do: "label", target: "polyethyleneInsert", text: "Plastic insert" },
          { t: 8.2, do: "highlight", target: "quadriceps" },
          { t: 8.4, do: "label", target: "quadriceps", at: "suprapatellar", text: "Retrain the quadriceps" }
        ],
        captions: [
          { t: 0, text: "Arthritis has worn the joint, often most on the inner side." },
          { t: 2.0, text: "Thin slices of worn bone and cartilage are removed." },
          { t: 3.0, text: "Metal parts and a plastic insert form the new surfaces." },
          { t: 8.2, text: "Quadriceps activation is often poor early and must be retrained." }
        ]
      },
      {
        type: "micro", label: "Bone and implant", duration: 9, tissue: "bone-implant",
        stages: [
          { t: 0, stage: "arthritic" }, { t: 1.8, stage: "implantation" }, { t: 3.6, stage: "clot-and-inflammation" }, { t: 5.6, stage: "woven-bone" }, { t: 7.4, stage: "osseointegration" }
        ],
        captions: [
          { t: 0, text: "Arthritic cartilage and bone are removed." },
          { t: 1.8, text: "The component is cemented or pressed onto the cut bone." },
          { t: 3.6, text: "Clot and inflammatory cells gather at the surface." },
          { t: 5.6, text: "New bone forms, especially on uncemented surfaces." },
          { t: 7.4, text: "Over months the bond matures as activity increases." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H3" }
};
