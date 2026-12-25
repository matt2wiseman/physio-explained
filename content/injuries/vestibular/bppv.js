export default {
  id: "bppv",
  name: "Benign paroxysmal positional vertigo (post-traumatic)",
  shortName: "BPPV (post-traumatic)",
  aka: ["BPPV", "positional vertigo", "benign positional vertigo", "canalithiasis", "otoconia displacement", "post-traumatic BPPV", "crystals in the ear", "loose crystals vertigo"],
  region: "vestibular",
  tissues: ["vestibular"],
  onset: "acute",
  mechanismType: ["contact", "fall", "collision", "degenerative"],
  populations: ["adults after head trauma or concussion", "older adults", "people with migraine", "people with persisting post-concussion symptoms"],
  sports: ["rugby union", "rugby league", "soccer", "ice hockey", "boxing", "cycling", "skiing", "horse riding"],
  urgency: "routine",
  summary: "Brief spinning vertigo triggered by head position, caused by displaced otoconia in a semicircular canal, usually the posterior one. Common after head trauma. Diagnose with Dix-Hallpike, treat with the Epley manoeuvre.",
  keyFacts: [
    { label: "Typical recovery", value: "A single Epley manoeuvre resolved vertigo in 56% versus 21% with sham or control (OR 4.42, 5 trials); about 36% recur after treatment" },
    { label: "Key test", value: "Dix-Hallpike: vertigo with torsional, upbeating nystagmus confirms posterior canal BPPV. Supine roll test for the horizontal canal" },
    { label: "Imaging", value: "Not needed when BPPV criteria are met and there are no atypical features; imaging is for central or head-injury red flags" },
    { label: "Incidence", value: "Lifetime prevalence 2.4% in adults; 8% of 1378 BPPV patients at one tertiary centre had a traumatic cause" },
    { label: "After head injury", value: "Of 179 people with dizziness after mild traumatic brain injury, 10.6% had positional vertigo and BPPV was confirmed in 9" }
  ],
  overview: "Benign paroxysmal positional vertigo (BPPV) is an inner ear disorder characterised by repeated episodes of positional vertigo [r1]. In the usual model, otoconia (calcium carbonate crystals) detach from the utricular macula and settle in a semicircular canal. When the head moves into the provoking position, the crystals move under gravity and drag the canal fluid, which deflects the sensory cupula and gives a false signal of rotation. The result is a short burst of spinning vertigo with a characteristic nystagmus. It is common after head trauma, but most BPPV is idiopathic [r2,r3].\n\nThe posterior canal is the most common site. In a post-traumatic series, 68.2% had posterior canal BPPV and about 27% had horizontal canal BPPV [r4]. The diagnosis is clinical, made with the Dix-Hallpike manoeuvre for the posterior canal and the supine roll test for the horizontal canal [r1,r5]. The Epley canalith repositioning manoeuvre is safe and effective for posterior canal BPPV [r6,r1]. Post-traumatic BPPV may need more manoeuvres than idiopathic BPPV, and the evidence on recurrence is conflicting [r7,r2,r4].\n\nPhysiotherapists should rule out central causes and cervical vascular pathology before testing, especially when vertigo is continuous rather than positional (HINTS), or follows neck trauma [r8,r9,r10].",

  epidemiology: {
    text: "In a nationally representative German survey, BPPV accounted for 8% of adults with moderate or severe dizziness or vertigo. Lifetime prevalence was 2.4%, 1-year prevalence 1.6% and 1-year incidence 0.6%. The median duration of an episode was 2 weeks, 86% of affected people sought care, interrupted daily activities or took sick leave, and only 8% received effective treatment [r11]. After head trauma, positional vertigo is common: in 179 patients with vertigo, dizziness or imbalance after mild traumatic brain injury, 19 (10.6%) had attacks elicited by position change, BPPV was confirmed in 9 and judged highly probable in 10 [r12]. At one tertiary centre, 110 of 1378 patients with BPPV (8%) had a traumatic cause (symptom onset within 30 days of head trauma) [r2]. A review notes that post-traumatic BPPV has a more prolonged and refractory course than idiopathic BPPV, and can coexist with vestibular migraine, post-concussive dizziness or central vestibular dysfunction [r3].",
    riskFactors: {
      intrinsic: [
        "Older age, migraine, hypertension, hyperlipidaemia and stroke were each independently associated with BPPV in the population survey (associations, not proven causes) [r11]",
        "In a tertiary series, traumatic BPPV patients were younger than idiopathic cases (mean 61 versus 65 years) and more often male (40% versus 27%) [r2]",
        "A coexisting vestibular migraine, post-concussive dizziness or central vestibular condition can complicate diagnosis and recovery [r3]"
      ],
      extrinsic: [
        "Head trauma, from mild concussion to severe traumatic brain injury, is a recognised cause; the proposed mechanisms are direct mechanical disruption of the otolithic organs, altered endolymph dynamics or vascular compromise [r3]",
        "Trauma-related BPPV was more often bilateral (32% versus 19% in idiopathic BPPV) [r2]",
        "Delayed diagnosis and treatment: only 8% of affected participants in the survey had received effective treatment [r11]"
      ]
    }
  },

  mechanism: {
    summary: "In post-traumatic BPPV, a blow to the head or a sudden deceleration shakes the otolith organs. Otoconia detach from the utricular macula, travel through the common crus and settle in the most dependent canal, the posterior canal, where they collect in the long arm. When the head is tipped back and turned (as in lying down, rolling over or looking up), the crystals move under gravity and drag the canal endolymph, which deflects the cupula and triggers vertigo and nystagmus. This is the accepted canalithiasis model. The mechanical disruption of the otolithic organs after trauma is proposed rather than proven in people [r3].",
    sequence: [
      "A head impact, fall or sudden deceleration jars the skull and the inner ear [r3].",
      "Otoconia detach from the utricular macula, and some drift into the posterior canal through the common crus.",
      "The crystals settle in the long arm of the posterior canal, the lowest part of the canal in the upright head.",
      "The person lies back, rolls in bed, looks up or bends, and the head moves into the provoking position.",
      "The crystals fall through the canal under gravity, dragging the endolymph and deflecting the cupula in the ampulla.",
      "The brain receives a false rotation signal, producing brief spinning vertigo and torsional, upbeating nystagmus with nausea [r1].",
      "The crystals settle, the vertigo stops within about a minute, and it returns with the next provoking movement."
    ],
    variants: [
      { name: "Posterior canal BPPV", description: "The most common type. Dix-Hallpike provokes vertigo with torsional, upbeating nystagmus. Treated with canalith repositioning (Epley) [r1,r6]. In one post-traumatic series, 68.2% were posterior canal [r4]." },
      { name: "Horizontal (lateral) canal BPPV", description: "Positional vertigo with horizontal nystagmus, found on the supine roll test when Dix-Hallpike shows horizontal or no nystagmus [r1]. Made up about 27% of one post-traumatic series (geotropic 22.7%, apogeotropic 4.5%) [r4]." },
      { name: "Bilateral or multicanal BPPV", description: "More common after head trauma, with both ears affected in 32% of traumatic cases versus 19% of idiopathic cases [r2]." },
      { name: "BPPV coexisting with concussion", description: "Dizziness after concussion has many causes. BPPV can sit alongside vestibular migraine, cervical and oculomotor problems, and can be missed unless positional tests are done [r3,r12]." }
    ]
  },

  anatomy: {
    text: "The bony labyrinth of the inner ear contains the three semicircular canals (anterior, posterior and lateral), the utricle and saccule, and the cochlea. Each canal ends in an ampulla containing the cupula, which senses fluid movement during head rotation. The utricle and saccule carry the maculae, where otoconia sit on a gel layer and sense linear acceleration and gravity. The posterior canal opens into the utricle through the common crus, which is the route by which displaced otoconia enter it. The vestibular nerve carries the signals to the brainstem.",
    structures: [
      { name: "Utricle and utricular macula", role: "Sense linear acceleration and head tilt. The normal home of the otoconia" },
      { name: "Otoconia", role: "Calcium carbonate crystals on the macula. When displaced into a canal they cause BPPV" },
      { name: "Posterior semicircular canal", role: "Senses head rotation in the plane of the canal. The most commonly affected canal, because it is the most dependent in the upright and supine head [r4]" },
      { name: "Lateral (horizontal) semicircular canal", role: "Senses head turns in the horizontal plane. Affected in about one quarter of post-traumatic BPPV in one series [r4]" },
      { name: "Anterior semicircular canal", role: "Rarely affected; vertical canal in the plane of the Dix-Hallpike movement" },
      { name: "Cupula and ampulla", role: "Sensory end organ of each canal. Deflected by the moving endolymph that the falling crystals drag" },
      { name: "Vestibular nerve", role: "Carries signals from the canals and otolith organs to the brainstem and cerebellum" }
    ]
  },

  pathophysiology: {
    tissueDamage: "BPPV is a mechanical disorder of the labyrinth rather than an injury to its nerve. Displaced otoconia in a semicircular canal move when the head moves into the provoking position, drag the endolymph and deflect the cupula, which produces vertigo and nystagmus that start after a short delay, last less than a minute and fade with repetition. After head trauma, the otolithic organs are thought to be disrupted mechanically, endolymph dynamics are altered, or the blood supply to the inner ear is compromised, which can release otoconia [r3].\n\nPost-traumatic BPPV may be harder to treat. A meta-analysis of six retrospective cohorts (865 traumatic and 3027 idiopathic patients) found that traumatic BPPV needed more repositioning manoeuvres (RR 3.27, 95% CI 1.88–5.69) and recurred more often (RR 2.91, 95% CI 2.04–4.14) [r7]. A tertiary centre series of 1378 patients found no association between trauma and resolution or recurrence (overall resolution 76%, recurrence 38%), and a trauma-centre series found more manoeuvres were needed (mean 2.0 versus 1.3) but similar recurrence [r2,r4]. The evidence is therefore mixed on recurrence.",
    structures: [
      { name: "Utricular macula", effect: "Otoconia detach after trauma or with age, and drift into the canal system [r3]" },
      { name: "Posterior semicircular canal", effect: "Receives the crystals through the common crus; they settle in the long arm and move when the head tips back [r1]" },
      { name: "Cupula", effect: "Deflected by the fluid drag, giving a false rotation signal" },
      { name: "Vestibular nerve and brainstem", effect: "Normally intact. They transmit the false signal, producing vertigo and nystagmus; central pathways are not the primary lesion" }
    ],
    muscles: [
      { name: "Extraocular muscles", effect: "Driven by the vestibulo-ocular reflex to produce the torsional, upbeating nystagmus of posterior canal BPPV [r1]" },
      { name: "Neck muscles", effect: "Protective guarding from fear of provoking movement, which can restrict range and aggravate neck pain or headache" },
      { name: "Postural and trunk muscles", effect: "Impaired balance and fall risk in older or frail patients, which the guideline asks clinicians to assess [r1]" }
    ],
    cellular: [
      { phase: "Otoconia detachment", timing: "At the time of trauma", description: "Crystals break from the macular gel layer after a head impact or deceleration [r3]." },
      { phase: "Canal migration", timing: "Hours to days", description: "Detached crystals travel through the common crus into the posterior canal and settle in the long arm." },
      { phase: "Symptomatic episodic phase", timing: "Median episode about 2 weeks if untreated", description: "Each provoking movement moves the crystals and produces brief vertigo. The median duration of an episode was 2 weeks in a population survey [r11]." },
      { phase: "Repositioning or resolution", timing: "Within days of a manoeuvre", description: "After repositioning, the Dix-Hallpike test converted from positive to negative in many more treated patients than controls (OR 9.62, 95% CI 6.0–15.42) [r6]." }
    ],
    systems: [
      { system: "Vestibular (peripheral)", effect: "The primary system. Positional vertigo and nystagmus from a canal mechanical problem [r1]." },
      { system: "Nervous system (central)", effect: "Normally intact. Central causes of vertigo, including stroke, must be excluded with the HINTS examination when vertigo is continuous [r8]." },
      { system: "Autonomic", effect: "Nausea occurred in 16.7%–32% of patients during repositioning manoeuvres [r6]." },
      { system: "Musculoskeletal (cervical)", effect: "Some patients could not tolerate the manoeuvres because of cervical spine problems [r6]." },
      { system: "Psychological and functional", effect: "86% of affected people sought care, interrupted daily activities or took sick leave; fear of movement and fall risk follow [r11,r1]." }
    ]
  },

  grading: {
    system: "Classification by canal and mechanism (Bárány Society diagnostic criteria) [r5]",
    grades: [
      { grade: "Posterior canal BPPV (canalolithiasis)", description: "Vertigo with torsional, upbeating nystagmus provoked by the Dix-Hallpike manoeuvre; the commonest form [r1,r4].", prognosis: "Responds to canalith repositioning (Epley); recurrence is common" },
      { grade: "Horizontal canal BPPV", description: "Positional vertigo with horizontal nystagmus on the supine roll test; geotropic (towards the ground) or apogeotropic (away from the ground) [r1,r4].", prognosis: "Treated with horizontal-canal manoeuvres; may be less predictable" },
      { grade: "Anterior canal BPPV", description: "Rare. Typically vertical (downbeating) nystagmus on Dix-Hallpike testing; not covered in the guideline abstract reviewed.", prognosis: "Treated with manoeuvres directed to the anterior canal; evidence was not reviewed for this page" },
      { grade: "Bilateral or multicanal BPPV", description: "Both ears or more than one canal affected, more common after trauma [r2].", prognosis: "May need repeated manoeuvres [r7]" }
    ]
  },

  timeframes: {
    summary: "Each episode of vertigo lasts well under a minute, but the underlying problem can last weeks if untreated (median episode 2 weeks). A manoeuvre often resolves it within one to a few sessions, and the guideline advises reassessment within 1 month [r11,r1].",
    healing: [
      { phase: "Otoconia displaced into the canal", startDay: 0, endDay: 3, description: "Detachment at trauma and migration into the posterior canal over hours to days [r3]" },
      { phase: "Untreated symptomatic phase", startDay: 1, endDay: 14, description: "Median episode duration was 2 weeks in a population survey; many resolve spontaneously, some persist [r11]" },
      { phase: "After repositioning manoeuvre", startDay: 0, endDay: 7, description: "A positive Dix-Hallpike converts to negative in most treated patients; the Epley was no better than Gans after 1 week [r6,r13]" },
      { phase: "Reassessment window", startDay: 7, endDay: 30, description: "Reassess within 1 month to document resolution or persistence, and evaluate persistent symptoms [r1]" },
      { phase: "Recurrence risk", startDay: 30, endDay: 365, description: "About 36% recurred after treatment in the Cochrane review, and 38% in a tertiary series [r6,r2]" }
    ],
    milestones: [
      { label: "Dix-Hallpike negative after Epley", day: 1, note: "Conversion to a negative test favoured Epley over sham or control (OR 9.62) [r6]" },
      { label: "Epley comparable to Gans at 1 week", day: 7, note: "Epley was superior to Gans at 24 hours but not after 1 week; low to very low certainty [r13]" },
      { label: "Median untreated episode", day: 14, note: "Median duration of an episode was 2 weeks [r11]" },
      { label: "Guideline reassessment", day: 30, note: "Reassess within 1 month of observation or treatment [r1]" }
    ],
    returnToSport: "Return to sport follows resolution of positional vertigo and recovery of balance, and in concussion it follows the concussion return-to-sport pathway. Avoid collisions, heading or work at height until positional vertigo has cleared and the person can move without dizziness (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: [
      "Brief episodes of spinning vertigo (usually under a minute) triggered by lying down, rolling over in bed, looking up, bending forwards or turning the head quickly [r11]",
      "Nausea, sometimes vomiting, and a sense of unsteadiness for hours afterwards",
      "A short delay between the movement and the vertigo, and fading with repeated movement",
      "A history of head trauma, fall or concussion in the preceding days to weeks in post-traumatic BPPV [r2]",
      "No hearing loss, tinnitus or new neurological symptoms with the positional attacks (their presence suggests another cause)",
      "Fear of moving the head and a reduction in daily activity, driving or work [r11]"
    ],
    signs: [
      "Torsional, upbeating nystagmus provoked by the Dix-Hallpike test toward the affected ear in posterior canal BPPV [r1]",
      "Horizontal nystagmus on the supine roll test in horizontal canal BPPV [r1]",
      "Reproduction of the patient's vertigo during the provoking position, with nausea [r6]",
      "Normal neurological examination, cranial nerves and cerebellar tests, with no central signs",
      "Impaired balance in some patients, especially older adults [r1]"
    ]
  },

  assessment: {
    subjective: [
      "Timing and mechanism of any head injury, and the interval between injury and the onset of positional vertigo (traumatic BPPV was defined as onset within 30 days) [r2]",
      "Provoking movements and duration: lying down, rolling over, looking up, bending; episodes under a minute point to BPPV rather than continuous vertigo [r11]",
      "Associated features: hearing loss, tinnitus, headache, visual change, double vision, speech or limb symptoms, which suggest another diagnosis [r1]",
      "Continuous vertigo lasting hours to days (acute vestibular syndrome), which needs a central screen and not BPPV testing alone [r8]",
      "Migraine history and previous BPPV; coexisting concussion symptoms such as headache and cognitive difficulty [r3]",
      "Factors that modify management: impaired mobility or balance, central nervous system disorder, lack of home support and fall risk [r1]",
      "Neck history: injury, pain, arterial risk factors and any limitation of neck extension, because the test positions load the neck [r9,r6]"
    ],
    observation: [
      "Spontaneous nystagmus and gaze-evoked nystagmus in upright posture (indicating a central or acute peripheral problem)",
      "Gait and balance on entering the room, tandem stance and turning",
      "Eye movement quality: smooth pursuit, saccades and skew",
      "Behaviour: avoidance of head movement, or a rigid neck position"
    ],
    palpation: [
      "Cervical spine tenderness and upper cervical joint tenderness, particularly after trauma",
      "Facial or temporal bone tenderness after significant head trauma"
    ],
    rangeOfMotion: [
      "Active neck extension and rotation: check range and tolerance before the Dix-Hallpike or any position that puts the neck into extension and rotation [r6,r9]",
      "If the neck cannot tolerate the position, use a modified test (side-lying) or refer [r14,r6]"
    ],
    strength: [
      "Not a primary feature; screen limb power for central causes",
      "Lower limb strength and balance in older or frail patients with fall risk [r1]"
    ],
    neuro: [
      "Cranial nerves, facial symmetry, hearing screen, and eye movements",
      "Cerebellar tests: finger-nose, heel-shin, rapid alternating movements and tandem gait",
      "Head impulse, nystagmus and test of skew (HINTS) when vertigo is continuous rather than positional [r8]",
      "Neurological signs, severe headache or neck pain after trauma: stop and escalate rather than test [r8,r10]"
    ],
    functional: [
      "Balance tests: tandem stance, single-leg stance, and gait with head turns",
      "Fall risk and ability to manage at home; consider home safety [r1]",
      "Provocation in daily movements: lying down, rolling in bed, looking up, bending"
    ],
    specialTests: [
      {
        name: "Dix-Hallpike manoeuvre",
        purpose: "Diagnose posterior (and anterior) canal BPPV",
        procedure: "Bring the patient from upright sitting to supine with the head turned 45° to one side and the neck extended about 20°, with the affected ear down. Watch the eyes (ideally with video goggles) for nystagmus and ask about vertigo for at least 30 seconds. Return to sitting and watch for reversal, then repeat on the other side.",
        positive: "Vertigo with torsional, upbeating nystagmus, with a short delay, lasting less than a minute and fading on repetition. Estimated sensitivity 79% (95% CI 65–94) and specificity 75% (33–100) in a single study with very weak methodology, so the test is the reference standard for posterior canal BPPV and its own accuracy is poorly established.",
        sensitivity: "79% (95% CI 65–94%)",
        specificity: "75% (95% CI 33–100%)",
        lrPositive: "3.17 (95% CI 0.58–17.50)",
        lrNegative: "0.28 (95% CI 0.11–0.69)",
        refs: ["r14", "r1"]
      },
      {
        name: "Side-lying test",
        purpose: "Alternative positional test for patients who cannot move into the Dix-Hallpike position",
        procedure: "The seated patient is rapidly tipped onto one side with the head turned 45° up, then returned to sitting and tested on the other side.",
        positive: "Reproduction of vertigo with positional nystagmus. In the single study identified, sensitivity was 90% (95% CI 79–100) and specificity 75% (33–100), with very weak methodology and limited validity.",
        sensitivity: "90% (95% CI 79–100%)",
        specificity: "75% (95% CI 33–100%)",
        lrPositive: "3.59 (95% CI 0.65–19.67)",
        lrNegative: "0.14 (95% CI 0.04–0.46)",
        refs: ["r14"]
      },
      {
        name: "Supine roll test",
        purpose: "Assess horizontal (lateral) canal BPPV",
        procedure: "With the patient supine and the head flexed about 30°, turn the head 90° to each side and observe for horizontal nystagmus, noting whether it beats toward the lower ear (geotropic) or away (apogeotropic).",
        positive: "Positional vertigo with horizontal nystagmus. The guideline recommends this test when the history is compatible with BPPV and Dix-Hallpike shows horizontal or no nystagmus. Accuracy figures were not identified in the sources reviewed.",
        refs: ["r1"]
      },
      {
        name: "HINTS examination (head impulse, nystagmus, test of skew)",
        purpose: "Screen for stroke in continuous (acute vestibular syndrome) vertigo; not a test for BPPV",
        procedure: "Perform the horizontal head impulse test, observe nystagmus in primary and eccentric gaze, and perform the alternate-cover test for skew deviation. It applies to continuous vertigo with nystagmus, in a patient at stroke risk, and requires training.",
        positive: "A normal horizontal head impulse test, direction-changing nystagmus in eccentric gaze, or skew deviation indicates a central cause. In 101 high-risk patients with acute vestibular syndrome, this was 100% sensitive and 96% specific for stroke, and early MRI diffusion-weighted imaging missed 12% (all within 48 hours).",
        sensitivity: "100%",
        specificity: "96%",
        refs: ["r8"]
      },
      {
        name: "Cervical vascular and tolerance screen before neck positioning",
        purpose: "Identify patients at risk of vascular pathology of the neck before manoeuvres that extend and rotate the neck",
        procedure: "Take a history for neck pain, headache, trauma and vascular risk, and adapt the examination to explore a vasculogenic hypothesis. Assess neck range and tolerance of extension and rotation before positional tests.",
        positive: "Recent neck trauma, new neck pain or headache with dizziness, or other signs suggesting vascular pathology: do not perform neck-extending positional tests; arrange urgent medical assessment. Accuracy figures were not identified.",
        refs: ["r9", "r10"]
      }
    ],
    clinicalRules: [
      { name: "AAO-HNSF BPPV guideline: diagnosis", description: "Diagnose posterior canal BPPV when vertigo with torsional, upbeating nystagmus is provoked by Dix-Hallpike (head turned 45°, neck extended 20°, affected ear down). Perform a supine roll test if the history fits and Dix-Hallpike shows horizontal or no nystagmus [r1]." },
      { name: "AAO-HNSF BPPV guideline: management", description: "Strong recommendations: treat posterior canal BPPV with a canalith repositioning procedure, and no post-procedure postural restrictions. Recommended against routine imaging, vestibular testing and vestibular suppressant drugs [r1]." },
      { name: "Bárány Society diagnostic criteria", description: "Operational criteria for BPPV that include established and emerging syndromes by canal and mechanism [r5]." }
    ],
    outcomeMeasures: [
      { name: "Dix-Hallpike conversion (positive to negative)", use: "Objective outcome of repositioning. Conversion favoured Epley over sham or control (OR 9.62, 95% CI 6.0–15.42) [r6]." },
      { name: "Patient-reported vertigo (visual analogue scale or symptom diary)", use: "Complete resolution of vertigo was the primary outcome in the Cochrane review; track episodes and triggers [r6]" },
      { name: "Dizziness Handicap Inventory", use: "Impact on daily life, used in dizziness research after concussion and with neck problems (clinical convention)" },
      { name: "Falls and balance measures", use: "The guideline asks clinicians to assess fall risk and mobility in all patients with BPPV [r1]" }
    ],
    imaging: [
      { modality: "No imaging (typical BPPV)", indication: "The guideline recommends against radiographic imaging and vestibular testing for patients who meet BPPV criteria without atypical features [r1]", findings: "Not applicable" },
      { modality: "CT head or MRI brain", indication: "Acute head-injury red flags, central signs on HINTS, severe headache or new neurological deficit, or atypical or non-resolving positional vertigo", findings: "Excludes haemorrhage, fracture and posterior circulation stroke; early MRI diffusion-weighted imaging can be falsely negative [r8]" },
      { modality: "Temporal bone CT and audiometry", indication: "Hearing loss, otorrhoea, haemotympanum or suspected temporal bone fracture after head trauma", findings: "Excludes fracture or labyrinthine injury" }
    ]
  },

  differentials: [
    { name: "Concussion with dizziness", id: "concussion", distinguishing: "Dizziness, headache and cognitive symptoms without clear positional provocation or the typical nystagmus; BPPV can coexist [r3]." },
    { name: "Persisting post-concussion symptoms", id: "persisting-post-concussion-symptoms", distinguishing: "Dizziness with multiple other drivers (neck, oculomotor, exertional, mood); BPPV is one treatable cause that should be tested for [r12]." },
    { name: "Cervicogenic dizziness", id: "cervicogenic-dizziness", distinguishing: "Unsteadiness linked to neck pain or neck movement rather than head position relative to gravity; a diagnosis of exclusion [r10]." },
    { name: "Cervical arterial dysfunction or vertebral artery dissection", id: "cervical-arterial-dysfunction", distinguishing: "Neck pain or headache with vertigo, visual or brainstem symptoms after trauma or neck movement; urgent medical care [r10,r9]." },
    { name: "Vestibular migraine", distinguishing: "Recurrent vertigo with migraine features and photophobia; the commonest cause of neck pain with vestibular symptoms [r10]." },
    { name: "Vestibular neuritis and other acute vestibular syndromes", distinguishing: "Continuous vertigo for days with spontaneous nystagmus; HINTS separates peripheral from central causes [r8]." },
    { name: "Posterior circulation stroke or central positional vertigo", distinguishing: "Atypical nystagmus (vertical or direction-changing), central HINTS signs, ataxia or other neurological signs; imaging [r8]." },
    { name: "Labyrinthine concussion or perilymph fistula", distinguishing: "Hearing loss, tinnitus and continuous vestibular symptoms after head trauma; needs ENT assessment." }
  ],
  redFlags: [
    "Continuous vertigo (not brief and positional) with new neurological signs, severe headache, double vision, difficulty speaking or swallowing, limb weakness or numbness, or inability to walk: emergency. Suspect stroke or other central cause and arrange same-day assessment; use HINTS in acute vestibular syndrome [r8].",
    "Direction-changing or vertical nystagmus, a normal head impulse test with spontaneous nystagmus, or skew deviation: treat as central until proven otherwise and refer urgently [r8].",
    "Neck pain or headache with vertigo, especially after trauma or neck movement: suspect vertebral artery dissection. Do not perform neck-extending positional tests or manual therapy, and arrange urgent medical assessment [r10,r9].",
    "Head-injury red flags after trauma (worsening headache, repeated vomiting, seizure, drowsiness, focal signs, neck pain, signs of skull fracture or CSF leak): manage on the concussion emergency pathway before any vestibular testing.",
    "Sudden hearing loss, haemotympanum or fluid from the ear after head trauma: possible temporal bone fracture or labyrinthine injury; refer for urgent ENT assessment.",
    "Positional vertigo that does not respond to repeated manoeuvres, or persists beyond 1 month: re-evaluate for unresolved BPPV, other peripheral vestibular disorders or central causes [r1].",
    "Patients who cannot tolerate neck positions because of cervical spine problems, or who have significant fall risk: modify or refer rather than force the manoeuvre [r6,r1].",
    "Serious adverse events, mostly vascular, have been reported after conservative neck procedures; stop and escalate for any sharp new neck pain, headache, nausea or neurological change during or within 48 hours after testing [r15]."
  ],

  management: {
    principles: "Diagnose the canal and side, rule out central causes and cervical vascular risk, then treat with canalith repositioning. The guideline gives a strong recommendation to treat posterior canal BPPV with a repositioning procedure and a strong recommendation against post-procedure postural restrictions [r1]. Observation with follow-up is an option for some patients, and vestibular rehabilitation is an option [r1]. Do not use routine imaging, vestibular testing or vestibular suppressants for typical BPPV [r1]. In people with concussion, treat BPPV as one of several causes of dizziness, and expect post-traumatic BPPV to need more manoeuvres, bilateral involvement and a higher chance of recurrence [r7,r4,r2]. Reassess within 1 month and educate on safety, recurrence and follow-up [r1].",
    medical: [
      {
        name: "Observation with follow-up",
        description: "A guideline option for patients with BPPV, in whom the problem may settle spontaneously. The median untreated episode lasted 2 weeks, and only 8% of affected people in a survey had received effective treatment, so reassessment is needed [r1,r11].",
        evidence: "limited",
        recommendation: "consider",
        refs: ["r1", "r11"]
      },
      {
        name: "Vestibular suppressant drugs (antihistamines, benzodiazepines)",
        description: "The guideline recommends against routinely treating BPPV with vestibular suppressants, because the problem is mechanical and repositioning treats the cause [r1].",
        evidence: "moderate",
        recommendation: "not-recommended",
        refs: ["r1"]
      },
      {
        name: "Routine imaging or vestibular testing for typical BPPV",
        description: "The guideline recommends against imaging or vestibular testing when criteria for BPPV are met and there are no atypical features [r1].",
        evidence: "moderate",
        recommendation: "not-recommended",
        refs: ["r1"]
      },
      {
        name: "ENT or neurology referral for atypical, central or refractory cases",
        description: "Refer when the nystagmus or history is atypical, central signs are present, there is hearing loss, or symptoms persist despite repeated manoeuvres [r1,r8].",
        evidence: "expert-opinion",
        recommendation: "recommended",
        refs: ["r1", "r8"]
      }
    ],
    physio: [
      {
        name: "Canalith repositioning (Epley manoeuvre) for posterior canal BPPV",
        description: "Move the patient through a sequence of head and body positions that uses gravity to return the crystals to the utricle. In a Cochrane review of 11 trials (745 patients), complete resolution was more common than with sham or control (OR 4.42, 95% CI 2.62–7.44; resolution rose from 21% to 56%), a positive Dix-Hallpike converted to negative more often (OR 9.62, 95% CI 6.0–15.42), and there were no serious adverse effects. Nausea during the manoeuvre occurred in 16.7%–32%, and recurrence was 36% [r6]. The guideline gives a strong recommendation to treat posterior canal BPPV with a repositioning procedure [r1].",
        evidence: "moderate",
        recommendation: "recommended",
        refs: ["r6", "r1"]
      },
      {
        name: "Alternative repositioning manoeuvres (Semont, Gans, Li)",
        description: "Epley was comparable to Semont, Gans and Li manoeuvres in a review of nine RCTs of low to very low certainty; Epley was better than Gans at 24 hours but not after 1 week [r13]. In the Cochrane review, Epley was superior to Brandt-Daroff exercises in one trial [r6].",
        evidence: "limited",
        recommendation: "consider",
        refs: ["r13", "r6"]
      },
      {
        name: "Horizontal canal manoeuvres after a supine roll test",
        description: "For horizontal canal BPPV, confirm the type with the supine roll test and use a canal-specific manoeuvre (for example the barbecue roll or Gufoni). The guideline recommends the roll test; evidence for specific horizontal-canal manoeuvres was not reviewed for this page [r1].",
        evidence: "expert-opinion",
        recommendation: "consider",
        refs: ["r1"]
      },
      {
        name: "Avoiding post-procedure postural restrictions",
        description: "The guideline makes a strong recommendation against post-procedure postural restrictions after canalith repositioning for posterior canal BPPV: the patient does not need to sleep upright or avoid head movement [r1].",
        evidence: "moderate",
        recommendation: "recommended",
        refs: ["r1"]
      },
      {
        name: "Vestibular rehabilitation",
        description: "A guideline option, self-administered or with a clinician, particularly for residual dizziness and balance after repositioning or when manoeuvres cannot be done [r1].",
        evidence: "limited",
        recommendation: "consider",
        refs: ["r1"]
      },
      {
        name: "Patient education, safety and follow-up",
        description: "Educate on the impact of BPPV on safety, the potential for recurrence and the importance of follow-up. Assess fall risk and reassess within 1 month [r1].",
        evidence: "moderate",
        recommendation: "recommended",
        refs: ["r1"]
      },
      {
        name: "Continuing to rely on rest or avoidance of provoking movements",
        description: "Avoiding positions does not treat the cause, which is mechanical. The guideline recommends repositioning as treatment and advises against post-procedure restrictions [r1].",
        evidence: "expert-opinion",
        recommendation: "not-recommended",
        refs: ["r1"]
      }
    ],
    education: [
      "BPPV is caused by tiny crystals in the wrong part of the inner ear. It is not dangerous in itself and it is treatable.",
      "A simple manoeuvre moves the crystals back. Many people improve after one or two treatments, but it can come back, so you should know what to do if it does.",
      "You do not need to keep your head still or sleep upright after the treatment.",
      "Move carefully until you are better. Take care on stairs, ladders and when driving, and be aware that you may feel unsteady.",
      "If you have a head injury, BPPV is only one possible cause of dizziness. Other causes can be treated too.",
      "Seek urgent help for severe headache, double vision, slurred speech, weakness, constant vertigo, neck pain with dizziness, or hearing loss."
    ]
  },

  rehab: {
    overview: "Treatment is criteria-based and short. Stage 1 diagnoses the canal and treats it with repositioning. Stage 2 reassesses and repeats the manoeuvre if the Dix-Hallpike remains positive. Stage 3 treats residual dizziness and balance. Stage 4 returns the person to normal activity, and, after head injury, to the concussion return pathway. Dosages are typical clinical practice; the manoeuvre itself is supported by the Cochrane review and the guideline [r6,r1]. Do not impose post-treatment postural restrictions [r1].",
    stages: [
      {
        name: "Diagnose and reposition",
        timeframe: "Visit 1 (day 0)",
        goals: ["Rule out central and vascular causes", "Identify the canal and side with Dix-Hallpike or the supine roll test", "Perform a canalith repositioning manoeuvre", "Educate the patient"],
        precautions: ["Screen for central signs and cervical vascular risk before positioning [r8,r9]", "Check neck range and tolerance; modify if the neck cannot tolerate extension [r6]", "Warn about nausea during the manoeuvre (16.7%–32%) [r6]", "Stop if neurological symptoms, severe headache or neck pain appear"],
        exercises: [
          { name: "Dix-Hallpike test on each side", dosage: "Hold each side for at least 30 seconds, observing the eyes", cues: "Head turned 45°, neck extended about 20°, affected ear down [r1]", figure: { pose: "lie-supine", view: "lateral", props: ["bench"] } },
          { name: "Epley manoeuvre for the affected side", dosage: "Hold each position until the vertigo and nystagmus settle plus about 30 seconds (clinical convention); repeat once or twice in the visit if still positive", cues: "Move through the sequence smoothly, staying in each position until vertigo stops", figure: { pose: "lie-side", view: "lateral", props: ["bench"] } },
          { name: "Seated rest and re-sit", dosage: "Sit upright slowly after the manoeuvre and rest for a few minutes", cues: "No postural restrictions are needed afterwards [r1]", figure: { pose: "sit", view: "lateral" } }
        ],
        progressionCriteria: ["Typical BPPV confirmed and central causes excluded", "Manoeuvre completed and tolerated", "Patient understands the plan and safety advice"]
      },
      {
        name: "Reassess and repeat",
        timeframe: "Days 1–7 (within 1 month)",
        goals: ["Document whether the Dix-Hallpike is still positive", "Repeat the manoeuvre if needed", "Check other canals and the other ear"],
        precautions: ["Post-traumatic BPPV often needs more manoeuvres and may be bilateral [r7,r2]", "Reassess within 1 month [r1]"],
        exercises: [
          { name: "Repeat Dix-Hallpike on both sides", dosage: "At each visit until negative", cues: "Check for residual nystagmus and new horizontal canal findings", figure: { pose: "lie-supine", view: "lateral", props: ["bench"] } },
          { name: "Repeat Epley or alternative manoeuvre", dosage: "One to two manoeuvres per visit until the test is negative", cues: "Consider the Semont or other manoeuvre if the Epley is unsuccessful [r13]", figure: { pose: "lie-side", view: "lateral", props: ["bench"] } },
          { name: "Supine roll test if Dix-Hallpike is negative but positional vertigo persists", dosage: "Once, each side", cues: "Look for horizontal nystagmus; treat horizontal canal BPPV with a specific manoeuvre [r1]" }
        ],
        progressionCriteria: ["Dix-Hallpike negative on both sides", "No provoked vertigo in bed rolling or looking up", "Residual dizziness only, if any"]
      },
      {
        name: "Residual dizziness and balance",
        timeframe: "Weeks 1–4",
        goals: ["Resolve the residual unsteadiness after repositioning", "Restore balance confidence", "Reduce fear of movement"],
        precautions: ["Keep symptoms mild and settling within minutes", "Take fall precautions for older or frail patients [r1]", "Stop if headache or neurological symptoms appear"],
        exercises: [
          { name: "Single-leg stance", dosage: "3 × 30 seconds each side, eyes open then closed", cues: "Stand near a wall", figure: { pose: "ex-single-leg-balance", view: "lateral" } },
          { name: "Walking with head turns", dosage: "5 minutes, once or twice a day", cues: "Smooth pace; turn the head gently", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Gaze stabilisation (vestibulo-ocular reflex) exercise", dosage: "Fix gaze on a target while turning the head, 3 × 30 seconds, daily", cues: "Mild dizziness settling in a minute is acceptable" },
          { name: "Habituation: slow repeated provoking movements", dosage: "5–10 repetitions, 2 times a day, only if still mildly provoking after repositioning", cues: "Part of vestibular rehabilitation, an option in the guideline [r1]" }
        ],
        progressionCriteria: ["No provoked vertigo on daily movements", "Balance tests normal or near normal", "Confident to return to usual activity"]
      },
      {
        name: "Return to activity and follow-up",
        timeframe: "Weeks 2–8",
        goals: ["Return to normal activity, work and driving", "Link to the concussion return-to-sport pathway if relevant", "Plan for recurrence"],
        precautions: ["If BPPV follows a concussion, return to sport follows the concussion pathway", "Avoid sudden head movements in contact or at height until clear", "Re-present early if vertigo recurs"],
        exercises: [
          { name: "Graded aerobic exercise below the symptom threshold", dosage: "20 minutes daily, increasing as tolerated (clinical convention for post-concussion exercise)", cues: "Stop if dizziness increases clearly", figure: { pose: "run-contact", view: "lateral" } },
          { name: "Neck mobility and posture work", dosage: "5–10 minutes, daily, if neck stiffness persists", cues: "Screen for vascular risk first [r9]", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["mat"] } },
          { name: "Recurrence plan and education", dosage: "Review at 1 month", cues: "Recurrence occurred in about 36% after treatment, so teach early recognition [r6]" }
        ],
        progressionCriteria: ["Dix-Hallpike negative at the 1-month review", "No provoked vertigo for at least 2 weeks", "Return to normal activity, work and sport"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No provoked vertigo with lying down, rolling in bed, looking up or bending, and a negative Dix-Hallpike on both sides [r1]",
      "Normal balance and gait, including with head turns, with no residual dizziness on exercise",
      "Concussion criteria met if BPPV followed a head injury: symptom-free at rest and on exertion with a completed staged return (clinical convention)",
      "Neck able to tolerate extension and rotation without dizziness or pain",
      "No central signs on neurological examination"
    ],
    tests: [
      "Dix-Hallpike and supine roll test on both sides [r1]",
      "Single-leg stance and gait with head turns",
      "Graded exercise test if concussion is also present [r16]",
      "Review at 1 month to document resolution [r1]"
    ]
  },
  prognosis: "BPPV usually responds to repositioning. In the Cochrane review, complete resolution of vertigo rose from 21% to 56% after an Epley manoeuvre, and a positive Dix-Hallpike converted to negative in far more treated patients [r6]. Recurrence is common (36% in the Cochrane review and 38% in a tertiary series, with overall resolution of 76%) [r6,r2]. Post-traumatic BPPV may need more manoeuvres (RR 3.27 in one meta-analysis, mean 2.0 versus 1.3 in another series) and may recur more often (RR 2.91), although a large single-centre series found similar outcomes after trauma [r7,r4,r2]. Untreated, the median episode lasted 2 weeks in the population survey [r11]. A review describes a prolonged, refractory course after traumatic brain injury and a need for multidisciplinary care when BPPV coexists with other vestibular problems [r3].",
  prevention: [
    "Prevent head injury in the first place by following concussion prevention measures (see the concussion page); post-traumatic BPPV followed head trauma in about 8% of BPPV cases [r2].",
    "Test for BPPV in every patient with dizziness after head injury, because it is treatable and can be missed [r12,r3].",
    "Treat promptly with canalith repositioning rather than waiting. Only 8% of affected people received effective treatment in a survey [r11].",
    "Teach patients to recognise recurrence and return early, and reassess within 1 month [r1].",
    "Assess falls risk and home safety in older or frail patients [r1]."
  ],
  clinicalPearls: [
    "Test for BPPV in every person with dizziness after head injury. In 179 patients after mild traumatic brain injury, 10.6% had positional vertigo and BPPV was confirmed in 9, but it is easily missed among other concussion symptoms [r12].",
    "Screen first. Rule out central causes (HINTS in continuous vertigo) and cervical vascular pathology before putting the neck into extension and rotation [r8,r9,r10].",
    "Do not sell the Dix-Hallpike as a precise test. Its estimated sensitivity of 79% and specificity of 75% come from one study of very weak methodology; it is the accepted reference standard, so combine it with the history and the typical nystagmus [r14,r1].",
    "Epley works, with resolution of 56% versus 21% and no post-treatment restrictions needed. Tell patients that recurrence of about 36% is common [r6,r1].",
    "Expect post-traumatic BPPV to be harder: more manoeuvres, more bilateral cases and possibly more recurrence, though the data conflict [r7,r2,r4].",
    "Do not give vestibular suppressants routinely, and do not order imaging for typical BPPV [r1]."
  ],
  related: ["concussion", "persisting-post-concussion-symptoms", "cervicogenic-dizziness", "cervical-arterial-dysfunction", "whiplash-associated-disorder"],

  safety: {
    beforeTreatment: [
      "Ask about sudden severe neck pain or headache, recent neck trauma and new neurological symptoms. If cervical artery dissection or posterior circulation stroke is possible, do no positional test or manoeuvre and arrange emergency assessment [r9,r10].",
      "If vertigo is continuous rather than brief and positional, do not treat as BPPV. A clinician trained in HINTS assesses for stroke, and early MRI can be falsely negative [r8].",
      "Screen the neck before Dix-Hallpike or Epley: instability (recent trauma not yet cleared, rheumatoid arthritis, Down syndrome), recent neck surgery or fracture, myelopathy, and vertebrobasilar or other arterial disease. Check comfortable extension and rotation in sitting (clinical convention; follow local policy).",
      "Check mobility, falls risk, nausea and any back, hip or cardiorespiratory limit on lying flat, and have help and a vomit bag ready (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "New diplopia, dysarthria, dysphagia, facial or limb numbness or weakness, incoordination or drop attack: stop, do not continue the manoeuvre and call an ambulance (clinical convention; follow local policy).",
      "New sharp neck pain or headache, altered sensation or unusual vomiting during or within 48 hours after testing: stop and arrange urgent medical assessment [r15].",
      "Fainting, reduced consciousness, seizure or chest pain: stop, give first aid and call emergency services (clinical convention; follow local policy).",
      "Vertical (especially downbeating) or direction-changing nystagmus, or nystagmus without the expected vertigo: stop and refer for medical assessment to exclude a central cause (clinical convention; follow local policy)."
    ],
    precautions: [
      "Do not force neck extension or rotation. If the neck or vertebrobasilar history limits it, use a side-lying test or Semont-type manoeuvre, which avoid neck extension (they still need some head rotation), or tilt the whole bed or trunk, or refer. Where dissection or instability is suspected, use none of these until medically cleared (clinical convention; follow local policy).",
      "Some people cannot tolerate the Epley positions because of cervical spine problems; modify or refer [r6].",
      "Guard the person on sitting up and standing after a manoeuvre, as brief unsteadiness can cause a fall (clinical convention; follow local policy)."
    ]
  },

  references: [
    { id: "r1", citation: "Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical practice guideline: benign paroxysmal positional vertigo (update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47.", pmid: "28248609", doi: "10.1177/0194599816689667", type: "clinical-practice-guideline", year: 2017 },
    { id: "r2", citation: "Luryi AL, LaRouere M, Babu S, et al. Traumatic versus idiopathic benign positional vertigo: analysis of disease, treatment, and outcome characteristics. Otolaryngol Head Neck Surg. 2019;160(1):131-6.", pmid: "30324864", doi: "10.1177/0194599818797892", type: "cohort", year: 2019 },
    { id: "r3", citation: "Castillo-Bustamante M, Ramos BF, Whitney S, et al. Exploring the link between traumatic brain injury and benign paroxysmal positional vertigo. Cureus. 2025;17(4):e81847.", pmid: "40206494", doi: "10.7759/cureus.81847", type: "narrative-review", year: 2025 },
    { id: "r4", citation: "Kim M, Jeon EK, Seo YJ, et al. A retrospective comparison of clinical characteristics of post-traumatic and idiopathic benign paroxysmal positional vertigo. Ear Hear. 2025;46(5):1379-84.", pmid: "40302023", doi: "10.1097/AUD.0000000000001675", type: "cohort", year: 2025 },
    { id: "r5", citation: "von Brevern M, Bertholon P, Brandt T, et al. Benign paroxysmal positional vertigo: diagnostic criteria. Consensus document of the Committee for the Classification of Vestibular Disorders of the Bárány Society. Acta Otorrinolaringol Esp (Engl Ed). 2017;68(6):349-60.", pmid: "29056234", doi: "10.1016/j.otorri.2017.02.007", type: "consensus-statement", year: 2017 },
    { id: "r6", citation: "Hilton MP, Pinder DK. The Epley (canalith repositioning) manoeuvre for benign paroxysmal positional vertigo. Cochrane Database Syst Rev. 2014;(12):CD003162.", pmid: "25485940", doi: "10.1002/14651858.CD003162.pub3", type: "systematic-review", year: 2014 },
    { id: "r7", citation: "Chen G, Li Y, Si J, et al. Treatment and recurrence of traumatic versus idiopathic benign paroxysmal positional vertigo: a meta-analysis. Acta Otolaryngol. 2019;139(9):727-33.", pmid: "31268396", doi: "10.1080/00016489.2019.1632484", type: "meta-analysis", year: 2019 },
    { id: "r8", citation: "Kattah JC, Talkad AV, Wang DZ, et al. HINTS to diagnose stroke in the acute vestibular syndrome: three-step bedside oculomotor examination more sensitive than early MRI diffusion-weighted imaging. Stroke. 2009;40(11):3504-10.", pmid: "19762709", doi: "10.1161/STROKEAHA.109.551234", type: "diagnostic-accuracy", year: 2009 },
    { id: "r9", citation: "Rushton A, Carlesso LC, Flynn T, et al. International framework for examination of the cervical region for potential of vascular pathologies of the neck prior to musculoskeletal intervention: International IFOMPT Cervical Framework. J Orthop Sports Phys Ther. 2023;53(1):7-22.", pmid: "36099171", doi: "10.2519/jospt.2022.11147", type: "consensus-statement", year: 2023 },
    { id: "r10", citation: "Seemungal BM, Agrawal Y, Bisdorff A, et al. The Bárány Society position on 'cervical dizziness'. J Vestib Res. 2022;32(6):487-99.", pmid: "36404562", doi: "10.3233/VES-220202", type: "consensus-statement", year: 2022 },
    { id: "r11", citation: "von Brevern M, Radtke A, Lezius F, et al. Epidemiology of benign paroxysmal positional vertigo: a population based study. J Neurol Neurosurg Psychiatry. 2007;78(7):710-5.", pmid: "17135456", doi: "10.1136/jnnp.2006.100420", type: "cross-sectional", year: 2007 },
    { id: "r12", citation: "Józefowicz-Korczyńska M, Pajor A, Skóra W. Benign paroxysmal positional vertigo in patients after mild traumatic brain injury. Adv Clin Exp Med. 2018;27(10):1355-9.", pmid: "30058780", doi: "10.17219/acem/69708", type: "cohort", year: 2018 },
    { id: "r13", citation: "Valsted SS, Larsen AT, Callesen HE, et al. A comparison of the efficacy of four repositioning maneuvers in the treatment of posterior benign paroxysmal positional vertigo. Am J Audiol. 2024;33(3):1008-22.", pmid: "38900988", doi: "10.1044/2024_AJA-23-00177", type: "systematic-review", year: 2024 },
    { id: "r14", citation: "Halker RB, Barrs DM, Wellik KE, et al. Establishing a diagnosis of benign paroxysmal positional vertigo through the Dix-Hallpike and side-lying maneuvers: a critically appraised topic. Neurologist. 2008;14(3):201-4.", pmid: "18469678", doi: "10.1097/NRL.0b013e31816f2820", type: "diagnostic-accuracy", year: 2008 },
    { id: "r15", citation: "Leung B, Treleaven J, Dinsdale A, et al. Serious adverse events associated with conservative physical procedures directed towards the cervical spine: a systematic review. J Bodyw Mov Ther. 2024;41:56-77.", pmid: "39663097", doi: "10.1016/j.jbmt.2024.10.018", type: "systematic-review", year: 2024 },
    { id: "r16", citation: "Leddy JJ, Hinds AL, Miecznikowski J, et al. Safety and prognostic utility of provocative exercise testing in acutely concussed adolescents: a randomized trial. Clin J Sport Med. 2018;28(1):13-20.", pmid: "29257777", doi: "10.1097/JSM.0000000000000431", type: "rct", year: 2018 }
  ],

  animation: {
    title: "How post-traumatic BPPV happens and is treated",
    phases: [
      {
        type: "moi", label: "Provocation", duration: 7, view: "lateral", environment: "plain",
        actors: [{ id: "patient", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "long-sit", root: { x: 0, lift: 48 } },
          { t: 1.5, pose: "long-sit", root: { x: 0, lift: 48 } },
          { t: 3.0, pose: "lie-supine", joints: { neck: -20 }, root: { x: 0, lift: 53 }, ease: "inOut" },
          { t: 4.6, pose: "lie-supine", joints: { neck: -20 }, root: { x: 0, lift: 53 } },
          { t: 6.0, pose: "long-sit", root: { x: 0, lift: 48 }, ease: "inOut" }
        ],
        props: [{ id: "plinth", type: "bench", h: 56, keyframes: [{ t: 0, x: 8, y: 0 }] }],
        forces: [
          { t: [3.0, 4.6], at: "head", dir: "down", label: "Head tipped back", size: "m" }
        ],
        highlights: [{ t: [3.0, 7], at: "head" }],
        captions: [
          { t: 0, text: "Since a head knock, a patient has brief spinning vertigo when lying down." },
          { t: 1.5, text: "In the Dix-Hallpike test, the clinician lies the patient back with the head turned and tipped." },
          { t: 3.2, text: "The head position moves loose crystals in an inner ear canal, and vertigo and nystagmus begin." },
          { t: 5.0, text: "The vertigo lasts less than a minute. It stops as the crystals settle." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "head",
        captions: [{ t: 0, text: "Zooming into the right inner ear." }]
      },
      {
        type: "closeup", label: "Inside the ear", duration: 10, scene: "inner-ear",
        actions: [
          { t: 0, do: "highlight", target: "posteriorCanal" },
          { t: 0.2, do: "label", target: "posteriorCanal", text: "Posterior canal" },
          { t: 0.8, do: "label", target: "otoconia", at: "utricleMacula", text: "Otoconia on the utricle" },
          { t: 1.6, do: "arrow", at: "utricleMacula", dir: "down", size: "m" },
          { t: 2.0, do: "scatter", target: "otoconia", to: "posteriorCanalLongArm" },
          { t: 4.0, do: "label", target: "otoconia", at: "posteriorCanalLongArm", text: "Crystals in the canal" },
          { t: 4.4, do: "arrow", at: "posteriorCanalLongArm", dir: "down", label: "Head moves: crystals fall", size: "m" },
          { t: 4.6, do: "scatter", target: "otoconia", to: "posteriorCanalAmpulla" },
          { t: 5.6, do: "irritate", target: "vestibularNerve" },
          { t: 5.8, do: "label", target: "vestibularNerve", text: "False rotation signal: vertigo" },
          { t: 7.0, do: "arrow", at: "commonCrus", dir: "up", label: "Epley: crystals return", size: "m" },
          { t: 7.2, do: "scatter", target: "otoconia", to: "utricleMacula", dur: 1.6 },
          { t: 8.8, do: "label", target: "otoconia", at: "utricleMacula", text: "Back in the utricle" },
          { t: 9.0, do: "reset", target: "vestibularNerve" }
        ],
        captions: [
          { t: 0, text: "The inner ear has three canals. The posterior canal is the one most often affected." },
          { t: 0.8, text: "Tiny crystals (otoconia) normally sit on the utricle." },
          { t: 2.0, text: "After head trauma, some crystals come loose and drift into the posterior canal." },
          { t: 4.4, text: "When the head tips back, they fall through the canal and drag the fluid, which deflects the cupula." },
          { t: 5.8, text: "The brain gets a false signal of rotation, so the room seems to spin." },
          { t: 7.2, text: "The Epley manoeuvre uses gravity to move the crystals back into the utricle." }
        ]
      },
      {
        type: "micro", label: "Crystals in motion", duration: 9, tissue: "vestibular",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "dislodged" }, { t: 2.8, stage: "canal-migration" },
          { t: 4.4, stage: "head-movement" }, { t: 5.8, stage: "endolymph-drag" }, { t: 7.2, stage: "repositioned" }
        ],
        timeLabels: [{ t: 1.2, text: "At the injury" }, { t: 2.8, text: "Hours to days" }, { t: 4.4, text: "Each movement" }, { t: 5.8, text: "Under a minute" }, { t: 7.2, text: "After the manoeuvre" }],
        captions: [
          { t: 0, text: "Healthy: otoconia sit on the macula and the canal fluid is still." },
          { t: 1.2, text: "Trauma loosens some otoconia from the macula." },
          { t: 2.8, text: "They migrate into the posterior canal and settle in the long arm." },
          { t: 4.4, text: "A head movement sends them sliding through the canal." },
          { t: 5.8, text: "They drag the fluid and deflect the cupula, causing vertigo and nystagmus." },
          { t: 7.2, text: "Repositioning returns the crystals to the utricle, and the vertigo stops." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP5" }
};
