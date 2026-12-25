# Animation DSL & Engine Contract

Every injury page has a short animated explainer (~15–30 s) built from **phases** that play in order:

| Phase | What the viewer sees | Implemented by |
|---|---|---|
| `moi` | Whole-body figure performing the mechanism of injury (MOI), with force arrows, slow-motion and a highlight at the injury site | rig + player |
| `zoom` | Camera pushes in from the figure to the injured body part, then cross-fades into the close-up | player/camera |
| `closeup` | Anatomical close-up of the joint/muscle (named structures) showing what fails: stretch → tear, fracture, herniation, compression, bleeding, swelling | close-up renderer + scene files |
| `micro` | Microscopic/cellular view: fibres failing, then the healing cascade (inflammation → proliferation → remodelling) or the tissue's specific process | micro modules |

All ids (scenes, structures, anchors, presets, props, micro stages) come from **`js/anim/catalogue.js`**. `npm run validate` rejects anything else.

Rendering is **SVG** (no external libraries), on a fixed dark "lightbox" stage (`--stage-*` / `--fig-*` / `--anat-*` / `--fx-*` tokens in `css/tokens.css`). Everything must be deterministic: the frame at time *t* is a pure function of the spec and *t* (this makes scrubbing, screenshots and reduced-motion storyboards possible).

---

## 1. The `animation` object (authored in each injury file)

```js
animation: {
  title: "How an ACL rupture happens",            // shown above the player
  phases: [ /* moi | zoom | closeup | micro, in play order */ ]
}
```
Typical durations: moi 4–7 s, zoom 1.2–2 s, closeup 6–10 s, micro 6–10 s. Total ≤ 35 s.
Every phase has `type`, `label` (chapter name shown on the timeline, ≤ 18 chars) and `duration` (seconds). Times `t` inside a phase are **seconds from the start of that phase**.

Every phase may have `captions: [{ t, text }]` — each caption shows from its `t` until the next caption (or the phase end). Captions are the teaching voice: one short sentence each (≤ 110 chars), present tense, clinical but plain. Aim for one caption every 1.5–3 s.

### 1.1 `moi` phase

```js
{
  type: "moi", label: "Mechanism", duration: 5,
  view: "anterior",                 // "lateral" | "anterior"  (see JOINTS in catalogue for angle meanings)
  environment: "court",             // ENVIRONMENTS
  actors: [                         // optional. Default: [{ id: "athlete", kit: "athlete" }]
    { id: "athlete", kit: "athlete" },
    { id: "opponent", kit: "opponent", facing: "left" }   // facing: "right" (default) | "left"
  ],
  keyframes: [                      // per actor; sorted by t; poses are interpolated (eased) between keyframes
    { t: 0,   actor: "athlete", pose: "run-contact", root: { x: -80 } },
    { t: 1.0, actor: "athlete", pose: "cut-plant", root: { x: 0 } },
    { t: 1.6, actor: "athlete", pose: "valgus-collapse", joints: { kneeR: 25, hipR: -12 }, ease: "in" }
  ],
  props: [                          // optional
    { id: "ball", type: "ball-basketball", attach: "handR" },                  // follows a body target
    { id: "ball2", type: "ball-soccer", keyframes: [{ t: 0, x: 60, y: 10 }, { t: 1, x: 20, y: 0 }] },  // world cm, y = height above ground
    { id: "kerb", type: "kerb" }                                               // support props (chair, bench, box, plyo-box, step, kerb, car-seat, stairs, hospital-bed, wheelchair, treadmill, static-cycle, table, parallel-bars) are placed relative to the body: NO x/y keyframes (validator error); use `attach` or the pose's support hint. Exception: `bench` and `kerb` may have ONE fixed keyframe to stand still in the room (`h: 56` on a bench draws a treatment plinth)
  ],
  forces: [                         // arrows drawn on the body
    { t: [1.4, 2.6], at: "kneeR", dir: "medial", label: "Valgus load" },        // dir ∈ FORCE_DIRS, or angle: degrees (0 = screen right, 90 = up)
    { t: [1.4, 2.6], at: "shinR", dir: "forward", label: "Anterior tibial shear" }
  ],
  highlights: [{ t: [1.5, 5], at: "kneeR" }],   // pulsing glow at a BODY_TARGET
  impacts: [{ t: 1.6, at: "kneeR" }],           // brief flash/shake at the moment of injury
  slowmo: [{ t: [1.3, 2.2], rate: 0.25 }],      // optional time-stretch around the injury moment
  captions: [ { t: 0, text: "..." } ]
}
```
**Keyframe fields**
- `t` (s), `actor` (defaults to the first actor), `pose` (POSE_PRESETS id) and/or `joints` (overrides, degrees, JOINT_NAMES), `root`, `ease`: `"linear" | "in" | "out" | "inOut"` (default `"inOut"`; applies to the segment ending at this keyframe).
- `root`: `{ x, lift, rot }` — `x` horizontal position in cm (0 = stage centre), `lift` cm above the auto-grounded height (jumps), `rot` whole-body pitch in degrees (+ = falls forward / face down; used for falls and lying). By default the rig keeps the lowest foot on the ground; set `root.grounded: false` when the body must leave the ground without a foot as the lowest point (e.g. mid-fall).
- Angles not given by the preset or overrides stay at their previous keyframe value (the first keyframe starts from `stand`).

