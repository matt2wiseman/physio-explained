export default {
  id: "end-of-life-care",
  name: "Palliative and end-of-life care",
  shortName: "Palliative care",
  aka: ["palliative care", "end of life care", "terminal care", "hospice care", "dying", "supportive care", "palliative rehabilitation"],
  region: "medical",
  tissues: ["multiple"],
  onset: "gradual",
  mechanismType: ["neoplastic", "degenerative", "neurodegenerative"],
  populations: ["adults and children with serious illness", "people with advanced cancer", "people with advanced heart, lung, liver, kidney or neurological disease", "frail older adults", "families and carers"],
  sports: [],
  urgency: "routine",
  summary: "Care for serious illness that aims for comfort and quality of life. Physiotherapy helps with breathlessness, safe movement, positioning and carer support, following the person's goals.",
  keyFacts: [
    { label: "Purpose", value: "Active holistic care for serious health-related suffering, especially near the end of life, to improve quality of life for patients, families and carers [r1]" },
    { label: "Timing", value: "Can start early, alongside disease treatment [r2]" },
    { label: "Key measure", value: "Australia-modified Karnofsky Performance Status (AKPS) tracks function across settings [r3]" },
    { label: "Breathlessness", value: "Non-drug measures first (convention); oxygen relieved it no more than room air by nasal cannula when PaO₂ was above 7.3 kPa [r4]" }
  ],
  overview: "Palliative care is the active holistic care of people of all ages with serious health-related suffering from severe illness, especially near the end of life; it aims to improve quality of life for patients, families and caregivers [r1]. It is not only for the last days.\n\n**End-of-life care** covers the last months, weeks and days, when priorities often shift from function to comfort, dignity and time with people who matter.\n\nPhysiotherapy is part of the team: it supports what the person wants to do, eases breathlessness and discomfort, prevents harm from immobility and teaches carers safe handling. Burdensome treatment should be stopped when it no longer serves the person's goals.",
  epidemiology: {
    text: "Palliative care is relevant across cancer and non-cancer conditions and all ages [r1]. A randomised trial of early palliative care enrolled people with advanced lung cancer [r2], and a breathlessness support service included people with lung disease as well as cancer [r5].",
    riskFactors: {
      intrinsic: ["Advanced cancer or organ failure", "Progressive neurological disease and frailty"],
      extrinsic: ["Late referral and unclear goals", "Little carer support or equipment at home"]
    }
  },
  mechanism: {
    summary: "Serious illness causes progressive loss of function through disease burden, muscle wasting, breathlessness, pain and fatigue. The pace differs: steady decline, fluctuating crises or slow frailty.",
    sequence: [
      "A serious illness progresses despite treatment, or treatment is no longer wanted.",
      "Energy, muscle and breathing reserve fall.",
      "Everyday tasks need rest, aids or help.",
      "More time is spent in a chair or bed.",
      "In the last days, the person sleeps more, eats and drinks little, and breathing changes."
    ],
    variants: [
      { name: "Advanced cancer", description: "Often stable for a while, then a more rapid fall in function." },
      { name: "Organ failure", description: "Repeated flare-ups with partial recovery." },
      { name: "Dementia or frailty", description: "Slow, long decline." }
    ]
  },
  anatomy: {
    text: "No single organ is the focus. The lungs and breathing muscles, limb muscles, skin and the nervous system's experience of pain and breathlessness matter most to physiotherapy.",
    structures: [
      { name: "Lungs and breathing muscles", role: "Ventilation and cough" },
      { name: "Limb and trunk muscles", role: "Transfers, walking, self-care" },
      { name: "Skin over bony points", role: "Protects against pressure" },
      { name: "Bones", role: "May be weakened by metastases or osteoporosis" },
      { name: "Spinal cord", role: "At risk of compression from spinal metastases" }
    ]
  },
  pathophysiology: {
    tissueDamage: "Cancer cachexia, inflammation, reduced intake and inactivity waste muscle. Breathlessness is shaped by lung and heart disease, deconditioning, anxiety and fear, so it can be distressing even with near-normal oxygen levels.\n\nIn the last days, airway secretions that the person can no longer clear may cause noisy breathing (death rattle), reported in 23–92% of dying people [r6].",
    structures: [
      { name: "Muscle", effect: "Loss of mass and strength" },
      { name: "Airways", effect: "Weak cough and retained secretions" },
      { name: "Skin", effect: "Pressure injury from immobility and poor nutrition" },
      { name: "Bone", effect: "Pathological fracture risk" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Weakness, falls, loss of transfers" },
      { name: "Respiratory and bulbar muscles", effect: "Weak cough, swallowing difficulty" }
    ],
    cellular: [
      { phase: "Catabolism", timing: "Months", description: "Inflammation and poor intake break down muscle protein." },
      { phase: "Organ decline", timing: "Weeks", description: "Reserve falls and symptoms intensify." },
      { phase: "Dying", timing: "Days", description: "Consciousness, circulation and breathing change." }
    ],
    systems: [
      { system: "Respiratory and cardiovascular", effect: "Breathlessness, cool peripheries, irregular breathing late on" },
      { system: "Nervous", effect: "Pain, fatigue, delirium, drowsiness" },
      { system: "Musculoskeletal and skin", effect: "Weakness, contracture, pressure injury" },
      { system: "Psychological, social and spiritual", effect: "Fear, grief, loss of role, carer strain" }
    ]
  },
  grading: {
    system: "Australia-modified Karnofsky Performance Status (AKPS)",
    grades: [
      { grade: "100–70", description: "Normal activity down to caring for self but unable to carry on normal activity or work" },
      { grade: "60–40", description: "Needs occasional to considerable help; in bed more than half the time at 40" },
      { grade: "30–10", description: "Almost or totally bedfast, down to barely rousable", prognosis: "AKPS was most predictive of survival at the lower range [r3]" }
    ]
  },
  timeframes: {
    noDays: true,
    summary: "No healing timeline, and nothing here predicts how long anyone will live. The phases can come in any order, last days to years, or be skipped.",
    healing: [
      { phase: "Stable or living well", startDay: 0, endDay: 365, description: "Goals focused on function and participation." },
      { phase: "Changing", startDay: 0, endDay: 365, description: "Falls in function; review aids and care." },
      { phase: "Deteriorating", startDay: 0, endDay: 365, description: "Comfort and safety increasingly matter." },
      { phase: "Dying", startDay: 0, endDay: 365, description: "Comfort, positioning, family support." }
    ],
    milestones: [
      { label: "Goals of care discussed", day: 0 },
      { label: "Equipment and carer training", day: 14, note: "Clinical convention" },
      { label: "Re-check goals after any change", day: 30, note: "Clinical convention" }
    ],
    returnToSport: "Recovery is not the aim. Goals may be a walk in the garden, getting to a celebration, or staying at home; revise them often."
  },
  clinicalPresentation: {
    symptoms: ["Breathlessness", "Fatigue and weakness", "Pain", "Poor appetite, nausea, constipation", "Anxiety, low mood, poor sleep"],
    signs: ["Weight and muscle loss", "Reduced mobility and falls", "Delirium", "Noisy or irregular breathing near death", "Oedema and pressure areas"]
  },
  assessment: {
    subjective: [
      "What matters most to you now? What do you want to be able to do?",
      "What does the person understand, and who should be involved? Advance care plan, any advance care directive (names and law differ between states), substitute decision-maker and resuscitation decisions",
      "Culture, language, spirituality: who speaks for the family, what matters about place of care and dying, and whether an interpreter or an Aboriginal or Torres Strait Islander health worker or liaison officer is wanted [r11]",
      "Symptom burden: pain, breathlessness, fatigue, sleep, mood",
      "Falls, transfers, equipment, home layout and who helps"
    ],
    observation: ["Breathing pattern and effort, position of ease", "Transfers and walking if appropriate", "Skin and pressure areas", "Signs of distress, delirium and carer strain"],
    palpation: ["Gentle touch with consent; check calf swelling and tenderness", "Avoid pressure over known bone metastases"],
    rangeOfMotion: ["Comfortable range needed for care (hips, shoulders)", "Early contracture in immobile limbs"],
    strength: ["Functional: rolling, sit-to-stand, standing tolerance", "Skip maximal testing"],
    neuro: ["New weakness, numbness, sensory level or bladder change (cord compression)", "Swallowing and cough"],
    functional: ["AKPS [r3]", "Transfer assessment with and without aids", "Short walk if it matches goals"],
    specialTests: [
      { name: "AKPS rating", purpose: "Describe function and track change", procedure: "Rate on the 0–100 scale in steps of 10 from observed function and care needs.", positive: "A falling score signals changing needs.", refs: ["r3"] },
      { name: "Breathlessness numerical rating", purpose: "Track symptom and response", procedure: "Ask for 0–10 rating at rest and after activity; ask what helps.", positive: "Higher or rising scores need review.", refs: [] }
    ],
    clinicalRules: [{ name: "Spinal cord compression warning", description: "New or worsening back or neck pain, new weakness, numbness or bladder or bowel change in cancer is an emergency: do not wait for all of them. Lie the person flat, do not walk them, and get a doctor at once; comfort-focused goals still need this discussion, because treatment can protect function and ease pain (clinical convention; follow local policy)." }],
    outcomeMeasures: [
      { name: "AKPS", use: "Function [r3]" },
      { name: "Symptom numerical ratings", use: "Pain, breathlessness, fatigue" },
      { name: "Chronic Respiratory Disease Questionnaire mastery", use: "Sense of control over breathlessness [r5]" }
    ],
    imaging: [
      { modality: "MRI spine", indication: "Suspected cord compression, if consistent with goals", findings: "Metastasis, compression" },
      { modality: "Radiograph or CT", indication: "Suspected fracture or bone metastasis before loading", findings: "Lytic lesion or fracture" },
      { modality: "Tests in general", indication: "Only if the result would change care", findings: "Avoid burdensome testing near death" }
    ]
  },
  differentials: [
    { name: "Reversible deterioration", distinguishing: "Infection, dehydration, high calcium, medicines or low sugar may be treatable; check with the team and goals." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Fluid overload as a cause of breathlessness." },
    { name: "Cancer-related fatigue", id: "cancer-related-fatigue", distinguishing: "Fatigue may respond to adapted activity." },
    { name: "Chronic kidney disease", id: "chronic-kidney-disease", distinguishing: "Uraemia causing drowsiness, nausea, itch." },
    { name: "Cirrhosis", id: "cirrhosis-chronic-liver-disease", distinguishing: "Encephalopathy and ascites." }
  ],
  redFlags: [
    "Suspected spinal cord compression: emergency the same hour. Back or neck pain (often worse lying down, coughing or at night) may come before weakness. Stop, lie flat with spinal precautions and escalate; treatment choices follow the person's goals (clinical convention).",
    "New bone pain, especially on weight-bearing, sudden pain or deformity: possible pathological fracture. Do not weight-bear or move the limb further; get medical review (clinical convention).",
    "Restlessness or agitation near death (terminal agitation): call the nurse or doctor to look for pain, a full bladder, constipation, breathlessness, delirium or medicine effects. Keep the room calm, stop therapy, and never restrain (clinical convention).",
    "Sudden severe breathlessness, chest pain, major bleeding or seizure: call the team or emergency services according to the advance care plan.",
    "New delirium or marked drowsiness after medicine changes: urgent review for reversible causes, including opioid toxicity.",
    "Very slow breathing, pinpoint pupils or hard to rouse on opioids: urgent medical help (follow local opioid emergency policy). In the last days, changed breathing and drowsiness are often part of dying; a nurse or doctor makes that judgement.",
    "Carer unable to cope or unsafe handling: escalate for support."
  ],
  management: {
    principles: "Start from the person's goals and use plain, respectful language: ask before assuming, say 'dying' gently when the person is ready, and involve families with consent. Check capacity and consent each time; if the person cannot decide, follow their advance care directive and substitute decision-maker (local law applies). Offer culturally safe care: Indigenous peoples, including Aboriginal and Torres Strait Islander people, often want to be cared for at or close to home, with family involved and cultural practices respected, but ask and do not assume [r11]. Children need specialist paediatric palliative care. Weigh each intervention's benefit against its burden and stop what no longer helps. Early palliative care can sit alongside disease treatment [r2]. This work is hard: use debriefing, supervision and staff support.",
    medical: [
      { name: "Early integrated palliative care", description: "In 151 people with metastatic lung cancer it improved quality of life (FACT-L 98.0 vs 91.5) and was associated with longer median survival (11.6 vs 8.9 months) [r2].", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Opioids for refractory breathlessness", description: "A review found low-quality evidence of some benefit orally or parenterally and none for nebulised; nausea, constipation and drowsiness are more common [r7]. A later Australian trial in COPD found regular low-dose extended-release morphine did not reduce worst breathlessness at 1 week [r12]. Prescriber decision only, with monitoring for sedation, falls and breathing depression.", evidence: "conflicting", recommendation: "consider", refs: ["r7", "r12"] },
      { name: "Palliative oxygen for people who are not significantly hypoxaemic", description: "No added benefit over room air by nasal cannula in 239 people with PaO₂ above 7.3 kPa; assess each person and prefer less burdensome options [r4]. Oxygen for significant hypoxaemia is prescribed by medical staff.", evidence: "moderate", recommendation: "not-recommended", refs: ["r4"] },
      { name: "Antimuscarinic medicines for death rattle", description: "A trial of prophylactic hyoscine butylbromide reduced rattle (13% vs 27%) [r8]; an earlier review found no intervention better than placebo for treating established rattle [r6].", evidence: "conflicting", recommendation: "consider", refs: ["r6", "r8"] }
    ],
    physio: [
      { name: "Breathlessness support with multidisciplinary input", description: "A short-term service combining palliative care, respiratory medicine, physiotherapy and occupational therapy improved breathlessness mastery in 105 people [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Handheld fan", description: "Hold towards the face. In pooled feasibility data 35 of 41 people said it helped [r9]; simple and low burden.", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Positions of ease, breathing control and pacing", description: "Forward lean, supported sitting, breathing out longer, planning and energy conservation.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Gentle individualised exercise", description: "A meta-analysis in advanced cancer (15 trials, 1208 people) found small improvements in quality of life, fatigue and physical function [r10]. Not for people in the last days.", evidence: "moderate", recommendation: "consider", refs: ["r10"] },
      { name: "Mobility aids, equipment, transfers and carer training", description: "Frame, wheelchair, hoist, pressure-relieving mattress; practise safe handling.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Positioning and secretion care near death", description: "Turn to a side-lying, head-raised position; avoid deep suctioning, which is uncomfortable. Stop chest techniques that cause distress.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Routine intensive chest physiotherapy, or exercise targets that ignore wishes", description: "Burden without benefit near the end of life.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "You decide what matters; plans can change.",
      "Tell us about your culture, beliefs and who you want involved, including where you would like to be cared for.",
      "Breathlessness is frightening but can often be eased: fan, position, slow out-breath.",
      "Rest is not failure.",
      "Carers: ask to be shown how to move and help safely, and ask for breaks. Support for grief is available before and after a death.",
      "Noisy breathing near death is often more distressing to listeners than to the person; ask us to explain."
    ]
  },
  rehab: {
    overview: "The stages follow the person's situation, not a ladder of progress; people may move in either direction. Dosages are clinical conventions; anything burdensome stops.",
    stages: [
      {
        name: "Living well",
        timeframe: "While stable",
        goals: ["Keep chosen activities", "Manage breathlessness and fatigue"],
        precautions: ["Screen bone metastases, platelets and cardiac risk before loading"],
        exercises: [
          { name: "Walking", dosage: "Comfortable bouts, talk test, most days", figure: { pose: "walk-heel-strike" } },
          { name: "Sit-to-stand", dosage: "1–3 × 5–10", figure: { pose: "ex-sit-to-stand" } },
          { name: "Pursed-lip breathing", dosage: "A few breaths during and after effort", figure: { pose: "ex-pursed-lip" } }
        ],
        progressionCriteria: ["Person's goals met or changed", "Function change prompts reassessment"]
      },
      {
        name: "Changing needs",
        timeframe: "As function falls",
        goals: ["Safe transfers", "Aids in place", "Carers confident"],
        precautions: ["Supervise if falls risk", "Stop with new bone pain"],
        exercises: [
          { name: "Frame walking", dosage: "Short, for chosen destinations", figure: { pose: "frame-walk-r" } },
          { name: "Seated marching", dosage: "5–10 reps if wished", figure: { pose: "ex-march" } },
          { name: "Seated breathing", dosage: "As needed", figure: { pose: "ex-deep-breathing" } }
        ],
        progressionCriteria: ["Carers can assist safely", "Symptoms acceptable with activity"]
      },
      {
        name: "Comfort in bed",
        timeframe: "Deteriorating",
        goals: ["Comfort, skin care, position of ease"],
        precautions: ["Handle gently; use slide sheets", "No forced movement"],
        exercises: [
          { name: "Assisted rolling and repositioning", dosage: "According to skin and comfort plan", figure: { pose: "ex-bed-roll" } },
          { name: "Ankle pumps", dosage: "Only if comfortable and helpful", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Supported upright rest", dosage: "As comfort allows", figure: { pose: "bed-semi" } }
        ],
        progressionCriteria: ["Comfort maintained", "Family understands changes"]
      },
      {
        name: "Last days",
        timeframe: "Dying phase",
        goals: ["Dignity and comfort", "Support the family"],
        precautions: ["Stop assessments and treatments that add burden"],
        exercises: [
          { name: "Side-lying, head raised", dosage: "Change gently when needed", figure: { pose: "bed-side" } },
          { name: "Position of ease for breathing", dosage: "As preferred", figure: { pose: "bed-semi" } },
          { name: "Heel relief and limb support", dosage: "Pillows as needed", figure: { pose: "bed-supine" } }
        ],
        progressionCriteria: ["Comfort reviewed regularly", "Family offered bereavement information"]
      }
    ]
  },
  returnToSport: {
    criteria: ["Participation goals set by the person, such as visiting family or getting outdoors", "Driving: follow local licensing rules; sedating medicines and weakness may preclude it"],
    tests: []
  },
  prognosis: "Depends on the illness. Function measures such as AKPS relate to survival, especially at low scores, but cannot predict an individual's time [r3]. Speak about uncertainty honestly.",
  prevention: ["Early palliative referral to prevent avoidable crises [r2]", "Pressure injury and falls prevention", "Advance care planning while the person can take part"],
  clinicalPearls: [
    "Ask about goals before examining.",
    "Ask about culture and family roles early; involve Aboriginal and Torres Strait Islander health workers or liaison officers when the person wishes [r11].",
    "Fan and position first; check oxygen saturation in context.",
    "A short visit at the right time beats a full session.",
    "Watch the carer: exhaustion predicts crisis.",
    "Stopping a treatment is a clinical decision; explain it, and keep visiting."
  ],
  related: ["cancer-related-fatigue", "heart-failure", "cirrhosis-chronic-liver-disease", "chronic-kidney-disease"],
  safety: {
    beforeTreatment: [
      "Check goals of care, advance care plan or directive, resuscitation status, substitute decision-maker and consent, including what the person wants today. A decision against CPR does not by itself stop other care.",
      "Check pain and breathlessness relief timing, sedation and delirium, especially after opioid changes (clinical convention; follow local policy).",
      "Ask about bone metastases, fracture, spinal instability, DVT, platelets and anticoagulants before loading or manual techniques.",
      "Check lines, drains, syringe drivers, pressure areas and infection precautions."
    ],
    stopCriteria: [
      "New severe pain, sudden weakness or numbness, or a suspected fracture: stop and escalate (clinical convention; follow local policy).",
      "Rising distress, breathlessness not settling with rest and position, or chest pain: stop and call the nurse or doctor (clinical convention).",
      "Excessive sleepiness, slow breathing or confusion on opioids: stop and get urgent medical review (clinical convention; follow local policy).",
      "The person says stop, or appears to find it burdensome."
    ],
    precautions: [
      "No vigorous percussion, loading or stretching over bone metastases; respect low platelets and bleeding risk (clinical convention).",
      "Suctioning is uncomfortable; only if clinically needed and agreed.",
      "Opioids cause drowsiness [r7]; supervise mobility for falls. Naloxone reversal in palliative care is prescriber-led and titrated (clinical convention; follow local policy).",
      "Do not give false reassurance; use honest, gentle language."
    ]
  },
  references: [
    { id: "r1", citation: "Radbruch L, De Lima L, Knaul F, et al. Redefining Palliative Care-A New Consensus-Based Definition. J Pain Symptom Manage. 2020;60(4):754-764.", pmid: "32387576", doi: "10.1016/j.jpainsymman.2020.04.027", type: "consensus-statement", year: 2020 },
    { id: "r2", citation: "Temel JS, Greer JA, Muzikansky A, et al. Early palliative care for patients with metastatic non-small-cell lung cancer. N Engl J Med. 2010;363(8):733-42.", pmid: "20818875", doi: "10.1056/NEJMoa1000678", type: "rct", year: 2010 },
    { id: "r3", citation: "Abernethy AP, Shelby-James T, Fazekas BS, et al. The Australia-modified Karnofsky Performance Status (AKPS) scale: a revised scale for contemporary palliative care clinical practice [ISRCTN81117481]. BMC Palliat Care. 2005;4:7.", pmid: "16283937", doi: "10.1186/1472-684X-4-7", type: "cohort", year: 2005 },
    { id: "r4", citation: "Abernethy AP, McDonald CF, Frith PA, et al. Effect of palliative oxygen versus room air in relief of breathlessness in patients with refractory dyspnoea: a double-blind, randomised controlled trial. Lancet. 2010;376(9743):784-93.", pmid: "20816546", doi: "10.1016/S0140-6736(10)61115-4", type: "rct", year: 2010 },
    { id: "r5", citation: "Higginson IJ, Bausewein C, Reilly CC, et al. An integrated palliative and respiratory care service for patients with advanced disease and refractory breathlessness: a randomised controlled trial. Lancet Respir Med. 2014;2(12):979-87.", pmid: "25465642", doi: "10.1016/S2213-2600(14)70226-7", type: "rct", year: 2014 },
    { id: "r6", citation: "Wee B, Hillier R. Interventions for noisy breathing in patients near to death. Cochrane Database Syst Rev. 2008;2008(1):CD005177.", pmid: "18254072", doi: "10.1002/14651858.CD005177.pub2", type: "systematic-review", year: 2008 },
    { id: "r7", citation: "Barnes H, McDonald J, Smallwood N, et al. Opioids for the palliation of refractory breathlessness in adults with advanced disease and terminal illness. Cochrane Database Syst Rev. 2016;3(3):CD011008.", pmid: "27030166", doi: "10.1002/14651858.CD011008.pub2", type: "systematic-review", year: 2016 },
    { id: "r8", citation: "van Esch HJ, van Zuylen L, Geijteman ECT, et al. Effect of Prophylactic Subcutaneous Scopolamine Butylbromide on Death Rattle in Patients at the End of Life: The SILENCE Randomized Clinical Trial. JAMA. 2021;326(13):1268-1276.", pmid: "34609452", doi: "10.1001/jama.2021.14785", type: "rct", year: 2021 },
    { id: "r9", citation: "Barnes-Harris M, Allgar V, Booth S, et al. Battery operated fan and chronic breathlessness: does it help? BMJ Support Palliat Care. 2019;9(4):478-481.", pmid: "31068332", doi: "10.1136/bmjspcare-2018-001749", type: "other", year: 2019 },
    { id: "r10", citation: "Chen YJ, Li XX, Ma HK, et al. Exercise Training for Improving Patient-Reported Outcomes in Patients With Advanced-Stage Cancer: A Systematic Review and Meta-Analysis. J Pain Symptom Manage. 2020;59(3):734-749.e10.", pmid: "31546002", doi: "10.1016/j.jpainsymman.2019.09.010", type: "meta-analysis", year: 2020 },
    { id: "r11", citation: "Shahid S, Taylor EV, Cheetham S, et al. Key features of palliative care service delivery to Indigenous peoples in Australia, New Zealand, Canada and the United States: a comprehensive review. BMC Palliat Care. 2018;17(1):72.", pmid: "29739457", doi: "10.1186/s12904-018-0325-1", type: "narrative-review", year: 2018 },
    { id: "r12", citation: "Ekström M, Ferreira D, Chang S, et al. Effect of Regular, Low-Dose, Extended-release Morphine on Chronic Breathlessness in Chronic Obstructive Pulmonary Disease: The BEAMS Randomized Clinical Trial. JAMA. 2022;328(20):2022-2032.", pmid: "36413230", doi: "10.1001/jama.2022.20206", type: "rct", year: 2022 }
  ],
  animation: {
    title: "Easing breathlessness at home",
    phases: [
      {
        type: "moi", label: "Short of breath", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "frame-walk-r", root: { x: -20 } },
          { t: 1.6, pose: "frame-walk-l", root: { x: 0 } },
          { t: 3.2, pose: "tripod-stand", root: { x: 0 } },
          { t: 5, pose: "bed-edge" },
          { t: 7, pose: "bed-semi" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "frame", type: "walking-frame" }],
        highlights: [{ t: [2.5, 7], at: "chest" }],
        captions: [
          { t: 0, text: "A short walk now leaves the person very breathless." },
          { t: 3.2, text: "Leaning forward on support is a position of ease." },
          { t: 5, text: "Later, resting propped up in bed with help from carers." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "chest", captions: [{ t: 0, text: "Looking at the lungs and diaphragm." }] },
      {
        type: "closeup", label: "Breathing", duration: 8, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "rightLowerLobe" },
          { t: 0.5, do: "label", target: "diaphragm", at: "leftBase", text: "Diaphragm" },
          { t: 2.5, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airways" },
          { t: 4.5, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.5 },
          { t: 5, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Secretions a weak cough cannot clear" }
        ],
        captions: [
          { t: 0, text: "Breathing muscles move air in and out." },
          { t: 2.5, text: "Fear and breathlessness can feed each other; calm and position help." },
          { t: 4.5, text: "Near death, secretions may make breathing noisy. Comfort comes first." }
        ]
      },
      {
        type: "micro", label: "Muscle loss", duration: 8, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2, stage: "catabolism" }, { t: 4, stage: "atrophy" }, { t: 6, stage: "fat-infiltration" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle fibres power transfers, walking and coughing." },
          { t: 2, text: "Advanced illness, poor intake and rest drive protein breakdown." },
          { t: 4, text: "Fibres shrink, so tasks take more effort." },
          { t: 6, text: "Aids, pacing and help protect the things that matter most." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "H7" }
};
