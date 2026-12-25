export default {
  id: "spinal-cord-injury",
  name: "Traumatic spinal cord injury",
  shortName: "Spinal cord injury",
  aka: ["SCI", "traumatic spinal cord injury", "tetraplegia", "quadriplegia", "paraplegia", "spinal injury", "broken neck with cord injury"],
  region: "spinal-cord",
  tissues: ["spinal-cord", "bone", "ligament", "disc"],
  onset: "acute",
  mechanismType: ["fall", "collision", "contact", "traction", "compression"],
  populations: ["young men after road or sport trauma", "older adults after falls", "people of any age after violence or work injury"],
  sports: ["diving", "rugby union", "rugby league", "horse riding", "motorcycling", "cycling", "skiing", "surfing", "gymnastics"],
  urgency: "emergency",
  summary: "Damage to the spinal cord from trauma, causing loss of movement, sensation and autonomic control below the injury. Emergency spinal care first; lifelong risks include autonomic dysreflexia and pressure injury.",
  keyFacts: [
    { label: "Incidence", value: "Traumatic SCI pooled at 26.48 per million people a year (95% CI 24.15–28.93); men 3.2 times more often than women" },
    { label: "Key test", value: "ISNCSCI neurological examination: motor level, sensory level and AIS grade" },
    { label: "Imaging", value: "Urgent CT for bone and MRI for cord, disc and ligament (clinical convention)" },
    { label: "Emergency", value: "Dysreflexia (injury at T6 or above): sit up, loosen, check bladder then bowel, call for help" },
    { label: "Typical recovery", value: "Depends on level and completeness; early examination predicts walking at 1 year well" }
  ],
  overview: "**Autonomic dysreflexia is an emergency.** In anyone with an injury at or above T6, a sudden rise in blood pressure, pounding headache, flushing or sweating above the injury, or a blocked nose means stop what you are doing, sit them up, lower the legs, loosen tight clothing, straps and binders, then find and remove the trigger (bladder first, then bowel, then skin), recheck blood pressure every few minutes (2–5) and call for emergency medical help (an ambulance in the community) [r1]. It can occur with few or no symptoms, so check blood pressure whenever in doubt [r1]. Untreated episodes can cause intracranial haemorrhage, seizures, heart failure or pulmonary oedema [r1].\n\nTraumatic spinal cord injury (SCI) damages the cord through fracture, dislocation, disc material or ligament failure. The first mechanical damage is followed over days to weeks by secondary injury. Movement, touch, pain and temperature sense are lost or reduced below the injury, and so is supraspinal control of blood pressure, heart rate, temperature, bladder, bowel and sexual function [r2,r3].\n\nAcute care protects the spine, supports blood pressure and, where indicated, decompresses the cord early [r4]. Physiotherapy starts in intensive care with the chest, positioning and passive care, moves to strength and functional skill training in rehabilitation, and continues for life through exercise, shoulder protection and prevention of secondary conditions [r5,r6].",
  epidemiology: {
    text: "A meta-analysis of 229 studies from 2000 to 2021 pooled the incidence of traumatic SCI at 26.48 per million people a year (95% CI 24.15–28.93). Incidence rose with age and was higher in developing than developed countries, and men were affected 3.2 times as often as women [r7]. In children, a meta-analysis estimated 4.3 cases per million a year in developed countries, with the cervical spine the most common level (50%) and SCI without obvious radiological abnormality in 35% of children aged 0–17 [r8].",
    riskFactors: {
      intrinsic: [
        "Male sex [r7]",
        "Older age: incidence of traumatic SCI rises markedly with age [r7]",
        "A narrowed cervical canal from spondylosis, so a minor hyperextension fall can injure the cord (clinical observation)",
        "Rigid or fragile spines, such as ankylosing spondylitis or osteoporosis (clinical observation)"
      ],
      extrinsic: [
        "Road transport crashes, the leading cause of paediatric injury in developed countries [r8]",
        "Falls, the leading cause of paediatric injury in developing countries [r8]",
        "Diving into shallow water and high-energy sport (modifiable; clinical observation)",
        "Alcohol and drug use around driving, diving and falls (modifiable; clinical observation)"
      ]
    }
  },
  mechanism: {
    summary: "The cord is injured by compression, distraction, shear or penetration when the spine moves beyond its limits. Common patterns are axial load with flexion in diving, flexion–distraction or rotation in crashes, and forced neck hyperextension when an older person falls on the face (clinical convention).",
    sequence: [
      "A fall, crash, dive or blow loads the spine faster than muscles can protect it.",
      "The vertebrae fracture or dislocate, or discs and ligaments bulge into the canal.",
      "The cord is squashed, stretched or sheared at one level.",
      "Bleeding and swelling start in the grey matter at the centre of the cord.",
      "Spinal shock may follow, with flaccid paralysis and absent reflexes below the injury.",
      "Over days, inflammation and poor blood flow extend the damage to nearby tissue.",
      "Over weeks, reflexes return, often with spasticity, and autonomic dysreflexia can appear in high injuries."
    ],
    variants: [
      { name: "Central cord syndrome", description: "Usually a cervical hyperextension injury in a narrowed canal. Arms and hands are weaker than legs (clinical convention)." },
      { name: "Anterior cord syndrome", description: "Damage to the front of the cord: movement, pain and temperature sense are lost, with position sense relatively spared (clinical convention)." },
      { name: "Brown-Séquard pattern", description: "One side of the cord: weakness and position loss on that side, pain and temperature loss on the other (clinical convention)." },
      { name: "Conus medullaris and cauda equina injury", description: "Thoracolumbar trauma causing lower motor neurone weakness, saddle sensory loss and bladder and bowel dysfunction (clinical convention)." }
    ]
  },
  anatomy: {
    text: "The spinal cord runs in the vertebral canal from the brainstem to about the upper lumbar spine, ending in the conus and cauda equina. White matter around the edge carries ascending and descending tracts, and the grey matter in the centre holds motor neurones and sensory relays. Sympathetic outflow leaves the cord between T1 and L2–L3 [r1].",
    structures: [
      { name: "Corticospinal tracts", role: "Carry voluntary movement commands to the motor neurones" },
      { name: "Dorsal columns", role: "Carry light touch, vibration and joint position sense" },
      { name: "Spinothalamic tracts", role: "Carry pain and temperature sense" },
      { name: "Anterior horns and ventral roots", role: "Lower motor neurones supplying each myotome" },
      { name: "Sympathetic neurones (T1–L2/3)", role: "Control blood vessel tone, heart rate and sweating [r1,r3]" },
      { name: "Vertebrae, discs and ligaments", role: "Protect the cord and keep the canal stable" }
    ]
  },
  pathophysiology: {
    tissueDamage: "The primary injury is the mechanical damage at the moment of trauma: bruising, compression, stretch or, less often, transection. A secondary phase follows, with haemorrhage, ischaemia, oedema, inflammation and cell death spreading above and below the level (clinical convention). Guidelines therefore target the reversible part with early decompression and blood pressure support [r4].\n\nLater, a cyst and glial scar form, and surviving circuits reorganise. Some reorganisation helps recovery, but sprouting of sensory and sympathetic circuits below the injury also contributes to autonomic dysreflexia [r2].",
    structures: [
      { name: "Grey matter", effect: "Haemorrhage and cell loss destroy motor neurones at the injured level, giving flaccid weakness there" },
      { name: "White matter", effect: "Axons are torn or lose myelin, interrupting signals to and from all levels below" },
      { name: "Vertebral column", effect: "Fracture, dislocation or ligament failure may leave the spine unstable until fixed or healed" },
      { name: "Autonomic pathways", effect: "Lesions at or above T6 cut brainstem control of the splanchnic vessels [r1,r2]" }
    ],
    muscles: [
      { name: "Muscles at and below the level", effect: "Paralysis or paresis, then wasting from disuse or denervation (clinical convention)" },
      { name: "Upper motor neurone muscles", effect: "Spasticity and spasms often develop after spinal shock (clinical convention)" },
      { name: "Respiratory muscles", effect: "Cervical and upper thoracic injury weakens inspiration and especially cough. Phrenic supply is C3–5 (anatomical convention)" },
      { name: "Shoulder girdle", effect: "Takes on weight bearing for transfers and propulsion, with a high overuse load (clinical convention)" }
    ],
    cellular: [
      { phase: "Primary injury", timing: "At impact", description: "Mechanical disruption of neurones, glia and small vessels." },
      { phase: "Secondary injury", timing: "Minutes to weeks (approximate)", description: "Ischaemia, excitotoxicity, inflammation and cell death enlarge the lesion." },
      { phase: "Cavity and scar", timing: "Weeks to months", description: "Debris is cleared, and a cyst and glial scar form." },
      { phase: "Plasticity", timing: "Months and longer", description: "Spared and new connections reorganise, including maladaptive sympathetic circuits [r2]." }
    ],
    systems: [
      { system: "Cardiovascular and autonomic", effect: "Low resting blood pressure, orthostatic hypotension, slow heart rate and autonomic dysreflexia [r3]" },
      { system: "Respiratory", effect: "Weak cough, secretions and pneumonia risk, especially in cervical injury [r3]" },
      { system: "Thermoregulation", effect: "Poor sweating and vasomotor control below the level, so heat and cold illness are risks [r3]" },
      { system: "Bladder, bowel and sexual function", effect: "Disrupted autonomic and somatic control; retention and impaction can trigger dysreflexia [r1,r3]" },
      { system: "Skin, bone and blood", effect: "Pressure injury, bone loss with fragility fracture, and venous thromboembolism (clinical convention)" },
      { system: "Psychological", effect: "Grief, depression, anxiety and pain are common and affect participation (clinical convention)" }
    ]
  },
  grading: {
    system: "ASIA Impairment Scale (AIS), from the International Standards for Neurological Classification of SCI [r9]",
    grades: [
      { grade: "A", description: "Complete: no motor or sensory function in the lowest sacral segments S4–S5" },
      { grade: "B", description: "Sensory incomplete: sensation but no motor function preserved below the level, including S4–S5" },
      { grade: "C", description: "Motor incomplete: most key muscles below the level are weaker than grade 3" },
      { grade: "D", description: "Motor incomplete: at least half of key muscles below the level are grade 3 or more" },
      { grade: "E", description: "Normal motor and sensory scores in a person who previously had deficits" }
    ]
  },
  timeframes: {
    summary: "Neurological recovery is fastest in the first months and then slows, though skill and fitness can improve for years (clinical convention). Phases below are a typical course, not a timetable.",
    healing: [
      { phase: "Acute care and spinal shock", startDay: 0, endDay: 14, description: "Spinal protection, surgery where needed, blood pressure support, chest care" },
      { phase: "Early neurological recovery", startDay: 0, endDay: 90, description: "Greatest change in strength and sensation; re-examine with ISNCSCI" },
      { phase: "Inpatient rehabilitation", startDay: 14, endDay: 180, description: "Mobility, transfers, wheelchair skills, standing and walking where possible" },
      { phase: "Community and lifelong management", startDay: 180, endDay: 730, description: "Participation, fitness, shoulder care and surveillance for secondary conditions [r6]" }
    ],
    milestones: [
      { label: "Early surgical decompression", day: 1, note: "Within 24 hours is recommended as a treatment option [r4]" },
      { label: "Early prognostic examination", day: 15, note: "A walking prediction rule used examination in the first 15 days [r10]" },
      { label: "Exercise programme established", day: 90, note: "Typical clinical goal" },
      { label: "Walking outcome check", day: 365, note: "Endpoint of the prediction rule [r10]" }
    ],
    returnToSport: "Return to home, driving, work and adapted sport is planned from the start and is goal-based; timing varies widely. Driving follows local licensing rules."
  },
  clinicalPresentation: {
    symptoms: [
      "Loss or change of sensation below a level",
      "Weakness or paralysis of the limbs or trunk",
      "Neck or back pain at the time of injury (may be masked by other injuries)",
      "Neuropathic pain, such as burning or electric pain, at or below the level",
      "Breathlessness or a weak cough in cervical injury"
    ],
    signs: [
      "Motor and sensory level on examination",
      "Flaccidity and absent reflexes in spinal shock, later hyperreflexia and spasms",
      "Low blood pressure with a slow heart rate in high injuries (neurogenic shock)",
      "Paradoxical breathing with intercostal paralysis",
      "Urinary retention and bowel dysfunction"
    ]
  },
  assessment: {
    subjective: [
      "Date, mechanism, level, surgery or orthosis, and the surgeon's movement and loading orders",
      "Sensory change, pain type and pattern, spasms and what triggers them",
      "History of autonomic dysreflexia, usual blood pressure, known triggers and whether an emergency card is carried",
      "Bladder and bowel programme, last emptying, skin history and pressure relief routine",
      "Home layout, work, transport, support and personal goals"
    ],
    observation: [
      "Breathing pattern, chest movement, cough strength and secretions",
      "Resting posture, orthosis fit, wheelchair and cushion set-up",
      "Skin over sacrum, ischia, heels and under orthoses",
      "Leg swelling, redness or warmth"
    ],
    palpation: [
      "Chest expansion and diaphragm movement",
      "Tone, spasm and heat or firmness around hips and knees (possible heterotopic ossification)",
      "Calf girth and temperature"
    ],
    rangeOfMotion: [
      "Passive range of all limbs within spinal precautions, noting contracture risk",
      "Hamstring length (about 90–110 degrees straight leg raise is a common aim for long sitting; clinical convention)",
      "Shoulder extension and external rotation needed for support and transfers"
    ],
    strength: [
      "ISNCSCI key muscles, graded 0–5, and additional muscles such as serratus anterior and trapezius",
      "Peak cough flow and vital capacity where available"
    ],
    neuro: [
      "ISNCSCI light touch and pinprick dermatomes with sacral sparing [r9]",
      "Reflexes, clonus, plantar response",
      "Modified Ashworth or similar for spasticity"
    ],
    functional: [
      "Bed mobility, sitting balance, transfers and wheelchair skills",
      "Standing and walking where appropriate, with device and orthosis needs"
    ],
    specialTests: [
      { name: "ISNCSCI examination", purpose: "Define neurological level and completeness", procedure: "Test key muscles in ten myotomes on each side and light touch and pinprick in each dermatome, including the sacral segments.", positive: "Sensory and motor levels and AIS grade A to E.", refs: ["r9"] },
      { name: "Walking prediction rule (van Middendorp)", purpose: "Estimate independent indoor walking at 1 year", procedure: "Within 15 days of injury, combine age (under 65 or not), L3 and S1 motor scores and L3 and S1 light touch scores.", positive: "A higher score means a higher chance of walking. AUC 0.956 (95% CI 0.936–0.976) in 492 patients.", refs: ["r10"] },
      { name: "Lying to sitting blood pressure", purpose: "Detect orthostatic hypotension", procedure: "Measure blood pressure and heart rate lying, then at intervals after sitting up or tilting, watching symptoms.", positive: "A fall of about 20 mmHg systolic or 10 mmHg diastolic is the usual definition (general convention).", refs: [] }
    ],
    clinicalRules: [
      { name: "Canadian C-spine or NEXUS rules", description: "Used in emergency care to decide who needs cervical imaging after trauma; they do not replace a neurological examination." }
    ],
    outcomeMeasures: [
      { name: "Spinal Cord Independence Measure (SCIM III)", use: "Self-care, breathing, bladder, bowel and mobility" },
      { name: "Walking Index for Spinal Cord Injury II and 10 m walk test", use: "Walking ability and speed" },
      { name: "Wheelchair Skills Test", use: "Safe wheelchair skills" },
      { name: "Wheelchair User's Shoulder Pain Index", use: "Shoulder pain during daily tasks" }
    ],
    imaging: [
      { modality: "CT", indication: "First-line for suspected spinal trauma (clinical convention)", findings: "Fracture, dislocation, canal compromise" },
      { modality: "MRI", indication: "Neurological deficit or suspected ligament or disc injury", findings: "Cord oedema, haemorrhage, compression" },
      { modality: "Duplex ultrasound, chest X-ray, bloods", indication: "Leg swelling, fever, desaturation or suspected heterotopic ossification", findings: "Thrombosis, pneumonia or collapse, raised markers" }
    ]
  },
  differentials: [
    { name: "Cauda equina syndrome", id: "cauda-equina-syndrome", distinguishing: "Lower motor neurone signs and saddle loss from root compression below the cord." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Gradual hand clumsiness and gait change; trauma may suddenly worsen it." },
    { name: "Metastatic spinal cord compression", id: "metastatic-spinal-cord-compression", distinguishing: "Cancer history, night or band-like pain, then progressive deficit." },
    { name: "Transverse myelitis", id: "transverse-myelitis", distinguishing: "No trauma; weakness and a sensory level evolve over hours to days with inflammation on MRI." },
    { name: "Guillain–Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Ascending weakness with areflexia and usually no sharp sensory level." },
    { name: "Functional neurological disorder", id: "functional-neurological-disorder", distinguishing: "Positive signs of inconsistency; diagnose only after structural injury is excluded." }
  ],
  redFlags: [
    "**Autonomic dysreflexia** (injury at T6 or above): systolic pressure 20–40 mmHg above baseline in adults, pounding headache, flushing or sweating above the level, blocked nose, slow or fast heart rate. Stop, sit up, lower legs, loosen tight items, check bladder then bowel then skin, recheck pressure every 2–5 minutes and call a medical emergency response or ambulance; keep monitoring for at least 2 hours after it settles [r1]",
    "New or rising neurological level, new pain or loss of function: keep still and get urgent spinal review (possible instability, haematoma or post-traumatic syrinx)",
    "Breathing failure, especially in cervical injury: breathlessness, rising respiratory rate, shallow or paradoxical breathing, falling vital capacity or peak cough flow, weak cough with secretions, new drowsiness or headache. SpO2 may fall late, especially on oxygen: activate the rapid response team (clinical convention)",
    "Unilateral leg swelling or warmth, chest pain, haemoptysis, unexplained fast heart rate or sudden breathlessness: possible thrombosis or pulmonary embolism; stop, do not exercise or massage the limb, escalate at once (clinical convention)",
    "Unexplained fever, new spasm or swollen limb: look for infection, fracture, pressure injury or heterotopic ossification below the level where pain may be absent",
    "Thoughts of self-harm: act on it the same day"
  ],
  management: {
    principles: "Care is team-based, ideally in a specialist spinal unit, and built around the person's goals. Protect the cord early, prevent secondary conditions, train the skills that matter, and prepare the person to direct their own care. Recovery of movement cannot be promised, but independence and participation can improve with training and equipment.",
    medical: [
      { name: "Spinal immobilisation and early surgical decompression", description: "Protect the spine, then decompress and stabilise. Surgery within 24 hours is recommended as a treatment option [r4]. Physio follows the surgeon's loading and movement orders.", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Blood pressure augmentation", description: "A mean arterial pressure target range of 75–80 to 90–95 mmHg for 3–7 days is suggested as a treatment option [r4]. Ask for the current target before mobilising.", evidence: "very-limited", recommendation: "consider", refs: ["r4"] },
      { name: "Venous thromboembolism prophylaxis", description: "Anticoagulant and mechanical prophylaxis started early when bleeding risk allows. In a large retrospective study of adults who had decompression within 24 hours of admission or injury, starting by postoperative day 1 was associated with fewer thromboses [r11].", evidence: "limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Autonomic dysreflexia drugs", description: "If removing the trigger does not lower pressure, medical staff give a short-acting antihypertensive with frequent monitoring. Nitrates are contraindicated if sildenafil, vardenafil or tadalafil was taken in the previous 24 hours [r1]. Tadalafil is long acting and local protocols may use a longer window: follow local policy.", evidence: "limited", recommendation: "recommended", refs: ["r1"] },
      { name: "Orthostatic hypotension treatment", description: "Evidence is thin: midodrine has a single low-quality trial and functional electrical stimulation has some supporting studies. Binders, stockings, fluids and graded upright positioning are also common practice [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Spasticity, pain, bladder and bowel care", description: "Oral agents, botulinum toxin or intrathecal baclofen, neuropathic pain drugs and regular bladder and bowel programmes. Watch for sedation, dizziness and weakness during therapy.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Heterotopic ossification", description: "New bone around joints, most often the hips, with lost range, swelling or warmth. Stop forceful movement and refer for diagnosis (clinical convention). A review of retrospective studies favoured early NSAIDs for prevention, where the medical team considers them safe, and surgery for mature, limiting bone [r13].", evidence: "very-limited", recommendation: "consider", refs: ["r13"] },
      { name: "Epidural spinal cord stimulation", description: "Emerging treatment with rehabilitation in chronic SCI; reports are encouraging but come largely from small studies [r14].", evidence: "very-limited", recommendation: "consider", refs: ["r14"] }
    ],
    physio: [
      { name: "Respiratory care: assisted cough, positioning, secretion clearance", description: "Regular chest assessment, manual or mechanical cough assistance and positioning. Abdominal binder in sitting may help breathing. Check for rib, abdominal or unstable spinal injury first.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Respiratory muscle training", description: "For cervical injury, training improved vital capacity and maximal inspiratory and expiratory pressures; effects on complications are unknown [r15].", evidence: "moderate", recommendation: "recommended", refs: ["r15"] },
      { name: "Aerobic and strength exercise", description: "At least 20 minutes of moderate to vigorous aerobic exercise twice a week and 3 sets of strength exercise for each major functioning muscle group twice a week; 30 minutes three times a week is suggested for cardiometabolic health [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Wheelchair skills and upper-limb preservation", description: "Set-up, long smooth push strokes, transfer technique and activity pacing. A guideline-based education trial improved propulsion mechanics, not pain [r16].", evidence: "limited", recommendation: "recommended", refs: ["r16"] },
      { name: "Locomotor training (treadmill or overground) for incomplete injury", description: "Task practice of walking. Body-weight-supported treadmill training was no better than matched overground therapy [r17]. A meta-analysis reported gains in lower-limb function with robotic treadmill training [r18].", evidence: "moderate", recommendation: "consider", refs: ["r17", "r18"] },
      { name: "Functional electrical stimulation", description: "For upper-limb function and cycling; a meta-analysis reported better upper-limb independence [r18]. Screen for stimulation contraindications.", evidence: "limited", recommendation: "consider", refs: ["r18"] },
      { name: "Routine stretching to treat or prevent contracture", description: "Stretch for up to seven months does not give clinically important gains in joint range in neurological conditions [r19]. Use positioning for function and comfort; do not rely on stretching alone.", evidence: "strong", recommendation: "not-recommended", refs: ["r19"] }
    ],
    education: [
      "Know your signs of autonomic dysreflexia, carry a wallet card and tell others what to do",
      "Relieve pressure regularly and check your skin every day",
      "Protect your shoulders: fewer and better transfers and pushes",
      "Keep active for life; exercise helps fitness and metabolic health [r5]",
      "Watch for new weakness, sensory change, spasm or pain and report it"
    ]
  },
  safety: {
    beforeTreatment: [
      "Spinal stability, surgery, orthosis, weight-bearing and movement orders confirmed in the notes",
      "Neurological level, baseline blood pressure and history of autonomic dysreflexia; check for current headache or flushing",
      "Blood pressure, heart rate, SpO2, respiratory rate and temperature; the medical blood pressure target in the acute phase [r4]; vital capacity and cough strength trend in cervical and high thoracic injury",
      "Thromboprophylaxis given, and any leg swelling or suspected thrombosis cleared by the team before limb work",
      "Bladder drained and catheter not kinked, bowel recently managed, skin intact at weight-bearing areas",
      "Lines, drains, tracheostomy and ventilator settings secured; new fracture or heterotopic ossification excluded if a limb is hot or swollen"
    ],
    stopCriteria: [
      "Signs of autonomic dysreflexia or a systolic rise of 20–40 mmHg above baseline in an adult (15–20 in adolescents, more than 15 in children): stop, sit up (see precautions if the spine is not cleared), loosen, check bladder, bowel and skin, and call for medical help [r1]",
      "Symptomatic hypotension (dizziness, visual dimming, fainting): lie back and raise the legs, recheck, and tell the nurse or doctor. Measure first if there is headache or flushing: a high pressure means dysreflexia, so do not lie them flat (clinical convention; follow local policy)",
      "Mean arterial pressure outside the prescribed range in the acute phase [r4]",
      "New or worsening weakness, sensory loss or spinal pain: stop, immobilise and call the medical team",
      "SpO2 below the prescribed target (often 92–94%), increasing work of breathing or chest pain: stop and escalate (clinical convention; follow local policy)",
      "A pop, new swelling or deformity of a limb, or new skin redness that does not fade: stop loading that area (clinical convention)"
    ],
    precautions: [
      "Unstable or not yet cleared spine: no sitting up, standing or mobilising without the spinal team's order; log roll with a trained team and keep alignment, with no unapproved rotation or traction (clinical convention)",
      "Dysreflexia before the spine is cleared: do not bend the person up; tilt the whole bed head-up if the spinal team allows, loosen, check the bladder and call the medical team. Agree this plan in advance (clinical convention)",
      "High cervical injury: suctioning or turning can slow the heart suddenly, so watch heart rate and SpO2 (clinical convention)",
      "Suspected thrombosis: no exercise, massage or compression devices on the limb until the medical team clears it (clinical convention)",
      "Do not pull on a paralysed arm; support the shoulder in lying and sitting. Keep weight off any red or broken skin until it has resolved (clinical convention)",
      "Upright positioning, tilt table and standing only with blood pressure monitoring; contraindicated with unstable spine or lower-limb fracture, or uncontrolled hypotension (clinical convention)",
      "Fragile bone below the level: no forceful passive movement or high-torque lifting (clinical convention)",
      "Electrical stimulation: screen for pacemaker or implanted device, suspected thrombosis, pregnancy, active cancer at the site, broken skin and untreated epilepsy (clinical convention)",
      "Assisted cough: avoid abdominal thrust with abdominal injury, recent abdominal surgery, inferior vena cava filter, rib fractures or unstable spine without medical clearance (clinical convention)",
      "Respiratory muscle training: hold with untreated pneumothorax, haemoptysis or recent thoracic surgery without clearance (clinical convention)",
      "For C6–C7 injuries, do not stretch the finger flexors with the wrist extended, to keep tenodesis grasp (clinical convention)",
      "Sensation and sweating are impaired: avoid hot and cold packs below the level and monitor temperature in the gym or pool (clinical convention)",
      "Hydrotherapy only with continence managed, skin intact and breathing and blood pressure stable (clinical convention)"
    ]
  },
  rehab: {
    overview: "Progress on neurological findings, medical stability and skill, not on the calendar. Each stage trains real tasks with enough repetition and effort, and keeps breathing, skin, shoulders and blood pressure under watch. Doses below are typical clinical starting points unless cited.",
    stages: [
      {
        name: "Acute and intensive care",
        timeframe: "Days 0–14 (typical)",
        goals: ["Clear the chest and support breathing", "Prevent skin, joint and thrombotic complications", "Begin upright tolerance once cleared"],
        precautions: ["Spinal orders", "Blood pressure target", "No abdominal thrust without clearance"],
        exercises: [
          { name: "Deep breathing and assisted cough", dosage: "5–10 breaths with holds, 2–3 assisted coughs, several times daily and as needed", cues: "Time the assist with the person's effort", figure: { pose: "bed-semi", props: ["hospital-bed"] } },
          { name: "Passive and assisted limb movement", dosage: "5–10 slow cycles per joint, daily", cues: "Within spinal limits; support paralysed joints", figure: { pose: "bed-supine", props: ["hospital-bed"] } },
          { name: "Active strengthening of spared muscles", dosage: "1–3 × 8–12, daily, light resistance", figure: { pose: "bed-supine", props: ["hospital-bed"] } },
          { name: "Graded head-up sitting", dosage: "Start 30–45 degrees for a few minutes, build as blood pressure allows", figure: { pose: "bed-semi", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Spine declared stable for mobilisation", "Haemodynamically stable while upright", "Chest clear and oxygen needs steady or falling"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Weeks 2–8 (typical)",
        goals: ["Sitting balance and bed mobility", "Safe assisted transfers", "Wheelchair use and pressure relief"],
        precautions: ["Screen blood pressure and dysreflexia each session", "Protect shoulders"],
        exercises: [
          { name: "Sitting balance with reaching", dosage: "3 × 10 reaches in each direction, daily", cues: "Use a mirror and hand support as needed", figure: { pose: "ex-edge-sit-balance" } },
          { name: "Rolling and lie-to-sit practice", dosage: "5–10 repetitions each side", figure: { pose: "ex-bed-roll" } },
          { name: "Wheelchair propulsion and skills", dosage: "10–20 minutes daily, long smooth strokes", figure: { pose: "wheelchair-sit", props: ["wheelchair"] } },
          { name: "Seated arm cycling", dosage: "10–20 minutes, RPE 11–13 of 6–20, 3–5 days a week", figure: { pose: "ex-arm-cycle" } },
          { name: "Inspiratory muscle training", dosage: "Daily sets against a threshold trainer, load progressed as tolerated", figure: { pose: "ex-imt" } }
        ],
        progressionCriteria: ["Sits without hand support for a set time agreed with the person", "Performs or directs pressure relief", "Tolerates a full therapy session without symptomatic hypotension"]
      },
      {
        name: "Active skill and strength training",
        timeframe: "Weeks 8–24 (typical)",
        goals: ["Independent transfers where possible", "Community wheelchair skills or walking practice", "Build fitness"],
        precautions: ["Check bone health before loaded standing or walking", "Watch harness and orthosis pressure areas"],
        exercises: [
          { name: "Level and uneven transfers", dosage: "3 × 5 quality repetitions", cues: "Head moves opposite to hips", figure: { pose: "bed-edge", props: ["hospital-bed"] } },
          { name: "Scapular and rotator cuff strength", dosage: "3 × 8–12, moderate to vigorous, 2 days a week [r5]", figure: { pose: "ex-row", props: ["resistance-band"] } },
          { name: "Standing in a frame or tilt table", dosage: "20–30 minutes, several days a week, with blood pressure checks", figure: { pose: "tilt-stand" } },
          { name: "Walking practice for incomplete injury", dosage: "Repeated stepping, overground or treadmill, 3–5 days a week", figure: { pose: "frame-walk-r", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Meets agreed transfer and wheelchair or walking goals", "Manages or directs own bladder, bowel, skin and dysreflexia routine", "Home and equipment ready"]
      },
      {
        name: "Community and lifelong participation",
        timeframe: "6 months onwards",
        goals: ["Meet exercise guideline", "Return to work, study, driving and sport", "Prevent secondary conditions"],
        precautions: ["Annual review [r6]", "Re-assess new pain or loss of function"],
        exercises: [
          { name: "Aerobic exercise", dosage: "At least 20 minutes moderate to vigorous twice a week, ideally 30 minutes three times [r5]", figure: { pose: "ex-arm-cycle" } },
          { name: "Strength circuit", dosage: "3 sets per functioning muscle group, twice a week [r5]", figure: { pose: "ex-row", props: ["resistance-band"] } },
          { name: "Shoulder balance work", dosage: "3 × 12 external rotation and scapular retraction, 2–3 days a week", figure: { pose: "ex-shoulder-er-band", props: ["resistance-band"] } },
          { name: "Advanced wheelchair or walking skills", dosage: "Weekly practice on kerbs, ramps and distance", figure: { pose: "wheelchair-sit", props: ["wheelchair"] } }
        ],
        progressionCriteria: ["Exercises independently each week", "Has a plan for equipment review, follow-up and emergencies"]
      }
    ]
  },
  returnToSport: {
    criteria: [
      "Spine healed or stable and cleared by the spinal team",
      "Person or carer can recognise and manage dysreflexia and overheating",
      "Skin intact with a pressure-relief plan and suitable equipment",
      "Shoulder pain controlled at the planned training load",
      "Para-sport classification and medical clearance where needed. Deliberately inducing dysreflexia (boosting) is banned and dangerous [r1]"
    ],
    tests: ["SCIM III", "Wheelchair Skills Test", "10 m walk and 6-minute walk or push test"]
  },
  prognosis: "Outcome depends mainly on the level and completeness of injury. In a 146-person trial of people with incomplete injuries admitted within 8 weeks, among those with upper motor neurone lesions 35% of AIS B, 92% of AIS C and all AIS D participants walked independently [r17]. Age and early L3 and S1 findings predict independent walking well [r10]. Autonomic dysreflexia, pressure injury, shoulder pain, infections and cardiometabolic disease can recur for life, so follow-up is recommended [r2,r6].",
  prevention: [
    "Falls prevention for older adults",
    "Road safety measures: seat belts, helmets, speed and drink-driving laws",
    "Check water depth before diving; safe tackle and scrum laws in collision sport",
    "After injury, prevent secondary conditions with skin, bladder, bowel and exercise routines"
  ],
  clinicalPearls: [
    "Ask about headache and take a blood pressure before blaming a flushed face on effort.",
    "A normal-looking blood pressure may be high for someone whose usual systolic is low.",
    "Pain may be absent below the level: a swollen leg or new spasm can be a fracture.",
    "In an older faller with weak hands and relatively strong legs, think central cord injury.",
    "Shoulders are the person's legs for life; count and improve their loading."
  ],
  related: ["cervical-spine-fracture", "degenerative-cervical-myelopathy", "transverse-myelitis", "metastatic-spinal-cord-compression", "cauda-equina-syndrome", "pressure-injury"],
  references: [
    { id: "r1", citation: "Balik V, Šulla I. Autonomic dysreflexia following spinal cord injury. Asian J Neurosurg. 2022;17(2):165-172.", pmid: "36120615", doi: "10.1055/s-0042-1751080", type: "systematic-review", year: 2022 },
    { id: "r2", citation: "Eldahan KC, Rabchevsky AG. Autonomic dysreflexia after spinal cord injury: systemic pathophysiology and methods of management. Auton Neurosci. 2018;209:59-70.", pmid: "28506502", doi: "10.1016/j.autneu.2017.05.002", type: "narrative-review", year: 2018 },
    { id: "r3", citation: "Henke AM, Billington ZJ, Gater DR. Autonomic dysfunction and management after spinal cord injury: a narrative review. J Pers Med. 2022;12(7):1110.", pmid: "35887607", doi: "10.3390/jpm12071110", type: "narrative-review", year: 2022 },
    { id: "r4", citation: "Kwon BK, Tetreault LA, Evaniew N, et al. AO Spine/Praxis clinical practice guidelines for the management of acute spinal cord injury: an introduction to a focus issue. Global Spine J. 2024;14(3 Suppl):5S-9S.", pmid: "38526930", doi: "10.1177/21925682231189928", type: "clinical-practice-guideline", year: 2024 },
    { id: "r5", citation: "Martin Ginis KA, van der Scheer JW, Latimer-Cheung AE, et al. Evidence-based scientific exercise guidelines for adults with spinal cord injury: an update and a new guideline. Spinal Cord. 2018;56(4):308-321.", pmid: "29070812", doi: "10.1038/s41393-017-0017-3", type: "clinical-practice-guideline", year: 2018 },
    { id: "r6", citation: "Eriks-Hoogland I, Müller L, Baumberger M, et al. Evidence based clinical practice guideline for follow-up care in persons with spinal cord injury. Front Rehabil Sci. 2024;5:1371556.", pmid: "39314837", doi: "10.3389/fresc.2024.1371556", type: "clinical-practice-guideline", year: 2024 },
    { id: "r7", citation: "Lu Y, Shang Z, Zhang W, et al. Global incidence and characteristics of spinal cord injury since 2000-2021: a systematic review and meta-analysis. BMC Med. 2024;22(1):285.", pmid: "38972971", doi: "10.1186/s12916-024-03514-9", type: "meta-analysis", year: 2024 },
    { id: "r8", citation: "Jazayeri SB, Kankam SB, Golestani A, et al. A systematic review and meta-analysis of the global epidemiology of pediatric traumatic spinal cord injuries. Eur J Pediatr. 2023;182(12):5245-5257.", pmid: "37814152", doi: "10.1007/s00431-023-05185-9", type: "meta-analysis", year: 2023 },
    { id: "r9", citation: "Rupp R, Biering-Sørensen F, Burns SP, et al. International Standards for Neurological Classification of Spinal Cord Injury: revised 2019. Top Spinal Cord Inj Rehabil. 2021;27(2):1-22.", pmid: "34108832", doi: "10.46292/sci2702-1", type: "consensus-statement", year: 2021 },
    { id: "r10", citation: "van Middendorp JJ, Hosman AJ, Donders AR, et al. A clinical prediction rule for ambulation outcomes after traumatic spinal cord injury: a longitudinal cohort study. Lancet. 2011;377(9770):1004-10.", pmid: "21377202", doi: "10.1016/S0140-6736(10)62276-3", type: "cohort", year: 2011 },
    { id: "r11", citation: "Abbas A, Koucheki R, Toor J, et al. Timing of thromboprophylaxis in acute spinal cord injury patients: a TQIP study in 15,960 patients. Spine J. 2026;26(9):1796-1805.", pmid: "41985683", doi: "10.1016/j.spinee.2026.04.017", type: "cohort", year: 2026 },
    { id: "r12", citation: "Krassioukov A, Eng JJ, Warburton DE, et al. A systematic review of the management of orthostatic hypotension after spinal cord injury. Arch Phys Med Rehabil. 2009;90(5):876-85.", pmid: "19406310", doi: "10.1016/j.apmr.2009.01.009", type: "systematic-review", year: 2009 },
    { id: "r13", citation: "Schincariol CYN, Echauri EMI, Silvestre OF, Cliquet A. Heterotopic ossification after spinal cord injury: prevention and treatment - a systematic review. Acta Ortop Bras. 2023;31(3):e267451.", pmid: "37469500", doi: "10.1590/1413-785220233103e267451", type: "systematic-review", year: 2023 },
    { id: "r14", citation: "Chalif JI, Chavarro VS, Mensah E, et al. Epidural spinal cord stimulation for spinal cord injury in humans: a systematic review. J Clin Med. 2024;13(4):1090.", pmid: "38398403", doi: "10.3390/jcm13041090", type: "systematic-review", year: 2024 },
    { id: "r15", citation: "Berlowitz DJ, Tamplin J. Respiratory muscle training for cervical spinal cord injury. Cochrane Database Syst Rev. 2013;2013(7):CD008507.", pmid: "23881660", doi: "10.1002/14651858.CD008507.pub2", type: "systematic-review", year: 2013 },
    { id: "r16", citation: "Rice LA, Smith I, Kelleher AR, et al. Impact of a wheelchair education protocol based on practice guidelines for preservation of upper-limb function: a randomized trial. Arch Phys Med Rehabil. 2014;95(1):10-19.e11.", pmid: "23856151", doi: "10.1016/j.apmr.2013.06.028", type: "rct", year: 2014 },
    { id: "r17", citation: "Dobkin B, Apple D, Barbeau H, et al. Weight-supported treadmill vs over-ground training for walking after acute incomplete SCI. Neurology. 2006;66(4):484-93.", pmid: "16505299", doi: "10.1212/01.wnl.0000202600.72018.39", type: "rct", year: 2006 },
    { id: "r18", citation: "Duan R, Qu M, Yuan Y, et al. Clinical benefit of rehabilitation training in spinal cord injury: a systematic review and meta-analysis. Spine (Phila Pa 1976). 2021;46(6):E398-E410.", pmid: "33620185", doi: "10.1097/BRS.0000000000003789", type: "meta-analysis", year: 2021 },
    { id: "r19", citation: "Harvey LA, Katalinic OM, Herbert RD, et al. Stretch for the treatment and prevention of contractures. Cochrane Database Syst Rev. 2017;1(1):CD007455.", pmid: "28146605", doi: "10.1002/14651858.CD007455.pub3", type: "systematic-review", year: 2017 }
  ],
  animation: {
    title: "How a traumatic spinal cord injury happens",
    phases: [
      {
        type: "moi", label: "Fall", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: -40 } },
          { t: 1.8, pose: "trip", root: { x: 0 } },
          { t: 3.2, pose: "lie-prone", joints: { neck: -35 }, root: { x: 45 }, ease: "in" },
          { t: 6, pose: "lie-prone", joints: { neck: -12 }, root: { x: 45 } }
        ],
        forces: [{ t: [3.0, 4.2], at: "head", dir: "backward", label: "Neck forced back" }],
        highlights: [{ t: [3.2, 6], at: "neck" }],
        impacts: [{ t: 3.2, at: "head" }],
        slowmo: [{ t: [2.6, 3.6], rate: 0.4 }],
        captions: [
          { t: 0, text: "One common story: an older person trips at home." },
          { t: 2.8, text: "The face strikes first and the neck is forced backwards." },
          { t: 4.2, text: "They cannot move normally. Keep the spine still and call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Into the neck and the spinal cord." }] },
      {
        type: "closeup", label: "Cord damage", duration: 10, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "whiteMatter" },
          { t: 1.0, do: "arrow", at: "epiduralAnterior", dir: "posterior", label: "Compression" },
          { t: 1.0, do: "impact", at: "injuryLevel" },
          { t: 1.6, do: "herniate", target: "disc", grade: "extrusion", dir: "posterior" },
          { t: 2.4, do: "camera", at: "cordCentre", zoom: 1.4, dur: 1.2 },
          { t: 2.8, do: "bleed", target: "greyMatter" },
          { t: 2.8, do: "label", target: "greyMatter", at: "anteriorHornRight", text: "Bleeding in grey matter" },
          { t: 4.6, do: "oedema", target: "whiteMatter" },
          { t: 4.6, do: "label", target: "whiteMatter", at: "dorsalColumnMid", text: "Swelling spreads" },
          { t: 6.4, do: "compress", target: "corticospinalTract" },
          { t: 6.4, do: "label", target: "corticospinalTract", at: "corticospinalLeft", text: "Movement signals blocked" },
          { t: 8.0, do: "compress", target: "dorsalColumns" }
        ],
        captions: [
          { t: 0, text: "White matter tracts carry signals past every level of the cord." },
          { t: 1.2, text: "Disc or bone is driven into the canal and squeezes the cord." },
          { t: 2.8, text: "Small vessels bleed in the central grey matter." },
          { t: 4.6, text: "Swelling and poor blood flow extend the damage over the following days." },
          { t: 6.4, text: "Signals for movement and sensation are interrupted below this level." },
          { t: 8.2, text: "Early decompression and blood pressure support aim to protect what survives." }
        ]
      },
      {
        type: "micro", label: "Nerve fibres", duration: 9, tissue: "cns-myelin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "demyelination" }, { t: 3.6, stage: "conduction-block" },
          { t: 5.4, stage: "axon-loss" }, { t: 7.2, stage: "plasticity" }
        ],
        timeLabels: [{ t: 1.8, text: "Days" }, { t: 5.4, text: "Weeks" }, { t: 7.2, text: "Months" }],
        captions: [
          { t: 0, text: "Healthy axons are wrapped in myelin and conduct quickly." },
          { t: 1.8, text: "Injury strips myelin from fibres that survive the impact." },
          { t: 3.6, text: "Signals slow or stop." },
          { t: 5.4, text: "Severed or badly damaged axons are lost." },
          { t: 7.2, text: "Spared pathways can reorganise; task training gives them practice." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N9" }
};