**Authoring tips**
- Use `view: "anterior"` for frontal-plane mechanisms (valgus, inversion sprain, lateral trunk flexion, AC joint fall on point of shoulder), `"lateral"` for sagittal mechanisms (hamstring late swing, Achilles push-off, whiplash, stoop lift, FOOSH).
- The right side (`R`) is the injured side by convention. In lateral view R is the near limb.
- In `anterior` view, `kneel`, `foosh`, `trip` and other forward-flexed/forward-falling presets read poorly (they look like a shortened standing figure). Use `lateral` view for sagittal falls and kneeling; in anterior view end a giving-way sequence on `fall-sideways`, `squat` or `jump-land`.
- 3–6 keyframes is usually enough. Put the injury moment roughly 50–70 % through the phase, wrap it in `slowmo`, and fire `impacts` at the exact instant.


**Rig extras (from the rig implementation, A2):**
- Anterior-view joint angles are the *visible (projected)* frontal-plane angles — a heavily flexed segment reads by its screen direction.
- `root` also accepts `roll` (+ = topples toward the patient's right) and `yaw` (+ = turns toward the patient's right; lateral view + `yaw: 90` shows the front); both interpolate.
- `grounded: false` places the pelvis at standing height + `lift`.
- Lying presets: `lie-supine` = rot −90 (head screen-left), `lie-prone` = rot +90 (head screen-right), side-lying = yaw 90 + roll −90.
- Prop keyframes may use `{ t, at: "<BODY_TARGET>" }` instead of `x`/`y`, plus optional `rot`.
- `forces` accept optional `actor` (default first actor) and `size: "s" | "m" | "l"`.

**Clinical poses, kits and equipment (neurological and cardiorespiratory pages)**
- Kits `patient` and `patient-older` wear hospital pyjamas and socks. Environments: `hospital-ward`, `icu`, `rehab-gym`.
- Kit `infant`: a baby in a nappy, always lying on the back (use `bed-supine` for every keyframe; other poses are ignored). `hospital-bed` becomes a cot, `monitor` hangs above it and `ventilator` is drawn as nasal CPAP. The camera frames the cot. Do not use it for toddlers or older children.
- `road` is a street in daylight.
- Scene `heart-long-axis`: left heart cut lengthways (left atrium, two-leaflet mitral valve with cords, left ventricle, aortic valve, aorta). Use it for valve disease of the left heart; `leak` on `mitralValve` sends the jet into the left atrium.
- Every pose in the catalogue works in both views, except `ex-*`, which are lateral only. In the `hemi-*`, `arm-drift` and `slump-right` poses the patient's RIGHT side is weak; `stick-walk` holds the stick in the left hand.
- `hospital-bed`: never position it. It appears by itself with any `bed-*` pose, stays fixed in the room, and its backrest follows `bed-semi`. Put `bed-supine → bed-semi → bed-edge → stand → frame-walk-r` in one actor's keyframes and the person moves between mattress, edge and floor.
- `chair` without `attach` is the seat itself: `stand → tripod-sit` steps back and sits. `sit-to-stand` starts from it.
- `walking-frame`, `walking-stick`, `crutches`: list the prop with no `attach` or keyframes; it follows the hands. While the person is in bed a walking frame is parked past the foot end; it rolls to them as they stand up.
- `tracheostomy`: tube, neck flange and ties on the front of the person's neck; follows the neck. Give the neck slight extension (`joints: { neck: -10 }`) so that the chin does not hide it.
- `drip-stand`, `monitor`, `ventilator`, `oxygen-mask`, `pillow`, `table`, `cup`, `treadmill`, `static-cycle`, `parallel-bars`, `wheelchair`: no placement needed; they are set from the pose that uses them. The ventilator hose and oxygen tubing run to the face. `cup` with `attach: "handL"` or `"handR"` is held in that hand.
- `amputee-stand` hides the right leg below mid-shin. That limb loss then applies to the whole phase: other upright keyframes wear a prosthesis, sitting and lying ones show the residual limb.
- Allow about 1.2 s or more between lying and `bed-edge`, and between `bed-edge` and `stand`.

