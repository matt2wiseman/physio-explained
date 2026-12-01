export default {
  id: "femoral-neck-stress-fracture",
  name: "Femoral neck stress fracture",
  shortName: "Femoral neck stress fracture",
  aka: ["FNSF", "femoral neck bone stress injury", "femoral neck stress reaction", "hip stress fracture", "fatigue fracture of the femoral neck"],
  region: "hip-groin",
  tissues: ["bone"],
  onset: "gradual",
  mechanismType: ["overuse"],
  populations: ["endurance runners", "military recruits", "female athletes with low energy availability", "dancers"],
  sports: ["running", "marathon", "track and field", "military training", "dance", "triathlon"],
  urgency: "urgent",
  summary: "A fatigue fracture of the femoral neck from repetitive loading, usually in runners and recruits. Tension-side fractures can displace and cause avascular necrosis, so suspected cases need urgent MRI.",
  keyFacts: [
    { label: "Typical recovery", value: "Compression-side, low grade: about 6–14 weeks to graded running; after fixation: about 3–6+ months, per surgeon (clinical convention)" },
    { label: "Return to sport", value: "Graded return to running once walking and hopping are pain-free and the treating doctor confirms healing" },
    { label: "Key test", value: "No accurate clinical test; groin pain on hopping or weight-bearing should prompt MRI" },
    { label: "Imaging", value: "Radiographs often normal early; MRI is the definitive investigation" },
    { label: "Incidence", value: "About 3% of sport-related stress fractures" },
    { label: "Risk", value: "High-risk site: delayed diagnosis increases displacement, AVN and career-ending outcomes" }
  ],
  overview: "A femoral neck stress fracture (FNSF) is a bone stress injury caused by repetitive loading of a generally normal femoral neck. It accounts for about 3% of sport-related stress fractures and is seen mostly in long-distance runners, marathoners and military recruits [r1]. Bone stress injuries sit on a continuum from stress reaction to stress fracture and, if loading continues, complete fracture [r2]. The femoral neck is a high-risk site because the superolateral (tension) cortex heals poorly [r4], and a displaced fracture can lead to avascular necrosis of the femoral head [r1,r12].\n\nThe typical presentation is exercise-related groin or anterior hip pain that is easily mistaken for a muscle strain or FAI. Diagnosis is often delayed, and delay increases the likelihood of displacement and poor sporting outcome [r1]. Management is guided by fracture location and extent: compression-side, incomplete fractures are usually managed with protected weight-bearing and graded loading, while tension-side, complete or extensive fractures are fixed surgically [r2,r4]. The physiotherapist's roles are early recognition and urgent referral, then a criteria-based return to loading that addresses the cause, including low energy availability [r5,r7].",

  epidemiology: {
    text: "FNSFs account for about 3% of sport-related stress fractures, most commonly from marathon and long-distance running [r1]. In a 4-year prospective military series, 54 femoral neck stress fractures occurred among 1,049 stress fractures of all types [r3]. Military recruits in basic training are a high-risk group, and a previous stress fracture increases the risk of another [r6]. Low energy availability (REDs) affects bone health in both female and male athletes [r7]. In collegiate track and field athletes, women with oligomenorrhoea or amenorrhoea had higher-grade bone stress injuries, and injuries at trabecular-rich sites such as the femoral neck took longer to return to sport [r8].",
    riskFactors: {
      intrinsic: [
        "Low energy availability (REDs), menstrual dysfunction and low bone mineral density (modifiable) [r7,r8]",
        "Female sex and lower aerobic fitness at the start of training [r6]",
        "Previous bone stress injury [r6]",
        "Low vitamin D and calcium intake (modifiable; clinical convention)",
        "Coxa vara or other hip morphology that increases neck bending (proposed)"
      ],
      extrinsic: [
        "Rapid increase in running volume or intensity, or marching and load carriage in recruits [r5,r6]",
        "Long-distance and marathon running [r1]",
        "Inadequate recovery between sessions",
        "Hard surfaces (proposed) and high-impact running technique (low step rate, high impact loading) [r5]"
      ]
    }
  },

  mechanism: {
    summary: "With each foot strike, body weight and muscle forces bend the femoral neck in the frontal plane: the inferomedial cortex is compressed and the superolateral cortex is placed in tension. Thousands of submaximal loading cycles create microdamage faster than targeted remodelling can repair it, so bone resorption temporarily exceeds formation and the neck weakens [r2,r5]. Compression-side injuries begin at the inferomedial neck; tension-side injuries start superolaterally, where crack propagation and poor healing make displacement more likely [r4].",
    sequence: [
      "The athlete increases training load (more distance, speed or marching) without enough recovery or energy intake.",
      "Each stance phase loads the hip with a multiple of body weight; the femoral neck bends like a cantilever.",
      "The inferomedial cortex is compressed and the superolateral cortex is stretched with every stride.",
      "Microcracks accumulate. Remodelling starts by resorbing damaged bone, which briefly makes the neck weaker [r2,r5].",
      "A stress reaction (marrow oedema, periosteal response) develops and causes deep groin pain with running.",
      "If loading continues, a fracture line forms: on the compression side it tends to stay stable; on the tension side it can propagate across the neck [r4].",
      "Complete fracture and displacement can follow, disrupting the femoral head's blood supply and risking avascular necrosis [r1]."
    ],
    variants: [
      { name: "Compression-side (inferomedial)", description: "The commonest type in young athletes. Starts as endosteal sclerosis or a small fracture line on the inferior neck. Lower risk, usually managed non-operatively if the line is limited." },
      { name: "Tension-side (superolateral)", description: "Starts on the superior neck, where tensile stresses and poor healing favour progression. Usually managed with internal fixation [r4,r6]." },
      { name: "Displaced fracture", description: "A complete, displaced fracture is an orthopaedic emergency with a risk of avascular necrosis, nonunion and career-ending outcomes [r1,r12]." },
      { name: "Insufficiency fracture", description: "In older or osteoporotic adults, normal loads cause a femoral neck fracture through weakened bone." }
    ]
  },

  anatomy: {
    text: "The femoral neck joins the head to the shaft at a neck–shaft angle of about 125–135°. In the frontal plane it acts as a cantilever: weight-bearing loads compress its inferomedial cortex (calcar region) and tension its superolateral cortex. The neck is rich in trabecular bone arranged along compressive and tensile trabecular lines. The femoral head receives most of its blood supply from retinacular branches of the medial circumflex femoral artery that run along the superior and posterior neck within the capsule, so a displaced neck fracture can tear these vessels.",
    structures: [
      { name: "Femoral neck (inferomedial cortex)", role: "Compression side; site of compression-type stress fractures" },
      { name: "Femoral neck (superolateral cortex)", role: "Tension side; site of high-risk tension-type stress fractures [r4]" },
      { name: "Trabecular bone of the neck", role: "Transmits load along trabecular lines; trabecular-rich sites recover more slowly [r8]" },
      { name: "Retinacular vessels (medial circumflex femoral artery)", role: "Main blood supply to the femoral head; at risk with displacement" },
      { name: "Hip abductors and gluteal muscles", role: "Generate compressive force across the neck and help dampen bending; fatigue may increase bone strain" },
      { name: "Hip capsule", role: "Encloses the neck; effusion can accompany more extensive stress injuries [r11]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Bone adapts to load through targeted remodelling: osteoclasts remove microdamaged bone and osteoblasts replace it. A bone stress injury develops when microdamage accumulates faster than it can be removed and replaced [r2]. Because resorption precedes formation, a sudden increase in load can transiently weaken the bone just as loading rises (biological convention). The result is a continuum from stress reaction (marrow oedema, periosteal reaction) to a stress fracture line and, eventually, complete fracture [r5].\n\nAt the femoral neck, tensile forces and relative avascularity at the superolateral cortex lead to poor healing, making tension-side fractures prone to progression [r4]. In military trainees who needed surgery, the fracture line progressed on repeat imaging in 39%, and the extent of oedema on initial T1-weighted MRI combined with a hip effusion correlated with the final fracture extent (r = 0.62) [r11]. Low energy availability suppresses bone formation and lowers bone mineral density, so the same training load causes more damage [r7,r8].",
    structures: [
      { name: "Femoral neck cortex and trabeculae", effect: "Microdamage, marrow oedema, then a fracture line on the compression or tension side [r2]" },
      { name: "Periosteum and endosteum", effect: "Reactive new bone formation (endosteal sclerosis, periosteal callus) seen on later radiographs" },
      { name: "Hip joint", effect: "Reactive effusion with more extensive injury; associated with a larger final fracture extent [r11]" },
      { name: "Femoral head blood supply", effect: "Threatened if the fracture displaces, leading to avascular necrosis [r1]" }
    ],
    muscles: [
      { name: "Hip abductors (gluteus medius/minimus)", effect: "Pain inhibition and disuse during protected weight-bearing cause rapid weakness and an antalgic or Trendelenburg gait" },
      { name: "Hip flexors and adductors", effect: "Guarding and pain on resisted testing can mimic a muscle strain, contributing to diagnostic delay [r1]" },
      { name: "Calf and quadriceps", effect: "Deconditioning during unloading; must be rebuilt before return to running [r5]" }
    ],
    cellular: [
      { phase: "Microdamage accumulation", timing: "Weeks of overload", description: "Linear microcracks form in cortical and trabecular bone, triggering osteocyte apoptosis around the cracks." },
      { phase: "Targeted resorption", timing: "Days to weeks", description: "Osteocyte signalling recruits osteoclasts; resorption cavities transiently increase porosity and weaken the neck [r2,r5]." },
      { phase: "Stress reaction", timing: "Weeks", description: "Marrow oedema and periosteal or endosteal reaction appear on MRI before any fracture line [r8]." },
      { phase: "Stress fracture", timing: "If loading continues", description: "A fracture line forms; on the tension side it can propagate across the neck [r4]." },
      { phase: "Repair and remodelling", timing: "6–12+ weeks", description: "With load reduction, osteoblasts fill resorption spaces with woven bone that is remodelled to lamellar bone over months." }
    ],
    systems: [
      { system: "Endocrine / metabolic", effect: "Low energy availability lowers oestrogen (or testosterone), IGF-1 and other bone-anabolic signals, reducing bone formation and density (REDs) [r7]." },
      { system: "Nervous system", effect: "Periosteal and marrow nociceptors produce deep, poorly localised groin pain that is often misattributed to muscle (diagnostic delay is common [r1])." },
      { system: "Vascular", effect: "Retinacular vessels supplying the femoral head are vulnerable to displacement, leading to avascular necrosis [r1]." },
      { system: "Psychological", effect: "Enforced unloading, threat to selection or career, and possible disordered eating require sensitive screening and support [r7]." },
      { system: "Musculoskeletal chain", effect: "Weeks of protected weight-bearing cause widespread deconditioning that must be rebuilt before impact loading resumes [r5]." }
    ]
  },

  grading: {
    system: "Fullerton & Snowdy classification (with Kaeding–Miller grade)",
    grades: [
      { grade: "Compression-side (inferomedial), incomplete", description: "Stress reaction or fracture line on the inferior neck not crossing the neck [r3]. Kaeding–Miller grade II (pain, no fracture line) or III (non-displaced fracture) [r9].", prognosis: "Usually heals with protected weight-bearing; extensive lines (>50% neck width) are often fixed [r11]" },
      { grade: "Tension-side (superolateral)", description: "Fracture line or cortical lucency on the superior neck [r3].", prognosis: "High risk of progression; internal fixation usually recommended [r4,r6]" },
      { grade: "Displaced", description: "Complete fracture with displacement (Kaeding–Miller grade IV) [r3,r9].", prognosis: "Emergency fixation; risk of AVN, nonunion and career loss [r1,r12]" }
    ]
  },

  timeframes: {
    summary: "Healing follows bone biology: resorption and repair over 6–12 weeks, with remodelling for months. Time to return to sport is longer for higher MRI grades, lower bone density and trabecular-rich sites such as the femoral neck [r8].",
    healing: [
      { phase: "Unloading and resorption", startDay: 0, endDay: 21, description: "Protected weight-bearing; damaged bone is resorbed; pain settles" },
      { phase: "Repair (woven bone)", startDay: 14, endDay: 84, description: "New bone fills resorption spaces and the fracture line; graded loading begins once walking is pain-free" },
      { phase: "Remodelling", startDay: 56, endDay: 270, description: "Woven bone remodels to lamellar bone along load lines; impact tolerance returns progressively" }
    ],
    milestones: [
      { label: "Pain-free walking without crutches", day: 35, note: "Compression-side, non-operative; typical range 3–6 weeks (clinical convention)" },
      { label: "Pain-free single-leg hopping", day: 56 },
      { label: "Start walk–run program", day: 70, note: "Once hopping is pain-free and the treating doctor confirms healing" },
      { label: "Return to full training (compression-side)", day: 105, note: "Typical clinical range 3–4 months" },
      { label: "Return to running after fixation", day: 120, note: "Typical clinical range 3–6 months, per surgeon" }
    ],
    returnToSport: "Compression-side, low-grade injuries: typically 6–14 weeks to graded running and 3–4 months to full training. Tension-side or fixed fractures: often 3–6+ months, per surgeon (clinical convention). Higher MRI grade, low bone density and trabecular sites prolong recovery [r8]."
  },

  clinicalPresentation: {
    symptoms: [
      "Insidious, activity-related groin, anterior hip or anterior thigh pain, sometimes referred to the knee [r1]",
      "Pain that starts during running and then occurs earlier, with walking, and eventually at rest or at night",
      "Recent increase in training load, change of program or basic training [r5,r6]",
      "Possible REDs features: menstrual disturbance, weight loss, restricted eating, fatigue, previous stress fractures [r7]",
      "Sudden severe pain and inability to weight-bear suggest displacement"
    ],
    signs: [
      "Antalgic gait; pain on single-leg stance or hopping on the affected side",
      "Pain at end-range hip flexion and internal rotation",
      "Little or no local tenderness (the neck is deep)",
      "Pain on log roll or with axial loading in more advanced injury",
      "Normal or only mildly reduced strength with pain inhibition"
    ]
  },

  assessment: {
    subjective: [
      "Training history: recent changes in volume, intensity, surface, footwear, or start of basic training [r5,r6]",
      "Pain behaviour: onset during activity, progression to walking or night pain, and any sudden worsening",
      "REDs screen: energy intake, menstrual history, weight change, disordered eating, low bone density, previous bone stress injuries [r7]",
      "Medical history: corticosteroids, endocrine disease, vitamin D status",
      "Psychosocial context: selection pressure, career impact, mood",
      "Goals and upcoming competition or training milestones"
    ],
    observation: ["Antalgic or Trendelenburg gait", "Reluctance to weight-bear fully on the affected leg", "General body composition and signs of low energy availability"],
    palpation: ["Usually no focal tenderness because the neck is deep; absence of tenderness does not exclude FNSF", "Palpate adductor, iliopsoas and pubic regions to identify alternative diagnoses"],
    rangeOfMotion: ["Hip flexion and internal rotation: end-range pain is common", "Log roll: pain suggests intra-articular or femoral neck pathology", "Do not force painful end range if FNSF is suspected"],
    strength: ["Gentle isometric testing only if FNSF is suspected; pain inhibition is common", "Once healed, hand-held dynamometry of hip abduction, extension and flexion"],
    neuro: [],
    functional: ["Single-leg stance first; avoid hopping if FNSF is strongly suspected. Groin pain on stance or hop is a strong reason to stop and image (do not repeat if painful)", "Walking tolerance and step count"],
    specialTests: [
      { name: "Single-leg hop test", purpose: "Provoke pain from a lower-limb bone stress injury", procedure: "Do not perform if a femoral neck stress fracture is strongly suspected (night or rest pain, pain walking, antalgic gait); arrange imaging first. If suspicion is low, ask for a few gentle hops and stop at the first sign of pain. Never repeat a painful hop.", positive: "Reproduction of groin or hip pain. A positive test warrants imaging before any further loading.", refs: [] },
      { name: "Log roll", purpose: "Low-load test for femoral neck or intra-articular pathology", procedure: "Patient supine with legs straight. Gently roll the thigh into internal and external rotation.", positive: "Groin pain or guarding.", refs: [] },
      { name: "Therapeutic ultrasound and tuning-fork tests", purpose: "Proposed bedside tests for lower-limb stress fractures", procedure: "Apply therapeutic ultrasound or a vibrating tuning fork over the suspected site.", positive: "Reproduction of local pain. These tests are not accurate enough to rule a stress fracture in or out; use imaging.", sensitivity: "Ultrasound pooled 64% (95% CI 55–73%)", specificity: "Ultrasound pooled 63% (95% CI 54–71%)", lrPositive: "2.1 (95% CI 1.1–3.5)", lrNegative: "0.3 (95% CI 0.1–0.9)", refs: ["r10"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Pain-free walking and hopping (functional milestones)", use: "Gate progression through each loading stage [r5]" },
      { name: "REDs Clinical Assessment Tool – Version 2 (REDs CAT2)", use: "Assess severity and risk of low energy availability and guide training recommendations [r7]" },
      { name: "HAGOS (Copenhagen Hip and Groin Outcome Score)", use: "Hip and groin symptoms and function during return to sport" },
      { name: "Running volume and pain log", use: "Monitor graded return to running" }
    ],
    imaging: [
      { modality: "Plain radiographs (AP pelvis and lateral hip)", indication: "First-line investigation for exercise-related hip pain [r1]", findings: "Often normal early. Later: endosteal sclerosis, callus or a fracture line on the inferior (compression) or superior (tension) neck; displacement" },
      { modality: "MRI", indication: "Investigation of choice when FNSF is suspected and radiographs are normal; also grades severity [r1,r8]", findings: "Marrow oedema (stress reaction), fracture line and its percentage of neck width, side (compression or tension), effusion [r11]" },
      { modality: "CT", indication: "Define the fracture line and healing when MRI is equivocal or before return to running", findings: "Cortical fracture line, callus, bridging" },
      { modality: "DXA scan", indication: "Recurrent bone stress injuries, trabecular-site injury or REDs risk factors [r7,r8]", findings: "Low bone mineral density for age" }
    ]
  },

  differentials: [
    { name: "FAI syndrome", id: "fai-syndrome", distinguishing: "Groin pain with flexion–rotation and positive FADIR, but no pain with hopping or weight-bearing and no recent load spike. MRI distinguishes them." },
    { name: "Adductor-related groin pain", id: "adductor-related-groin-pain", distinguishing: "Tenderness at the adductor longus origin and pain on resisted adduction; hopping pain is less prominent." },
    { name: "Iliopsoas-related groin pain", id: "iliopsoas-related-groin-pain", distinguishing: "Pain with resisted hip flexion and iliopsoas stretch, with tenderness below the inguinal ligament." },
    { name: "Pubic ramus stress fracture", id: "pubic-ramus-stress-fracture", distinguishing: "Pain and tenderness at the inferior pubic ramus or buttock; also seen in female distance runners. MRI distinguishes." },
    { name: "Hip labral tear", id: "hip-labral-tear", distinguishing: "Mechanical symptoms (clicking, catching); hopping is usually pain-free." },
    { name: "Bone stress injury and RED-S", id: "bone-stress-injury", distinguishing: "Overarching condition: screen for other bone stress injuries and REDs in every athlete with an FNSF." },
    { name: "Avascular necrosis of the femoral head", distinguishing: "Steroid or alcohol use, sickle cell disease; MRI shows a subchondral necrotic segment rather than a neck fracture line." }
  ],
  redFlags: [
    "Groin pain on hopping, weight-bearing or at night in a runner or recruit: stop impact loading, start crutches and arrange urgent MRI the same week.",
    "Sudden severe groin pain, inability to weight-bear or a shortened, externally rotated leg: suspect a displaced fracture. Keep non-weight-bearing and send to emergency immediately.",
    "A tension-side fracture line, complete fracture or fracture line involving more than about half of the neck width: same-day orthopaedic referral for fixation [r4,r11].",
    "Signs of REDs (amenorrhoea, weight loss, disordered eating, recurrent bone stress injuries): refer to a sports physician and dietitian; consider bone density assessment [r7].",
    "Bilateral or multiple bone stress injuries, or fracture with minimal loading: investigate for metabolic bone disease."
  ],

  management: {
    principles: "Suspect FNSF early in any runner or recruit with exercise-related groin pain, stop impact loading and obtain MRI if radiographs are normal [r1]. Management is set by the doctor or surgeon according to the side and extent of the fracture [r2]. Compression-side injuries without an extensive fracture line are treated with protected weight-bearing on crutches until walking is pain-free, followed by a slow, criteria-based return to loading. Tension-side, complete or extensive compression-side fractures, and any progression on repeat imaging, are treated with internal fixation; displaced fractures are emergencies [r4,r6,r11].\n\nThe physiotherapist coordinates the return to loading and addresses the cause: training-load errors, running technique, muscle capacity and, critically, low energy availability, which needs a multidisciplinary approach with a sports physician and dietitian [r5,r7]. Recovery is slower at the femoral neck and with lower bone density, so expectations should be set early [r8].",
    medical: [
      { name: "Protected weight-bearing and activity restriction (compression-side, incomplete)", description: "Crutches with toe-touch or partial weight-bearing until pain-free walking, then progressive loading; repeat imaging if pain persists or worsens [r2,r6]. A typical duration of about 3–6 weeks is a clinical convention.", evidence: "limited", recommendation: "recommended", refs: ["r2", "r6"] },
      { name: "Internal fixation (cannulated screws or sliding hip screw)", description: "Indicated for tension-side, complete or displaced fractures and high-risk compression-side fractures (generally >50% of neck width) or fracture-line progression [r4,r11].", evidence: "limited", recommendation: "recommended", refs: ["r4", "r11"] },
      { name: "Emergency reduction and fixation of a displaced fracture", description: "Urgent surgery to reduce and stabilise the fracture and protect the femoral head blood supply. Complications (AVN, nonunion, refracture) occurred in one case series of delayed diagnosis [r12]. Urgency is clinical convention.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r12"] },
      { name: "Treatment of REDs and bone health", description: "Restore energy availability, address menstrual dysfunction, ensure adequate calcium and vitamin D, and assess bone density where indicated [r7].", evidence: "limited", recommendation: "recommended", refs: ["r7"] },
      { name: "NSAIDs for bone pain", description: "May impair bone healing; simple analgesia (paracetamol) is preferred during the healing phase.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Early recognition, load cessation and referral", description: "Stop running and impact loading, issue crutches and refer for imaging and medical management when FNSF is suspected. Delay increases displacement and worsens outcomes [r1,r12].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r12"] },
      { name: "Graded, criteria-based return to loading", description: "Progress from protected walking to full walking, then hopping, a walk–run program and finally speed and volume, each stage gated by pain-free function [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Non-impact cross-training", description: "Upper-body work, swimming (pull buoy) and, once walking is pain-free, cycling or deep-water running to maintain fitness without loading the neck, as cleared by the doctor.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Hip and lower-limb strengthening", description: "Progressive hip abductor, extensor and calf strengthening to restore capacity lost during unloading [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Running retraining and training-load planning", description: "Increase step rate, run 'softer' and plan gradual load progressions to reduce bone loading [r5].", evidence: "limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Clinical bedside tests to confirm or exclude fracture", description: "Therapeutic ultrasound and tuning-fork tests are not accurate enough to diagnose a stress fracture; imaging is required [r10].", evidence: "moderate", recommendation: "not-recommended", refs: ["r10"] },
      { name: "Running through pain", description: "Continuing to load a painful femoral neck risks progression to complete or displaced fracture [r1,r12].", evidence: "limited", recommendation: "not-recommended", refs: ["r1", "r12"] }
    ],
    education: [
      "This is a crack in the neck of the thigh bone from repeated loading. Most heal well if found early, but continuing to run on it can cause a complete fracture.",
      "Use crutches exactly as advised. Pain-free walking is the first goal; running comes later and step by step.",
      "Energy intake matters. Bone needs enough fuel to heal and stay strong, so we will look at nutrition and, for women, menstrual health.",
      "Report sudden severe pain or inability to put weight through the leg immediately; this is an emergency.",
      "A planned, gradual return to running and smarter training load reduce the chance of it happening again."
    ]
  },

  rehab: {
    overview: "Rehabilitation is criteria-based and led by pain-free function, imaging and the medical team's decisions [r5]. Stages below describe a compression-side, non-operative pathway; after fixation follow the surgeon's weight-bearing protocol and progress more slowly. Pain must be 0/10 during and after each loading step before progressing; any return of groin pain means stepping back and seeking review. Address the cause in parallel: training-load plan, running technique and REDs [r5,r7].",
    stages: [
      {
        name: "Protect & unload",
        timeframe: "Weeks 0–4 (variable)",
        goals: ["Pain-free walking with crutches", "Maintain cardiovascular fitness without hip impact", "Maintain non-painful strength", "Start REDs assessment and nutritional support"],
        precautions: ["No running, jumping or single-leg hopping", "Weight-bearing as prescribed (often toe-touch to partial)", "No forced end-range hip flexion and internal rotation", "Stop any exercise that causes groin pain"],
        exercises: [
          { name: "Isometric hip abduction and extension (supine)", dosage: "5 × 10 s holds at 30–50% effort, daily", cues: "No groin pain" },
          { name: "Double-leg glute bridge (pain-free)", dosage: "3 × 10–12, daily", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Seated calf raise", dosage: "3 × 15–20", figure: { pose: "ex-seated-calf-raise", view: "lateral", props: ["chair"] } },
          { name: "Upper-body and core conditioning (e.g. dead bug)", dosage: "3 × 8–10 each side", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Swimming with pull buoy or upper-body ergometer", dosage: "20–40 min, 3–5×/week", cues: "No kicking until cleared" }
        ],
        progressionCriteria: ["Pain-free walking without crutches for 30 min", "No night or rest pain", "Medical clearance based on clinical progress ± imaging"]
      },
      {
        name: "Restore walking & strength",
        timeframe: "Weeks 4–8",
        goals: ["Full pain-free walking and daily activity", "Rebuild hip, thigh and calf strength", "Introduce low-impact cardio (cycling, deep-water running)"],
        precautions: ["No impact yet", "Increase walking volume gradually (e.g. 10–20% per week)"],
        exercises: [
          { name: "Single-leg bridge", dosage: "3 × 8–12 each side", figure: { pose: "ex-single-leg-bridge", view: "lateral", props: ["mat"] } },
          { name: "Side-lying clamshell progressing to side plank", dosage: "3 × 12–15 / 3 × 20–30 s", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Goblet squat (bodyweight to light load)", dosage: "3 × 10–12", figure: { pose: "ex-squat", view: "lateral", props: ["kettlebell"] } },
          { name: "Step-up", dosage: "3 × 10 each side", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Double- then single-leg calf raise", dosage: "3 × 15 / 3 × 10–15", figure: { pose: "ex-single-leg-calf-raise", view: "lateral", props: ["step"] } },
          { name: "Stationary cycling", dosage: "20–45 min, 3–5×/week", cues: "Pain-free" }
        ],
        progressionCriteria: ["Pain-free brisk walking for 45–60 min", "Hip strength ≥80% of the other side", "Pain-free single-leg squat", "Pain-free single-leg hopping 10–20 times (test only when cleared by the treating doctor)"]
      },
      {
        name: "Impact & return to running",
        timeframe: "Weeks 8–14",
        goals: ["Tolerate hopping and plyometrics", "Complete a graded walk–run program", "Address running technique and training plan"],
        precautions: ["Run on alternate days initially", "Any groin pain during or after running: stop and step back one level", "Increase only one variable (time, then speed) at a time"],
        exercises: [
          { name: "Hopping and skipping progression", dosage: "2–3 × 10–20 contacts, alternate days", cues: "Quiet, springy landings", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Walk–run intervals (e.g. 1 min run / 1 min walk × 10)", dosage: "Alternate days, progressing to 30 min continuous", cues: "Short, quick steps (higher step rate)", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Split squat", dosage: "3–4 × 8 each side", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Romanian deadlift", dosage: "3 × 8", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["30 min continuous easy running pain-free on alternate days", "No pain the next morning", "Hip strength ≥90% of the other side", "Healing confirmed by the treating doctor (clinical ± imaging)"]
      },
      {
        name: "Return to performance",
        timeframe: "Months 3–6",
        goals: ["Rebuild weekly volume and introduce speed work", "Return to racing or full military training", "Prevent recurrence"],
        precautions: ["Increase weekly volume gradually, avoiding spikes", "Monitor energy availability and menstrual function throughout"],
        exercises: [
          { name: "Progressive run program (volume, then intensity)", dosage: "Per plan, with easy weeks every 3–4 weeks" },
          { name: "Heavy strength maintenance (squat, split squat, RDL, calf raise)", dosage: "2×/week" },
          { name: "Plyometric maintenance (pogo jumps, bounding)", dosage: "1–2×/week, 40–80 contacts", figure: { pose: "ex-jump-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Pre-injury training volume tolerated without pain", "Speed sessions pain-free", "Energy availability adequate on review", "Shared decision with athlete, coach and medical team"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Pain-free walking, hopping and daily activities",
      "Healing confirmed by the treating doctor or surgeon (clinical ± imaging)",
      "Completion of a graded walk–run program to 30+ min continuous running without pain",
      "Hip and lower-limb strength ≥90% of the other side",
      "REDs risk addressed, with adequate energy availability [r7]",
      "Training plan with gradual progression agreed with athlete and coach [r5]"
    ],
    tests: ["Single-leg hop test (pain-free, repeated)", "Hand-held dynamometry of hip muscles", "Running log with symptom monitoring", "REDs CAT2"]
  },
  prognosis: "Early-diagnosed compression-side fractures generally heal with non-operative care and have good return-to-sport rates [r1]. Sporting outcomes are considerably worse after displacement [r1]. In one series of 23 athletes with a mean diagnostic delay of 14 weeks, 30% developed complications needing major surgery (mostly displaced fractures), three developed avascular necrosis and all seven elite athletes ended their career [r12]. In military trainees who required surgery, 58% (33 of 57) left military service [r11]. Higher MRI grade, lower bone density and trabecular-rich sites such as the femoral neck predict longer recovery [r8]. Recurrence is common unless underlying causes such as training errors and low energy availability are corrected [r5,r7].",
  prevention: [
    "Plan gradual increases in training volume and intensity, with recovery weeks, and avoid sudden load spikes [r5].",
    "Ensure adequate energy availability, calcium and vitamin D; screen at-risk athletes for REDs [r7].",
    "Educate runners, coaches and recruits that groin pain on running or hopping needs early assessment [r1].",
    "Improve pre-training fitness in recruits and progress marching and load-carriage gradually [r6].",
    "Running technique changes that reduce impact (higher step rate, 'softer' running) may lower bone loading [r5]."
  ],
  clinicalPearls: [
    "Groin pain on hopping in a runner is a femoral neck stress fracture until MRI proves otherwise. Do not let them run while waiting.",
    "Plain X-rays are often normal early. Order or request MRI rather than relying on radiographs [r1].",
    "Tension-side (superolateral) fractures are surgical. Know which side the fracture is on before planning rehab [r4].",
    "Every FNSF should trigger a REDs screen, in men as well as women [r7].",
    "The neck is deep, so there is usually no point tenderness. Lack of tenderness is not reassurance.",
    "Expect slower recovery than for tibial or metatarsal stress fractures; trabecular sites take longer [r8]."
  ],
  related: ["bone-stress-injury", "pubic-ramus-stress-fracture", "fai-syndrome", "hip-fracture", "tibial-stress-fracture", "sacral-stress-fracture"],

  references: [
    { id: "r1", citation: "Robertson GA, Wood AM. Femoral neck stress fractures in sport: a current concepts review. Sports Med Int Open. 2017;1(2):E58-E68.", pmid: "30539087", doi: "10.1055/s-0043-103946", type: "narrative-review", year: 2017 },
    { id: "r2", citation: "Hoenig T, Ackerman KE, Beck BR, et al. Bone stress injuries. Nat Rev Dis Primers. 2022;8(1):26.", pmid: "35484131", doi: "10.1038/s41572-022-00352-y", type: "narrative-review", year: 2022 },
    { id: "r3", citation: "Fullerton LR, Snowdy HA. Femoral neck stress fractures. Am J Sports Med. 1988;16(4):365-77.", pmid: "3189661", doi: "10.1177/036354658801600411", type: "cohort", year: 1988 },
    { id: "r4", citation: "Boden BP, Osbahr DC. High-risk stress fractures: evaluation and treatment. J Am Acad Orthop Surg. 2000;8(6):344-53.", pmid: "11104398", doi: "10.5435/00124635-200011000-00002", type: "narrative-review", year: 2000 },
    { id: "r5", citation: "Warden SJ, Davis IS, Fredericson M. Management and prevention of bone stress injuries in long-distance runners. J Orthop Sports Phys Ther. 2014;44(10):749-65.", pmid: "25103133", doi: "10.2519/jospt.2014.5334", type: "narrative-review", year: 2014 },
    { id: "r6", citation: "Jacobs JM, Cameron KL, Bojescul JA. Lower extremity stress fractures in the military. Clin Sports Med. 2014;33(4):591-613.", pmid: "25280611", doi: "10.1016/j.csm.2014.06.002", type: "narrative-review", year: 2014 },
    { id: "r7", citation: "Mountjoy M, Ackerman KE, Bailey DM, et al. 2023 International Olympic Committee's (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs). Br J Sports Med. 2023;57(17):1073-97.", pmid: "37752011", doi: "10.1136/bjsports-2023-106994", type: "consensus-statement", year: 2023 },
    { id: "r8", citation: "Nattiv A, Kennedy G, Barrack MT, et al. Correlation of MRI grading of bone stress injuries with clinical risk factors and return to play: a 5-year prospective study in collegiate track and field athletes. Am J Sports Med. 2013;41(8):1930-41.", pmid: "23825184", doi: "10.1177/0363546513490645", type: "cohort", year: 2013 },
    { id: "r9", citation: "Kaeding CC, Miller T. The comprehensive description of stress fractures: a new classification system. J Bone Joint Surg Am. 2013;95(13):1214-20.", pmid: "23824390", doi: "10.2106/JBJS.L.00890", type: "other", year: 2013 },
    { id: "r10", citation: "Schneiders AG, Sullivan SJ, Hendrick PA, et al. The ability of clinical tests to diagnose stress fractures: a systematic review and meta-analysis. J Orthop Sports Phys Ther. 2012;42(9):760-71.", pmid: "22813530", doi: "10.2519/jospt.2012.4000", type: "meta-analysis", year: 2012 },
    { id: "r11", citation: "Shaw KA, Hattaway J, Villani N, et al. Surgically treated femoral neck stress fractures are likely to result in military separation during basic combat training. Clin Orthop Relat Res. 2022;480(9):1684-91.", pmid: "35319514", doi: "10.1097/CORR.0000000000002187", type: "cohort", year: 2022 },
    { id: "r12", citation: "Johansson C, Ekenman I, Törnkvist H, et al. Stress fractures of the femoral neck in athletes: the consequence of a delay in diagnosis. Am J Sports Med. 1990;18(5):524-8.", pmid: "2252096", doi: "10.1177/036354659001800514", type: "cohort", year: 1990 }
  ],

  animation: {
    title: "How a femoral neck stress fracture develops",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "road",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -160 } },
          { t: 0.6, pose: "run-midstance", root: { x: -125 } },
          { t: 1.2, pose: "run-toe-off", root: { x: -90 } },
          { t: 1.8, pose: "run-swing-late", root: { x: -55 } },
          { t: 2.4, pose: "run-contact", root: { x: -20 } },
          { t: 3.1, pose: "run-midstance", root: { x: 10 }, ease: "in" },
          { t: 3.8, pose: "run-toe-off", root: { x: 45 } },
          { t: 4.6, pose: "walk-heel-strike", root: { x: 70 } },
          { t: 5.8, pose: "stand", joints: { hipR: 5, kneeR: 8 }, root: { x: 85 } }
        ],
        forces: [
          { t: [2.6, 4.0], at: "hipR", dir: "down", label: "Body weight bends the neck" },
          { t: [2.6, 3.8], at: "footR", dir: "up", label: "Impact load" }
        ],
        highlights: [{ t: [2.8, 6], at: "hipR" }],
        impacts: [{ t: 3.1, at: "hipR" }],
        slowmo: [{ t: [2.6, 3.8], rate: 0.4 }],
        captions: [
          { t: 0, text: "A distance runner has increased weekly mileage quickly while not eating enough to match training." },
          { t: 1.8, text: "Each foot strike loads the hip; the femoral neck bends like a cantilever thousands of times per run." },
          { t: 3.0, text: "Microcracks form faster than remodelling can repair them: load now exceeds bone capacity." },
          { t: 4.5, text: "Deep groin pain starts with running, then with walking. The runner slows to a limp." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "hipR",
        captions: [{ t: 0, text: "Zooming into the right femoral neck from the front." }]
      },
      {
        type: "closeup", label: "Femoral neck", duration: 10, scene: "hip-anterior",
        actions: [
          { t: 0, do: "highlight", target: "femur" },
          { t: 0.3, do: "fade", target: "iliopsoas", to: 0.3 },
          { t: 0.3, do: "fade", target: "rectusFemoris", to: 0.2 },
          { t: 0.6, do: "label", target: "femur", text: "Femoral neck bends under load" },
          { t: 1.2, do: "arrow", at: "femoralNeckInferior", dir: "superior", label: "Compression side", size: "s" },
          { t: 1.2, do: "arrow", at: "femoralNeckSuperior", dir: "superior", label: "Tension side", size: "s" },
          { t: 2.4, do: "stress", target: "femur", at: "femoralNeckInferior" },
          { t: 2.8, do: "pain", at: "femoralNeckInferior" },
          { t: 4.4, do: "stress", target: "femur", at: "femoralNeckSuperior" },
          { t: 5.6, do: "fracture", target: "femur", pattern: "stress", at: "femoralNeckSuperior", displaced: false },
          { t: 5.6, do: "impact", at: "femoralNeckSuperior" },
          { t: 6.0, do: "label", target: "femur", text: "Tension-side fracture line: high risk" },
          { t: 6.8, do: "effuse", target: "jointSpace", amount: 0.3 },
          { t: 7.4, do: "camera", at: "femoralNeckSuperior", zoom: 1.6, dur: 1 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "In stance, the femoral neck bends: its lower border is compressed and its upper border stretched." },
          { t: 2.4, text: "Compression-side stress reaction: marrow oedema at the inferior neck. Usually stable if caught early." },
          { t: 4.4, text: "On the tension side, the superior cortex is pulled apart and heals poorly." },
          { t: 5.6, text: "A fracture line forms superiorly. It can propagate across the neck and displace." },
          { t: 6.8, text: "A hip effusion may accompany more extensive injury." },
          { t: 7.4, text: "Displacement can tear the vessels to the femoral head, so this injury needs urgent MRI and protection." }
        ]
      },
      {
        type: "micro", label: "Bone remodelling", duration: 9, tissue: "bone-stress",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "loading" }, { t: 2.4, stage: "microdamage" },
          { t: 3.6, stage: "resorption-exceeds-formation" }, { t: 5.0, stage: "stress-reaction" },
          { t: 6.2, stage: "stress-fracture" }, { t: 7.6, stage: "healing" }
        ],
        timeLabels: [{ t: 2.4, text: "Weeks of overload" }, { t: 6.2, text: "If loading continues" }, { t: 7.6, text: "6–12+ weeks unloaded" }],
        captions: [
          { t: 0, text: "Healthy bone: osteocytes sense strain and direct remodelling." },
          { t: 1.2, text: "Repetitive running loads bend the bone thousands of times." },
          { t: 2.4, text: "Linear microcracks accumulate in the cortex and trabeculae." },
          { t: 3.6, text: "Osteoclasts remove damaged bone first, so the neck is briefly weaker." },
          { t: 5.0, text: "Stress reaction: marrow oedema and periosteal response cause pain." },
          { t: 6.2, text: "With continued loading, cracks join into a fracture line." },
          { t: 7.6, text: "With unloading and enough energy intake, osteoblasts fill the gaps and the bone remodels." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL1" }
};
