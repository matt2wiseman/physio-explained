/**
 * Scene: thorax-ribs — RIGHT chest wall, LATERAL view (ribs 5–11 with the lower thoracic spine and sternum)
 * (atlas convention after Netter "Thoracic wall: lateral view" / "Intercostal nerves and arteries" and the lateral
 * chest radiograph for rib projection).
 *   - Viewer at the patient's right side: ANTERIOR (sternum, costal cartilages) is screen RIGHT, POSTERIOR (spine,
 *     rib angles) is screen LEFT, superior = up. Lateral = toward the viewer ("out"), medial = "in".
 *   - Ribs: head on the vertebral bodies (rib n at the T(n−1)/Tn disc; ribs 10–12 on their own body), neck running
 *     back to the tubercle on the transverse process, the angle the most posterior point, then the shaft sweeping
 *     down and forward to the costochondral junction. Ribs 5–7 cartilages reach the sternum; 8–10 join the cartilage
 *     above (costal margin); 11 (and 12, decorative) float in the abdominal wall.
 *   - Layering (deep → superficial): pleural space (inferior reflection rib 8 anteriorly, rib 10 mid-axillary, rib 12
 *     posteriorly); vertebrae; intercostal muscles filling the spaces (external intercostal fibres run down and
 *     forward); intercostal vein/artery/nerve in the costal groove along the INFERIOR border of the rib above (VAN,
 *     nerve lowest); internal oblique reaching up to the INFERIOR borders of ribs 10–12 and the costal margin (tucked
 *     under the rib edge so it reads as attaching to it); ribs; costal cartilages; sternum; costovertebral and
 *     costotransverse joints; then the ghosted superficial layer: serratus anterior (slips on ribs 5–9 converging on the
 *     inferior angle of the scapula), external oblique (slips on ribs 5–12 interdigitating with serratus and latissimus,
 *     fibres down and forward) and latissimus dorsi.
 * Scale ≈ 1.25 px/mm vertically, widened ≈ 1.6× horizontally so the chest wall reads on a 16:9 stage.
 * Muscle axes run origin → insertion:
 *   internalOblique   iliac crest / thoracolumbar fascia (0) → inferior border of rib 10 at rib10Inferior (1)
 *   intercostals      along the 7th intercostal space, posterior (0) → anterior (1); at≈0.4 is the lateral 7–8 space
 *                     (only the 7–8 space is the strain/frame poly; the named structure fills all spaces 5–6 … 10–11)
 *   externalOblique   lower-rib slips → aponeurosis / iliac crest;  serratusAnterior  ribs → scapula;
 *   latissimusDorsi   thoracolumbar fascia / iliac crest → humerus (axilla)
 * Band conventions: intercostalNerve  intervertebral foramen T7/8 (from) → anterior chest wall (to).
 */

/* ---------- geometry helpers (module-local; the default export is plain data) ---------- */
const r = (n) => Math.round(n * 10) / 10;
const pt = (p) => `${r(p[0])},${r(p[1])}`;
/** Catmull-Rom spline through points → cubic Bézier path. A point [x, y, 1] is a sharp corner. */
function spline(pts, closed = true) {
  const n = pts.length, s = 1 / 6, at = (i) => (closed ? pts[(i + n) % n] : pts[Math.min(n - 1, Math.max(0, i))]);
  let d = `M${pt(pts[0])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) * s, p1[1] + (p2[1] - p0[1]) * s];
    const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) * s, p2[1] - (p3[1] - p1[1]) * s];
    d += ` C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return closed ? d + " Z" : d;
}
function normalAt(c, i) {
  const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  return [-dy / l, dx / l];
}
const offset = (c, d) => c.map((p, i) => { const n = normalAt(c, i), di = typeof d === "function" ? d(i) : d; return [p[0] + n[0] * di, p[1] + n[1] * di]; });
const ribbon = (c, w) => spline([...offset(c, w), ...offset(c, (i) => -(typeof w === "function" ? w(i) : w)).reverse()]);
const ellipse = (cx, cy, rx, ry) => spline(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * Math.PI; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }));
const lerp2 = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const R2 = (p) => [r(p[0]), r(p[1])];