### 1.2 `zoom` phase
```js
{ type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR", captions: [] }
```
`to` is a BODY_TARGET. The camera holds the last MOI frame, scales toward the target (≈ 6×), and cross-fades into the following `closeup` phase. A `zoom` must be preceded by a `moi` and followed by a `closeup`.

### 1.3 `closeup` phase
```js
{
  type: "closeup", label: "Inside the knee", duration: 9,
  scene: "knee-anterior",           // SCENES id
  mirror: false,                    // optional: flip horizontally (left-side injuries)
  actions: [
    { t: 0.0, do: "highlight", target: "acl" },
    { t: 0.8, do: "arrow", at: "lateralTibialPlateau", dir: "anterior", label: "Anterior tibial translation" },
    { t: 1.0, do: "stretch", target: "acl", amount: 0.35, dur: 1.2 },
    { t: 2.4, do: "tear", target: "acl", grade: 3, at: 0.5 },
    { t: 2.4, do: "impact", at: "jointCentre" },
    { t: 3.2, do: "bruise", target: "femur", at: "lateralFemoralCondyle" },
    { t: 3.6, do: "bleed", target: "jointSpace" },
    { t: 4.5, do: "label", target: "acl", text: "Complete (grade III) rupture" },
    { t: 6.0, do: "camera", at: "lateralTibialPlateau", zoom: 1.6, dur: 1 }
  ],
  captions: [ ... ]
}
```
**Common action fields**: `t` (s), `do` (action), `target` (structure id — required for structure actions), `dur` (transition seconds, default 0.6), `label` (optional text callout attached to the effect).

**Actions (by structure type — see STRUCTURE_TYPES):**

| Action | Applies to | Parameters | Visual |
|---|---|---|---|
| `highlight` / `unhighlight` | any | — | glow outline in `--fx-highlight` |
| `pulse` | any | — | breathing glow (draws attention) |
| `label` | any | `text` | leader-line callout |
| `fade` | any | `to` (0–1) | opacity change (ghost overlying structures) |
| `show` / `hide` | any | — | |
| `swell` | any | `amount` 0–1 | oedema halo + slight scale-up |
| `inflame` | any | `amount` 0–1 | red-orange glow, swelling, heat shimmer |
| `move` | any | `to` (anchor) **or** `dir` + `amount` 0–1 | translate (dislocation, subluxation, displacement, slip) |
| `rotate` | any | `deg` | rotate about the structure centroid (fracture angulation, tilt) |
| `reset` | any | — | return to resting state (relocation, reduction, healing) |
| `fracture` | bone | `pattern` (FRACTURE_PATTERNS), `at` (anchor), `displaced` (bool) | fracture line(s) in pattern; displaced fragments separate. `comminuted` on a long-bone shaft gives five pieces that separate when `displaced: true`, otherwise a crack network |
| `fracture` with `pattern: "vertebral-wedge"` | only the bones in `WEDGE_BONES` (catalogue.js): `vertebraT8` in `thoracic-sagittal` | `amount` 0.1–0.6 (share of the front height lost) | the front of the body collapses, the endplate sinks, the back wall keeps its height and the spine above tilts forward. `reset` closes the crack but the lost height stays |
| `bruise` | bone | `at` (anchor) | bone-marrow-oedema blush |
| `stress` | bone | `at` (anchor) | stress reaction: periosteal glow → cortical line |
| `stretch` | ligament, tendon, muscle, nerve, capsule | `amount` 0–1 | elongates & thins, fibres straighten |
| `tear` | ligament, tendon, cartilage, vessel, capsule, fascia | ligament/tendon: `grade` 1–3, `at` 0–1 along the band. cartilage: `pattern` (CARTILAGE_TEARS), `at` 0–1 | grade 1 frayed fibres; 2 partial gap; 3 full rupture with recoiling ends |
| `avulse` | ligament, tendon | `end`: `"from"` \| `"to"` | tendon/ligament pulls off bone with a fragment |
| `degenerate` | ligament, tendon, cartilage, disc, fascia | — | thickened, disorganised, discoloured, neovessels |
| `thicken` | ligament, tendon, fascia | `amount` | |
| `calcify` | tendon | `at` 0–1 | calcific deposit |
| `contract` | muscle | `amount` | shortens/bulges |
| `strain` | muscle | `grade` 1–3, `at` 0–1 along muscle axis (0 = origin) | fibre disruption at site, haemorrhage for grade ≥2 |
| `haematoma` | muscle | `at` 0–1 | blood pooling |
| `ossify` | muscle | `at` 0–1 | myositis ossificans |
| `atrophy` | muscle | `amount` | thinning (disuse, AMI) |
| `spasm` | muscle | — | protective guarding: rapid tremor + shortening |
| `compress` | cartilage, nerve, vessel, bursa, disc | nerve/vessel: `at` 0–1 or anchor | squash + pinch; nerves turn "irritated" |
| `lesion` | cartilage | `at` 0–1, `depth`: `"partial"` \| `"full"` \| `"osteochondral"` | chondral/osteochondral defect |
| `irritate` | nerve | — | flickering "firing" glow along the nerve |
| `entrap` | nerve | `at` 0–1 | constriction ring |
| `occlude` | vessel | `at` 0–1 | flow stops distal to point |
| `herniate` | disc | `grade` (HERNIATION_GRADES), `dir`: `"posterior"` \| `"posterolateral-left"` \| `"posterolateral-right"` \| `"anterior"` \| `"foraminal-left"` \| `"foraminal-right"` | nucleus pushes through annulus |
| `fissure` | disc | — | annular tear lines |
| `tighten` | capsule | `amount` | capsule contracts (adhesive capsulitis) |
| `impinge` | fatpad | — | pinched between bones, inflamed |
| `bleed` | space | — | haemarthrosis / haematoma fills the space |
| `effuse` | space | `amount` | clear effusion |
| `pressure` | space | `amount` | compartment pressure (tension shading, compressed vessels) |
| `separate` | physis | `grade` (SALTER_HARRIS) | physeal separation |
| `accelerate` | brain | `dir` | brain lags & strikes skull (coup/contrecoup) |
| `shear` | brain | — | strain lines through white matter |
| `scatter` | particles | `to` (anchor) | crystals drift to anchor (BPPV) |
| `arrow` | scene | `at` (anchor), `dir` (scene direction keyword or angle), `label`, `size`: `"s"`\|`"m"`\|`"l"` | force/translation arrow |
| `impact` | scene | `at` | flash ring at moment of injury |
| `camera` | scene | `at` (anchor) **or** `target`, `zoom` 1–4, `dur`, `yaw`, `pitch` (degrees) | in-scene zoom/pan; `{ do: "camera", zoom: 1 }` resets; `yaw: 180` looks from behind |
| `pain` | scene | `at` | pain marker (pulsing jagged burst) — use for symptom location |

