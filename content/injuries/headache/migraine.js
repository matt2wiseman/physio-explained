export default {
  id: "migraine",
  name: "Migraine",
  shortName: "Migraine",
  aka: ["migraine with aura", "migraine without aura", "chronic migraine", "episodic migraine", "sick headache"],
  region: "headache",
  tissues: ["brain", "nerve", "vascular"],
  onset: "acute-or-gradual",
  mechanismType: ["genetic"],
  populations: ["women of working age", "adolescents and young adults", "people with a family history of migraine", "children"],
  sports: [],
  urgency: "routine",
  summary: "A primary headache disorder of recurrent attacks, often one-sided and pulsating, with nausea or light and sound sensitivity. Diagnosis is clinical. Exercise is a useful adjunct to medical care.",
  keyFacts: [
    { label: "Prevalence", value: "About 1.04 billion people had migraine in 2016 [r1]" },
    { label: "Attack length", value: "4–72 hours if untreated or unsuccessfully treated (ICHD-3 criteria as quoted in a European consensus) [r2]" },
    { label: "Key test", value: "Diagnosis is from the history and criteria; a headache diary helps. No scan or blood test confirms it [r2]" },
    { label: "Imaging", value: "Only when red flags suggest a secondary headache; MRI is preferred [r2]" },
    { label: "Exercise", value: "Aerobic and strength training may reduce migraine frequency; certainty of evidence is low [r3,r4]" }
  ],
  overview: "Migraine is a primary neurological disorder, not a symptom of damage. Attacks bring headache with other neurological and autonomic symptoms, and about one third of people have aura [r2]. It is a leading cause of disability: it caused 45.1 million years lived with disability in 2016, and the burden was greatest in women aged 15–49 [r1].\n\nAn attack can have a warning (prodrome) phase, aura, headache and a recovery (postdrome) phase [r2,r5]. Between attacks most people function normally, although neck pain, anxiety, poor sleep and low fitness can add to the load.\n\nPhysiotherapists rarely make the primary diagnosis. Their work is to recognise red flags, support medical care, treat coexisting neck problems, and prescribe exercise at a level that does not provoke attacks.",

  epidemiology: {
    text: "The one-year prevalence is about 15% in the general population [r2]. An estimated 1.04 billion people had migraine in 2016 [r1]. It is more common in women and often begins around puberty; new onset after age 50 should prompt a search for another cause [r2]. Modifiable factors linked to progression to chronic migraine include frequent attacks, inadequate treatment, overuse of acute medicines and obesity [r2].",
    riskFactors: {
      intrinsic: ["Family history (a strong genetic component) [r2]", "Female sex, with menstruation-related attacks in some women [r2]", "Depression, anxiety and obesity are associated with progression to chronic migraine (partly modifiable) [r2]"],
      extrinsic: ["Overuse of acute headache medicine (modifiable) [r2]", "Poor sleep, stress and low physical fitness may increase susceptibility (modifiable) [r2]", "Individual triggers, though their importance is often overstated [r2]"]
    }
  },

  mechanism: {
    summary: "Migraine is thought to involve activation and sensitisation of the trigeminovascular system, the sensory nerves supplying the meninges and their vessels and their brainstem connections. Aura is thought to reflect cortical spreading depression, a slow wave of altered activity across the cortex [r2]. It develops from an inherited susceptibility rather than from an injury.",
    sequence: [
      "A susceptible brain goes through a prodrome in some attacks: yawning, mood change, fatigue or food cravings [r2].",
      "In some people a wave of cortical spreading depression produces aura, usually visual [r2].",
      "Trigeminal sensory endings around meningeal vessels are activated, and neuropeptides including CGRP are involved [r6].",
      "Pain signals relay through the trigeminocervical complex in the brainstem to the thalamus and cortex [r6].",
      "Sensitisation makes normally harmless input, such as touch, light, sound or movement, uncomfortable.",
      "The headache settles, often leaving a postdrome of tiredness, poor concentration and neck stiffness [r2]."
    ],
    variants: [
      { name: "Migraine without aura", description: "The commonest form: recurrent attacks with typical headache features and nausea or light and sound sensitivity [r2]." },
      { name: "Migraine with aura", description: "Fully reversible neurological symptoms, usually visual, that spread gradually and usually precede the headache [r2]." },
      { name: "Chronic migraine", description: "Headache on at least 15 days a month for more than 3 months, with migraine features on at least 8 days [r2]." },
      { name: "Hemiplegic migraine", description: "A rare form with motor weakness. New weakness is treated as a stroke until a doctor has excluded it (clinical convention)." }
    ]
  },

  anatomy: {
    text: "Pain-sensitive structures inside the skull include the meninges and their blood vessels, supplied mainly by the ophthalmic division of the trigeminal nerve. Their signals converge with input from the upper neck (C1–C3) in the trigeminocervical complex, which helps explain why neck pain and head pain often travel together [r6].",
    structures: [
      { name: "Trigeminal nerve and ganglion", role: "Carries sensation from the face, scalp and meninges." },
      { name: "Meninges and meningeal blood vessels", role: "Pain-sensitive coverings of the brain." },
      { name: "Trigeminocervical complex (brainstem and upper cord)", role: "Relays head and upper neck pain signals." },
      { name: "Thalamus and sensory cortex", role: "Process pain, light and sound." },
      { name: "Upper cervical joints and muscles", role: "Move and support the head; share brainstem relays with the trigeminal nerve." }
    ]
  },

  pathophysiology: {
    tissueDamage: "No tissue is torn or destroyed in a typical attack. Migraine is a disorder of how the brain and trigeminal system process signals. Activation and sensitisation of trigeminovascular neurones, peripherally and then centrally, are thought to produce the headache, and cortical spreading depression is the likely basis of aura [r2,r5]. CGRP has a key role, and medicines that target it prevent attacks [r7].",
    structures: [
      { name: "Trigeminal sensory fibres", effect: "Activated and sensitised, so vessel pulsation and head movement can hurt [r2]." },
      { name: "Cerebral cortex", effect: "Spreading depression produces temporary positive and negative symptoms in aura [r2]." },
      { name: "Brainstem and thalamus", effect: "Sensitisation contributes to skin tenderness (allodynia) and sensory intolerance [r6]." }
    ],
    muscles: [
      { name: "Neck and shoulder muscles", effect: "Often tender or painful; neck pain was reported by 77% of people with migraine in clinic-based studies against 23% of controls [r8]." },
      { name: "Pericranial muscles", effect: "Tenderness increases with attack frequency [r6]." },
      { name: "Whole-body muscles", effect: "Low activity between attacks can reduce fitness, which may add to susceptibility [r2]." }
    ],
    cellular: [
      { phase: "Prodrome", timing: "Hours to days before", description: "Changes in mood, appetite and alertness, without pain [r2]." },
      { phase: "Aura (some attacks)", timing: "Each symptom 5–60 minutes [r2]", description: "Thought to reflect cortical spreading depression, a slow wave of excitation followed by suppression [r2]." },
      { phase: "Headache", timing: "4–72 hours [r2]", description: "Trigeminovascular activation with neuropeptide release including CGRP, then sensitisation [r2,r6]." },
      { phase: "Postdrome", timing: "Up to 48 hours [r2]", description: "Fatigue, concentration difficulty and neck stiffness while the system settles [r2]." }
    ],
    systems: [
      { system: "Nervous", effect: "Altered sensory processing, with light, sound, smell and movement intolerance and sometimes allodynia [r6]." },
      { system: "Gastrointestinal and autonomic", effect: "Nausea and vomiting, which can also limit oral medicines [r2]." },
      { system: "Vascular", effect: "Migraine with aura is associated with higher risk of ischaemic stroke and cardiovascular events in women [r9,r2]." },
      { system: "Musculoskeletal", effect: "Neck pain is common and is more frequent in chronic migraine (87% versus 77% in episodic) [r8]." },
      { system: "Psychological and sleep", effect: "Anxiety, depression and sleep disturbance are common comorbidities [r2]." }
    ]
  },

  grading: {
    system: "ICHD-3 frequency-based types (as quoted in a European consensus) [r2]",
    grades: [
      { grade: "Episodic migraine", description: "Migraine that does not meet the chronic definition.", prognosis: "Attack frequency varies over time; some people progress to chronic migraine [r2]." },
      { grade: "Chronic migraine", description: "At least 15 headache days a month for more than 3 months, at least 8 of them with migraine features [r2].", prognosis: "Can revert to episodic migraine, and can return [r2]. Usually needs specialist care." }
    ]
  },

  timeframes: {
    summary: "Attacks last hours to days. Preventive treatment and exercise programmes are judged over weeks to months, using a diary.",
    healing: [
      { phase: "Prodrome", startDay: 0, endDay: 1, description: "Warning symptoms in some attacks; a good time to rest and prepare." },
      { phase: "Headache attack (with or without aura)", startDay: 0, endDay: 3, description: "4–72 hours [r2]." },
      { phase: "Postdrome", startDay: 1, endDay: 4, description: "Tiredness and fogginess, up to 48 hours [r2]." },
      { phase: "Preventive programme", startDay: 0, endDay: 90, description: "Trial of medication or exercise, reviewed with a diary; the exercise trial ran for 3 months [r10]." }
    ],
    milestones: [
      { label: "Headache diary started", day: 1, note: "Records days, severity, medicines and likely contributors." },
      { label: "Tolerating regular aerobic exercise", day: 28, note: "A common clinical convention; build slowly." },
      { label: "Review of attack frequency", day: 90, note: "Matches the 3-month exercise trial [r10]." }
    ],
    returnToSport: "Most people can train between attacks. Return to sport (RTS) after an attack is symptom-guided, usually once headache and nausea have settled (clinical convention). Driving during aura or with sedating medicines must follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Recurrent headache, often one-sided and pulsating, moderate or severe [r2]", "Nausea, vomiting, light and sound sensitivity [r2]", "Worse with routine activity such as climbing stairs [r2]", "Aura: visual zigzags or blind patches, spreading pins and needles, or speech difficulty [r2]", "Fatigue, neck stiffness and poor concentration afterwards [r2]"],
    signs: ["Normal neurological examination between attacks", "Preference for a dark, quiet room and lying still during an attack", "Tender neck and pericranial muscles in many people [r8,r6]", "Possible skin tenderness to light touch during attacks [r6]"]
  },

  assessment: {
    subjective: [
      "Age at onset, attack length, frequency, location, quality, severity, aggravating and easing factors [r2]",
      "Associated symptoms and any aura: onset, spread, duration and whether it fully resolves [r2]",
      "Days per month of headache and of acute medicine use, to screen for medication overuse [r2]",
      "Red flags: sudden onset, new or changed pattern, fever, cancer, immune compromise, pregnancy, age [r11]",
      "Neck pain, previous trauma, sleep, stress, activity level and family history",
      "Smoking, combined hormonal contraception and vascular risk in people with aura [r9]"
    ],
    observation: ["Alertness, speech, facial symmetry and gait", "Posture and guarded head movement", "Light sensitivity; dim the room if needed"],
    palpation: ["Upper cervical segments by manual joint palpation and pericranial and neck muscles for tenderness and referral [r12]", "Note whether palpation reproduces the familiar headache or only local tenderness"],
    rangeOfMotion: ["Active cervical range in all planes [r12]", "Cervical flexion–rotation test for upper cervical restriction [r12]"],
    strength: ["Craniocervical flexion test for deep neck flexor control [r12]", "Shoulder girdle and neck muscle endurance [r12]"],
    neuro: ["Cranial nerves, including visual fields, eye movements and facial sensation", "Limb power, sensation, reflexes and coordination; any new deficit needs urgent medical review"],
    functional: ["Submaximal aerobic fitness test on a bike or treadmill between attacks, using effort ratings", "Dizziness and balance screen if vertigo is reported, to consider vestibular migraine", "Work, screen and study tolerance from the diary"],
    specialTests: [
      { name: "ID-Migraine (three questions)", purpose: "Screen for migraine", procedure: "Ask about headache-associated nausea, light sensitivity and disability.", positive: "Two or more positive answers (usual scoring convention).", sensitivity: "0.81", specificity: "0.75", refs: ["r2"] },
      { name: "Migraine Screen Questionnaire (MS-Q)", purpose: "Screen for migraine", procedure: "Five questions on frequency, intensity and duration, nausea, light and sound sensitivity, and disability.", positive: "Score above the published cut-off; confirm with history.", sensitivity: "0.93", specificity: "0.81", refs: ["r2"] },
      { name: "Cervical flexion–rotation test", purpose: "Look for an upper cervical contribution", procedure: "In supine, flex the neck fully, then rotate the head each way.", positive: "Restriction or familiar pain (clinical convention). It does not diagnose migraine.", refs: ["r12"] }
    ],
    clinicalRules: [ { name: "SNNOOP10", description: "A 15-item list of red and orange flags for secondary headache; its items have limited prospective validation [r11]." } ],
    outcomeMeasures: [
      { name: "Headache diary", use: "Headache days, severity and acute medicine days [r2]" },
      { name: "Headache Impact Test (HIT-6)", use: "Short self-report of headache impact" },
      { name: "Migraine Disability Assessment (MIDAS)", use: "Days of work, home and social activity lost" }
    ],
    imaging: [
      { modality: "MRI brain", indication: "Only when red flags or an abnormal examination suggest a secondary cause; preferred to CT [r2]", findings: "Normal in migraine apart from incidental findings, which can cause unnecessary worry [r2]" },
      { modality: "CT head", indication: "Emergency assessment of a thunderclap or traumatic headache", findings: "Looks for haemorrhage. A normal CT does not always exclude it, so further tests such as lumbar puncture may follow (clinical convention)" }
    ]
  },

  differentials: [
    { name: "Tension-type headache", id: "tension-type-headache", distinguishing: "Bilateral, pressing, mild to moderate, not worse with activity and usually without nausea (mild nausea can occur in the chronic form) [r2]." },
    { name: "Cluster headache", id: "cluster-headache", distinguishing: "Very severe, short (15–180 minutes), strictly one-sided around the eye, with tearing and restlessness [r2]." },
    { name: "Medication-overuse headache", id: "medication-overuse-headache", distinguishing: "Headache on 15 or more days a month with regular overuse of acute medicines for more than 3 months [r2]." },
    { name: "Cervicogenic headache", id: "cervicogenic-headache", distinguishing: "Headache linked to neck movement or posture, with reproducible neck findings and usually no nausea." },
    { name: "Vestibular migraine", id: "vestibular-migraine", distinguishing: "Attacks of vertigo or dizziness with migraine features, with or without headache." },
    { name: "Transient ischaemic attack or stroke", id: "transient-ischaemic-attack", distinguishing: "Sudden, simultaneous loss of function, whereas aura spreads gradually and in succession [r2]." },
    { name: "Subarachnoid haemorrhage", id: "subarachnoid-haemorrhage", distinguishing: "Thunderclap headache reaching maximum intensity very quickly; emergency [r2]." },
    { name: "Cervical arterial dysfunction", id: "cervical-arterial-dysfunction", distinguishing: "New unusual neck pain or headache with neurological signs; urgent medical assessment." }
  ],
  redFlags: [
    "Thunderclap (sudden, severe) headache: call an ambulance [r2,r11].",
    "New weakness, numbness, speech or visual loss, especially of sudden onset or unlike previous aura: call an ambulance [r2].",
    "Fever, neck stiffness or altered consciousness: emergency assessment for meningitis or haemorrhage [r2].",
    "New headache after age 50, or a clear change in pattern: medical review [r2]; with scalp tenderness, jaw pain on chewing or visual symptoms, same day for giant cell arteritis.",
    "New or unusual neck pain or headache, even with no neurological signs: call an ambulance or arrange emergency assessment for cervical artery dissection, which can present with pain alone [r19]. No neck manual therapy.",
    "Headache that is progressive, positional, or brought on by cough, sneeze or exertion: medical review [r11].",
    "Papilloedema, or new or changed headache in pregnancy or the weeks after birth (check blood pressure): same-day medical assessment [r11].",
    "Cancer, immune compromise or head trauma with new or changed headache: urgent medical review [r11]."
  ],

  management: {
    principles: "Management is shared with the GP or neurologist. It combines explanation, a diary, early and limited acute medicine, preventive treatment when attacks keep affecting life despite good acute care, and lifestyle measures [r2]. The aim is fewer and less disabling attacks, not a cure [r2]. Physiotherapy is an adjunct: exercise for general prevention, and neck care when there is a clear neck problem.",
    medical: [
      { name: "Acute medicines: simple analgesics and NSAIDs, then triptans", description: "Taken early in the headache phase. Anti-nausea medicines may be added. Triptans are contraindicated with cardiovascular or cerebrovascular disease, uncontrolled high blood pressure, hemiplegic migraine and migraine with brainstem aura. NSAIDs have their own limits, including gastrointestinal bleeding and heart failure. Opioids and barbiturates should be avoided [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2","r13"] },
      { name: "Newer acute medicines (gepants, ditans)", description: "For people who cannot use or do not respond to triptans. Lasmiditan causes temporary driving impairment: no driving or machinery for at least 8 hours after a dose [r2,r14].", evidence: "moderate", recommendation: "consider", refs: ["r14","r2"] },
      { name: "Preventive medicines", description: "Considered when migraine affects the person on 2 or more days a month despite optimised acute treatment. Options include beta blockers, candesartan, topiramate, amitriptyline and, for chronic migraine, onabotulinumtoxinA [r2]. For physiotherapy: beta blockers blunt heart rate; some medicines cause dizziness or sleepiness.", evidence: "moderate", recommendation: "consider", refs: ["r2","r13"] },
      { name: "CGRP-targeting therapies", description: "Monoclonal antibodies and gepants. The American Headache Society considers them a first-line preventive option without requiring other drugs to fail first [r7]. Access rules differ between countries [r2].", evidence: "strong", recommendation: "consider", refs: ["r7","r2"] },
      { name: "Behavioural therapies and neuromodulation", description: "Cognitive behavioural therapy, biofeedback, relaxation, mindfulness and devices may be appropriate acutely or preventively [r14].", evidence: "moderate", recommendation: "consider", refs: ["r14","r13"] },
      { name: "Review of combined hormonal contraception in migraine with aura", description: "Combined (oestrogen-containing) hormonal contraceptives are contraindicated in migraine with aura because of stroke risk [r2]; the observational evidence suggests the association is driven by aura [r9]. Refer to the prescriber promptly; do not advise stopping medicines yourself.", evidence: "limited", recommendation: "recommended", refs: ["r2","r9"] }
    ],
    physio: [
      { name: "Aerobic exercise", description: "Moderate to higher intensity, about 3 times a week, built gradually. In a trial of 91 adults, 40 minutes three times a week for 3 months reduced attack frequency by a similar amount to relaxation and topiramate, with no significant difference between groups [r10]. Meta-analyses support benefit, with certainty ranging from very low to moderate [r15,r16,r4].", evidence: "limited", recommendation: "recommended", refs: ["r10","r15","r16","r4"] },
      { name: "Strength training", description: "Progressive whole-body resistance work. A network meta-analysis ranked it highest for reducing monthly migraine frequency, but comparisons were partly indirect [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Yoga", description: "A network meta-analysis favoured yoga for frequency and intensity, on very low quality evidence [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r16"] },
      { name: "Manual therapy and combined physiotherapy for neck findings", description: "Some meta-analyses show fewer hours of pain or less intensity, with low quality evidence [r17]. A European consensus judged the evidence for physical therapy as little to none [r2]. Use when a neck problem coexists, and stop if it provokes attacks.", evidence: "conflicting", recommendation: "consider", refs: ["r17","r2"] },
      { name: "Education, diary and pacing", description: "Explain the condition, the difference between triggers and aggravators, and medication overuse; plan for sleep, meals and stress without encouraging avoidance of normal life [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Spinal manipulation as a migraine treatment", description: "A meta-analysis of 6 trials found no clear effect on intensity or duration and more adverse events (very low to low certainty) [r18].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r18","r2"] }
    ],
    education: [
      "Migraine is a real neurological condition; an attack does not mean your brain is being damaged.",
      "Take your acute medicine early as your doctor advises, and count the days you use it: frequent use can cause more headache.",
      "Regular activity, sleep and meals help some people more than hunting for triggers.",
      "Aura that is new, different, sudden or does not go away needs urgent medical care.",
      "If you have aura, tell your prescriber about contraception and smoking."
    ]
  },

  rehab: {
    overview: "Progress by tolerance and the diary, not the calendar. Exercise between attacks, start below the level that provokes symptoms, and warm up gradually. Dosages below are typical clinical ranges unless a source is named.",
    stages: [
      { name: "During and just after an attack", timeframe: "Hours to days", goals: ["Settle the attack", "Avoid overuse of medicine", "Return to gentle activity"], precautions: ["No strenuous exercise during a severe attack", "New neurological symptoms mean medical review, not exercise", "Follow the medical acute plan"],
        exercises: [
          { name: "Rest in a dim, quiet room", dosage: "As needed", cues: "Small sips of fluid; lie still if movement worsens pain" },
          { name: "Slow breathing", dosage: "5 minutes, as tolerated", cues: "Long relaxed breath out", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Easy walk as symptoms settle", dosage: "5–15 minutes", cues: "Flat ground, comfortable light", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Headache and nausea settled or mild", "Normal daily tasks tolerated"] },
      { name: "Build a base", timeframe: "Weeks 1–4", goals: ["Start a diary", "Establish regular low to moderate exercise", "Identify neck impairments"], precautions: ["Use effort ratings if on beta blockers", "Reduce the dose if attacks cluster after sessions"],
        exercises: [
          { name: "Brisk walk or stationary cycle", dosage: "20 minutes, 3 times a week, RPE 11–13 of 20", cues: "Warm up for 10 minutes; hydrate and eat first", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Chin nod (deep neck flexor activation)", dosage: "10 × 10 s holds, daily", cues: "Small nod, no jaw clench", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["mat"] } },
          { name: "Row with a light band", dosage: "2 × 12, 2 times a week", cues: "Shoulders relaxed, breathe out as you pull", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Completes 3 sessions a week for 2 weeks without a consistent post-exercise attack", "Diary kept"] },
      { name: "Progressive training", timeframe: "Weeks 4–12", goals: ["Reach a preventive exercise dose", "Add whole-body strength"], precautions: ["Increase one variable at a time", "Avoid breath-holding on heavy lifts"],
        exercises: [
          { name: "Aerobic session", dosage: "30–40 minutes, 3 times a week (40 minutes three times weekly was studied [r10])", cues: "Conversation possible in short sentences", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Squat", dosage: "3 × 8–12, 2 times a week", cues: "Steady tempo, keep breathing", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Overhead press with light dumbbells", dosage: "3 × 8–12, 2 times a week", cues: "Ribs down, no neck strain", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Neck isometrics", dosage: "5 × 10 s each direction", cues: "Light to moderate effort, no pain", figure: { pose: "ex-neck-isometric", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Tolerates 30 minutes of aerobic work", "Strength loads progressing without flare"] },
      { name: "Self-management", timeframe: "After 3 months", goals: ["Keep the habit", "Return to chosen sport and work demands", "Know when to seek review"], precautions: ["Adjust on attack days rather than stopping altogether"],
        exercises: [
          { name: "Preferred sport or aerobic activity", dosage: "At least 150 minutes moderate activity a week (general public health convention)", cues: "Plan food, fluid and sleep around hard sessions", figure: { pose: "run-contact", view: "lateral" } },
          { name: "Strength circuit", dosage: "2 times a week", cues: "Include squats, pulls and presses", figure: { pose: "ex-lunge", view: "lateral" } },
          { name: "Relaxation or yoga practice", dosage: "10–20 minutes, most days", cues: "Choose what you will keep doing", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Diary shows stable or falling headache days", "Independent with flare plan and medication review schedule"] }
    ]
  },

  returnToSport: { criteria: ["Headache, nausea and aura resolved after an attack", "Normal neurological function", "Medicines taken do not impair alertness", "Sport-specific effort tolerated without symptom return"], tests: ["Graded effort session with effort and symptom ratings"] },
  prognosis: "Migraine is long term but changeable. It often remits with older age [r2]. Some people progress to chronic migraine, and chronic migraine can revert to episodic [r2]. Frequent attacks, medication overuse, depression, anxiety and obesity raise the risk of progression [r2].",
  prevention: ["Regular aerobic and strength exercise (low-certainty evidence) [r3,r4]", "Limit days of acute medicine use and review them in a diary [r2]", "Regular sleep, meals and stress management [r2]", "Preventive medicine when attacks remain disabling [r2]"],
  clinicalPearls: ["Ask how many days a month acute medicine is taken before adding any treatment.", "Aura spreads and builds; a stroke arrives all at once [r2].", "Neck pain is very common in migraine and does not by itself make the neck the cause [r8].", "Count moderate exercise as a preventive: build it slowly so the programme itself does not provoke attacks.", "Under beta blockers, prescribe by effort rating rather than heart rate."],
  related: ["tension-type-headache", "medication-overuse-headache", "cluster-headache", "vestibular-migraine", "cervicogenic-headache"],

  safety: {
    beforeTreatment: ["Screen for red flags and any change from the usual headache pattern [r11]", "Check today's symptoms, aura and medicines taken", "Check heart and stroke history and vascular risk before vigorous exercise", "Check for neck trauma, new or unusual neck pain or other arterial features before any manual neck technique; if present, do not treat the neck and refer [r19]"],
    stopCriteria: ["Sudden severe headache during exercise: stop and call an ambulance", "New weakness, speech or visual disturbance, or loss of coordination: call an ambulance", "Chest pain, collapse or fainting: call an ambulance", "Escalating migraine symptoms: stop, rest and follow the personal acute plan (clinical convention)"],
    precautions: ["Avoid high-velocity cervical manipulation as a migraine treatment [r18]", "Dim bright lights and reduce noise in the clinic if sensitive", "Sedating medicines and lasmiditan affect driving and machinery use; no driving for at least 8 hours after lasmiditan [r2]"]
  },

  references: [
    {"id": "r1", "citation": "GBD 2016 Headache Collaborators. Global, regional, and national burden of migraine and tension-type headache, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016. Lancet Neurol. 2018;17(11):954-976.", "pmid": "30353868", "doi": "10.1016/S1474-4422(18)30322-3", "type": "cross-sectional", "year": 2018},
    {"id": "r2", "citation": "Eigenbrodt AK, Ashina H, Khan S, et al. Diagnosis and management of migraine in ten steps. Nat Rev Neurol. 2021;17(8):501-514.", "pmid": "34145431", "doi": "10.1038/s41582-021-00509-5", "type": "consensus-statement", "year": 2021},
    {"id": "r3", "citation": "Woldeamanuel YW, Oliveira ABD. What is the efficacy of aerobic exercise versus strength training in the treatment of migraine? A systematic review and network meta-analysis of clinical trials. J Headache Pain. 2022;23(1):134.", "pmid": "36229774", "doi": "10.1186/s10194-022-01503-y", "type": "meta-analysis", "year": 2022},
    {"id": "r4", "citation": "Varangot-Reille C, Suso-Martí L, Romero-Palau M, et al. Effects of different therapeutic exercise modalities on migraine or tension-type headache: a systematic review and meta-analysis with a replicability analysis. J Pain. 2022;23(7):1099-1122.", "pmid": "34929374", "doi": "10.1016/j.jpain.2021.12.003", "type": "meta-analysis", "year": 2022},
    {"id": "r5", "citation": "Dodick DW. Migraine. Lancet. 2018;391(10127):1315-1330.", "pmid": "29523342", "doi": "10.1016/S0140-6736(18)30478-1", "type": "narrative-review", "year": 2018},
    {"id": "r6", "citation": "Onan D, Younis S, Wellsgatnik WD, et al. Debate: differences and similarities between tension-type headache and migraine. J Headache Pain. 2023;24(1):92.", "pmid": "37474899", "doi": "10.1186/s10194-023-01614-0", "type": "narrative-review", "year": 2023},
    {"id": "r7", "citation": "Charles AC, Digre KB, Goadsby PJ, et al. Calcitonin gene-related peptide-targeting therapies are a first-line option for the prevention of migraine: an American Headache Society position statement update. Headache. 2024;64(4):333-341.", "pmid": "38466028", "doi": "10.1111/head.14692", "type": "consensus-statement", "year": 2024},
    {"id": "r8", "citation": "Al-Khazali HM, Younis S, Al-Sayegh Z, et al. Prevalence of neck pain in migraine: a systematic review and meta-analysis. Cephalalgia. 2022;42(7):663-673.", "pmid": "35166137", "doi": "10.1177/03331024211068073", "type": "meta-analysis", "year": 2022},
    {"id": "r9", "citation": "Ornello R, Canonico M, Merki-Feld GS, et al. Migraine, low-dose combined hormonal contraceptives, and ischemic stroke in young women: a systematic review and suggestions for future research. Expert Rev Neurother. 2020;20(4):313-317.", "pmid": "32056462", "doi": "10.1080/14737175.2020.1730816", "type": "systematic-review", "year": 2020},
    {"id": "r10", "citation": "Varkey E, Cider A, Carlsson J, et al. Exercise as migraine prophylaxis: a randomized study using relaxation and topiramate as controls. Cephalalgia. 2011;31(14):1428-1438.", "pmid": "21890526", "doi": "10.1177/0333102411419681", "type": "rct", "year": 2011},
    {"id": "r11", "citation": "Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.", "pmid": "30587518", "doi": "10.1212/WNL.0000000000006697", "type": "narrative-review", "year": 2019},
    {"id": "r12", "citation": "Luedtke K, Boissonnault W, Caspersen N, et al. International consensus on the most useful physical examination tests used by physiotherapists for patients with headache: a Delphi study. Man Ther. 2016;23:17-24.", "pmid": "27183831", "doi": "10.1016/j.math.2016.02.010", "type": "consensus-statement", "year": 2016},
    {"id": "r13", "citation": "Ashina M, Buse DC, Ashina H, et al. Migraine: integrated approaches to clinical management and emerging treatments. Lancet. 2021;397(10283):1505-1518.", "pmid": "33773612", "doi": "10.1016/S0140-6736(20)32342-4", "type": "narrative-review", "year": 2021},
    {"id": "r14", "citation": "Ailani J, Burch RC, Robbins MS, et al. The American Headache Society Consensus Statement: update on integrating new migraine treatments into clinical practice. Headache. 2021;61(7):1021-1039.", "pmid": "34160823", "doi": "10.1111/head.14153", "type": "consensus-statement", "year": 2021},
    {"id": "r15", "citation": "La Touche R, Fernández Pérez JJ, Proy Acosta A, et al. Is aerobic exercise helpful in patients with migraine? A systematic review and meta-analysis. Scand J Med Sci Sports. 2020;30(6):965-982.", "pmid": "31904889", "doi": "10.1111/sms.13625", "type": "meta-analysis", "year": 2020},
    {"id": "r16", "citation": "Reina-Varona Á, Madroñero-Miguel B, Fierro-Marrero J, et al. Efficacy of various exercise interventions for migraine treatment: a systematic review and network meta-analysis. Headache. 2024;64(7):873-900.", "pmid": "38597252", "doi": "10.1111/head.14696", "type": "meta-analysis", "year": 2024},
    {"id": "r17", "citation": "Luedtke K, Allers A, Schulte LH, et al. Efficacy of interventions used by physiotherapists for patients with headache and migraine-systematic review and meta-analysis. Cephalalgia. 2016;36(5):474-492.", "pmid": "26229071", "doi": "10.1177/0333102415597889", "type": "meta-analysis", "year": 2016},
    {"id": "r18", "citation": "Posadzki P, Klimek AT, Ernst E. Spinal manipulations for migraine: an updated systematic review and meta-analysis of randomized clinical trials. Syst Rev. 2024;13(1):296.", "pmid": "39614402", "doi": "10.1186/s13643-024-02719-6", "type": "meta-analysis", "year": 2024},
    {"id": "r19", "citation": "Arnold M, Cumurciuc R, Stapf C, et al. Pain as the only symptom of cervical artery dissection. J Neurol Neurosurg Psychiatry. 2006;77(9):1021-1024.", "pmid": "16820416", "doi": "10.1136/jnnp.2006.094359", "type": "cohort", "year": 2006}
  ],

  animation: {
    title: "How a migraine attack unfolds",
    phases: [
      { type: "moi", label: "Onset", duration: 6.5, view: "lateral", environment: "office",
        keyframes: [
          { t: 0, pose: "sit-desk", root: { x: 0 } },
          { t: 2, pose: "sit-desk", joints: { neck: 14 } },
          { t: 3.6, pose: "sit-head-hold", ease: "inOut" },
          { t: 6.5, pose: "sit-head-hold" }
        ],
        props: [{ id: "chair", type: "chair" }, { type: "table" }],
        highlights: [{ t: [3, 6.5], at: "head" }],
        captions: [
          { t: 0, text: "Working at a desk, a person notices yawning and tiredness before any pain." },
          { t: 2.2, text: "Zigzag lights may spread across vision in those who have aura." },
          { t: 3.8, text: "A throbbing headache builds, with nausea and dislike of light and noise." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the pain pathways inside the head." }] },
      { type: "closeup", label: "Pain pathway", duration: 10, scene: "head-trigeminal",
        actions: [
          { t: 0, do: "highlight", target: "cerebrum" },
          { t: 0.4, do: "wave", target: "cerebrum", at: "occipitalCortex" },
          { t: 0.6, do: "label", target: "cerebrum", at: "occipitalCortex", text: "Aura: a slow wave across cortex" },
          { t: 2.7, do: "fade", target: "cerebrum", to: 0.25 },
          { t: 2.8, do: "highlight", target: "ophthalmicNerve" },
          { t: 2.8, do: "irritate", target: "ophthalmicNerve" },
          { t: 3, do: "label", target: "ophthalmicNerve", text: "Trigeminal endings activate" },
          { t: 4.6, do: "dilate", target: "meningealArtery" },
          { t: 4.8, do: "label", target: "meningealArtery", at: "meningealBranch", text: "Meningeal vessel" },
          { t: 6.2, do: "highlight", target: "brainstem" },
          { t: 6.3, do: "label", target: "brainstem", at: "trigeminalNucleus", text: "Brainstem relay sensitised" },
          { t: 7.6, do: "pain", at: "orbit" },
          { t: 8, do: "highlight", target: "upperCervicalSpine" }
        ],
        captions: [
          { t: 0, text: "In some attacks a slow wave of altered activity crosses the cortex, causing aura." },
          { t: 2.8, text: "Sensory endings of the trigeminal nerve around the meninges become active." },
          { t: 4.6, text: "Neuropeptides such as CGRP are released; vessel widening is only part of the story." },
          { t: 6.2, text: "Brainstem and higher relays become sensitised, so light, sound and movement hurt." },
          { t: 8, text: "The neck shares these relays, so neck pain is common." }
        ] },
      { type: "micro", label: "In the meninges", duration: 10, tissue: "trigeminovascular",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "spreading-depression" }, { t: 3.4, stage: "cgrp-release" }, { t: 5.2, stage: "vessel-dilatation" }, { t: 6.8, stage: "sensitisation" }, { t: 8.4, stage: "recovery" }],
        captions: [
          { t: 0, text: "Nerve endings sit beside blood vessels in the coverings of the brain." },
          { t: 1.6, text: "Spreading depression is the likely basis of aura." },
          { t: 3.4, text: "Activated endings release CGRP, a target of newer medicines." },
          { t: 5.2, text: "Vessels may widen, but migraine is a nervous system disorder." },
          { t: 6.8, text: "Sensitised pathways make gentle signals feel painful." },
          { t: 8.4, text: "The system settles. Treatment and regular exercise aim to make attacks less frequent." }
        ] }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N6" }
};