/* ---------- ribs ---------- */
// yh = height of the rib head (T(n−1)/Tn disc); C = anterior end (costochondral junction, or tip of a floating rib)
const RIB = {
  4: { yh: -17, C: [560, 122] }, 5: { yh: 15, C: [555, 160] }, 6: { yh: 47, C: [550, 198] }, 7: { yh: 79, C: [540, 236] },
  8: { yh: 111, C: [525, 270] }, 9: { yh: 143, C: [505, 300] }, 10: { yh: 181, C: [480, 328] },
  11: { yh: 213, C: [392, 366], float: true }, 12: { yh: 245, C: [300, 384], float: true }
};
const SHAFT_N = 14;
/** Point on the shaft of rib n at t (0 = angle, 1 = anterior end). Descends steeply behind, flattens in front. */
function shaftAt(n, t) {
  const { yh, C } = RIB[n], A = angleOf(n);
  return [A[0] + (C[0] - A[0]) * Math.pow(t, 1.4), A[1] + (C[1] - A[1]) * (1 - Math.pow(1 - t, 1.7))];
}
const headOf = (n) => [232, RIB[n].yh];
const tubOf = (n) => [202, RIB[n].yh + 5];
const angleOf = (n) => (RIB[n].float ? [176, RIB[n].yh + 18] : [165, RIB[n].yh + 21]);
/** Rib centreline: head → tubercle → angle → shaft → anterior end. */
function ribLine(n) {
  const pts = [headOf(n), RIB[n].float ? lerp2(headOf(n), angleOf(n), 0.5) : tubOf(n)];
  for (let k = 0; k <= SHAFT_N; k++) pts.push(shaftAt(n, k / SHAFT_N));
  return pts;
}
const ribW = (n) => (i) => {
  const last = SHAFT_N + 2, f = RIB[n].float;
  if (i === 0) return 5.6; if (i === 1) return 4.4; if (i === 2) return 5.6;
  const u = (i - 2) / SHAFT_N;
  return f ? 6.2 - 2.6 * Math.pow(u, 2) : 6 + 1.2 * u + (i === last ? 0.3 : 0);
};
const ribD = (n) => ribbon(ribLine(n), ribW(n));
/** Parameter t of rib n whose shaft x is closest to x. */
function tAtX(n, x) { let best = 0, bd = Infinity; for (let k = 0; k <= 400; k++) { const t = k / 400, d = Math.abs(shaftAt(n, t)[0] - x); if (d < bd) { bd = d; best = t; } } return best; }
const ribAtX = (n, x) => shaftAt(n, tAtX(n, x));
/** Point on the inferior (or superior, sign −1) border of rib n at x. */
function ribBorder(n, x, sign = 1, inset = 0) {
  const t = tAtX(n, x), p = shaftAt(n, t), q = shaftAt(n, Math.min(1, t + 0.01)), o = shaftAt(n, Math.max(0, t - 0.01));
  const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, nrm = [-dy / l, dx / l]; // points down-ish for a forward-running rib
  const s = nrm[1] >= 0 ? 1 : -1, w = 6.4 - inset;
  return [p[0] + nrm[0] * s * sign * w, p[1] + nrm[1] * s * sign * w];
}

/* ---------- costal cartilages (centrelines, from the costochondral junction) ---------- */
const CART = {
  4: [RIB[4].C, [590, 114], [612, 104], [628, 95]],
  5: [RIB[5].C, [585, 152], [610, 138], [628, 126]],
  6: [RIB[6].C, [580, 190], [606, 173], [630, 154]],
  7: [RIB[7].C, [570, 228], [596, 213], [618, 195], [634, 178]],
  8: [RIB[8].C, [552, 262], [575, 248], [592, 228]],
  9: [RIB[9].C, [530, 292], [552, 279], [570, 255]],
  10: [RIB[10].C, [505, 320], [526, 306], [546, 284]],
  11: [RIB[11].C, [404, 372]]
};
const CART_D = Object.entries(CART).map(([n, c]) => ribbon(c, (i) => (+n === 11 ? 4 - i : 5.6 - (i / c.length) * 0.8))).join(" ");