**Medical actions (organ, brain, vessel, airway, valve, skin, implant scenes; drawn by `js/anim/gl/closeup3d.js`)**

Shared fields: `at` (anchor, or 0–1 along a vessel, airway or nerve; leave out for the whole structure), `amount` 0–1 (default 0.7, how severe or how large), `dur` (s, defaults below), `radius` (cm, overrides the size). A hidden (ghost 0) structure appears when it is acted on. `reset` removes an effect; `recover` eases it away (`amount` default 0.9 = how completely). An action that does not suit a structure falls back to a highlight or is ignored; it never throws.

| Applies to | Action (default `dur`) | Extra fields | Visual |
|---|---|---|---|
| vessel | `narrow` (1.4) | | yellow plaque seen through a clear wall |
| | `clot` (1.4) | | dark thrombus; the vessel beyond it goes pale. `occlude` in the organ and brain scenes draws this too |
| | `embolise` (1.8) | `to` anchor (else the far end) | clot travels from `at` along the centre line, across joined vessels, then lodges |
| | `dilate` (1.4) | `type`: `"fusiform"` \| `"saccular"` | aneurysm; small arteries in brain scenes default to a berry sac |
| | `rupture` (1.6) | | split wall and spreading blood; a small brain artery shows its berry sac from the start of the phase |
| | `dissect` (1.6), `spasm` (0.6), `stent` (1.4) | | false-lumen band (on small arteries also an opened wall with dark blood and a flap; a `narrow` on the same vessel then narrows it without plaque); beaded narrowing; mesh that opens a `narrow` at the same `at` |
| | `flow` (continuous) | | moving blood cells, slowed or stopped by a narrowing or clot |
| bone / capsule | `cleft` (1.2, bone) · `sac` (1.6, capsule) | | the back of a vertebral arch stays open in the midline · a translucent sac with neural tissue bulges backwards at `at` (spina bifida; use with camera `yaw`) |
| organ | `infarct` (1.8), `fibrose` (1.6), `consolidate` (1.6), `oedema` (1.4) | | dusky patch that stops moving; scar (honeycomb in lung); solid lobe; froth in lung, worst at the bases while the lobe stays translucent (treat both lungs alike) |
| | `collapse` (1.6) | | lobe darkens and shrinks to the hilum, carrying its vessels and airways; a `label` on it follows |
| | `atrophy`, `dilate`, `hypertrophy` (1.6), `bleed`, `lesion`, `resect` (1.4) | | smaller; larger; thicker; blood; tumour; lifted out and faded (`resect` also works on bone) |
| | `cavitate` (1.8) | | lung lobe: thick-walled cavity open to the viewer; stays smaller and scarred after `recover` |
| | `clot` (1.4) | `radius` | clot on the lining of a heart chamber |
| | `defect` (1.4) | `radius` | `heart-chambers` `septum`: open channel with red cells crossing from the left to the right ventricle |
| | | | `resect` on a lobe also takes its airways, vessels and any `lesion`; branches follow a lobe that shrinks (`fibrose`) or collapses |
| bone | `split` (1.6) | | `heart-anterior` `dividedSternum`: halves part (`amount: 1`) and close again (`amount: 0`). Hide `sternum` and `show` `dividedSternum` first; `insert` `sternalWires` to close it |
| vessel | `insert` (1.4) | | `heart-anterior` `bypassGraft`: grows from the aorta to the LAD beyond a narrowing at `0.42` |
| | `beat`, `breathe`, `fibrillate` (continuous) | | one shared rhythm for the scene: atria before ventricles, valves in step; ribs and diaphragm follow the lungs |
| brain | `infarct`, `bleed`, `oedema`, `atrophy` | | pale core with a pink penumbra; haematoma pushing its surroundings; swelling; wider sulci and ventricles |
| | `lesion` | `type`: `"tumour"` \| `"plaque"` | plaque is the default for cord white matter and `periventricular…` anchors; at `cerebellopontineAngle` it is a smooth tan schwannoma |
| | `wave` (3), `activate` (0.8) | | spreading ring; warm glow |
| nerve | `demyelinate` (1.2), `degenerate`, `fire` (continuous), `lesion` | `lesion` needs `type: "tumour"` outside brain-base | sheath lost in segments; grey thinning beyond `at`; pulses, blocked at a damaged point |
| airway | `constrict` (1.2), `widen` (1), `collapse` (1.6) | | wall narrows, opens or falls in; on `pharynx` the tongue and soft palate fall back too |
| | `plug` (1.1), `clear` (1.8), `aspirate` (1.8) | | mucus; mucus moving up and out; food or fluid moving down to `at` |
| valve | `stenose` (1.4), `leak` (0.5), `vegetate` (1.3), `replace` (1.2) | | thick stiff leaflets; backward jet (timed with `beat`); infected clumps; prosthetic ring |
| skin | `burn` (1.2), `ulcerate` (1.6) | | `amount` sets the depth: red → blistered → charred; crater from skin to bone |
| | `incise` (1.2), `graft` (1), `heal` (2) | `incise`: `to` anchor | cut line from `at` to `to` (on `abdomen-anterior` one continuous line, e.g. `midlineUpper` → `midlineLower`); meshed graft; closes to a scar. In `skin-layers`, `swell`/`inflame` on one layer lifts the layers above it as a block, so layers stay in contact |
| implant | `insert` (1.4) | `dir` | slides in along its axis. Hidden before its `insert`; leads and drains thread in. In `hip-replacement` and `knee-replacement` the joint opens 0.8 s before the first `insert` (femur held to the side; knee bent) and closes in 1 s after the last one, so leave that time free |
| | `loosen` (0.6) | | rocks slightly in ghosted bone, with a dark line at its edge |
| space | `air` (1.4) | | dark translucent gas. `pressure` on `lateralVentricles` widens the ventricles (hydrocephalus). `effuse` and `bleed` in a pleural space fill from the bottom to a curved level; `bleed` in `subarachnoidSpace` pools around the circle of Willis |

