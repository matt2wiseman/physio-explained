export default {
  id: "burns",
  name: "Burns",
  shortName: "Burns",
  aka: ["burn injury", "thermal burn", "scald", "inhalation injury", "electrical burn", "chemical burn", "skin graft rehabilitation"],
  region: "critical-care",
  tissues: ["skin", "multiple", "muscle"],
  onset: "acute",
  mechanismType: ["contact", "environmental"],
  populations: ["young children (scalds)", "adults at work or home", "older adults", "people with inhalation injury", "people after skin grafting"],
  sports: [],
  urgency: "emergency",
  summary: "Skin and sometimes airway injury from heat, chemicals or electricity. Physiotherapy protects the lungs, positions and moves joints safely around grafts, and prevents contracture and deconditioning.",
  keyFacts: [
    { label: "First aid", value: "Cool running water for 20 minutes, within 3 hours of the burn [r13]; no ice or creams, remove jewellery and unstuck clothing, cover, keep the person warm (first aid convention)" },
    { label: "Contracture", value: "Scar contracture present in 38–54% at discharge in a systematic review [r1]" },
    { label: "Key check", value: "Inhalation injury, depth, percentage body surface area, graft orders and exposed tendon" },
    { label: "Early walking", value: "Ambulation on day 1 after leg autograft did not increase graft loss in a small trial [r2]" },
    { label: "Typical recovery", value: "Weeks for small partial-thickness burns; scar and function change for a year or more (clinical convention)" }
  ],
  overview: "A major burn, burn to the face or airway, electrical or chemical burn, circumferential burn or burn in a young child is an emergency. Call an ambulance (000 in Australia) and stop the burning, making electricity safe before touching the person. Cool with running water, not ice, and keep the rest of the person warm (first aid convention). In a cohort of 2495 children, 20 minutes of cool running water within 3 hours was linked with less skin grafting (odds ratio 0.6) [r13]. Brush off dry chemicals and irrigate chemical burns for much longer (first aid convention).\n\nBurns damage skin and, if large, affect the whole body through fluid shifts, inflammation and a long hypermetabolic state [r3]. Care is led by a specialist burn team, and international guidelines exist for burn care [r4].\n\nPhysiotherapy starts early: lung care if smoke was inhaled, positioning to counter scar shortening, movement within graft and tendon orders, and progressive exercise.",

  epidemiology: {
    text: "Burns are a common cause of injury in children, mostly scalds, and in adults at home and work (clinical convention). Contracture is frequent: a systematic review found 38–54% of people had scar contracture at discharge, with lower prevalence later; contractures were more likely with more severe burns, flame burns, children, females, the cervical spine and the upper limb [r1].",
    riskFactors: {
      intrinsic: ["Young or old age", "Epilepsy, reduced sensation or mobility", "Alcohol or drug use (modifiable)"],
      extrinsic: ["Hot liquids, cooking and open flames (modifiable with home safety)", "Workplace heat, chemicals and electricity", "Faulty heaters and fires, including house fires with smoke"]
    }
  },

  mechanism: {
    summary: "Heat, chemicals or current damage skin and sometimes deeper tissue. Smoke and hot gases can injure the airway and lungs, and toxic gases can affect the whole body [r5].",
    sequence: [
      "Skin contacts heat, liquid, flame, chemical or current.",
      "Proteins denature and cells die in the centre; surrounding tissue is at risk.",
      "Capillaries leak and the wound and unburnt tissue swell.",
      "In large burns, fluid shifts can cause shock and the metabolic rate rises.",
      "Wounds heal by regrowth from the edges and skin appendages, or need grafting.",
      "Scar matures and shortens for months, pulling on joints."
    ],
    variants: [
      { name: "Scald and contact", description: "Hot liquid or surface; common in children and older adults." },
      { name: "Flame", description: "Often deeper, with risk of inhalation injury." },
      { name: "Electrical", description: "Deep muscle injury may far exceed the skin marks; watch the heart and compartments." },
      { name: "Chemical and friction", description: "Ongoing injury until the agent is removed; friction burns come with other trauma." }
    ]
  },

  anatomy: {
    text: "Skin has an epidermis and dermis over fat and deep fascia. The dermis holds hair follicles and glands from which new skin can regrow. Over the hands, feet and joints the tendons and joints lie close to the surface.",
    structures: [
      { name: "Epidermis", role: "Barrier against water loss and infection" },
      { name: "Dermis", role: "Strength, sensation, blood supply and sweat glands" },
      { name: "Subcutaneous fat and fascia", role: "Padding and tendon gliding" },
      { name: "Tendons over the dorsum of the hand and fingers", role: "Move joints under very thin cover" },
      { name: "Airway and lungs", role: "Can be injured by smoke and heat" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Burn depth decides healing. Superficial burns regrow from surviving cells; deep partial and full-thickness burns lose dermis and appendages and often need surgical excision and grafting (clinical convention). The wound can deepen if perfusion, fluid balance or infection are poor.\n\nInhalation injury affects the upper airway, the lower airway or the whole body. Lower airway injury increases bronchial blood flow, causing oedema, mucus, impaired mucociliary clearance and airway casts [r5]. Burns over a large area drive hypermetabolism and muscle breakdown that can continue after the wounds close [r3].",
    structures: [
      { name: "Skin", effect: "Loss of barrier, sensation and heat control in the injured area" },
      { name: "Tendons and joints", effect: "Exposure, rupture or contracture, especially hands, neck and axilla" },
      { name: "Airway", effect: "Swelling and obstruction; casts and mucus after smoke [r5]" },
      { name: "Muscle", effect: "Catabolism, and compartment syndrome with circumferential or electrical burns" }
    ],
    muscles: [
      { name: "Whole-body skeletal muscle", effect: "Sustained breakdown and weakness [r3]" },
      { name: "Muscles crossing burnt joints", effect: "Shorten and lose strength when joints are held in flexed comfortable positions" },
      { name: "Breathing muscles", effect: "Chest wall burns and pain restrict breathing" },
      { name: "Hand intrinsics", effect: "Lose function with swelling and immobility" }
    ],
    cellular: [
      { phase: "Coagulation and inflammation", timing: "Hours to days", description: "Cell death, capillary leak and swelling; large burns cause a systemic response." },
      { phase: "Proliferation", timing: "Days to weeks", description: "Granulation and epithelialisation, or graft take." },
      { phase: "Remodelling and contraction", timing: "Months to years", description: "Collagen matures; scars can thicken and contract [r1]." }
    ],
    systems: [
      { system: "Cardiovascular and fluid", effect: "Shock from fluid loss in large burns" },
      { system: "Respiratory", effect: "Inhalation injury, pneumonia and restriction" },
      { system: "Metabolic and endocrine", effect: "Raised catecholamines, glucocorticoids and glucagon with hypermetabolism [r6]" },
      { system: "Thermoregulation", effect: "Grafted burns impair heat loss [r7]; large burns raise heat risk during exercise in hot conditions [r8]" },
      { system: "Immune", effect: "High infection and sepsis risk" },
      { system: "Psychological", effect: "Pain, anxiety, body image change and post-traumatic stress" }
    ]
  },

  grading: {
    system: "Burn depth, plus percentage of total body surface area (TBSA)",
    grades: [
      { grade: "Superficial (epidermal)", description: "Red, painful, no blisters; heals in days. Not counted in TBSA (clinical convention)." },
      { grade: "Partial thickness (superficial or deep)", description: "Blisters or pink-white base; deep burns are less painful and slower, often needing graft (clinical convention)." },
      { grade: "Full thickness", description: "White, leathery or charred, insensate; needs excision and graft or flap (clinical convention)." },
      { grade: "TBSA estimate", description: "Rule of nines in adults and age-adjusted charts in children; the patient's palm and fingers are about 1% (clinical convention)." }
    ]
  },

  timeframes: {
    summary: "Wound closure takes weeks; scar maturation and recovery take many months. Times depend on depth, area and complications (typical ranges).",
    healing: [
      { phase: "Resuscitation and early care", startDay: 0, endDay: 3, description: "Airway, fluids, wound assessment (typical)" },
      { phase: "Wound healing and grafting", startDay: 3, endDay: 42, description: "Excision, grafts and re-epithelialisation" },
      { phase: "Early scar maturation", startDay: 21, endDay: 365, description: "Scar thickens and contracts; contracture management is most active" },
      { phase: "Late maturation", startDay: 180, endDay: 730, description: "Scar softens; reconstruction may be needed" }
    ],
    milestones: [
      { label: "First mobilisation", day: 1, note: "When the team allows, including after some grafts [r2]" },
      { label: "Graft check", day: 5, note: "First dressing inspection around this time (surgeon's order)" },
      { label: "Wound closure", day: 42, note: "Highly variable" },
      { label: "Scar review", day: 180, note: "Range, function and need for surgery" }
    ],
    returnToSport: "Return to work and sport follows closed, resilient skin, range, strength, heat tolerance and surgeon clearance; protect new skin from sun and friction. Driving depends on range, medicines and local rules."
  },

  clinicalPresentation: {
    symptoms: ["Pain, itch and tightness", "Breathlessness, cough or hoarse voice after smoke", "Stiffness and reduced use of hands or limbs", "Sleep disturbance and distress"],
    signs: ["Blistered, white or charred skin; dressings or grafts", "Swelling, circumferential eschar", "Soot in mouth or nose, singed hair, stridor", "Reduced range and thickened raised scar"]
  },

  assessment: {
    subjective: [
      "Cause, time, enclosed space, smoke, electricity, other trauma",
      "Depth and TBSA from the burn team, operations, graft type and days since",
      "Movement and weight-bearing orders, exposed tendons or joints, splint orders",
      "Pain, itch, analgesia timing and anxiety",
      "Pre-injury function, hand dominance, work and home"
    ],
    observation: ["Breathing pattern, voice, cough and sputum", "Dressings, graft and donor sites, signs of infection", "Position of neck, axillae, elbows, hands, hips, knees and ankles", "Scar colour, height and pliability when healed"],
    palpation: ["Distal pulses, capillary refill and compartment tension in circumferential burns", "Scar texture when healed and fit to touch; chest expansion"],
    rangeOfMotion: ["Goniometry of every joint crossed by burn or graft, within orders", "Watch the scar blanch at end range and stop before it splits"],
    strength: ["MRC grades and grip where skin and orders allow", "Sit-to-stand and walk tolerance"],
    neuro: ["Sensation and motor function, especially after electrical injury, compression by dressings or positioning"],
    functional: ["Bed mobility, transfers, gait", "Hand function, dressing, feeding and washing", "6-minute walk once able"],
    specialTests: [
      { name: "Inhalation injury screen (with medical team)", purpose: "Identify airway and lung risk", procedure: "Ask about enclosed-space fire and smoke; look for soot, singed hair, hoarseness and stridor; bronchoscopy is used by doctors.", positive: "Sooty sputum, stridor, wheeze, hoarseness, facial burns or singed nasal hair: urgent airway assessment. Swelling can close the upper airway within hours, and signs may be delayed, so repeat the check [r5].", refs: ["r5"] },
      { name: "Compartment and perfusion check", purpose: "Detect pressure in circumferential or electrical burns", procedure: "Assess pain, colour, capillary refill, pulses, sensation and power of the distal limb.", positive: "Falling perfusion or increasing pain: urgent surgical review; escharotomy or fasciotomy may be needed.", refs: [] },
      { name: "Scar assessment (Vancouver Scar Scale or POSAS)", purpose: "Track scar change", procedure: "Score pigment, vascularity, pliability and height, or use patient and observer scales.", positive: "Higher scores mean more problematic scar.", refs: ["r9"] }
    ],
    clinicalRules: [{ name: "Burns centre referral", description: "Refer large burns, full-thickness burns, inhalation, electrical or chemical burns, burns to face, hands, feet, genitals or major joints, and at extremes of age (local criteria vary; clinical convention)." }],
    outcomeMeasures: [
      { name: "Vancouver Scar Scale or POSAS", use: "Scar outcome [r9]" },
      { name: "Burn Specific Health Scale-Brief", use: "Burn-related quality of life" },
      { name: "Range of motion and grip", use: "Impairment and contracture" },
      { name: "6-minute walk and sit-to-stand", use: "Fitness and function" }
    ],
    imaging: [
      { modality: "Bronchoscopy", indication: "Suspected inhalation injury (medical)", findings: "Soot, oedema, mucosal damage and casts [r5]" },
      { modality: "Chest X-ray", indication: "Respiratory symptoms or ventilation", findings: "Often normal early; later infection or ARDS" },
      { modality: "ECG and creatine kinase", indication: "Electrical burn or suspected muscle injury", findings: "Arrhythmia or muscle breakdown" }
    ]
  },

  differentials: [
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Tense, painful limb with circumferential or electrical burn: surgical emergency." },
    { name: "Sepsis", id: "sepsis", distinguishing: "Fever or low temperature, confusion, tachycardia and spreading wound change." },
    { name: "Major trauma", id: "polytrauma", distinguishing: "Fractures or internal injuries hidden by the burn." },
    { name: "Toxic epidermal necrolysis and other skin loss", distinguishing: "No heat history; drug exposure and mucosal involvement." },
    { name: "Non-accidental injury", distinguishing: "Pattern or story does not fit development or account; follow safeguarding procedures." }
  ],

  redFlags: [
    "Stridor, hoarseness, drooling or rising breathing effort: airway emergency, call for help immediately; airway swelling can progress quickly [r5].",
    "Burn right around the chest or neck with harder breathing, falling saturations or rising ventilator pressures: emergency surgical review for escharotomy (clinical convention).",
    "Headache, confusion or collapse after a fire: possible carbon monoxide or cyanide poisoning [r5]; emergency care, and do not be reassured by a normal pulse oximeter reading (clinical convention).",
    "Circumferential or electrical burn with increasing pain, pain on passive stretch, tightness, numbness or weakness: emergency surgical review for compartment syndrome or escharotomy; loss of pulses is a late sign. Remove tight items and do not wait (clinical convention).",
    "Fever, spreading redness, odour or graft breakdown: same-day burn team review.",
    "New confusion, low blood pressure, fast heart or breathing rate, or a temperature well above or below the person's usual: possible sepsis, call for emergency help (clinical convention).",
    "Chest pain, palpitations or dark urine after electrical injury: urgent medical review."
  ],

  management: {
    principles: "Work with the burn team. Time analgesia before sessions, respect graft and tendon orders, move early and often, position against the direction of contracture, and keep the person warm. Involve the person and family in scar care.",
    medical: [
      { name: "Specialist resuscitation and wound care", description: "Fluids, dressings, excision and grafting, infection control and nutrition, following burn guidelines [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Inhalation injury care", description: "Oxygen for carbon monoxide, hydroxocobalamin for cyanide, bronchoscopy, suctioning and nebulised agents; no consensus on diagnosis or grading [r5].", evidence: "limited", recommendation: "consider", refs: ["r5"] },
      { name: "Nutrition and metabolic treatment", description: "Early adequate nutrition and, in selected large burns, anabolic or beta-blocking agents. Beta-blockade also lowers exercise heart rate (general pharmacology).", evidence: "limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Surgical contracture release", description: "For contractures limiting function; the evidence comparing techniques was too weak for firm conclusions [r10].", evidence: "very-limited", recommendation: "consider", refs: ["r10"] }
    ],
    physio: [
      { name: "Early mobilisation and walking after grafting", description: "In a trial of 31 people with leg autografts, walking from day 1 did not increase graft loss [r2]; an older trial found no graft difference between resuming dangling at day 6, 8 or 10 [r11]. Follow the surgeon's order.", evidence: "limited", recommendation: "consider", refs: ["r2", "r11"] },
      { name: "Exercise training (strength and aerobic)", description: "Limited evidence suggests benefit for body composition, fewer contracture releases and quality of life; safety reporting was poor [r12].", evidence: "limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Positioning, splinting and range of motion", description: "Position against the pull of the burnt skin, within orders: neck neutral to slight extension, shoulder about 90° abduction, elbow extended, knee extended, ankle neutral, hips extended. For dorsal hand burns: wrist slightly extended, MCP joints flexed, IP joints straight, thumb abducted; palm burns need the fingers and palm extended. Check nerves and pressure areas, and move regularly (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Pressure garments and silicone", description: "Widely used, but the certainty of evidence that pressure therapy prevents hypertrophic scar is very low; let preference and tolerance guide [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r9"] },
      { name: "Chest physiotherapy after inhalation injury", description: "Humidified oxygen, early mobility, positioning, secretion clearance and suction when needed, within medical direction [r5]. Preoxygenate and keep passes short. Do not pass nasal or oral catheters or apply positive pressure through a burnt, swollen or freshly grafted face or airway without medical clearance (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: ["r5"] },
      { name: "Forced stretching over fresh grafts or exposed tendons", description: "Do not. Shear can lift a graft and load can rupture a tendon.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Moving every day matters even though it is uncomfortable; pain relief is planned around it.",
      "Scars change for a long time: keep moisturising, massaging when healed and stretching.",
      "Protect healed skin from the sun and friction.",
      "You may overheat more easily; plan cool times, drink and rest.",
      "Ask for help with mood, sleep and appearance worries."
    ]
  },

  rehab: {
    overview: "Progress by wound and graft state, range, pain and function, not by date. All doses are a common clinical convention and yield to surgeon orders.",
    stages: [
      {
        name: "Acute care", timeframe: "First days to graft",
        goals: ["Protect airway and lungs", "Prevent contracture from day one", "Keep moving safely"],
        precautions: ["Keep warm", "No shear over grafts", "Protect lines and airway"],
        exercises: [
          { name: "Deep breathing and huff", dosage: "5 breaths and 2 huffs hourly while awake", figure: { pose: "ex-deep-breathing" } },
          { name: "Active range for all uninvolved and burnt joints as ordered", dosage: "10 repetitions, 3–5 times a day", figure: { pose: "ex-shoulder-flexion" } },
          { name: "Ankle pumps", dosage: "10 each hour", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Positioning and splints", dosage: "Change position about 2-hourly; splints as ordered", figure: { pose: "bed-semi" } }
        ],
        progressionCriteria: ["Stable observations", "Orders allow increased activity"]
      },
      {
        name: "Post-graft mobilisation", timeframe: "From surgeon clearance",
        goals: ["Walk and transfer", "Regain range without graft loss"],
        precautions: ["Immobilisation of the grafted area as ordered, often several days", "Support leg grafts with compression when upright"],
        exercises: [
          { name: "Graded walking", dosage: "2–4 short walks a day", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Sit-to-stand", dosage: "3 × 5–8", figure: { pose: "sit-to-stand" } },
          { name: "Gentle active range of grafted joint once cleared", dosage: "10 slow repetitions, 3 times a day", cues: "Stop at blanching", figure: { pose: "ex-heel-slide" } }
        ],
        progressionCriteria: ["Graft taken on review", "Range improving or held", "Pain controlled"]
      },
      {
        name: "Healing and rehabilitation", timeframe: "Weeks to months",
        goals: ["Restore full range", "Rebuild strength and fitness", "Start scar care"],
        precautions: ["Skin is fragile; avoid blistering", "Monitor heart rate, noting beta-blockers, and temperature"],
        exercises: [
          { name: "Prolonged stretch with scar massage", dosage: "Hold 30–60 seconds, 3–5 reps, several times a day", figure: { pose: "ex-wall-slide", props: ["wall"] } },
          { name: "Resistance training", dosage: "2–3 sets of 8–12, 3 days a week", figure: { pose: "ex-row", props: ["resistance-band"] } },
          { name: "Aerobic exercise", dosage: "20–30 minutes, 3–5 days a week, cool room", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Hand grip and dexterity", dosage: "2 × 10, daily", figure: { pose: "ex-grip" } }
        ],
        progressionCriteria: ["Closed, stable skin", "Functional range in key joints", "Independent in home care"]
      },
      {
        name: "Return to life", timeframe: "Months to years",
        goals: ["Return to work, school and sport", "Self-manage scar and heat"],
        precautions: ["Heat and sun protection", "Re-refer if range declines, particularly during growth in children"],
        exercises: [
          { name: "Task-specific practice", dosage: "3 days a week, graded to demand", figure: { pose: "carry" } },
          { name: "Full-body strength", dosage: "3 × 8–10, 2–3 days a week", figure: { pose: "ex-squat" } },
          { name: "Sport or job conditioning", dosage: "Build towards usual activity; cooling and fluids in heat" }
        ],
        progressionCriteria: ["Meets task demands without skin breakdown", "Knows warning signs"]
      }
    ]
  },

  returnToSport: { criteria: ["Closed skin that tolerates friction", "Range and strength meet the task", "Heat tolerance tested gradually", "Surgeon clearance"], tests: ["Range of motion", "Grip strength", "Graded exercise in a cool environment"] },
  prognosis: "Small superficial burns usually heal well. Deeper and larger burns can leave scar contracture, weakness, itch and pain; contracture is common at discharge and tends to reduce over time [r1]. Muscle breakdown can persist after wounds close [r3].",
  prevention: ["Hot water temperature limits, supervised kitchens and safe heaters", "Smoke alarms and escape plans", "Workplace controls and protective equipment", "Sun protection for healed burns"],
  clinicalPearls: ["Comfortable position is often the contracture position.", "Time sessions with analgesia and dressing changes so the graft can be seen.", "Pulse oximetry can look normal with carbon monoxide; trust the history.", "Measure range often, especially neck, axilla and hands."],
  related: ["acute-compartment-syndrome", "polytrauma", "sepsis", "acute-respiratory-distress-syndrome", "post-intensive-care-syndrome", "icu-acquired-weakness"],

  safety: {
    beforeTreatment: [
      "Read surgical orders: graft site and day, immobilisation, weight-bearing, splints, exposed tendon or joint",
      "Airway and breathing: inhalation injury, oxygen, tracheal tube, new hoarseness or stridor",
      "Observations, temperature, fluid status, haemoglobin and electrolytes (large burns), analgesia given",
      "Perfusion and compartment status of burnt limbs; heart rhythm after electrical injury",
      "Venous thromboembolism prophylaxis and signs of DVT or PE; other trauma or spinal precautions after falls, explosions or electrical injury",
      "Smoke exposure: pulse oximetry can read normal with carbon monoxide, so ask for blood gas co-oximetry results (clinical convention)",
      "Infection status and isolation precautions"
    ],
    stopCriteria: [
      "Graft movement, new bleeding, tendon exposure or wound splitting: stop, cover and call the team",
      "SpO2 below the prescribed target or below 90%, stridor or marked breathing effort: emergency call (clinical convention; follow local policy)",
      "Dizziness, headache, nausea, confusion or a rapidly rising temperature during exercise: stop and cool. A laboratory study counted core temperature above 38.5 °C or a rise over 1.5 °C as at risk of hyperthermia [r8]; this is a research marker, not a clinical stop value, so set limits by local policy",
      "New numbness, pallor, loss of pulses or severe disproportionate pain: urgent surgical review",
      "Chest pain, arrhythmia or faint (clinical convention; follow local policy)"
    ],
    precautions: [
      "Immobilise new grafts as ordered; avoid shear, friction and pressure",
      "Never load or stretch across an exposed tendon or joint until the surgeon approves; keep it moist and covered",
      "Position against contracture; watch pressure areas and nerves with splints",
      "Keep the room warm in large burns; grafting impairs temperature control, so plan cooling in hot conditions [r8,r7]",
      "Strict hand hygiene and barrier precautions"
    ]
  },

  references: [
    { id: "r1", citation: "Oosterwijk AM, Mouton LJ, Schouten H, et al. Prevalence of scar contractures after burn: a systematic review. Burns. 2017;43(1):41-49.", pmid: "27639820", doi: "10.1016/j.burns.2016.08.002", type: "systematic-review", year: 2017 },
    { id: "r2", citation: "Lorello DJ, Peck M, Albrecht M, et al. Results of a prospective randomized controlled trial of early ambulation for patients with lower extremity autografts. J Burn Care Res. 2014;35(5):431-436.", pmid: "25100538", doi: "10.1097/BCR.0000000000000014", type: "rct", year: 2014 },
    { id: "r3", citation: "Knuth CM, Auger C, Jeschke MG. Burn-induced hypermetabolism and skeletal muscle dysfunction. Am J Physiol Cell Physiol. 2021;321(1):C58-C71.", pmid: "33909503", doi: "10.1152/ajpcell.00106.2021", type: "narrative-review", year: 2021 },
    { id: "r4", citation: "ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016;42(5):953-1021.", pmid: "27542292", doi: "10.1016/j.burns.2016.05.013", type: "clinical-practice-guideline", year: 2016 },
    { id: "r5", citation: "Foncerrada G, Culnan DM, Capek KD, et al. Inhalation injury in the burned patient. Ann Plast Surg. 2018;80(3 Suppl 2):S98-S105.", pmid: "29461292", doi: "10.1097/SAP.0000000000001377", type: "narrative-review", year: 2018 },
    { id: "r6", citation: "Shahrokhi S, Jeschke MG. Metabolic and nutritional support. Surg Clin North Am. 2023;103(3):473-482.", pmid: "37149383", doi: "10.1016/j.suc.2023.01.009", type: "narrative-review", year: 2023 },
    { id: "r7", citation: "Atkins WC, Foster J, McKenna ZJ, et al. Exercise and heat stress in well-healed burn survivors: effects of cooling modalities on thermal and perceptual responses. Med Sci Sports Exerc. 2025;57(2):365-375.", pmid: "39283237", doi: "10.1249/MSS.0000000000003557", type: "rct", year: 2025 },
    { id: "r8", citation: "Belval LN, Cramer MN, Moralez G, et al. Burn size and environmental conditions modify thermoregulatory responses to exercise in burn survivors. J Burn Care Res. 2024;45(1):227-233.", pmid: "37615621", doi: "10.1093/jbcr/irad128", type: "other", year: 2024 },
    { id: "r9", citation: "Harris IM, Lee KC, Deeks JJ, et al. Pressure-garment therapy for preventing hypertrophic scarring after burn injury. Cochrane Database Syst Rev. 2024;1(1):CD013530.", pmid: "38189494", doi: "10.1002/14651858.CD013530.pub2", type: "systematic-review", year: 2024 },
    { id: "r10", citation: "Stekelenburg CM, Marck RE, Tuinebreijer WE, et al. A systematic review on burn scar contracture treatment: searching for evidence. J Burn Care Res. 2015;36(3):e153-e161.", pmid: "25051521", doi: "10.1097/BCR.0000000000000106", type: "systematic-review", year: 2015 },
    { id: "r11", citation: "Schmitt MA, French L, Kalil ET. How soon is safe? Ambulation of the patient with burns after lower-extremity skin grafting. J Burn Care Rehabil. 1991;12(1):33-37.", pmid: "2022677", doi: "10.1097/00004630-199101000-00008", type: "rct", year: 1991 },
    { id: "r12", citation: "Flores O, Tyack Z, Stockton K, et al. Exercise training for improving outcomes post-burns: a systematic review and meta-analysis. Clin Rehabil. 2018;32(6):734-746.", pmid: "29320878", doi: "10.1177/0269215517751586", type: "meta-analysis", year: 2018 },
    { id: "r13", citation: "Griffin BR, Frear CC, Babl F, et al. Cool running water first aid decreases skin grafting requirements in pediatric burns: a cohort study of two thousand four hundred ninety-five children. Ann Emerg Med. 2020;75(1):75-85.", pmid: "31474480", doi: "10.1016/j.annemergmed.2019.06.028", type: "cohort", year: 2020 }
  ],

  animation: {
    title: "How a burn heals and can tighten",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "sit" },
          { t: 1.8, pose: "ex-task-reach" },
          { t: 2.3, pose: "ex-task-reach" },
          { t: 3.0, pose: "sit", joints: { shoulderR: 20, elbowR: 110 } },
          { t: 5.8, pose: "sit", joints: { shoulderR: 20, elbowR: 110 } }
        ],
        props: [{ id: "chair", type: "chair" }, { id: "table", type: "table" }, { id: "cup", type: "cup" }],
        impacts: [{ t: 2.2, at: "forearmR" }],
        highlights: [{ t: [2.2, 6], at: "forearmR" }],
        captions: [
          { t: 0, text: "Hot liquid or a hot surface touches the skin." },
          { t: 2.4, text: "Pull away, cool with running water and get help." },
          { t: 4.4, text: "Smoke in an enclosed fire can also injure the airway." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "forearmR", captions: [{ t: 0, text: "Look at the layers of the burnt skin." }] },
      {
        type: "closeup", label: "Skin layers", duration: 10, scene: "skin-layers",
        actions: [
          { t: 0, do: "camera", at: "dermisMid", zoom: 1.35, dur: 1 },
          { t: 0, do: "label", target: "epidermis", at: "surfaceEdge", text: "Epidermis" },
          { t: 0.4, do: "label", target: "dermis", at: "dermisMid", text: "Dermis" },
          { t: 1.6, do: "burn", target: "epidermis", amount: 0.8, at: "surfaceCentre" },
          { t: 2.4, do: "burn", target: "dermis", amount: 0.7 },
          { t: 3.2, do: "label", target: "dermis", at: "surfaceCentre", text: "Deep burn" },
          { t: 5, do: "graft", target: "dermis", at: "surfaceCentre" },
          { t: 5.4, do: "label", target: "dermis", at: "surfaceCentre", text: "Skin graft" },
          { t: 7.4, do: "heal", target: "epidermis" },
          { t: 7.8, do: "label", target: "dermis", at: "surfaceCentre", text: "New skin and scar" }
        ],
        captions: [
          { t: 0, text: "Skin keeps water in and germs out." },
          { t: 1.6, text: "Deeper burns destroy the dermis, where regrowth starts." },
          { t: 5, text: "Deep burns are often covered with a skin graft." },
          { t: 7.4, text: "New skin and scar need protection and movement." }
        ]
      },
      {
        type: "micro", label: "Scar healing", duration: 10, tissue: "skin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "burn" }, { t: 3, stage: "inflammation" },
          { t: 4.6, stage: "granulation" }, { t: 6, stage: "epithelialisation" }, { t: 7.4, stage: "scar" }, { t: 8.8, stage: "contracture" }
        ],
        captions: [
          { t: 0, text: "Healthy skin has a tidy, layered structure." },
          { t: 1.4, text: "Heat kills cells and damages small vessels." },
          { t: 3, text: "Inflammation clears the damaged tissue." },
          { t: 4.6, text: "New vessels and tissue fill the base." },
          { t: 6, text: "Skin cells cover the surface." },
          { t: 7.4, text: "Scar collagen is laid down and remodels slowly." },
          { t: 8.8, text: "Contracting scar can pull joints, so position and move early." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H2" }
};