/* ---------- vertebrae (lateral: body anterior = right, arch and spinous process behind) ---------- */
function vertebra(y0, y1, sp = 26) {
  return spline([
    [276, y0 + 1], [270, y0], [248, y0 + 0.5], [224, y0, 1], [216, y0 + 3], [210, y0 - 4], [199, y0 - 3, 1], [190, y0 + 4],
    [172, y1 - 2], [150, y1 + sp - 6], [143, y1 + sp, 1], [152, y1 + sp + 1], [176, y1 + 8], [196, y1 + 10, 1], [205, y1 + 3],
    [213, y1 - 7], [224, y1, 1], [248, y1 + 0.5], [270, y1], [276, y1 - 1], [278, (y0 + y1) / 2]
  ]);
}
const vBody = (n) => { const y0 = (RIB[n] ? RIB[n].yh : 15 + (n - 5) * 32) + 3; return [y0, y0 + 26]; };
const VD = (n) => { const [a, b] = vBody(n); return vertebra(a, b); };
const lumbar = (y0, y1) => spline([[284, y0 + 1], [276, y0], [250, y0 + 0.5], [226, y0, 1], [216, y0 + 4], [192, y0 + 6], [168, y0 + 8, 1], [166, y1 - 6, 1], [192, y1 - 4], [216, y1 - 6], [226, y1, 1], [250, y1 + 0.5], [276, y1], [284, y1 - 1], [286, (y0 + y1) / 2]]);

/* ---------- intercostal spaces (strip from centreline of rib n to centreline of rib n+1; ribs paint over the edges) ---------- */
function spaceStrip(n, extend = false) {
  const lo = n + 1, xEnd = RIB[lo].float ? RIB[lo].C[0] : RIB[lo].C[0];
  const up = [tubOf(n), angleOf(n)], dn = [tubOf(lo), angleOf(lo)];
  for (let k = 1; k <= 10; k++) up.push(shaftAt(n, (k / 10) * tAtX(n, xEnd)));
  for (let k = 1; k <= 10; k++) dn.push(shaftAt(lo, k / 10));
  if (extend) { up.push(CART[n][1], CART[n][2]); dn.push(CART[lo][1], CART[lo][2]); }
  if (RIB[lo].float) up.push([RIB[lo].C[0] + 8, RIB[lo].C[1] - 4]);
  const a = up[up.length - 1], b = dn[dn.length - 1];
  return spline([...up.slice(0, -1), [a[0], a[1], 1], [b[0], b[1], 1], ...dn.slice(0, -1).reverse()]);
}
const ICS = { 4: spaceStrip(4), 11: spaceStrip(11), 5: spaceStrip(5), 6: spaceStrip(6), 7: spaceStrip(7, true), 8: spaceStrip(8), 9: spaceStrip(9), 10: spaceStrip(10) };
// 7th intercostal space axis: from behind the angle to the costal cartilages
const ICS_A = lerp2(shaftAt(7, 0.12), shaftAt(8, 0.12), 0.5), ICS_B = lerp2(CART[7][1], CART[8][1], 0.5);
const ICS_04 = lerp2(ICS_A, ICS_B, 0.4);

/* ---------- intercostal neurovascular bundle of the 7th space (costal groove, inferior border of rib 7) ---------- */
const bundle = (inset) => {
  const pts = [[214, vBody(7)[1] + 3]]; // intervertebral foramen T7/8
  for (const x of [190, 172, 168, 185, 225, 280, 340, 400, 455, 505]) pts.push(ribBorder(7, x, 1, inset));
  pts.push(lerp2(CART[7][1], CART[8][1], 0.4), lerp2(CART[7][2], CART[8][2], 0.4));
  return pts.map(R2);
};
const NERVE = bundle(-1.5);          // nerve lowest, peeking below the rib edge
const ARTERY = bundle(2.2), VEIN = bundle(5);