A `pain` marker whose anchor would float in empty space is moved on to the nearest visible structure.

**Direction keywords in close-ups**: `"superior" | "inferior" | "medial" | "lateral" | "anterior" | "posterior" | "proximal" | "distal" | "up" | "down" | "left" | "right"` or a number (degrees, 0 = screen right, 90 = up). Each scene declares how anatomical directions map to the screen; out-of-plane directions are drawn with the ⊙ (toward viewer) / ⊗ (away) convention.

**State model**: actions are cumulative. The renderer computes, for time *t*, the state of each structure by applying (in order) every action whose `t ≤` current time, tweening over `dur`. Scrubbing backwards must work.

### 1.4 `micro` phase
```js
{
  type: "micro", label: "Cellular response", duration: 9, tissue: "ligament",
  stages: [
    { t: 0,   stage: "healthy" }, { t: 1.2, stage: "overload" }, { t: 2.2, stage: "failure" },
    { t: 3.4, stage: "haemorrhage" }, { t: 4.6, stage: "inflammation" }, { t: 6.2, stage: "proliferation" }, { t: 7.8, stage: "remodelling" }
  ],
  timeLabels: [ { t: 4.6, text: "0–5 days" }, { t: 6.2, text: "5 days – 6 weeks" }, { t: 7.8, text: "6 weeks – 12+ months" } ],   // optional clock overlay
  captions: [ ... ]
}
```
`tissue` ∈ MICRO_TISSUES and every `stage` must be in that tissue's list (any subset, in order).
Optional `variant` (see MICRO_VARIANTS): `variant: "intra-articular"` for ligament/tendon inside a synovial joint (ACL, PCL, LHB) — the clot is diluted by synovial fluid, a synovial cap forms on each stump and **no bridging scar forms**; use it whenever your captions say the tissue does not heal across the gap. `variant: "generic"` on `fascia` swaps the plantar-fascia labels ("Calcaneus", "Heel fat pad", flexor digitorum brevis, calcaneal spur) for neutral ones ("Bone", "Fat", "Muscle", no spur); use it for any fascia or aponeurosis that is not the plantar fascia (e.g. the abdominal wall in groin pain). Each stage shows a clearly different, labelled microscopic state (e.g. *inflammation*: platelets → neutrophils → macrophages; *proliferation*: fibroblasts laying down disorganised type III collagen + new capillaries; *remodelling*: aligned type I collagen along the line of load). The engine shows the stage name as a small chip.

