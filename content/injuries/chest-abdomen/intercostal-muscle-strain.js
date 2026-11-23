// Intercostal muscle strain — SP4 (chest-abdomen). The evidence base is small: reviews, case reports and case series only.
export default {
  id: "intercostal-muscle-strain",
  name: "Intercostal muscle strain",
  shortName: "Intercostal strain",
  aka: ["intercostal muscle tear", "intercostal strain", "rib muscle strain", "pulled rib muscle", "chest wall muscle strain", "intercostal myofascial pain", "rib cage muscle strain"],
  region: "chest-abdomen",
  tissues: ["muscle"],
  onset: "acute-or-gradual",
  mechanismType: ["non-contact", "overuse"],
  populations: ["rowers", "golfers", "rotational and throwing athletes", "cricketers (fast bowlers)", "people with a forceful or persistent cough"],
  sports: ["rowing", "golf", "cricket", "baseball", "tennis", "swimming"],
  urgency: "routine",
  summary: "Pain between the ribs from strain of the intercostal muscles, usually after twisting, side-bending or forceful coughing. It is a diagnosis of exclusion: serious chest causes and rib fracture come first.",
  keyFacts: [
    { label: "Typical recovery", value: "Highly variable, and no reliable intercostal-specific timeline exists. A case series describes healing time as 'highly variable' [r4]" },
    { label: "Return to sport", value: "Criteria-based (pain-free breathing, trunk rotation and sport tasks). No validated criteria exist" },
    { label: "Key test", value: "Focal tenderness in an intercostal space plus pain on deep breathing and trunk movement. There are no validated accuracy figures" },
    { label: "Imaging", value: "Not needed if the picture is typical. Plain radiographs are insensitive early for rib stress fracture; MRI was used to find fractures originally labelled as strains [r4]" },
    { label: "Main priority", value: "Exclude cardiac, pulmonary and pleural causes first, then rib fracture and rib stress fracture [r11,r12]" },
    { label: "Evidence base", value: "Small: narrative reviews, case reports and case series. Treatment is largely expert opinion [r1,r2]" }
  ],
  overview: "Intercostal muscle strain is pain arising from the muscles between the ribs after they are overloaded, most often by forceful trunk rotation, side-bending or coughing. Reviews of chest wall problems in athletes list the intercostal muscles among the injuries that cause tenderness between the ribs [r2], and describe intercostal strain alongside oblique and serratus anterior strains in rowers, golfers and throwers [r1,r3]. Evidence-based guidelines for diagnosing and treating trunk pain in athletes are limited, so most advice here is clinical reasoning, not trial evidence [r1].\n\nThe diagnosis is one of exclusion. Chest pain has a wide differential, including the heart, lungs and oesophagus, and musculoskeletal causes should be considered only after these are reasonably excluded [r2,r11]. The most important clinical message is therefore not how to treat an intercostal strain, but how to recognise the chest pain that is not one: pain with breathlessness, haemoptysis, cardiac features, fever, or trauma with possible pneumothorax needs medical assessment first.\n\nIntercostal strain is also hard to separate from rib stress fracture. In baseball pitchers, intercostal strain was reported as commonly diagnosed with a nearly identical presentation to lower thoracic rib stress fracture, and two pitchers diagnosed with strains were found on MRI to have stress fractures [r4]. Rib stress fracture can mean a more protracted recovery, so an athlete whose pain is slow to settle needs the diagnosis reconsidered [r4].",

  epidemiology: {
    text: "No population incidence of intercostal strain was identified in the sources reviewed. Rib stress fractures account for the most time lost from on-water training in rowers [r3], and a review reported them in 8.1–16.4% of elite rowers [r6]; no equivalent figure exists for intercostal strain, which is described as a recognised rib-region injury in rowers [r3]. Intercostal strain is described as commonly diagnosed in baseball pitchers [r4]. Cough is a recognised cause of chest wall injury: in a Mayo Clinic series of 54 patients with cough-induced rib fractures, 85% had a chronic cough of 3 weeks or more [r8]. Cough at extreme altitude has been reported to cause intercostal muscle strain and rib fractures [r10].",
    riskFactors: {
      intrinsic: [
        "Persistent or forceful cough, including chronic cough from airway disease or reflux (indirect evidence from cough-induced rib fracture series) [r8,r9]",
        "A prior rib or chest wall injury, or low bone density and amenorrhoea: relevant to the main differential, rib stress fracture, not to strain itself [r6,r8]",
        "Poor trunk muscle endurance or weak serratus anterior and obliques, a plausible but untested contributor (expert opinion) [r5]"
      ],
      extrinsic: [
        "Repetitive, forceful trunk rotation and side flexion, as in golf, cricket fast bowling and baseball pitching (clinical reasoning; no intercostal-specific studies identified) [r2,r4]",
        "Rowing technique and load: heavy load per stroke and long-distance training were associated with rib stress fractures, and the same loading may stress the intercostals [r5]",
        "Sudden increases in training volume or intensity, a general mechanism proposed for rib stress injury (modifiable) [r7]",
        "High-altitude exposure with severe cough [r10]"
      ]
    }
  },

  mechanism: {
    summary: "Intercostal strain follows either one forceful movement or repeated loading of the chest wall. Typical triggers are a violent twist or side-bend, a forceful reach, or a bout of coughing or sneezing. The intercostals work with the serratus anterior and the oblique muscles to stabilise and move the rib cage, and rowing and coughing both load the ribs through the serratus anterior and external oblique [r5]. The following sequence is a clinical synthesis; no study has directly measured intercostal strain mechanics.",
    sequence: [
      "The athlete rotates and side-flexes the trunk powerfully, for example at the top of the backswing in golf or in the delivery stride in cricket.",
      "The trunk and arm drive pull on the ribs through the serratus anterior, obliques and latissimus dorsi, so the intercostal muscles must resist and transmit the force between ribs.",
      "At the peak of the movement the intercostal fibres are stretched while contracting, and the muscle fibres or their attachment to the rib border fail partially.",
      "Pain appears in the intercostal space at once, or builds over a session, and breathing deeply or rotating reproduces it.",
      "Local inflammation and muscle guarding make breathing shallow and twisting painful, and the athlete may cough or hold the chest.",
      "With repetition or continued loading, pain persists, which should prompt reconsideration of a rib stress fracture [r4]."
    ],
    variants: [
      { name: "Rowing", description: "Rib pain in rowers is dominated by rib stress fracture, which has been attributed to repetitive bending forces from the serratus anterior and external oblique, with similarities to cough fractures [r5]. Intercostal strain and costochondritis are listed among other rib-region problems in rowers [r3]." },
      { name: "Golf and rotational sport", description: "Golf is one of the sports particularly associated with rib stress fractures [r2]. Forceful rotation can strain the intercostals or the oblique muscles, and a bone stress injury must be excluded if pain persists." },
      { name: "Cricket (fast bowling) and throwing", description: "Lateral flexion and rotation of the trunk in the bowling and pitching actions load the lateral chest wall. In baseball pitchers, intercostal strain was reported as commonly diagnosed and could mask a rib stress fracture [r4]. No cricket-specific intercostal data were identified." },
      { name: "Cough, sneeze or vomiting", description: "Forceful coughing is a recognised cause of intercostal strain and of rib fracture, and the fractures most often involve the middle and lower ribs [r8,r9,r10]. A cough with sudden pain, or fever, needs a fracture and a chest infection excluded [r14]." }
    ]
  },

  anatomy: {
    text: "Each intercostal space contains three thin muscle layers (external, internal and innermost intercostals) running between adjacent ribs, with the intercostal nerve and vessels running along the lower border of the rib above. The muscles stiffen the chest wall and assist breathing, and the overlying serratus anterior, external and internal obliques and latissimus dorsi attach to the ribs and transmit trunk and arm forces to the rib cage. Beneath the muscle layers lie the pleura and lung, which is why a deep penetrating injury or a fracture can cause a pneumothorax. This is standard anatomy, and the sources reviewed describe the muscles only in terms of tenderness between the ribs [r2].",
    structures: [
      { name: "Intercostal muscles", role: "Three layers between adjacent ribs that stiffen the chest wall and assist the movements of breathing" },
      { name: "Ribs", role: "Form closed rings with the thoracic vertebrae behind and the sternum in front, so they are loaded as a unit [r16]" },
      { name: "Intercostal nerve", role: "Runs under the rib above and supplies the muscles and skin of the space; irritation produces band-like or pleuritic-sounding pain [r17]" },
      { name: "Serratus anterior and obliques", role: "Attach to the lower ribs and transmit trunk and arm forces; implicated in rowing and cough rib injuries [r5]" },
      { name: "Costovertebral and costotransverse joints", role: "Posterior rib joints; dysfunction can mimic intercostal pain [r1]" },
      { name: "Pleura and lung", role: "Lie immediately beneath the chest wall and are the source of serious causes of chest pain, including pneumothorax and pleurisy [r13]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Intercostal strain is a partial tear or overstretch injury of the muscle fibres or their attachment at the rib border, with local inflammation. No imaging, histological or biomechanical study of intercostal strain itself was identified. The description here is extrapolated from general skeletal muscle strain biology and is therefore provisional.\n\nPain on breathing arises because the intercostals move with every breath, so the injured fibres are stretched at each inspiration. Protective guarding limits chest expansion and trunk rotation. The same loads that strain the intercostals can fracture the ribs: in rowers and in coughing, repetitive bending forces from the serratus anterior and external oblique have been proposed as the cause of rib stress fracture [r5].",
    structures: [
      { name: "Intercostal muscle", effect: "Partial fibre tear or overstretch with local swelling and tenderness in the intercostal space [r2]" },
      { name: "Rib periosteum and attachment", effect: "May be irritated where the muscle attaches; a bone stress injury can coexist or be mistaken for strain [r4]" },
      { name: "Intercostal nerve", effect: "Local irritation can give sharp, band-like pain that is worse on breathing [r17]" },
      { name: "Pleura", effect: "Normally uninvolved. Involvement (pleuritic pain, dyspnoea) points away from simple strain [r13]" }
    ],
    muscles: [
      { name: "Intercostals", effect: "Pain and guarding restrict chest expansion on deep inspiration; spasm is felt as a tight, catching band between the ribs" },
      { name: "Obliques and serratus anterior", effect: "May guard or share the strain, and are often co-injured in rotational sport [r1]" },
      { name: "Diaphragm and accessory breathing muscles", effect: "Shallow breathing shifts work to the diaphragm and neck muscles, which can cause secondary neck and upper back tightness" }
    ],
    cellular: [
      { phase: "Inflammatory", timing: "Days 0–3 (typical muscle healing; not intercostal-specific)", description: "Bleeding and inflammatory cells clear damaged fibres. Pain and guarding are greatest." },
      { phase: "Repair", timing: "Days 3–21", description: "Satellite cells and fibroblasts begin repair and lay down new fibres and a provisional matrix." },
      { phase: "Remodelling", timing: "Weeks 3–8 or longer", description: "Fibres realign along the line of load. Because healing time after intercostal strain is described as highly variable [r4], these ranges are only a guide." }
    ],
    systems: [
      { system: "Respiratory", effect: "Painful inspiration leads to shallow breathing and a weaker cough. Persistent shallow breathing is a reason to check the chest, and it can contribute to atelectasis or retained secretions in a person with respiratory illness [r13]." },
      { system: "Nervous system and pain processing", effect: "Pain on every breath sustains nociceptive input, and rib or intercostal nerve irritation can produce pleuritic-sounding pain that frightens the patient [r17]." },
      { system: "Musculoskeletal chain", effect: "Thoracic stiffness, scoliosis or costovertebral dysfunction may add load to the intercostals and mimic strain [r1,r17]." },
      { system: "Psychological", effect: "Chest pain triggers worry about the heart and lungs. Clear reassurance, once serious causes are excluded, reduces guarding and fear of breathing." },
      { system: "Skeletal", effect: "Bone health matters for the differential. Case studies have linked amenorrhoea and low bone density to rib stress fracture in rowers [r6]." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "No intercostal-specific timeline was identified. The stages below are typical of muscle strain and are illustrative only. Healing is described as highly variable, and slow recovery should prompt a search for rib stress fracture [r4].",
    healing: [
      { phase: "Inflammatory (pain and guarding peak)", startDay: 0, endDay: 5, description: "Pain on breathing and twisting is greatest; settle the acute episode and exclude serious causes" },
      { phase: "Repair", startDay: 3, endDay: 21, description: "Pain on deep breathing eases; start pain-limited breathing and mobility work" },
      { phase: "Remodelling and strengthening", startDay: 14, endDay: 60, description: "Rebuild trunk rotation, side-flexion and anti-rotation capacity; timing varies widely [r4]" }
    ],
    milestones: [
      { label: "Pain-free deep breath and cough", day: 14, note: "Typical clinical expectation; highly variable [r4]" },
      { label: "Pain-free trunk rotation and side flexion", day: 28, note: "Clinical convention, not from a trial" },
      { label: "Graded sport-specific loading", day: 35, note: "Clinical convention; criteria-based" },
      { label: "Return to full sport", day: 56, note: "In two pitchers whose pain was a rib stress fracture, return to throwing occurred by 8–10 weeks [r4]; use this only as a prompt to reassess if recovery is slow" }
    ],
    returnToSport: "Criteria-based and very variable. No validated intercostal-specific return-to-sport criteria exist. If pain has not settled over several weeks, reconsider rib stress fracture, which implies a longer recovery [r4]."
  },

  clinicalPresentation: {
    symptoms: [
      "Sharp, localised pain in a rib space, often on one side, starting during a twist, side-bend, reach or cough [r2]",
      "Pain on deep breathing, coughing, sneezing and laughing",
      "Pain on trunk rotation, side-bending or reaching overhead, and when rolling over in bed",
      "Often a catching sensation at the peak of the breath",
      "A sense of tightness or guarding over the ribs, with shallow breathing"
    ],
    signs: [
      "Focal tenderness in one or two intercostal spaces, without a single focal point on the bone [r2]",
      "Pain reproduced by trunk rotation or side flexion towards or away from the painful side",
      "Pain on deep inspiration with normal oxygen saturation, respiratory rate and chest auscultation",
      "No chest wall deformity, crepitus, bruising or subcutaneous emphysema (these suggest fracture or pneumothorax)",
      "Pain reproduced by palpation and chest wall movement, and not following exertion away from the chest [r13]"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism and timing: a specific twist, side-bend, cough or sneeze, or a gradual build over training sessions",
      "Cough history: how long, how severe, productive or dry, and any recent chest infection (cough rib fracture is associated with chronic cough) [r8]",
      "Breathing: any breathlessness, wheeze, or pain that is worse on inspiration (pleuritic) [r13]",
      "Cardiac screen: pain with exertion, radiation to arm or jaw, sweating, nausea, palpitations, syncope, family history [r11]",
      "Systemic features: fever, night sweats, weight loss, haemoptysis, history of cancer or immobility (clot risk)",
      "Trauma, falls or direct blows, and anticoagulant use",
      "Training load: rowing volume or technique, golf practice, bowling or pitching workload, and sudden changes [r5,r7]",
      "Bone health and energy availability: menstrual history, diet restriction, previous stress injury, calcium and vitamin D (risk factors for rib stress fracture in rowers) [r6]"
    ],
    observation: [
      "Breathing pattern and chest expansion: shallow, guarded breathing on the painful side",
      "Posture and thoracic alignment, including scoliosis, which can be associated with chest wall pain presentations [r17]",
      "Bruising, swelling, deformity or visible paradoxical chest wall movement (suggests fracture)",
      "Respiratory rate and work of breathing, and general appearance (pallor, sweating, distress)"
    ],
    palpation: [
      "Palpate each intercostal space and the rib borders along the painful region: tenderness between ribs is the reported feature of intercostal injury [r2]",
      "Palpate the rib itself for a focal bony point of tenderness, which points to fracture or stress fracture [r4]",
      "Palpate the costochondral junctions and sternal border for costochondritis [r2]",
      "Palpate the serratus anterior, lateral oblique and lower rib margin, and costovertebral joints posteriorly [r1]"
    ],
    rangeOfMotion: [
      "Trunk rotation, side flexion and extension: pain at end range, often on the stretching side",
      "Thoracic extension and rotation in sitting, and overhead reach",
      "Chest expansion measured with a tape: reduced on the painful side"
    ],
    strength: [
      "Resisted trunk rotation and side flexion, and a trunk curl-up: pain on contraction suggests oblique or intercostal involvement",
      "Serratus anterior strength (push-up plus), because it loads the lower ribs in rowing [r5]",
      "Shoulder girdle and latissimus dorsi strength, which transmit load to the ribs"
    ],
    neuro: [
      "Dermatomal sensation and pin-prick over the affected rib space to detect intercostal nerve involvement",
      "Screen for herpes zoster (band-like pain before the rash), which can mimic strain"
    ],
    functional: [
      "Sport-specific task: rowing ergometer stroke, golf swing, bowling or throwing action, at graded intensity",
      "Deep breath, cough and sneeze simulation (patient attempts a forced cough with a pillow brace)",
      "Rolling and sit-to-stand with trunk rotation"
    ],
    specialTests: [
      { name: "Intercostal space palpation with deep inspiration", purpose: "Localise pain to the intercostal muscle and its relation to breathing", procedure: "Palpate each space along the painful rib while the patient takes a slow deep breath, then compare with the rib itself.", positive: "Tenderness in the space that increases on inspiration, with a normal bony contour. Validated accuracy was not identified in the sources reviewed.", refs: [] },
      { name: "Rib spring or compression tests (AP and lateral)", purpose: "Screen for rib fracture or stress fracture before attributing pain to muscle", procedure: "Apply gentle anteroposterior and lateral compression to the rib cage, then spring individual ribs posteriorly.", positive: "Distant pain on compression, or sharp bony pain on springing, raises suspicion of fracture or stress fracture. A negative test does not exclude stress fracture, because radiographs are insensitive early [r4]. No accuracy figures were identified.", refs: [] },
      { name: "Resisted trunk rotation and side flexion", purpose: "Reproduce load-related intercostal and oblique pain", procedure: "With the patient seated or standing, resist trunk rotation and side flexion in neutral, then at end range.", positive: "Reproduces the familiar rib-space pain. Non-specific, because oblique and serratus strain can produce the same result [r1].", refs: [] },
      { name: "Hooking manoeuvre", purpose: "Screen for slipping rib syndrome in a patient with lower rib or costal margin pain", procedure: "Hook the fingers under the lower costal margin and pull the ribs anteriorly.", positive: "Reproduces the pain and sometimes a click, suggesting slipping rib syndrome instead of strain [r2].", refs: ["r2"] }
    ],
    clinicalRules: [
      { name: "Chest pain risk stratification", description: "No validated rule separates intercostal strain from other chest pain. Use a recognised chest pain pathway such as the 2021 AHA/ACC guideline for adults with possible cardiac chest pain, and refer for medical assessment if serious causes are not excluded [r11]." }
    ],
    outcomeMeasures: [
      { name: "Numeric pain rating scale (0–10)", use: "Rate pain at rest, on deep breath, on cough and on trunk rotation, and review each visit" },
      { name: "Patient-Specific Functional Scale", use: "Tracks the sport and daily tasks that matter to the person (rowing stroke, swing, bowling) with no reliance on an intercostal-specific PROM, because none was identified" },
      { name: "Chest expansion (tape measure)", use: "Simple objective marker of guarding; compare the two sides and over time" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "Suspected pneumothorax, haemothorax, pneumonia or rib fracture after trauma or with breathlessness, fever or persistent cough [r12,r13]", findings: "May show rib fracture, pneumothorax or consolidation. A chest radiograph showed a rib fracture in 58% of patients (30 of 52) with cough-induced fractures, so a normal film does not exclude fracture [r8]." },
      { modality: "MRI", indication: "Persistent or atypical rib pain in an athlete, to exclude rib stress fracture or injury", findings: "In two pitchers originally diagnosed with intercostal strain, MRI showed lower thoracic rib stress fractures that plain radiographs had missed [r4]." },
      { modality: "Bone scan or CT", indication: "Where MRI is unavailable or occult fracture is suspected", findings: "Bone scan has documented stress fractures of the ribs in rowers [r7]. The ACR criteria review imaging for non-traumatic chest wall pain [r12]." },
      { modality: "Ultrasound", indication: "Occasionally for costal cartilage or rib fracture in a clinic that has the expertise", findings: "Diagnostic accuracy for intercostal strain was not identified in the sources reviewed." }
    ]
  },

  differentials: [
    { name: "Rib fracture (acute)", id: "rib-fracture", distinguishing: "Trauma or forceful cough with sharp, focal bony tenderness, pain on rib compression away from the site, and sometimes crepitus. Radiographs can miss fractures (58% showed a fracture in one cough-fracture series) [r8]. Check for pneumothorax if breathless." },
    { name: "Rib stress fracture", id: "rib-stress-fracture", distinguishing: "Gradual-onset focal rib pain in rowers, golfers and pitchers, with a nearly identical presentation to intercostal strain; found on MRI or bone scan, not early radiograph [r4,r7]. Suspect it if pain persists." },
    { name: "Costochondritis and Tietze syndrome", id: "costochondritis", distinguishing: "Pain and tenderness at the second to fifth costochondral joints near the sternum; Tietze syndrome adds swelling [r2]. It is self-limiting." },
    { name: "Side strain (internal oblique)", id: "side-strain", distinguishing: "Pain along the lower rib margin, often from the internal oblique attachment, with pain on resisted trunk flexion and side flexion rather than breathing. Intercostal strain is more tender between ribs and worse on deep breathing." },
    { name: "Thoracic costovertebral or costotransverse joint sprain", id: "thoracic-costovertebral-sprain", distinguishing: "Posterior paraspinal pain lateral to the spine, referred around the rib, worse on thoracic rotation and sometimes on deep breathing; tender over the joint and responds to joint mobilisation [r1]." },
    { name: "Rectus abdominis strain", id: "rectus-abdominis-strain", distinguishing: "Abdominal wall pain at the rectus, with pain on resisted curl-up and no rib-space tenderness." },
    { name: "Pneumothorax, pleurisy or pulmonary embolism", distinguishing: "Sudden pleuritic chest pain, breathlessness, tachycardia or reduced breath sounds; acute pain and respiratory distress raise suspicion of a spontaneous pneumothorax [r13]. Pleuritic pain can also be musculoskeletal, so examine the chest wall carefully [r17]." },
    { name: "Cardiac chest pain (angina, myocardial infarction, pericarditis)", distinguishing: "Exertional or pressure-type pain with radiation, sweating or nausea; pericarditis and myocarditis can present with chest pain and fever [r13]. Not reproduced by palpation or movement. Use a chest pain pathway [r11]." }
  ],
  redFlags: [
    "Chest pain with breathlessness, a fast respiratory rate, low oxygen saturation, or coughing up blood (haemoptysis): suspect pneumothorax, pulmonary embolism, pneumonia or other lung pathology. Refer for same-day emergency assessment [r13].",
    "Chest pain with cardiac features (pressure or heaviness, radiation to the arm, jaw or back, sweating, nausea, palpitations, syncope, or onset with exertion at a distance from the chest): treat as possible acute coronary syndrome. Call emergency services and use a chest pain pathway [r11].",
    "Fever, cough with sputum or pleuritic pain after a cough-induced rib injury: suspect pneumonia or empyema, because one reported case of a cough rib fracture was complicated by empyema [r14]. Refer for urgent medical review.",
    "Chest trauma, a fall or direct blow, with pain, breathlessness, a deformity, crepitus or surgical emphysema: possible rib fracture with pneumothorax or haemothorax. Refer to the emergency department for imaging [r12,r13].",
    "Unexplained weight loss, night pain, a history of cancer or a rib lump: suspect a malignancy or infection of the chest wall and arrange urgent medical review [r12].",
    "Pain that does not settle over several weeks or that is focal and bony in a rower, golfer or pitcher: reconsider rib stress fracture and arrange MRI [r4]."
  ],

  management: {
    principles: "Management begins with excluding serious causes of chest pain, then rib fracture and rib stress fracture, because they change the plan [r4,r11]. Once strain is the working diagnosis, the approach is symptom-guided: relieve pain enough to breathe, cough and sleep, keep the thoracic spine and shoulders moving, and return to loading in a graded way. No trials of treatment for intercostal strain were identified, so every treatment below is labelled by the strength of its support, which is mainly clinical reasoning [r1]. The patient needs a clear explanation of why the diagnosis is likely benign, and clear advice about when to seek urgent review.",
    medical: [
      { name: "Simple analgesia and NSAIDs", description: "Paracetamol and, if appropriate and tolerated, a short course of an NSAID to allow comfortable breathing and sleep. No trial evidence in intercostal strain was identified; use the lowest effective dose for the shortest time and check for contraindications.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Medical review to exclude non-musculoskeletal causes", description: "Required when red flags are present, when the diagnosis is unclear, or when the patient is over the age or risk threshold for cardiac disease. Chest pain guidelines set out risk stratification and diagnostic testing [r11].", evidence: "strong", recommendation: "recommended", refs: ["r11"] },
      { name: "Imaging (radiograph, MRI) for suspected fracture or stress fracture", description: "Use when pain is focal and bony, follows trauma, or persists. MRI identified rib stress fractures that were first called intercostal strain [r4]; plain radiographs miss many fractures [r8].", evidence: "limited", recommendation: "consider", refs: ["r4", "r8"] },
      { name: "Local anaesthetic injection or intercostal nerve block", description: "Reserved for severe pain that prevents breathing and is not controlled by simple measures, delivered by a doctor. No evidence specific to intercostal strain was identified.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Education and reassurance", description: "Explain that the pain is from the muscles between the ribs, that breathing and coughing will not damage the lung, and that it should settle over weeks. Give clear return-if-worse advice for the red flags above.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Pain-limited activity and relative rest", description: "Avoid the provoking movement (hard rotation, rowing, golf swing, bowling) while pain is high, but keep walking and gentle movement. Complete rest from all activity is not needed.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Breathing and cough support", description: "Teach slow diaphragmatic breathing, hugging a pillow when coughing or sneezing, and regular deep breaths to prevent shallow breathing from persisting.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Graded thoracic mobility and trunk strengthening", description: "Thoracic extension and rotation mobility, then serratus anterior, oblique and anti-rotation work, then sport-specific loading as pain allows. Strengthening the serratus anterior has been proposed for rib injury prevention in rowers [r6].", evidence: "very-limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Soft-tissue treatment and joint mobilisation", description: "Gentle soft-tissue work and thoracic or costovertebral mobilisation for associated stiffness may help symptoms. No trial evidence for intercostal strain exists.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Technique and equipment review", description: "In rowers, review stroke length, layback and load per stroke; in golfers, swing mechanics; in bowlers and pitchers, trunk rotation and side-flexion workload. A truncated arm pull-through and less layback have been proposed to reduce rib stress [r5].", evidence: "expert-opinion", recommendation: "consider", refs: ["r5"] },
      { name: "Strapping or rib belts that restrict breathing", description: "Rib belts and tight strapping restrict chest expansion and can encourage shallow breathing and retained secretions. Avoid them.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Continuing full sport through sharp rib pain", description: "Playing through focal rib pain risks missing a rib stress fracture, which can lengthen recovery [r4].", evidence: "limited", recommendation: "not-recommended", refs: ["r4"] }
    ],
    education: [
      "The pain is from the small muscles between your ribs. It is usually benign, but chest pain with breathlessness, coughing up blood, chest pressure or fever needs urgent medical attention.",
      "Keep breathing deeply and moving gently. Shallow breathing from fear of pain can delay recovery and increase the risk of a chest infection.",
      "Support your ribs with a pillow when you cough or sneeze. Do not use a tight belt or strapping that stops you taking a deep breath.",
      "Healing time varies. If the pain is not clearly improving over a few weeks, or it feels like a sharp point on the bone, return for a review because a rib stress fracture can look the same.",
      "Return to rowing, golf, bowling or throwing gradually, and stop if the sharp rib pain comes back."
    ]
  },

  rehab: {
    overview: "Rehabilitation is criteria-based. Progress through pain-guided breathing and mobility, trunk and shoulder girdle strengthening, then sport-specific rotation and loading. Time frames are typical clinical estimates only, because no intercostal-specific rehabilitation trial exists and recovery is described as highly variable [r4]. Doses are clinical convention, not drawn from a trial. As a working rule, accept pain up to about 3 to 4 out of 10 that settles within 24 hours, and stop or regress for sharp, focal, bony pain (clinical convention).",
    stages: [
      {
        name: "Settle and breathe",
        timeframe: "Days 0–7 (or until breathing is comfortable)",
        goals: ["Relieve pain enough to breathe, cough and sleep", "Maintain full chest expansion and prevent shallow breathing", "Exclude red flags and rib fracture", "Educate and reassure"],
        precautions: ["Do not begin loading until serious causes are excluded [r11]", "Avoid hard rotation, rowing and swinging", "Stop and seek review for breathlessness, fever or sharp focal bone pain"],
        exercises: [
          { name: "Diaphragmatic breathing in crook lying", dosage: "5 min, 3–4 times daily, slow, within comfort", cues: "Let the lower ribs widen, and keep the shoulders relaxed", figure: { pose: "lie-supine", view: "lateral", props: ["mat"] } },
          { name: "Supported cough with pillow", dosage: "As needed, hugging a pillow to the painful side", cues: "Brace the ribs, then cough" },
          { name: "Gentle thoracic extension over a towel roll", dosage: "2 × 10 slow, twice daily, pain-limited", cues: "Breathe out as you extend", figure: { pose: "ex-thoracic-extension", view: "lateral", props: ["foam-roller"] } },
          { name: "Quadruped cat–camel", dosage: "2 × 8–10 slowly, twice daily", cues: "Small range, breathe throughout", figure: { pose: "ex-cat-camel", view: "lateral", props: ["mat"] } },
          { name: "Walking", dosage: "10–20 min, daily, comfortable pace", cues: "Keep an upright posture and relaxed shoulders" }
        ],
        progressionCriteria: ["Deep breath and supported cough tolerable at 3/10 or less", "Sleeping and rolling over possible without sharp pain", "No red flags and no focal bony tenderness"]
      },
      {
        name: "Restore trunk and thoracic mobility",
        timeframe: "Weeks 1–3",
        goals: ["Restore full pain-free thoracic rotation and side flexion", "Normalise breathing pattern and chest expansion", "Start light trunk activation", "Maintain general fitness"],
        precautions: ["Keep pain at or below about 3/10 and settled within 24 hours (clinical convention)", "Avoid loaded rotation and overhead pulling"],
        exercises: [
          { name: "Open book (side-lying thoracic rotation)", dosage: "2 × 8–10 each side, daily", cues: "Follow the hand with the eyes and breathe out into the rotation", figure: { pose: "lie-side", view: "lateral", props: ["mat"] } },
          { name: "Seated thoracic rotation with arms crossed", dosage: "2 × 10 each side, daily", cues: "Rotate through the mid back, not the lumbar spine", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Side-lying side-flexion stretch", dosage: "3 × 20–30 s each side, daily", cues: "Reach overhead and breathe into the stretched ribs" },
          { name: "Dead bug", dosage: "2 × 8 each side, daily", cues: "Keep the ribs down and breathe steadily", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Low-impact aerobic exercise (bike or walking)", dosage: "20–30 min, 3–4 times per week at conversational pace" }
        ],
        progressionCriteria: ["Thoracic rotation and side flexion within about 90% of the other side, pain-free", "Deep breath and cough pain-free or 1/10 or less", "Tolerates light trunk activation without next-day flare"]
      },
      {
        name: "Trunk and shoulder girdle strength",
        timeframe: "Weeks 3–6",
        goals: ["Rebuild serratus anterior, oblique and latissimus capacity", "Restore anti-rotation and rotation control under load", "Tolerate sustained exertion with deep breathing"],
        precautions: ["Increase load only if the previous session settled within 24 hours", "Stop for sharp focal rib pain and reassess for stress fracture [r4]"],
        exercises: [
          { name: "Side plank", dosage: "3 × 20–40 s each side, 3 times per week", cues: "Straight line, ribs stacked, steady breathing", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Push-up plus (serratus anterior)", dosage: "3 × 8–12, 3 times per week", cues: "Push the shoulder blades apart at the top", figure: { pose: "ex-press-up", view: "lateral" } },
          { name: "Band row", dosage: "3 × 10–12, 3 times per week", cues: "Slow pull, elbows close, shoulders down", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Band anti-rotation press (Pallof)", dosage: "3 × 10 each side, 3 times per week", cues: "Resist the pull, keep the hips and ribs square", figure: { pose: "stand", view: "anterior", props: ["resistance-band"] } },
          { name: "Bird-dog", dosage: "3 × 8 each side, daily", cues: "Reach long without rotating the trunk", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Pain-free resisted rotation and side flexion", "Side plank 40 s or more each side without rib pain (clinical convention)", "Good breathing control through the full set of exercises"]
      },
      {
        name: "Rotation, power and return to sport",
        timeframe: "Weeks 5–10 (criteria-based)",
        goals: ["Restore dynamic rotational power", "Graded return to the sport-specific action", "Build tolerance to training volume with load monitoring"],
        precautions: ["Increase swings, strokes or deliveries stepwise, tracking next-day pain", "Do not return to full competition while pain is above 2/10 or flares the next day (clinical convention)"],
        exercises: [
          { name: "Cable or band woodchop", dosage: "3 × 8–10 each side, 2–3 times per week", cues: "Rotate from the trunk with the hips driving the movement", figure: { pose: "swing-golf-impact", view: "lateral" } },
          { name: "Medicine ball rotational throw", dosage: "3 × 5–6 each side, 2 times per week, light ball first", cues: "Smooth acceleration, soft landing in the trunk" },
          { name: "Graded sport-specific drills (ergometer, swing, bowling or throwing)", dosage: "Start at about 25–50% of usual volume and build over 2–4 weeks (clinical convention)", cues: "Stop the session if sharp rib pain returns", figure: { pose: "bowling-delivery", view: "lateral" } },
          { name: "Rowing technique session (rowers)", dosage: "Short, low-load pieces, building volume gradually, reviewed with the coach", cues: "Limit layback and load per stroke early on [r5]" },
          { name: "Strength maintenance (rows, planks, anti-rotation)", dosage: "2 times per week all season", cues: "Keep trunk and shoulder girdle strength between competitions" }
        ],
        progressionCriteria: ["Full-intensity rotation and breathing pain-free", "Full training completed for at least 2 weeks without symptoms or next-day flare", "Athlete confident and agreed with coach"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated criteria for return to sport (RTS) after intercostal strain were identified; the following reflect clinical convention",
      "Serious causes and rib fracture or stress fracture excluded, or treated and healed",
      "Pain-free deep breathing, coughing and sneezing",
      "Pain-free resisted trunk rotation and side flexion, and full thoracic mobility",
      "Trunk and shoulder girdle strength restored (for example side plank and rows) without symptoms",
      "Completes graded sport-specific loading (strokes, swings, deliveries or throws) at full intensity for at least 2 weeks with no symptoms and no next-day flare"
    ],
    tests: ["Deep breath and forced cough pain", "Resisted rotation and side flexion pain", "Side plank endurance", "Graded sport-specific session with next-day pain rating", "Rib palpation and compression to check for focal bony tenderness"]
  },
  prognosis: "The natural history of intercostal strain was not defined in the sources reviewed. Most cases are described as benign, but healing time is reported as highly variable, and a rib stress fracture, which can look identical, usually means a longer recovery [r4]. In a review of rib stress fractures in rowers, loss of training was typically 4–6 weeks, with a range from one week to 16 weeks [r15]. Recurrence rates for intercostal strain were not identified. Persistent cough or poor technique may promote recurrence.",
  prevention: [
    "Treat a persistent cough and its cause early, since forceful chronic cough is linked to rib injury (indirect evidence from cough fracture series) [r8,r10].",
    "Build training volume gradually, especially in rowing, golf practice, bowling and throwing, and review technique and equipment (expert opinion; no intercostal-specific trials) [r5,r7].",
    "Maintain trunk, serratus anterior and shoulder girdle strength, as proposed in rib injury prevention for rowers (low-quality evidence; no effect studies were found) [r6,r15].",
    "In rowers and other at-risk athletes, address bone health, energy availability and menstrual function, which case studies have linked to rib stress fracture [r6]."
  ],
  clinicalPearls: [
    "Exclude the chest before treating the chest wall: breathlessness, haemoptysis, fever, cardiac features or trauma all need medical assessment first [r11,r13].",
    "Tenderness between the ribs does not make the diagnosis. Musculoskeletal chest pain is generally reproducible on palpation and made worse by activity or breathing [r13], but that pattern does not exclude a lung or cardiac cause, so screen first.",
    "Intercostal strain and rib stress fracture can look the same. Two pitchers diagnosed with strain had fractures on MRI [r4]. If pain is focal on the bone or slow to settle, image it.",
    "A normal chest radiograph does not exclude a rib fracture: it showed the fracture in 58% (30 of 52) of cough-fracture patients [r8].",
    "Do not strap the ribs or discourage deep breathing. Shallow breathing is the commonest unhelpful behaviour after a rib-space injury.",
    "Always ask about cough. Forceful or chronic cough can strain the intercostals and fracture the ribs, and the cause of the cough may need treating [r8,r9]."
  ],
  related: ["rib-fracture", "rib-stress-fracture", "costochondritis", "side-strain", "thoracic-costovertebral-sprain", "rectus-abdominis-strain"],

  references: [
    { id: "r1", citation: "Gundersen A, Borgstrom H, McInnis KC. Trunk injuries in athletes. Curr Sports Med Rep. 2021;20(3):150-6.", pmid: "33655996", doi: "10.1249/JSR.0000000000000819", type: "narrative-review", year: 2021 },
    { id: "r2", citation: "Gregory PL, Biswas AC, Batt ME. Musculoskeletal problems of the chest wall in athletes. Sports Med. 2002;32(4):235-50.", pmid: "11929353", doi: "10.2165/00007256-200232040-00003", type: "narrative-review", year: 2002 },
    { id: "r3", citation: "Rumball JS, Lebrun CM, Di Ciacca SR, et al. Rowing injuries. Sports Med. 2005;35(6):537-55.", pmid: "15974636", doi: "10.2165/00007256-200535060-00005", type: "narrative-review", year: 2005 },
    { id: "r4", citation: "Gerrie BJ, Harris JD, Lintner DM, et al. Lower thoracic rib stress fractures in baseball pitchers. Phys Sportsmed. 2016;44(1):93-6.", pmid: "26559562", doi: "10.1080/00913847.2015.1116363", type: "other", year: 2016 },
    { id: "r5", citation: "Karlson KA. Rib stress fractures in elite rowers: a case series and proposed mechanism. Am J Sports Med. 1998;26(4):516-9.", pmid: "9689370", doi: "10.1177/03635465980260040701", type: "other", year: 1998 },
    { id: "r6", citation: "McDonnell LK, Hume PA, Nolte V. Rib stress fractures among rowers: definition, epidemiology, mechanisms, risk factors and effectiveness of injury prevention strategies. Sports Med. 2011;41(11):883-901.", pmid: "21985212", doi: "10.2165/11593170-000000000-00000", type: "narrative-review", year: 2011 },
    { id: "r7", citation: "Galilee-Belfer A, Guskiewicz KM. Stress fracture of the eighth rib in a female collegiate rower: a case report. J Athl Train. 2000;35(4):445-9.", pmid: "16558660", type: "other", year: 2000 },
    { id: "r8", citation: "Hanak V, Hartman TE, Ryu JH. Cough-induced rib fractures. Mayo Clin Proc. 2005;80(7):879-82.", pmid: "16007893", doi: "10.4065/80.7.879", type: "cohort", year: 2005 },
    { id: "r9", citation: "Sano A, Tashiro K, Fukuda T. Cough-induced rib fractures. Asian Cardiovasc Thorac Ann. 2015;23(8):958-60.", pmid: "26207003", doi: "10.1177/0218492315596893", type: "cohort", year: 2015 },
    { id: "r10", citation: "Litch JA, Tuggy M. Cough induced stress fracture and arthropathy of the ribs at extreme altitude. Int J Sports Med. 1998;19(3):220-2.", pmid: "9630030", doi: "10.1055/s-2007-971908", type: "other", year: 1998 },
    { id: "r11", citation: "Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR guideline for the evaluation and diagnosis of chest pain. Circulation. 2021;144(22):e368-454.", pmid: "34709879", doi: "10.1161/CIR.0000000000001029", type: "clinical-practice-guideline", year: 2021 },
    { id: "r12", citation: "Stowell JT, Walker CM, Chung JH, et al. ACR Appropriateness Criteria nontraumatic chest wall pain. J Am Coll Radiol. 2021;18(11S):S394-405.", pmid: "34794596", doi: "10.1016/j.jacr.2021.08.004", type: "clinical-practice-guideline", year: 2021 },
    { id: "r13", citation: "Jindal A, Singhi S. Acute chest pain. Indian J Pediatr. 2011;78(10):1262-7.", pmid: "21541647", doi: "10.1007/s12098-011-0413-1", type: "narrative-review", year: 2011 },
    { id: "r14", citation: "Hayano S, Kashima M. Empyema associated with a cough-induced rib fracture. BMJ Case Rep. 2021;14(5):e242656.", pmid: "34035027", doi: "10.1136/bcr-2021-242656", type: "other", year: 2021 },
    { id: "r15", citation: "D'Ailly PN, Sluiter JK, Kuijer PP. Rib stress fractures among rowers: a systematic review on return to sports, risk factors and prevention. J Sports Med Phys Fitness. 2016;56(6):744-53.", pmid: "26173790", type: "systematic-review", year: 2016 },
    { id: "r16", citation: "Warden SJ, Gutschlag FR, Wajswelner H, et al. Aetiology of rib stress fractures in rowers. Sports Med. 2002;32(13):819-36.", pmid: "12392443", doi: "10.2165/00007256-200232130-00002", type: "narrative-review", year: 2002 },
    { id: "r17", citation: "Xantus G, Burke D, Kanizsai P. Previously undiagnosed scoliosis presenting as pleuritic chest pain in the emergency department: a case series and a validating retrospective audit. BMC Emerg Med. 2021;21(1):62.", pmid: "34001003", doi: "10.1186/s12873-021-00455-x", type: "other", year: 2021 }
  ],

  animation: {
    title: "How an intercostal muscle strain happens",
    phases: [
      {
        type: "moi", label: "Powerful rotation", duration: 7, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.5, pose: "swing-golf-top", root: { x: 0 } },
          { t: 3.5, pose: "swing-golf-impact", root: { x: 0 }, ease: "in" },
          { t: 5.0, pose: "swing-golf-impact", root: { x: 0 } },
          { t: 6.5, pose: "stand", root: { x: 0 } }
        ],
        props: [{ id: "club", type: "golf-club", attach: "handR" }],
        forces: [
          { t: [2.6, 3.8], at: "chest", dir: "lateral", label: "Fast trunk rotation and side flexion", size: "m" },
          { t: [3.0, 4.2], at: "abdomen", dir: "backward", label: "Muscles pull on the ribs" }
        ],
        highlights: [{ t: [2.6, 7], at: "chest" }],
        slowmo: [{ t: [2.6, 3.8], rate: 0.4 }],
        captions: [
          { t: 0, text: "Rotational sport: a golfer, cricketer or pitcher drives the trunk hard through rotation and side flexion." },
          { t: 1.5, text: "At the top of the backswing the trunk is wound up and the chest wall muscles are stretched." },
          { t: 2.8, text: "The downswing loads the ribs through the serratus anterior and obliques." },
          { t: 4.2, text: "A sudden overload, or a violent cough, can strain the muscle between two ribs." },
          { t: 5.5, text: "Pain on deep breathing and twisting follows. Chest pain with breathlessness or cardiac features needs urgent assessment." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "chest",
        captions: [{ t: 0, text: "Zooming into the side of the chest wall." }]
      },
      {
        type: "closeup", label: "Chest wall", duration: 10, scene: "thorax-ribs",
        actions: [
          { t: 0, do: "highlight", target: "intercostals" },
          { t: 0.3, do: "label", target: "intercostals", text: "Intercostal muscles" },
          { t: 1.0, do: "label", target: "intercostalNerve", text: "Intercostal nerve (under the rib)" },
          { t: 1.8, do: "label", target: "pleura", text: "Pleura and lung lie beneath" },
          { t: 2.8, do: "contract", target: "intercostals", amount: 0.6, dur: 0.8 },
          { t: 3.6, do: "stretch", target: "intercostals", amount: 0.35, dur: 1.0 },
          { t: 4.6, do: "strain", target: "intercostals", grade: 1, at: 0.4 },
          { t: 4.6, do: "impact", at: "rib7Lateral" },
          { t: 5.0, do: "label", target: "intercostals", text: "Partial tear between ribs 7 and 8" },
          { t: 5.8, do: "pain", at: "rib7Lateral", hold: 3 },
          { t: 6.8, do: "irritate", target: "intercostalNerve", dur: 1.0 },
          { t: 8.0, do: "stress", target: "rib8", at: "rowerSite" },
          { t: 8.4, do: "label", target: "rib8", text: "If pain persists, think rib stress fracture" },
          { t: 9.2, do: "camera", at: "rib7Lateral", zoom: 1.5, dur: 0.6 }
        ],
        captions: [
          { t: 0, text: "The intercostal muscles lie between adjacent ribs and help stiffen the chest wall and move with every breath." },
          { t: 1.0, text: "The intercostal nerve runs under the rib above, and the pleura and lung sit just beneath the muscle." },
          { t: 2.8, text: "In a forceful twist or cough the intercostals contract hard while the ribs are pulled apart by the serratus anterior and obliques." },
          { t: 4.6, text: "Some fibres tear partially in the intercostal space. This is a strain, not a fracture." },
          { t: 5.8, text: "The tear is painful on deep breathing and trunk rotation, and the nearby nerve is irritated." },
          { t: 8.0, text: "In rowers, golfers and pitchers a rib stress fracture can look the same, so pain that does not settle needs imaging." }
        ]
      },
      {
        type: "micro", label: "Fibre response", duration: 10, tissue: "muscle",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.3, stage: "contracting" }, { t: 2.6, stage: "eccentric-overstretch" },
          { t: 3.8, stage: "sarcomere-disruption" }, { t: 5.0, stage: "haematoma" }, { t: 6.0, stage: "inflammation" },
          { t: 7.0, stage: "satellite-activation" }, { t: 8.2, stage: "regeneration" }, { t: 9.3, stage: "scar" }
        ],
        timeLabels: [{ t: 5.0, text: "Day 0–3" }, { t: 7.0, text: "Days 3–21" }, { t: 8.2, text: "Weeks 3–8" }],
        captions: [
          { t: 0, text: "Healthy intercostal muscle fibres, shown here as a generic skeletal muscle schematic." },
          { t: 2.6, text: "A sudden stretch while the fibres are contracting overloads the sarcomeres." },
          { t: 3.8, text: "Some sarcomeres disrupt and a small bleed forms in the intercostal space." },
          { t: 6.0, text: "Inflammatory cells clear the damaged fibres, and pain and guarding peak." },
          { t: 7.0, text: "Satellite cells activate and begin repair." },
          { t: 8.2, text: "New fibres regenerate and realign along the line of load. Healing time after intercostal strain is highly variable." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP4" }
};