/* ---------- internal oblique (deep to EO; attaches to the inferior borders of ribs 10–12 and the costal margin) ---------- */
const IO_TOP = [
  [226, 300, 1],
  ...[236, 252].map((x) => ribAtX(12, x)), ribAtX(11, 268),
  ...[290, 318, 345, 370].map((x) => ribAtX(11, x)), [RIB[11].C[0] + 6, RIB[11].C[1]],
  ...[392, 420, 450, 474].map((x) => ribAtX(10, x)),
  CART[10][1], CART[10][2], CART[10][3], CART[9][3], [574, 240]
];
// fleshy part only: the muscle becomes aponeurosis about the anterior axillary line
const INT_OBL = spline([...IO_TOP.map((p, i) => (i === 0 ? p : R2(p))), [578, 262], [568, 330], [572, 400], [580, 462, 1], [222, 462, 1], [224, 380]]);

/* ---------- external oblique (slips on ribs 5–12; fleshy part ends at the aponeurosis) ---------- */
const EO_SLIP_X = { 5: 476, 6: 462, 7: 446, 8: 426, 9: 404, 10: 382, 11: 360, 12: 290 };
const eoTop = [];
for (let n = 5; n <= 12; n++) {
  const tip = n === 12 ? [RIB[12].C[0] - 6, RIB[12].C[1] - 3] : n === 11 ? ribAtX(11, EO_SLIP_X[11]) : ribAtX(n, EO_SLIP_X[n]);
  eoTop.push([r(tip[0]), r(tip[1] - 2), 1]);
  if (n < 12) { const nx = n === 11 ? ribAtX(12, 300) : ribAtX(n + 1, EO_SLIP_X[n + 1]); eoTop.push([r((tip[0] + nx[0]) / 2 + 16), r((tip[1] + nx[1]) / 2 + 6)]); }
}
const EXT_OBL = spline([[600, 172], [540, 160], ...eoTop, [292, 410], [306, 462, 1], [612, 462, 1], [618, 360], [622, 260], [616, 200]]);

/* ---------- serratus anterior (lower slips, ribs 5–9 → inferior angle of the scapula) ---------- */
const SA_X = { 5: 444, 6: 432, 7: 416, 8: 396, 9: 372 };
const saTeeth = [];
for (let n = 5; n <= 9; n++) {
  const tip = ribAtX(n, SA_X[n]);
  saTeeth.push([r(tip[0] + 4), r(tip[1] + 1), 1]);
  if (n < 9) { const nx = ribAtX(n + 1, SA_X[n + 1]); saTeeth.push([r((tip[0] + nx[0]) / 2 - 18), r((tip[1] + nx[1]) / 2 - 4)]); }
}
const SERRATUS = spline([[184, 66], [260, 62], [350, 68], [420, 82], [458, 100, 1], [452, 128], ...saTeeth, [330, 262], [260, 180], [206, 128], [186, 100]]);

/* ---------- latissimus dorsi (lateral part: free anterior border from the iliac crest up to the posterior axillary fold) ---------- */
const LAT = spline([[196, 128, 1], [240, 84], [290, 30], [322, -12, 1], [362, -12, 1], [346, 70], [330, 160], [316, 250], [306, 340], [304, 400], [312, 462, 1], [196, 462, 1]]);

/* ---------- pleura (parietal pleura lining the chest wall; inferior reflection 8 / 10 / 12) ---------- */
const PLEURA = spline([
  [170, -12, 1], [612, -12, 1], [616, 80], [622, 160], [614, 200],
  R2(ribAtX(8, 515)), R2(ribAtX(9, 440)), R2(ribAtX(10, 360)), R2(ribAtX(11, 280)), R2(ribAtX(12, 205)), [178, 262], [168, 180], [164, 80]
]);

/* ---------- sternum (body + xiphoid; lateral silhouette) ---------- */
const STERNUM = spline([[616, -12, 1], [650, -12, 1], [652, 40], [656, 100], [660, 160], [661, 186], [654, 196], [652, 214], [645, 236], [638, 230], [634, 208], [629, 193], [624, 160], [620, 100], [617, 40]]);