Neuro and vessel variants (stages in *italics* exist only in the variants named: see `MICRO_VARIANT_STAGES`, checked by the validator):

| Tissue | `variant` | Shows | Use for |
|---|---|---|---|
| `nerve` | `immune` | *`immune-attack`*: antibodies and white cells strip the myelin; `axonal-injury`; *`remyelination`* with thin new myelin. No squeezing masses | Guillain-Barré syndrome |
| `nerve` | `immune-chronic` | the same with repeated damage: layered Schwann cells, lost axons, incomplete repair | CIDP |
| `nerve` | `inherited` | thin patchy myelin, then slow axon loss from the far end; no immune cells | Charcot-Marie-Tooth disease |
| `nerve` | `root-contact` | an artery dents the root; bare fibres; *`cross-firing`* sparks jump between fibres (no conduction-block chip) | trigeminal neuralgia |
| `neurodegeneration` | `intracellular` | inclusions inside neurones, none between cells | Huntington's disease, cerebellar ataxia |
| `neurodegeneration` | `glial` | tau in neurones and alpha-synuclein in oligodendrocytes | atypical parkinsonism |
| `artery` | `dissection` | *`wall-tear`* → *`wall-haematoma`* → `thrombosis` → *`embolism`*; no LDL or plaque | cervical artery dissection (also fits an aortic dissection) |
| `artery` | `aortic-dissection` | *`wall-tear`* → *`wall-haematoma`*; same picture as `dissection`, labels for the aorta (false and true channel) | aortic dissection |
| `artery` | `pulmonary` | *`wall-thickening`* → *`narrowed`*; small lung artery among air sacs, muscle then lining thicken | pulmonary hypertension |

`nerve` without a variant still means outside compression (two masses). Tissue `muscle-nociceptor` (`healthy`, `nociceptor-activation`, `sensitisation`, `recovery`) shows a muscle, its pain endings and the relay neurone: use it for "muscle input", not `trigeminovascular`. A variant may be a whole scene of its own: `variants` in `tissue/*.js`, chip names in `VARIANT_LABELS` (micro/index.js).

---

## 2. Engine modules & public APIs

```
js/anim/
  catalogue.js        QC    — ids (read-only for everyone else)
  index.js            A1    — public entry: mountAnimation(), renderStoryboard()
  player.js           A1    — timeline, transport controls, chapters, captions, speed, keyboard, reduced motion
  camera.js           A1    — viewBox tweening, zoom phase, cross-fade
  timeline.js         A1    — phase scheduling, slowmo time-remap, easing helpers (shared utils)
  rig.js              A2    — renderFigure(), poseAt(), skeleton geometry, body target resolution
  poses.js            A2    — POSE_PRESETS angle tables (both views)
  props.js            A2    — prop & environment drawings
  moi.js              A2    — renders a moi phase frame (actors, props, forces, highlights, impacts)
  closeup.js          A8    — renders a closeup phase frame from a scene file + actions (all structure types & actions)
  closeup-fx.js       A8    — shared effect primitives (tear, fracture lines, glow, bleed, arrows, labels)
  scenes/<id>.js      A3–A6, A8 — one declarative file per SCENES id
  micro/index.js      A7    — renderMicroFrame(g, phase, t, ctx) (alias renderMicro); renderMicroStage() for single-stage previews
  micro/<tissue>.js   A7, A9 — one module per MICRO_TISSUES id
```

