export default {
  id: "peripheral-nerve-injury",
  name: "Peripheral nerve injury (Seddon/Sunderland)",
  shortName: "Peripheral nerve injury",
  aka: ["nerve injury", "traumatic neuropathy", "neurapraxia", "axonotmesis", "neurotmesis", "Seddon classification", "Sunderland classification", "nerve palsy", "nerve entrapment injury", "Wallerian degeneration", "traumatic peripheral nerve injury", "TPNI"],
  region: "general",
  tissues: ["nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["compression", "traction", "contact", "fall"],
  populations: ["people with high-energy trauma, fractures or dislocations", "athletes with severe ligament or multiligament knee injuries", "people with lacerations or penetrating injuries", "people with sustained or repeated pressure over a nerve at a tunnel or bony prominence"],
  sports: ["football", "rugby", "skiing", "cycling", "contact sports", "gymnastics", "martial arts"],
  urgency: "urgent",
  summary: "Injury to a peripheral nerve, graded by Seddon (neurapraxia, axonotmesis, neurotmesis) and Sunderland. Recovery depends on the grade and is slow at about 1 mm a day; no sign of recovery means early referral.",
  keyFacts: [
    { label: "Typical recovery", value: "Neurapraxia is presumed to recover within about 8–12 weeks (a figure from a facial nerve series, so treat it as a rough guide); after axonal injury, axons are conventionally said to regrow at about 1 mm a day (a commonly quoted figure; the cited source quotes it as background in a rat study), so recovery takes months and depends on the distance to the target muscle" },
    { label: "Return to sport", value: "Criteria-based. Protect the denervated limb, track reinnervation, and rebuild strength as muscles recover; return depends on grade, site and muscle recovery" },
    { label: "Key test", value: "Motor and sensory loss in one nerve's territory with a typical mechanism; document a baseline and repeat serially, with an advancing Tinel sign as a clinical sign of regrowth" },
    { label: "Imaging", value: "Electrodiagnostic study (nerve conduction and EMG) localises and grades the injury; useful information can be obtained in the first week, though it is conventionally delayed to about 3 weeks" },
    { label: "Incidence", value: "No general incidence figure was identified in the abstracts reviewed; the common peroneal nerve is injured in 16% to 40% of multiligament knee injuries" },
    { label: "Early referral", value: "Refer when there is no clinical or electrical sign of recovery, with an open wound or progressive deficit, or with a proximal injury, where decisions must be made more quickly" }
  ],
  overview: "Traumatic peripheral nerve injury (TPNI) commonly results from penetrating injury, crush, stretch or ischaemia [r1]. Severity is classified as neurapraxia, axonotmesis or neurotmesis in Seddon's classification, or into five degrees in Sunderland's classification [r2,r3]. Neurapraxia is a conduction block with the axon intact; axonotmesis disrupts the axon with Wallerian degeneration of the part beyond the lesion; neurotmesis is complete transection and usually needs surgical repair [r2,r1]. Much is known about the mechanisms of injury and regeneration, yet reliable treatments that ensure full functional recovery are scarce [r4].\n\nThe physiotherapist's role is to recognise a nerve injury, record a careful baseline, protect the limb, maintain joint range and muscle health during the long wait for regrowth, and make sure that a child, athlete or older adult who is not recovering reaches a surgeon in time. Decisions about whether and when to operate depend on the injury, and proximal injuries need quicker decisions because the long distance makes it difficult to reinnervate distal muscles before irreversible changes occur [r1]. Evidence for exercise and electrical stimulation during regeneration is mostly preclinical and human data are scarce [r5].",

  epidemiology: {
    text: "No general population incidence for peripheral nerve injury was identified in the abstracts reviewed, so none is quoted; epidemiology and classification of traumatic nerve injuries are reviewed by Robinson [r6]. In sport and orthopaedic trauma, high-risk settings can be identified. The common peroneal nerve (CPN) is injured in 16% to 40% of multiligament knee injuries, which are themselves uncommon (under 0.02% of all orthopaedic injuries), and CPN injuries have a poor prognosis compared with other peripheral nerve injuries [r7]. Traumatic brachial plexus injuries are devastating, with effects on physical, psychosocial, mental and financial well-being [r8]. Common acute causes are penetrating injury, crush, stretch and ischaemia [r1].",
    riskFactors: {
      intrinsic: [
        "A superficial course next to bone, such as the common peroneal nerve at the fibular neck, which is predisposed to injury during local trauma and dislocation [r7]",
        "Passage through a fibro-osseous tunnel, where limited space makes the nerve vulnerable to compression (anatomical reasoning)",
        "Proximal injuries carry a worse functional outlook because of the long distance to the target muscles [r1]",
        "Age and general health, and conditions such as diabetes that reduce nerve resilience (clinical reasoning; not quantified in the sources read)"
      ],
      extrinsic: [
        "Penetrating injury (laceration), crush, stretch and ischaemia [r1]",
        "Severe ligament injury and joint dislocation, particularly a varus stress with posterolateral corner injury at the knee [r7]",
        "Fractures and high-energy trauma, including gunshot or other multi-tissue injuries (clinical reasoning)",
        "Prolonged or repeated external pressure, such as a tight cast, strap or sustained position (clinical reasoning)"
      ]
    }
  },

  mechanism: {
    summary: "Nerves are injured by cutting, crushing, stretching or by ischaemia [r1]. In sport and trauma, typical mechanisms are a direct blow or sustained pressure that compresses the nerve against bone or in a tight tunnel (clinical reasoning), and traction when a joint is forced beyond its range, as when varus stress at the knee stretches the common peroneal nerve around the fibular neck [r7]. Mild compression blocks conduction without destroying the axon (neurapraxia). Greater force or longer duration disrupts axons, causing Wallerian degeneration beyond the lesion, and complete disruption leaves a gap that does not recover without surgery [r1,r2].",
    sequence: [
      "A force acts on the nerve: a blow, sustained pressure, a stretch or a laceration [r1].",
      "The nerve is compressed against bone or in a tight tunnel, or stretched across a joint forced beyond its range [r7].",
      "Local blood flow to the nerve is reduced and the nerve fibres lose conduction at the injury site (mechanistic model).",
      "In neurapraxia, conduction is blocked at the lesion while conduction distal to it is preserved, because the axon is intact [r1].",
      "If the force is greater or lasts longer, axons are disrupted, and the part of the axon beyond the lesion degenerates (Wallerian degeneration) [r9,r1].",
      "The muscle supplied by the nerve loses its input and starts to waste; the sensory territory goes numb or tingly [r10].",
      "Axons regrow from the injury site at a conventionally quoted rate of about 1 mm a day (clinical convention; quoted as background in a rat study [r11]) if the pathway is intact; if the nerve is divided or the gap is large, repair is needed [r12]."
    ],
    variants: [
      { name: "Compression and entrapment in a tunnel", description: "Sustained pressure from a retinaculum, bone or oedema in a fibro-osseous tunnel (for example carpal, cubital or tarsal tunnel). Mild forms are neurapraxic; chronic or severe forms damage axons." },
      { name: "Traction or stretch injury", description: "A joint forced beyond its range. The common peroneal nerve is highly vulnerable to stretch during varus stress, especially in posterolateral corner injuries [r7]. Traction to the brachial plexus is one of the devastating forms [r8]." },
      { name: "Crush and direct blow", description: "A blow over a superficial nerve (for example the fibular neck) squeezes the nerve against bone and may cause a neurapraxia or axonal injury [r1]." },
      { name: "Laceration or penetrating injury", description: "Cuts and penetrating wounds can partly or completely divide the nerve. Complete transection (neurotmesis) usually requires surgical repair [r2,r1]." },
      { name: "Ischaemic injury", description: "Reduced blood supply to the nerve, for example in compartment syndrome or a prolonged tourniquet (clinical reasoning), can cause conduction block or axonal loss; ischaemia is a recognised cause of nerve injury [r1]." }
    ]
  },

  anatomy: {
    text: "A peripheral nerve is a bundle of axons, each wrapped by Schwann cells (myelin in myelinated fibres), grouped into fascicles by connective tissue layers: endoneurium around fibres, perineurium around fascicles and epineurium around the whole nerve (standard anatomy). A blood supply (vasa nervorum) runs along and into the nerve. Some nerves run through fibro-osseous tunnels, where retinacula, bone and tendons leave little spare room, and others lie close to bone, such as the common peroneal nerve at the fibular neck [r7]. After injury, Schwann cells and macrophages clear the degenerating axon and support regrowth (standard teaching). The motor axons end at neuromuscular junctions, and muscle that loses input for a long time atrophies [r10,r13].",
    structures: [
      { name: "Axon and Schwann cell (myelin sheath)", role: "Carry the electrical signal; Schwann cells support repair and regrowth after injury (standard teaching)" },
      { name: "Endoneurium, perineurium and epineurium", role: "Connective tissue layers that organise fibres into fascicles and form the 'tubes' along which axons regrow; Sunderland's degrees reflect how many layers are disrupted [r3,r2]" },
      { name: "Vasa nervorum", role: "The blood supply to the nerve; compression and stretch reduce it, causing ischaemic conduction block (mechanistic model)" },
      { name: "Fibro-osseous tunnel and retinaculum", role: "Confine the nerve; limited room makes it vulnerable to pressure from swelling, bone or retinaculum (anatomical reasoning)" },
      { name: "Target muscle and neuromuscular junction", role: "Motor endplates receive regrowing axons; muscle that stays denervated atrophies and limits reinnervation [r13,r10]" },
      { name: "Adjacent bone and ligaments", role: "Stretch or compress the nerve when forced out of position, as at the knee [r7]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In neurapraxia the lesion is a local conduction block: compound muscle and nerve action potentials on stimulating distal to the lesion are maintained, while stimulation above the lesion shows partial or complete conduction block [r1]. The axon is intact, so there is no Wallerian degeneration and, in the Seddon framework, recovery is presumed to be complete within 8 to 12 weeks, whereas axonotmesis is likely to leave sequelae (this statement was made in a facial nerve series) [r14]. In axonotmesis the axon is disrupted and the part distal to the lesion degenerates, a rapid, axon-autonomous process after axotomy known as Wallerian degeneration [r9]. In rat studies Wallerian degeneration occurs within days, denervated muscle atrophies within weeks, and regrowing axons are described as advancing at about 1 mm a day, quoted as background in that rat study [r11]; the same figure is used as a clinical rule of thumb in people. In neurotmesis the nerve is completely divided and usually needs surgical repair [r2].\n\nTime matters because muscle that stays denervated for a long time atrophies and loses its ability to be reinnervated. In a mouse nerve-graft model, recovery was worst in the group grafted 4 weeks after injury, and the 2-week group resembled the acute group [r13]. In humans, proximal injuries are problematic because the long distance makes it difficult to reinnervate distal muscles before irreversible changes occur [r1]. A divided nerve with a gap under 1 cm can often be repaired end to end after mobilisation, and a gap over 1 cm is treated with autologous nerve grafting, which remains the gold standard [r12]. Even with good surgery, functional recovery is often incomplete [r4].",
    structures: [
      { name: "Axon", effect: "Intact in neurapraxia; disrupted in axonotmesis and neurotmesis, with Wallerian degeneration distally [r1,r9]" },
      { name: "Myelin and conduction", effect: "Focal conduction block at the lesion with preserved conduction distally in neurapraxia [r1]" },
      { name: "Connective tissue layers", effect: "Preserved in lesser injuries, which supports regrowth; disrupted in the severe Sunderland degrees and in neurotmesis, where the nerve may be divided and need repair [r3,r2]" },
      { name: "Vasa nervorum", effect: "Compression, stretch and ischaemia compromise blood flow to the nerve [r1]" }
    ],
    muscles: [
      { name: "Denervated muscle", effect: "Progressive atrophy, which limits later reinnervation of motor endplates [r13,r10]." },
      { name: "Antagonists and uninjured synergists", effect: "Unopposed pull and altered movement patterns can lead to contracture and compensation (clinical reasoning)." },
      { name: "Reinnervating muscle", effect: "Regaining voluntary contraction as axons arrive, first in muscles nearest the injury; the process is slow and often incomplete [r4,r11]." }
    ],
    cellular: [
      { phase: "Injury and conduction block", timing: "Immediate", description: "Focal conduction block in neurapraxia; axons disrupted in axonotmesis and neurotmesis [r1]." },
      { phase: "Wallerian degeneration", timing: "Days", description: "The axon beyond the lesion degenerates by an axon-autonomous program [r9], and Schwann cells and macrophages clear the debris (standard teaching); in rats this occurs within days [r11]." },
      { phase: "Muscle denervation atrophy", timing: "Weeks", description: "Denervated muscle atrophies within weeks in rat studies [r11]." },
      { phase: "Axon regrowth", timing: "Months at about 1 mm per day", description: "Regrowing axons are conventionally said to advance at about 1 mm a day (quoted as background in a rat study [r11] and as the 'conventional' rate in a case report [r15]); in a 3-year-old with a repaired high radial nerve, wrist extension returned at 2.5 months and finger extension at 4 months, which was faster than the conventional rate [r15]." },
      { phase: "Reinnervation and remodelling", timing: "Months to years", description: "Reinnervated muscle and sensory fields mature; recovery is often incomplete, particularly after proximal injuries [r4,r1]." }
    ],
    systems: [
      { system: "Nervous system and pain", effect: "After injury there are changes at the spinal cord and dorsal root ganglia that can limit regeneration and contribute to neuropathic pain [r10]." },
      { system: "Musculoskeletal", effect: "Weakness, atrophy, joint stiffness and contracture of the denervated segment, with altered gait or hand function [r10]." },
      { system: "Vascular", effect: "Ischaemia is a cause of nerve injury, and associated vascular injury should be considered in major trauma [r1]." },
      { system: "Psychological and social", effect: "Long recovery, uncertain outcome and loss of function affect well-being, work and sport; open discussion of realistic expectations helps [r8]." },
      { system: "Immune and repair response", effect: "Macrophages and Schwann cells clear debris and support regrowth (standard teaching)." }
    ]
  },

  grading: {
    system: "Seddon classification (neurapraxia, axonotmesis, neurotmesis) and Sunderland classification (degrees I–V)",
    grades: [
      { grade: "Neurapraxia (Sunderland I)", description: "Focal conduction block with the axon intact; conduction distal to the lesion is preserved and there is no Wallerian degeneration [r1,r2].", prognosis: "Presumed to recover completely, typically within 8 to 12 weeks (stated in a facial nerve series) [r14]" },
      { grade: "Axonotmesis (Sunderland II)", description: "Axon disrupted with Wallerian degeneration distally; the endoneurium and the other supporting layers are preserved (classical description of the degrees; Sunderland's paper has no abstract in PubMed) [r3,r2].", prognosis: "Regrowth along intact endoneurial tubes at about 1 mm a day (conventional rate) with a good prospect of recovery, depending on distance (classical description)" },
      { grade: "Axonotmesis (Sunderland III)", description: "Axon and endoneurium disrupted within the fascicle, with intrafascicular scarring and misdirection of regrowing axons (classical description) [r3].", prognosis: "Variable and incomplete recovery; serial examination and electrodiagnosis guide decisions [r1]" },
      { grade: "Axonotmesis (Sunderland IV)", description: "Axon, endoneurium and perineurium disrupted, with only the epineurium maintaining continuity: a neuroma-in-continuity (classical description) [r3].", prognosis: "Poor without surgery; exploration, often with intraoperative nerve action potential recording, guides repair [r1]" },
      { grade: "Neurotmesis (Sunderland V)", description: "Complete transection of the nerve; the stumps are separated and often need surgical repair [r2].", prognosis: "No useful recovery without surgery. A gap under 1 cm can be repaired end to end after mobilisation; a larger gap needs grafting [r12]" }
    ]
  },

  timeframes: {
    summary: "Time depends on the grade and on the distance from the lesion to the target muscle. Neurapraxia is presumed to recover within 8 to 12 weeks (a figure stated in a facial nerve series) [r14]. After axonal injury, regrowth is conventionally about 1 mm a day (clinical convention; r11 is a rat study that quotes it as background), so a muscle 300 mm below the lesion needs about 300 days for axons to arrive (arithmetic from the 1 mm a day rate), and function lags behind that. Denervated muscle atrophies over weeks (in rats), which is why proximal injuries are time-critical [r11,r1].",
    healing: [
      { phase: "Injury and conduction block / Wallerian degeneration", startDay: 0, endDay: 14, description: "Wallerian degeneration of the axon beyond the lesion occurs within days in rat studies [r11]; early electrodiagnostic data can be informative in the first week [r1]" },
      { phase: "Neurapraxia recovery", startDay: 0, endDay: 84, description: "Presumed complete recovery within 8 to 12 weeks if the lesion is neurapraxia (a figure stated in a facial nerve series) [r14]" },
      { phase: "Axon regrowth (about 1 mm a day)", startDay: 14, endDay: 540, description: "Rate-limited by distance; typical timing depends on the injury level (clinical convention) [r15]" },
      { phase: "Reinnervation, strengthening and sensory re-education", startDay: 90, endDay: 730, description: "Muscles regain voluntary contraction in sequence; rehabilitation builds strength and function (clinical convention) [r4]" }
    ],
    milestones: [
      { label: "Electrodiagnostic study informative", day: 7, note: "A great deal of important information can be obtained in the first week, though conventional teaching delays testing to about 3 weeks [r1]" },
      { label: "Conventional timing of the first electrodiagnostic study", day: 21, note: "About 3 weeks after injury [r1]" },
      { label: "Neurapraxia expected to recover", day: 84, note: "8 to 12 weeks (stated in a facial nerve series) [r14]" },
      { label: "Review for referral if no recovery", day: 90, note: "About 3 months: a common clinical convention; proximal injuries need earlier decisions [r1]" },
      { label: "Wrist and finger extension return after repair of a high radial nerve injury (one child)", day: 120, note: "Wrist dorsiflexion at 2.5 months and finger and thumb extension at 4 months [r15]" }
    ],
    returnToSport: "Criteria-based, not time-based. Return depends on the grade of injury, the muscles involved and the quality of reinnervation, and may take many months or never be complete. Protect the limb against re-injury and against overstretch, and return only when strength, sensation and control support the demands of the sport [r4,r1]."
  },

  clinicalPresentation: {
    symptoms: [
      "Numbness, tingling or burning in the territory of one nerve, after a blow, stretch, compression or wound [r1]",
      "Weakness, clumsiness or loss of function of the muscles it supplies (for example foot drop after common peroneal nerve injury) [r7]",
      "Neuropathic pain, sometimes with sensitivity to touch (clinical convention)",
      "In neurapraxia, symptoms that settle over weeks; in axonotmesis or neurotmesis, persistent loss that improves slowly or not at all [r14,r4]",
      "Delayed signs such as muscle wasting, joint stiffness or skin changes in the denervated area (clinical convention)"
    ],
    signs: [
      "A sensory deficit that follows a nerve's territory, with reduced light touch, pinprick or two-point discrimination (clinical convention)",
      "Motor weakness graded on the MRC scale (0–5) in the muscles of the nerve, with reduced reflexes in some (clinical convention)",
      "Muscle wasting over weeks in the denervated muscles [r11]",
      "Tinel's sign at the injury site, which advances distally as axons regrow (clinical convention)",
      "Autonomic changes (dry skin, absent sweating) in a complete lesion (clinical convention)"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: penetrating injury, crush, stretch or ischaemia, and associated fractures, dislocations or ligament injuries [r1,r7]",
      "Time of onset and course: immediate or delayed deficit, getting better, static or worse",
      "Symptoms: numbness, tingling, weakness, pain and function lost; hand dominance, work and sport",
      "Associated injuries and care so far: reduced fracture or dislocation, casts, splints, surgery, wounds",
      "Medical history: diabetes, alcohol, previous neuropathy, medication and anticoagulants (clinical reasoning)",
      "Expectations and goals; mood and sleep, because recovery is long [r8]"
    ],
    observation: [
      "Wounds, bruising and swelling over the course of the nerve, and limb posture (for example wrist drop or foot drop)",
      "Muscle bulk compared with the other side, and skin changes in the territory",
      "Gait (foot drop, steppage), grip and hand function [r7]"
    ],
    palpation: [
      "Palpation along the nerve for tenderness and Tinel's sign at the site of injury; mark the most distal point of Tinel's sign and repeat over time (clinical convention)",
      "Tight tunnels or retinacula, oedema or a haematoma that may compress the nerve",
      "Compartments, if there is a fracture or severe swelling (clinical convention)"
    ],
    rangeOfMotion: [
      "Passive range of the joints supplied by the nerve, to detect contracture (clinical convention)",
      "Active range, which is limited by weakness"
    ],
    strength: [
      "Grade each muscle of the nerve on the MRC 0–5 scale and record all muscles and the pattern, because an incomplete pattern suggests a partial lesion (clinical convention)",
      "Test the nearest uninjured nerves to localise the level and exclude a proximal lesion (clinical convention)",
      "Grip dynamometry or hand-held dynamometry for serial tracking"
    ],
    neuro: [
      "Map sensory loss to a nerve's territory with light touch, pinprick and two-point discrimination, and distinguish nerve territory from dermatome (clinical convention)",
      "Reflexes and sympathetic signs (skin temperature, sweating) (clinical convention)",
      "Re-test at each visit and record the progress of Tinel's sign: the clinical signs of regrowth guide referral [r1]"
    ],
    functional: [
      "Gait, heel walk and toe walk (foot drop), hand function tasks and grip",
      "Ability to perform sport-specific tasks, noting compensation",
      "Safety: protective sensation, falls risk and skin protection in the numb area (clinical reasoning)"
    ],
    specialTests: [
      { name: "Tinel's sign (percussion along the nerve)", purpose: "Locate the site of injury and track regrowth", procedure: "Tap lightly along the nerve from distal to proximal and note the most distal point that reproduces tingling in the sensory territory.", positive: "Tingling in the nerve's territory on percussion; a point that moves distally over weeks suggests regrowth. No accuracy figures were identified in the sources reviewed.", refs: [] },
      { name: "MRC manual muscle testing of each muscle", purpose: "Grade motor loss and track reinnervation in a pattern", procedure: "Grade each muscle supplied by the nerve from 0 (no contraction) to 5 (normal) against gravity and resistance.", positive: "A defined pattern of weakness in a nerve's muscles; improvement in a proximal-to-distal sequence suggests reinnervation. No accuracy figures were identified in the sources reviewed.", refs: [] },
      { name: "Sensory mapping and two-point discrimination", purpose: "Define the territory and severity of sensory loss", procedure: "Map light touch and pinprick on the skin, and compare with the other side; use two-point discrimination for finger pulps.", positive: "Loss in the territory of a single nerve, with return from the edges inward as the nerve recovers. No accuracy figures were identified in the sources reviewed.", refs: [] },
      { name: "Nerve provocation (neurodynamic) test", purpose: "Assess neural tension in entrapment, not in acute traction injuries", procedure: "Place the limb in the nerve's tensioning position and note reproduction of symptoms; avoid forcing it in an acute, repaired or severely injured nerve.", positive: "Reproduction of the familiar tingling or pain. No accuracy figures were identified in the sources reviewed and the test should not be used to stretch an injured nerve.", refs: [] }
    ],
    clinicalRules: [
      { name: "Seddon and Sunderland grading", description: "A framework for prognosis: neurapraxia is a conduction block with the axon intact and is presumed to recover completely within 8 to 12 weeks (a figure stated in a facial nerve series), whereas axonotmesis is likely to leave sequelae [r14]; the grades are defined in [r2,r1]. Electrodiagnosis helps to classify the injury, localise it and quantify axon loss [r6]." },
      { name: "No validated clinical decision rule for referral", description: "Decisions about exploration depend on the injury, its level and the time since injury, and need serial clinical and electrodiagnostic examination; proximal injuries need earlier decisions [r1,r7]." }
    ],
    outcomeMeasures: [
      { name: "MRC muscle grade for each muscle (0–5)", use: "Tracks reinnervation and recovery of strength (clinical convention)" },
      { name: "Sensory testing (light touch, pinprick, two-point discrimination)", use: "Tracks sensory recovery; sensory, motor and grip strength outcomes were used in a trial of median nerve repair [r16]" },
      { name: "Grip or hand-held dynamometry", use: "Objective strength tracking over months; grip strength was measured in a median nerve repair trial [r16]" },
      { name: "Advancing Tinel's sign (distance in mm)", use: "Clinical marker of axonal regrowth, mapped at each visit (clinical convention)" },
      { name: "Electrodiagnostic findings (nerve conduction and EMG)", use: "Localise, grade and monitor the injury; the optimal timing depends on the clinical question [r1,r6]" },
      { name: "Patient-reported function and pain scales for the limb", use: "Capture disability and neuropathic pain (clinical convention)" }
    ],
    imaging: [
      { modality: "Electrodiagnostic study (nerve conduction studies and needle EMG)", indication: "Any suspected nerve injury where localising and grading would change management", findings: "In neurapraxia, conduction distal to the lesion is maintained and a conduction block is found above it; in axonotmesis and neurotmesis the picture depends on the time since injury; useful information can be obtained in the first week, with conventional testing at about 3 weeks [r1,r6]" },
      { modality: "Ultrasound", indication: "To show nerve continuity, a neuroma or entrapment, and to guide intervention", findings: "High-frequency ultrasound and electrodiagnostic studies were used together to confirm a radial nerve injury in a case report [r15]" },
      { modality: "MRI", indication: "Deep or proximal injuries, brachial plexus injuries and surgical planning", findings: "Imaging review contributes to the diagnosis of brachial plexus injury alongside history, examination and electrodiagnostic studies [r8]" },
      { modality: "Radiographs", indication: "Fractures or dislocations that accompany or cause the nerve injury, such as knee dislocation with CPN palsy", findings: "Associated bony and ligament injury [r7]" }
    ]
  },

  differentials: [
    { name: "Common peroneal nerve injury", id: "common-peroneal-nerve-injury", distinguishing: "Foot drop and dorsal foot numbness after a blow or varus injury at the fibular neck; the commonest peripheral nerve injury in multiligament knee trauma [r7]." },
    { name: "Carpal tunnel syndrome", id: "carpal-tunnel-syndrome", distinguishing: "Gradual median nerve compression at the wrist with night symptoms and thenar weakness; a chronic entrapment, usually neurapraxic early." },
    { name: "Cubital tunnel syndrome", id: "cubital-tunnel-syndrome", distinguishing: "Ulnar nerve compression at the elbow, with ring and little finger numbness and intrinsic weakness." },
    { name: "Stinger or burner (brachial plexus traction)", id: "stinger-burner", distinguishing: "Transient burning arm pain and weakness after a shoulder depression or neck lateral flexion injury in contact sport; usually a brief neurapraxia, with persistent deficit needing review (clinical convention)." },
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Pain out of proportion, a tense compartment and neurological change after trauma or exertion; a surgical emergency that can itself injure nerves (clinical convention)." },
    { name: "Cervical or lumbar radiculopathy", distinguishing: "Dermatomal or myotomal pattern with neck or back pain and a positive root tension test, rather than a single peripheral nerve territory (clinical convention)." },
    { name: "Complex regional pain syndrome", id: "complex-regional-pain-syndrome", distinguishing: "Disproportionate pain, allodynia, swelling and autonomic and trophic change after an injury, beyond a nerve territory (clinical convention)." }
  ],
  redFlags: [
    "Open wound over a nerve with new motor or sensory loss, or a penetrating injury: suspect laceration or transection and arrange urgent surgical assessment (clinical convention); decisions about whether and when to operate depend on the injury [r1].",
    "Expanding haematoma, cold or pulseless limb, or severe pain with a tense compartment after trauma: suspect vascular injury or acute compartment syndrome and send to emergency (clinical convention).",
    "Knee dislocation or multiligament injury with foot drop: arrange urgent medical review, because the common peroneal nerve is involved in 16% to 40% and the prognosis is poor [r7].",
    "Progressive weakness or numbness, or no clinical or electrical sign of recovery by about 3 months: refer to a peripheral nerve surgeon or neurologist without delay (the 3-month point is a clinical convention); proximal injuries need earlier decisions [r1].",
    "Brachial plexus injury or a high-energy shoulder, neck or upper limb injury with weakness: refer early to a multidisciplinary team with a peripheral nerve surgeon [r8].",
    "Bilateral signs, bladder or bowel change, saddle numbness or upper motor neuron signs: suspect a central or spinal cause and arrange emergency assessment (clinical convention)."
  ],

  management: {
    principles: "Management starts with careful, repeated clinical examination and, where it changes management, early electrodiagnosis [r1]. Management is determined by the severity and location of the injury, the timing of presentation, associated injuries and serial clinical and electrodiagnostic results [r7]. Neurapraxia is expected to recover without surgery, whereas a divided nerve needs repair, and the time to surgery matters because muscle that stays denervated atrophies [r14,r13,r12]. Rehabilitation protects the limb, maintains joint range and muscle health, and re-educates sensation and function while axons regrow at a conventional rate of about 1 mm a day [r8]. Evidence for exercise and electrical stimulation to promote regeneration is mostly preclinical, and there is too little human research to reach firm conclusions [r5]. Care is best delivered by a multidisciplinary team [r8].",
    medical: [
      { name: "Observation with serial clinical and electrodiagnostic review", description: "For suspected neurapraxia or incomplete lesions, serial examination and electrodiagnostic studies, with the timing of testing chosen for the clinical question [r1,r7].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r7"] },
      { name: "Surgical exploration and repair (neurolysis, end-to-end repair, grafting)", description: "End-to-end neurorrhaphy is the gold standard for a sectioned nerve; a gap under 1 cm can be closed after mobilisation, and a gap over 1 cm is bridged with an autologous nerve graft [r12]. Surgical options include neurolysis, primary repair, intercalary grafting, tendon transfer and nerve transfer [r7]. Exploration with intraoperative nerve action potential recording often guides the choice [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r12", "r7", "r1"] },
      { name: "Nerve transfer or tendon transfer for proximal or late injuries", description: "When reinnervation of distal muscles is unlikely in time, nerve or tendon transfers restore function; limited evidence supports early one-stage nerve reconstruction with tendon transfer in common peroneal injuries [r7,r8].", evidence: "limited", recommendation: "consider", refs: ["r7", "r8"] },
      { name: "Earlier decision-making for proximal injuries", description: "Proximal nerve injuries are problematic because the long distance makes it difficult to reinnervate distal muscles before irreversible changes occur, so decisions about exploration must be made more quickly [r1]. In a mouse model recovery was worst after a 4-week delay before grafting [r13].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r13"] },
      { name: "Analgesia for neuropathic pain", description: "Neuropathic pain after nerve injury may need medical management with a doctor or pain service. No trial evidence was found in the sources reviewed.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Multidisciplinary care", description: "Care of complex injuries such as brachial plexus injuries involves peripheral nerve surgeons, neurology, hand therapy, physiotherapy, pain management, social work and mental health [r8].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Education, baseline documentation and serial re-testing", description: "Explain the grades, the slow rate of regrowth (conventionally about 1 mm a day) and the need for follow-up; record a baseline of MRC grades, sensory map and Tinel's point, and repeat to detect recovery or stalling [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r11"] },
      { name: "Protection, positioning and orthosis", description: "Non-surgical options include orthosis wear and physical therapy, for example an ankle-foot orthosis for foot drop [r7]. Protect numb skin and avoid sustained compression or stretch.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r7"] },
      { name: "Maintain joint range and prevent contracture", description: "Active and passive range of motion of the affected joints within surgical restrictions, to prevent stiffness while muscles are weak (clinical practice).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Graded active exercise during regeneration", description: "A systematic review of 60 mostly preclinical studies found that an early physical program with active exercise and/or electrical stimulation promotes axonal regenerative responses and prevents maladaptive responses, but some detrimental effects of exercising and stimulating too early after nerve repair were recorded, and human research is too limited for firm conclusions [r5]. Use low-load, pain-free, surgeon-approved exercise.", evidence: "very-limited", recommendation: "consider", refs: ["r5"] },
      { name: "Electrical stimulation (percutaneous or transcutaneous)", description: "In a randomised trial of 23 patients after median nerve repair, percutaneous electrical nerve stimulation added to conventional rehabilitation gave greater improvement in sensory function, motor function and grip strength than transcutaneous stimulation added to conventional rehabilitation [r16]. Reviews report that electrical stimulation may promote axon regeneration and reduce muscle atrophy, but standardised protocols are lacking [r10,r17].", evidence: "limited", recommendation: "consider", refs: ["r16", "r10", "r17"] },
      { name: "Other physical agents (therapeutic ultrasound, photobiomodulation)", description: "Ultrasound and photobiomodulation are discussed in a recent review as modalities that may support nerve regeneration, but standardised treatment protocols and long-term effectiveness are lacking [r17].", evidence: "very-limited", recommendation: "consider", refs: ["r17"] },
      { name: "Sensory re-education, desensitisation and functional retraining", description: "Graded sensory and task-specific training as sensation returns; hand therapy and physiotherapy are part of multidisciplinary care [r8].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r8"] },
      { name: "Stretching or forcing the injured or repaired nerve", description: "Stretch is a mechanism of nerve injury [r1]; do not tension an injured or recently repaired nerve, and respect surgical precautions (clinical reasoning).", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1"] },
      { name: "Heavy resistance or vigorous stimulation too early after repair", description: "Some detrimental effects of exercising and electrical stimulation too early after nerve repair were recorded in preclinical studies [r5].", evidence: "limited", recommendation: "not-recommended", refs: ["r5"] },
      { name: "Prolonged watchful waiting without reassessment", description: "Denervated muscle atrophies and recovery worsens with the time before repair in a mouse model, so a lack of recovery should prompt referral, not simply more time [r13,r1].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r13", "r1"] }
    ],
    education: [
      "Nerves heal slowly. Regrowth is about a millimetre a day, so recovery is measured in months, and the distance from the injury to the muscle matters.",
      "Mild injuries (neurapraxia) usually recover within weeks to a few months. More severe injuries can need surgery.",
      "Protect numb skin from burns, cuts and pressure, and avoid positions that squeeze or stretch the nerve.",
      "Keep the joints moving and the other muscles strong while the nerve recovers.",
      "Tell us if strength or sensation stops improving, because earlier referral gives surgery the best chance."
    ]
  },

  rehab: {
    overview: "Rehabilitation follows the medical plan and the type of injury, and is criteria-based because reinnervation is slow and variable. The stages are: protect and maintain; support the reinnervation phase; strengthen as muscles recover; and return to function and sport. Time frames are only guides: regrowth is conventionally about 1 mm a day, so distance sets the timeline. Evidence for exercise and electrical stimulation during regeneration is mostly preclinical, so exercise is graded, low load and agreed with the surgeon [r5]. Doses below are common clinical conventions, not trial-based prescriptions.",
    stages: [
      {
        name: "Protect & maintain",
        timeframe: "Early weeks (until recovery signs or after surgery per the surgeon)",
        goals: ["Protect the nerve and denervated skin", "Maintain joint range and prevent contracture", "Maintain fitness and strength elsewhere", "Document a baseline and educate"],
        precautions: ["Follow surgical restrictions after repair and avoid stretching an injured or repaired nerve [r1]", "Do not use heavy resistance or vigorous stimulation too early after repair [r5]", "Protect numb skin from heat, cold and pressure"],
        exercises: [
          { name: "Active range of motion of the unaffected joints", dosage: "2–3 sets of 10–15, 2–3 times a day", cues: "Keep the rest of the limb moving; no pain" },
          { name: "Passive or active-assisted range of the affected joint (for example ankle)", dosage: "2 × 10 each direction, 2–3 times a day, within surgical limits", cues: "Gentle, slow movement; prevent stiffness, never force", figure: { pose: "ex-ankle-alphabet", view: "lateral" } },
          { name: "Heel slide (knee and hip range)", dosage: "2 × 10, daily", cues: "Smooth and comfortable range", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Cardiovascular fitness that spares the injured limb", dosage: "20–30 min, 3–5 times a week", cues: "Choose exercise that avoids pressure on the nerve" },
          { name: "Orthosis fitting and skin protection routine", dosage: "As prescribed; check skin daily", cues: "Use the orthosis to prevent foot drop or wrist drop contracture and to protect the skin [r7]" }
        ],
        progressionCriteria: ["Wound healed and surgical restrictions lifted (if applicable)", "Joint range maintained within about 10% of the other side (clinical convention)", "Baseline MRC grades, sensory map and Tinel's point documented"]
      },
      {
        name: "Support reinnervation",
        timeframe: "Months 1–6+ (depends on level and distance)",
        goals: ["Support the muscle while axons regrow", "Track the advancing Tinel's sign and early contraction", "Maintain proximal strength and balance", "Begin sensory re-education as sensation returns"],
        precautions: ["Keep exercise low-load and pain-free [r5]", "Avoid over-stretching reinnervating muscle", "Refer if no clinical or electrical recovery by about 3 months, or sooner for proximal injuries [r1]"],
        exercises: [
          { name: "Gentle isometric or low-load active contractions of the reinnervating muscle once any contraction appears", dosage: "5–10 contractions of 3–5 s, 2–3 times a day, stop before fatigue", cues: "Think about the movement; short, high-quality contractions" },
          { name: "Neuromuscular or electrical stimulation if available and cleared", dosage: "Per clinic protocol and surgeon approval", cues: "Evidence is limited and protocols are not standardised [r10,r17]" },
          { name: "Glute bridge (proximal strength)", dosage: "3 × 10–12, daily", cues: "Drive through the heels", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Single-leg balance (lower limb)", dosage: "3 × 20–30 s each side, daily, with support if needed", cues: "Keep the pelvis level; use the orthosis if prescribed", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Sensory re-education and desensitisation", dosage: "5–10 min, 2–3 times a day", cues: "Graded textures and tasks as sensation returns" }
        ],
        progressionCriteria: ["Visible or palpable contraction in the target muscle (MRC 1 or above)", "Tinel's sign advancing distally at a steady pace", "No increase in pain after exercise"]
      },
      {
        name: "Strengthen as muscles recover",
        timeframe: "Months 3–12+",
        goals: ["Progress strength as the MRC grade rises", "Restore functional movement and balance", "Wean the orthosis as strength allows", "Prepare for return to work and sport"],
        precautions: ["Load increases only if there is no pain, swelling or fatigue-related loss of control the next day", "Protect numb skin during training", "Review progress with the surgeon or neurologist if recovery stalls [r1]"],
        exercises: [
          { name: "Double-leg calf raise", dosage: "3 × 10–12, 3 times a week", cues: "Even weight through both feet", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Bodyweight squat", dosage: "3 × 10–12, 3 times a week", cues: "Whole foot down, knees tracking over the toes", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-up", dosage: "3 × 8–10 each leg, 3 times a week", cues: "Control the pelvis and the foot", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Wrist extension (upper limb injuries)", dosage: "2 × 10–15, daily, light load", cues: "Forearm supported; only if the nerve has recovered enough", figure: { pose: "ex-wrist-extension", view: "lateral" } },
          { name: "Grip strengthening (upper limb)", dosage: "2 × 10, daily, light then progressive resistance", cues: "Smooth squeeze and release", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Neural glide (sciatic or median nerve) once cleared", dosage: "2 × 8–10, daily, pain-free, only once cleared by the surgeon", cues: "Gentle sliding; never a stretch into tingling", figure: { pose: "ex-slump-glide", view: "lateral" } }
        ],
        progressionCriteria: ["MRC grade 4 or above in the key muscles (clinical convention)", "Normal gait without an orthosis, or with minimal support", "Sensation returning to protective level or better"]
      },
      {
        name: "Return to function & sport",
        timeframe: "Months 6–18+ (criteria-based)",
        goals: ["Return to work and sport-specific tasks", "Maintain strength and monitor recovery", "Protect against re-injury and long-term skin damage"],
        precautions: ["Return only when strength, sensation and control support the sport and with surgeon approval", "Continue protecting areas with reduced sensation", "Accept that recovery may be incomplete and plan modifications [r4]"],
        exercises: [
          { name: "Single-leg hop in place, then forward", dosage: "3 × 5–8 each leg, twice a week", cues: "Soft landing; stick it for 2 s", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Jump and soft landing", dosage: "3 × 5, twice a week", cues: "Hips and knees bent on landing", figure: { pose: "jump-land", view: "lateral" } },
          { name: "Change-of-direction drills", dosage: "2 sessions a week, planned then reactive", cues: "Land under control, knee over the foot", figure: { pose: "cut-plant", view: "anterior" } },
          { name: "Sport-specific skill and contact progression", dosage: "Graded exposure over 3–6 weeks", cues: "Monitor sensation, strength and fatigue" },
          { name: "Strength maintenance (hip, calf, hand)", dosage: "2 times a week, 3–4 × 6–10", cues: "Controlled tempo, steady progression" }
        ],
        progressionCriteria: ["Strength near the other side (about 90%) on dynamometry (clinical convention)", "Sport-specific tests completed without compensation or loss of control", "Protective sensation adequate for the sport", "Surgeon, athlete and clinicians agree on return"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport (RTS) criteria exist for peripheral nerve injury; the criteria below are clinical conventions and depend on the grade, the nerve and the sport",
      "Evidence of reinnervation of the key muscles (MRC grade 4 or above) and adequate sensation, including protective sensation (clinical convention)",
      "Strength near the other side (about 90%) and normal functional movement without an orthosis, or with an orthosis suited to the sport",
      "Completion of graded sport-specific loading with no pain, tingling or loss of control after sessions",
      "Surgeon or neurologist approval and a plan to monitor skin, sensation and strength",
      "Realistic expectations, as recovery may be incomplete, particularly after proximal injuries or Sunderland III–V lesions [r4,r1]"
    ],
    tests: ["MRC manual muscle testing of key muscles", "Dynamometry compared with the other side (grip or hand-held)", "Sensory testing (light touch, pinprick, two-point discrimination)", "Gait, hop and sport-specific tests", "Repeat electrodiagnostic study if recovery is unclear [r1,r6]"]
  },
  prognosis: "Prognosis depends on the grade of injury, the nerve, the level and the time to repair. Neurapraxia is presumed to recover completely, typically within 8 to 12 weeks (a figure stated in a facial nerve series, so a rough guide for other nerves), whereas axonotmesis is likely to leave sequelae [r14]. Axons are conventionally said to regrow at about 1 mm a day, so proximal injuries are difficult to reinnervate before irreversible changes occur in muscle [r1]. Reliable treatments that guarantee full functional recovery are scarce [r4]. Common peroneal nerve injuries have a poor prognosis compared with other peripheral nerve injuries [r7], and complex brachial plexus injuries can have life-altering effects, although comprehensive multidisciplinary care and realistic goals can give meaningful recovery [r8]. Functional recovery worsens with increasing denervation time before repair in a mouse model [r13]. Surgery can restore useful function in many divided nerves, depending on gap length, graft quality and timing [r12]. Neuropathic pain and sensory loss may persist [r10].",
  prevention: [
    "Avoid sustained pressure and extreme positions over superficial nerves, such as the fibular neck and the ulnar nerve at the elbow, and pad and check casts, splints and straps (clinical reasoning).",
    "Protect against high-risk movements and contacts, such as severe varus stress at the knee, through appropriate protection and conditioning in contact sport [r7].",
    "Recognise and treat compartment syndrome and fractures quickly to prevent secondary nerve injury (clinical reasoning).",
    "After any significant limb trauma, record a baseline neurological examination so that new deficits are not missed (clinical practice).",
    "Do not tension an injured or recently repaired nerve, and follow surgical precautions during rehabilitation [r1].",
    "Refer early when the nerve does not recover, because the time to repair affects outcome [r13,r1]."
  ],
  clinicalPearls: [
    "Document everything at baseline: motor grades, sensory map and the most distal point of Tinel's sign. Recovery and stalling are only visible if you have a baseline [r1].",
    "Think in axonal distances. At the conventional rate of about 1 mm a day, a muscle 300 mm below the lesion is 300 days away, so proximal injuries need earlier decisions [r1].",
    "Neurapraxia is the reassuring diagnosis: the axon is intact and conduction distal to the lesion is preserved. Improvement is conventionally expected within about 8 to 12 weeks (a figure from a facial nerve series [r14]); think again if it does not arrive. Conduction distal to the lesion is preserved [r1].",
    "Electrodiagnostic testing is not only for week 3: useful information can be obtained in the first week, and the best timing depends on the clinical question [r1].",
    "Exercise and electrical stimulation are promising in preclinical work, but too little is known in humans and too-early or too-heavy loading after repair may be harmful. Keep loading low and agreed with the surgeon [r5].",
    "The common peroneal nerve is injured in 16% to 40% of multiligament knee injuries. Test dorsiflexion, great toe extension and dorsal foot sensation after any severe knee injury [r7]."
  ],
  related: ["common-peroneal-nerve-injury", "carpal-tunnel-syndrome", "cubital-tunnel-syndrome", "stinger-burner", "long-thoracic-nerve-palsy", "acute-compartment-syndrome"],

  references: [
    { id: "r1", citation: "Campbell WW. Evaluation and management of peripheral nerve injury. Clin Neurophysiol. 2008;119(9):1951-65.", pmid: "18482862", doi: "10.1016/j.clinph.2008.03.018", type: "narrative-review", year: 2008 },
    { id: "r2", citation: "Yi S, Zhang Y, Gu X, et al. Application of stem cells in peripheral nerve regeneration. Burns Trauma. 2020;8:tkaa002.", pmid: "32346538", doi: "10.1093/burnst/tkaa002", type: "narrative-review", year: 2020 },
    { id: "r3", citation: "Sunderland S. A classification of peripheral nerve injuries producing loss of function. Brain. 1951;74(4):491-516.", pmid: "14895767", doi: "10.1093/brain/74.4.491", type: "other", year: 1951 },
    { id: "r4", citation: "Menorca RM, Fussell TS, Elfar JC. Nerve physiology: mechanisms of injury and recovery. Hand Clin. 2013;29(3):317-30.", pmid: "23895713", doi: "10.1016/j.hcl.2013.04.002", type: "narrative-review", year: 2013 },
    { id: "r5", citation: "Chiaramonte R, Pavone V, Testa G, et al. The role of physical exercise and rehabilitative implications in the process of nerve repair in peripheral neuropathies: a systematic review. Diagnostics (Basel). 2023;13(3):364.", pmid: "36766469", doi: "10.3390/diagnostics13030364", type: "systematic-review", year: 2023 },
    { id: "r6", citation: "Robinson LR. Traumatic injury to peripheral nerves. Muscle Nerve. 2000;23(6):863-73.", pmid: "10842261", doi: "10.1002/(sici)1097-4598(200006)23:6<863::aid-mus4>3.0.co;2-0", type: "narrative-review", year: 2000 },
    { id: "r7", citation: "Mook WR, Ligh CA, Moorman CT, et al. Nerve injury complicating multiligament knee injury: current concepts and treatment algorithm. J Am Acad Orthop Surg. 2013;21(6):343-54.", pmid: "23728959", doi: "10.5435/JAAOS-21-06-343", type: "narrative-review", year: 2013 },
    { id: "r8", citation: "Wu KY, Spinner RJ, Shin AY. Traumatic brachial plexus injury: diagnosis and treatment. Curr Opin Neurol. 2022;35(6):708-17.", pmid: "36302200", doi: "10.1097/WCO.0000000000001124", type: "narrative-review", year: 2022 },
    { id: "r9", citation: "Coleman MP, Freeman MR. Wallerian degeneration, wld(s), and nmnat. Annu Rev Neurosci. 2010;33:245-67.", pmid: "20345246", doi: "10.1146/annurev-neuro-060909-153248", type: "basic-science", year: 2010 },
    { id: "r10", citation: "Chu XL, Song XZ, Li Q, et al. Basic mechanisms of peripheral nerve injury and treatment via electrical stimulation. Neural Regen Res. 2022;17(10):2185-93.", pmid: "35259827", doi: "10.4103/1673-5374.335823", type: "narrative-review", year: 2022 },
    { id: "r11", citation: "Mikesh M, Ghergherehchi CL, Hastings RL, et al. Polyethylene glycol solutions rapidly restore and maintain axonal continuity, neuromuscular structures, and behaviors lost after sciatic nerve transections in female rats. J Neurosci Res. 2018;96(7):1223-42.", pmid: "29659058", doi: "10.1002/jnr.24225", type: "basic-science", year: 2018 },
    { id: "r12", citation: "Bassilios Habre S, Bond G, Jing XL, et al. The surgical management of nerve gaps: present and future. Ann Plast Surg. 2018;80(3):252-61.", pmid: "29166306", doi: "10.1097/SAP.0000000000001252", type: "narrative-review", year: 2018 },
    { id: "r13", citation: "Lu JC, Huang YH, Chen AC, et al. Using the neuromuscular junction cellular response to predict functional recovery after nerve grafting in a mouse experimental model. Plast Reconstr Surg. 2024;154(3):551-61.", pmid: "37734111", doi: "10.1097/PRS.0000000000011074", type: "basic-science", year: 2024 },
    { id: "r14", citation: "Sittel C, Stennert E. Prognostic value of electromyography in acute peripheral facial nerve palsy. Otol Neurotol. 2001;22(1):100-4.", pmid: "11314702", doi: "10.1097/00129492-200101000-00019", type: "cohort", year: 2001 },
    { id: "r15", citation: "Kalra P, Prakash S, Dhal A. Outcome of human amniotic membrane wrap around neurorrhaphy in high radial nerve injury - a case report following monkey bite. Injury. 2022;53(11):3858-61.", pmid: "35249738", doi: "10.1016/j.injury.2022.02.035", type: "other", year: 2022 },
    { id: "r16", citation: "Chu XL, Song XZ, Li YR, et al. An ultrasound-guided percutaneous electrical nerve stimulation regimen devised using finite element modeling promotes functional recovery after median nerve transection. Neural Regen Res. 2023;18(3):683-8.", pmid: "36018194", doi: "10.4103/1673-5374.350215", type: "rct", year: 2023 },
    { id: "r17", citation: "Chu XL, Zhao XX, Liu SY, et al. Research progress in different physical therapies for treating peripheral nerve injuries. Front Neurol. 2025;16:1508604.", pmid: "40260135", doi: "10.3389/fneur.2025.1508604", type: "narrative-review", year: 2025 }
  ],

  animation: {
    title: "How a peripheral nerve is injured and recovers",
    phases: [
      {
        type: "moi", label: "Blow to the nerve", duration: 6, view: "anterior", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-midstance", root: { x: -60 } },
          { t: 1.3, pose: "cut-plant", root: { x: -20 } },
          { t: 2.7, pose: "fall-sideways", root: { x: 5 }, ease: "in" },
          { t: 5.5, pose: "fall-sideways", root: { x: 8 } }
        ],
        forces: [
          { t: [2.8, 4.4], at: "kneeR", dir: "medial", label: "Blow to the outer knee", size: "m" }
        ],
        highlights: [{ t: [2.8, 6], at: "kneeR" }],
        impacts: [{ t: 3.0, at: "kneeR" }],
        slowmo: [{ t: [2.5, 3.6], rate: 0.3 }],
        captions: [
          { t: 0, text: "An athlete changes direction at speed in a contact sport." },
          { t: 1.4, text: "A blow or a fall drives the outer side of the knee into the ground." },
          { t: 2.8, text: "The common peroneal nerve runs close under the skin around the fibular neck." },
          { t: 3.4, text: "The nerve is squeezed against bone, and a severe twist can also stretch it." },
          { t: 4.6, text: "The athlete has numbness over the foot and a weak ankle that drops." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the nerve: shown as a nerve in a tight tunnel." }]
      },
      {
        type: "closeup", label: "Inside the nerve", duration: 11, scene: "peripheral-nerve",
        actions: [
          { t: 0, do: "highlight", target: "nerve" },
          { t: 0.3, do: "label", target: "nerve", text: "Peripheral nerve in a fibro-osseous tunnel" },
          { t: 1.0, do: "arrow", at: "tunnelCentre", dir: 270, label: "Pressure on the nerve", size: "m" },
          { t: 1.4, do: "compress", target: "nerve", at: "tunnelCentre", dur: 1.2 },
          { t: 2.4, do: "occlude", target: "vasaNervorum", at: 0.5 },
          { t: 2.6, do: "label", target: "vasaNervorum", text: "Blood supply to the nerve is squeezed" },
          { t: 3.6, do: "irritate", target: "nerve" },
          { t: 4.2, do: "pain", at: "tunnelCentre", hold: 2.5 },
          { t: 5.0, do: "entrap", target: "nerve", at: 0.5 },
          { t: 5.4, do: "label", target: "nerve", text: "Severe or prolonged: axons fail (axonotmesis)" },
          { t: 6.4, do: "atrophy", target: "surroundingMuscle", amount: 0.5 },
          { t: 6.6, do: "label", target: "surroundingMuscle", text: "Denervated muscle wastes" },
          { t: 8.0, do: "reset", target: "nerve", dur: 1.2 },
          { t: 8.3, do: "label", target: "nerve", text: "Axons regrow about 1 mm a day" },
          { t: 9.6, do: "camera", at: "distalNerve", zoom: 1.4, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The nerve runs through a tight tunnel beside bone and the retinaculum." },
          { t: 1.1, text: "Pressure from a blow or swelling squeezes the nerve in the tunnel." },
          { t: 2.5, text: "The small blood vessels that feed the nerve are compressed too, so the nerve loses oxygen." },
          { t: 3.7, text: "The nerve fires abnormally: tingling and numbness, then a conduction block. This is neurapraxia." },
          { t: 5.1, text: "With greater force or a longer time, axons are damaged: axonotmesis." },
          { t: 6.5, text: "The muscle that the nerve supplies loses its input and starts to waste." },
          { t: 8.1, text: "If the pathway is intact, axons regrow from the injury at about 1 mm a day." }
        ]
      },
      {
        type: "micro", label: "Nerve response", duration: 10, tissue: "nerve",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "compression" }, { t: 2.2, stage: "ischaemia" },
          { t: 3.4, stage: "demyelination" }, { t: 4.8, stage: "axonal-injury" },
          { t: 6.2, stage: "wallerian-degeneration" }, { t: 7.8, stage: "regeneration" }
        ],
        timeLabels: [{ t: 2.2, text: "Early" }, { t: 3.4, text: "Neurapraxia: weeks" }, { t: 4.8, text: "Severe or prolonged" }, { t: 6.2, text: "Days" }, { t: 7.8, text: "About 1 mm a day" }],
        captions: [
          { t: 0, text: "Healthy nerve: myelinated axons carry signals, fed by small blood vessels." },
          { t: 1.0, text: "Compression: pressure on the nerve starts to block the signal." },
          { t: 2.2, text: "Ischaemia: the blood supply to the nerve is reduced, so conduction fails." },
          { t: 3.4, text: "Demyelination: the myelin is damaged at the lesion. The axon is intact, so recovery is expected." },
          { t: 4.8, text: "Axonal injury: with greater force or time, the axon itself is disrupted." },
          { t: 6.2, text: "Wallerian degeneration: the axon beyond the lesion breaks down and is cleared." },
          { t: 7.8, text: "Regeneration: axons regrow along the pathway at about 1 mm a day, so recovery takes months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP6" }
};