/* ---------- costovertebral & costotransverse joints ---------- */
const CVJ = [];
for (let n = 5; n <= 11; n++) { const h = headOf(n); CVJ.push(ellipse(h[0] + 1, h[1], 7.5, 6.2)); if (n <= 10) { const tb = tubOf(n); CVJ.push(ellipse(tb[0], tb[1], 5.6, 5)); } }

/* ---------- internal oblique axis: posterior fibres run up and forward, meeting the inferior border of rib 10 ---------- */
const IO_B = ribBorder(10, 462, 1, 1);
const IO_U = (() => { const p = ribAtX(10, 452), q = ribAtX(10, 472), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; })(); // ⟂ to the rib, pointing up
const IO_A = [IO_B[0] - IO_U[0] * 175, IO_B[1] - IO_U[1] * 175];

/* ---------- anchors ---------- */
const rib7Lat = ribBorder(7, ICS_04[0], 1, 3);

export default {
  id: "thorax-ribs",
  viewBox: [0, 0, 800, 450],
  directions: { anterior: [1, 0], posterior: [-1, 0], superior: [0, -1], inferior: [0, 1], proximal: [0, -1], distal: [0, 1], lateral: "out", medial: "in", up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] },
  backdrop: [
    { d: spline([[112, -12, 1], [118, 80], [126, 180], [130, 280], [122, 380], [118, 462, 1], [690, 462, 1], [694, 380], [686, 300], [678, 220], [682, 120], [690, 40], [694, -12, 1]]), fill: "skin", opacity: 0.35 }
  ],
  structures: {
    pleura: { type: "space", z: 0, visible: true, label: [420, 60], d: PLEURA },

    _vertebraT4: { type: "bone", z: 0.6, decorative: true, d: vertebra(-49, -23) },
    _vertebraT5: { type: "bone", z: 0.6, decorative: true, d: VD(5) },
    vertebraT6: { type: "bone", z: 0.7, label: [256, 63], d: VD(6) },
    vertebraT7: { type: "bone", z: 0.7, label: [256, 95], d: VD(7) },
    vertebraT8: { type: "bone", z: 0.7, label: [256, 127], d: VD(8) },
    _vertebraT9: { type: "bone", z: 0.6, decorative: true, d: VD(9) },
    _vertebraT10: { type: "bone", z: 0.6, decorative: true, d: VD(10) },
    _vertebraT11: { type: "bone", z: 0.6, decorative: true, d: VD(11) },
    _vertebraT12: { type: "bone", z: 0.6, decorative: true, d: VD(12) },
    _vertebraL1: { type: "bone", z: 0.6, decorative: true, d: lumbar(281, 313) },
    _vertebraL2: { type: "bone", z: 0.6, decorative: true, d: lumbar(320, 354) },
    _vertebraL3: { type: "bone", z: 0.6, decorative: true, d: lumbar(361, 396) },
    _vertebraL4: { type: "bone", z: 0.6, decorative: true, d: lumbar(403, 438) },

    // all six spaces are drawn; the 7–8 strip is the largest sub-path, so it carries the axis, fibres and strain frame
    intercostals: { type: "muscle", z: 1.2, axis: [R2(ICS_A), R2(ICS_B)], fibreAngle: 42, label: R2(ICS_04),
      d: [ICS[7], ICS[5], ICS[6], ICS[8], ICS[9], ICS[10]].join(" ") },
    _intercostals45: { type: "muscle", z: 1.25, decorative: true, fibreAngle: 42, axis: [R2(shaftAt(4, 0.1)), R2(RIB[5].C)], d: ICS[4] },
    _intercostals1112: { type: "muscle", z: 1.25, decorative: true, fibreAngle: 42, axis: [R2(shaftAt(11, 0.1)), R2(RIB[12].C)], d: ICS[11] },
    _intercostals56: { type: "muscle", z: 1.25, decorative: true, ghost: true, fibreAngle: 42, axis: [R2(shaftAt(5, 0.1)), R2(RIB[6].C)], d: ICS[5] },
    _intercostals67: { type: "muscle", z: 1.25, decorative: true, ghost: true, fibreAngle: 42, axis: [R2(shaftAt(6, 0.1)), R2(RIB[7].C)], d: ICS[6] },
    _intercostals89: { type: "muscle", z: 1.25, decorative: true, ghost: true, fibreAngle: 42, axis: [R2(shaftAt(8, 0.1)), R2(RIB[9].C)], d: ICS[8] },
    _intercostals910: { type: "muscle", z: 1.25, decorative: true, ghost: true, fibreAngle: 42, axis: [R2(shaftAt(9, 0.1)), R2(RIB[10].C)], d: ICS[9] },
    _intercostals1011: { type: "muscle", z: 1.25, decorative: true, ghost: true, fibreAngle: 42, axis: [R2(shaftAt(10, 0.1)), R2(RIB[11].C)], d: ICS[10] },

    _intercostalVein: { type: "vessel", kind: "vein", z: 1.5, decorative: true, points: VEIN, width: 4 },
    _intercostalArtery: { type: "vessel", kind: "artery", z: 1.55, decorative: true, points: ARTERY, width: 3.4 },
    intercostalNerve: { type: "nerve", z: 1.6, label: R2(ribBorder(7, 380, 1, -2)), points: NERVE, width: 3.6 },

    internalOblique: { type: "muscle", z: 1.7, axis: [R2(IO_A), R2(IO_B)], fibreAngle: 4, label: [505, 372], d: INT_OBL },

    _rib4: { type: "bone", z: 2, decorative: true, d: ribD(4) },
    rib5: { type: "bone", z: 2.1, label: R2(shaftAt(5, 0.62)), d: ribD(5) },
    rib6: { type: "bone", z: 2.1, label: R2(shaftAt(6, 0.62)), d: ribD(6) },
    rib7: { type: "bone", z: 2.1, label: R2(shaftAt(7, 0.62)), d: ribD(7) },
    rib8: { type: "bone", z: 2.1, label: R2(shaftAt(8, 0.62)), d: ribD(8) },
    rib9: { type: "bone", z: 2.1, label: R2(shaftAt(9, 0.62)), d: ribD(9) },
    rib10: { type: "bone", z: 2.1, label: R2(shaftAt(10, 0.62)), d: ribD(10) },
    rib11: { type: "bone", z: 2.1, label: R2(shaftAt(11, 0.6)), d: ribD(11) },
    _rib12: { type: "bone", z: 2, decorative: true, d: ribD(12) },

    costalCartilage: { type: "cartilage", z: 2.3, axis: [RIB[7].C, CART[7][4]], label: R2(CART[8][2]), d: CART_D },
    sternum: { type: "bone", z: 2.5, label: [640, 100], d: STERNUM },
    costovertebralJoint: { type: "capsule", z: 2.6, label: R2(headOf(7)), d: CVJ.join(" ") },

    serratusAnterior: { type: "muscle", z: 3, ghost: true, axis: [[410, 200], [200, 60]], fibreAngle: 0, label: [330, 110], d: SERRATUS },
    externalOblique: { type: "muscle", z: 3.2, ghost: true, axis: [[420, 250], [580, 450]], fibreAngle: 0, label: [520, 330], d: EXT_OBL },
    latissimusDorsi: { type: "muscle", z: 3.4, ghost: true, axis: [[230, 460], [330, -10]], fibreAngle: 0, label: [250, 330], d: LAT }
  },
  anchors: {
    rib7Angle: R2(angleOf(7)),
    rib7Lateral: R2(rib7Lat),
    rib7Anterior: R2(shaftAt(7, 0.9)),
    costochondralJunctions: R2(RIB[5].C),
    costovertebralJunction: R2(headOf(7)),
    rib10Inferior: R2(IO_B),
    rowerSite: R2(shaftAt(8, 0.22)),
    sternalBorder: [626, 150]
  }
};