### 3-D renderers (`js/anim/gl/`, WebGL 2, no libraries)
- `core.js` GL context, programs, shadows · `body.js` skinned people (`assets/3d/body-*.bin`) · `moi3d.js` mechanism scenes, props, rooms
- `closeup3d.js` anatomical close-ups from `assets/3d/scene-<id>.bin` (built by `tools/assets3d/`; licences in `assets/3d/LICENCE.md`). `build_scenes_spine.py` bakes `thoracic-sagittal`. `add_anchors.py` writes extra catalogue anchors into baked files; run it again after `build_scenes.py`
- `cells3d.js` ray-cast tissue renderer (tubes, cells, bone/cartilage/growth-plate blocks) · `micro3d.js` stage blending, labels, camera · `tissue/*.js` one scene per micro tissue: `{ rest, ends, build(s, x, L), labels, cam, env, hud }`
- The SVG renderers below stay as the fallback (no WebGL 2, or `?anim3d=0`). A frame renderer opts in by returning `paint3d(w, h, cam)`; its SVG then carries only labels and force arrows.
- Playback is paced to reading speed (`timeline.js` `paceForReading`): authored durations set the rhythm, captions set the minimum time on screen.
- Falls: `fall-sideways` and `foosh` are the LANDED positions; the topple comes from interpolation. `foosh` is tipped automatically until hands and feet both touch the ground. Do not add `lift`/`grounded: false` to a fall.

### Public API (consumed by the injury page)
```js
import { mountAnimation, renderStoryboard } from "./anim/index.js";
const player = mountAnimation(containerEl, injury.animation, { autoplay: false, loop: false });
player.play(); player.pause(); player.seek(seconds); player.destroy();
renderStoryboard(containerEl, injury.animation, { frames: 6 });   // static key-frame strip (reduced motion / print)
```
```js
import { renderFigure } from "./anim/rig.js";   // static figure for exercise illustrations
const svg = renderFigure({ view: "lateral", pose: "ex-bridge", joints: {}, props: ["mat"], width: 160, height: 120 });
container.append(svg);
```

### Internal frame contract (so modules can be built in parallel)
- **A2 → A1**: `renderMoiFrame(g, phase, t, ctx)` draws into SVG group `g` (world units cm; ground y = 0, y up — `moi.js` applies the flip). Returns `{ bbox: {x, y, w, h}, targets: { kneeR: [x, y], ... } }` so the camera can frame and zoom.
- **A8 → A1**: `renderCloseupFrame(g, phase, t, ctx)` draws the scene in its own viewBox units; returns `{ viewBox: [x, y, w, h], anchors }`.
- **A7 → A1**: `renderMicroFrame(g, phase, t, ctx)` draws in a 800 × 450 coordinate space.
- `ctx` = `{ reducedMotion, width, height, defs }` where `defs` is a shared `<defs>` element for gradients/filters (prefix every id with the module name to avoid collisions, e.g. `closeup-glow`).
- Every `render*Frame` must be **pure and idempotent**: called many times per second with arbitrary `t` (including going backwards). Clear and redraw, or diff — but never accumulate.

Stage is 16:9 (`viewBox 0 0 800 450` for the composited view); the player scales it responsively. Captions are HTML overlays (not SVG text) so they wrap and are screen-reader friendly (`aria-live="polite"`).

---

## 3. Visual style rules
- Calm, clinical, legible at 360 px wide. No gore. Blood = dark red tint, not splatter.
- Figure (SVG fallback only; the 3-D figures are realistic people): smooth capsule-limbed mannequin, near limbs brighter than far limbs, clear joint centres, subtle shading. Kit colours from `--fig-*`.
- Close-ups: atlas-style anatomical illustration — flat fills with a soft inner gradient and a darker edge stroke; fibre texture on ligaments/tendons/muscles (thin parallel lines along the axis); bones with a cortical rim and faint trabecular texture. Use `--anat-*` tokens only.
- Injury effects use `--fx-*` tokens. The injured structure must be unmistakable at the key moment (highlight + label).
- Labels: 13–15 px equivalent, sentence case, leader lines, never overlapping the structure they name; avoid more than 4 labels visible at once.
- Respect `prefers-reduced-motion`: player starts paused, offers the storyboard, and transitions become cuts.

---

## 4. Scene file format (`js/anim/scenes/<id>.js`)

Declarative data + optional custom drawing. The close-up renderer (A8) draws every structure **by type** and applies actions generically, so scene authors mostly provide geometry.

```js
export default {
  id: "knee-anterior",
  viewBox: [0, 0, 800, 450],      // REQUIRED: every scene uses the 16:9 stage coordinate space (800 × 450)
  // how anatomical directions map to screen unit vectors (y down); "out"/"in" = toward/away from viewer
  directions: { medial: [1, 0], lateral: [-1, 0], superior: [0, -1], inferior: [0, 1], proximal: [0, -1], distal: [0, 1], anterior: "out", posterior: "in" },
  backdrop: [ { d: "M ... Z", fill: "skin", opacity: 0.35 } ],  // decorative silhouette: fill ∈ skin|soft|fat|fluid|none
  structures: {
    // closed shapes
    femur:  { type: "bone", d: "M ... Z", z: 1 },                       // z = paint order (low first)
    medialMeniscus: { type: "cartilage", d: "M ... Z", axis: [[x1, y1], [x2, y2]], z: 4 },   // axis needed for tear/lesion `at`
    vastusMedialis: { type: "muscle", d: "M ... Z", axis: [[x1, y1], [x2, y2]], fibreAngle: 20, z: 2 },  // axis origin→insertion
    // bands (ligament, tendon, nerve, vessel, fascia, capsule may also be bands)
    acl: { type: "ligament", from: [x, y], to: [x, y], width: 14, bend: 0, z: 5 },     // straight/curved band; bend = true perpendicular bow at the midpoint (px), sign: + bows toward (−dy, +dx) of the from→to direction
    sciaticNerve: { type: "nerve", points: [[x, y], [x, y], [x, y]], width: 8, z: 3 }, // polyline centreline (smoothed)
    // ellipses
    prepatellarBursa: { type: "bursa", cx, cy, rx, ry, rotate: 0, z: 6 },
    disc: { type: "disc", cx, cy, rx, ry, rotate: 0, nucleus: { rx, ry, dx: 0, dy: 0 }, z: 3 },
    // hidden-until-used spaces
    jointSpace: { type: "space", d: "M ... Z", z: 0 },
    otoconia: { type: "particles", cx, cy, r: 6, count: 8, z: 9 },
    // any structure may add: label: [x, y] (preferred label anchor), ghost: true (draw at 35 % opacity by default),
    //                        draw(g, state, api) for fully custom rendering (escape hatch — use sparingly)
  },
  anchors: { lateralFemoralCondyle: [x, y], ... }   // EVERY anchor listed in catalogue.js for this scene
};
```
Rules for scene authors:
1. Implement **every** structure and anchor listed for your scene in `catalogue.js`, using exactly those ids and types. Decorative extras are allowed but must not be targetable ids.
0. `viewBox` is always `[0, 0, 800, 450]`. Keep the anatomy inside roughly x 140–660 so labels have room on both sides.
2. Anatomically faithful proportions and relationships (attachments in the right place, correct layering). Reference a standard atlas view; label the view orientation in the file header comment.
3. Bands must run attachment-to-attachment so `tear at: 0.5` really is mid-substance and `avulse end: "to"` pulls off the distal attachment.
4. Check your scene visually: `node tools/render-scene.mjs <scene-id>` writes PNGs to `tools/output/` (static preview, all structures labelled) — open them with the Read tool and iterate until it looks like a clean atlas illustration.


**Advanced/optional fields** supported by the renderer (`kind` for vessels artery|vein, `visible`/`hidden`, `epiphysis` linking a physis to its bone, `fillRule`, per-action `hold`, `accelerate` direction semantics, cartilage tear orientation, longer default `dur` for slow processes such as bleed/stress/herniate) are documented in the header comment of `js/anim/closeup.js` — that header is authoritative.

## 5. Micro module format (`js/anim/micro/<tissue>.js`)
```js
export default {
  id: "ligament",
  render(g, { stage, progress, prevStage, t, ctx }) { /* draw 800×450 */ }
};
```
`stage` = current stage id, `progress` 0–1 through the stage (for in-stage motion), `prevStage` for cross-fades. Must be deterministic (seeded randomness only — use the `rng(seed)` helper exported by `micro/index.js`).
