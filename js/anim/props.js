/**
 * Props & environments for the figure rig. OWNER: A2.
 * All drawing is in screen units: cm, x right, y DOWN, ground at y = 0. Colours are token-only (CSS vars in style).
 *   drawProp(g, type, pl, { view, t }) → bbox in world y-UP { x0, x1, y0, y1 }
 *   placeProp(type, body, hints, { view, frames, attach, seat }) → placement (or array) for a PROPS id
 *   placeStaticProps(ids, body, hints, { view, seat }) → placements for a static exercise figure (auto chair when seated)
 *   drawEnvironment(g, id, { view, ref, frames }) → quiet backdrop drawn ≈ x −1500…1500 (ref = reference body for alignment)
 */
import { PROPS, ENVIRONMENTS } from "./catalogue.js";
import { targetFrames, hullPath, TABLE_UP } from "./rig.js";

export const PROP_IDS = PROPS;
export const ENV_IDS = ENVIRONMENTS;
export const SUPPORT_PROPS = ["chair", "bench", "box", "plyo-box", "step", "kerb", "car-seat", "stairs", "hospital-bed", "wheelchair", "treadmill", "static-cycle", "table", "parallel-bars"];
const BALL_R = { "ball-soccer": 11, "ball-basketball": 12, "ball-rugby": 10, "ball-cricket": 3.6, "ball-tennis": 3.4, "ball-volleyball": 10.5 };

const NS = "http://www.w3.org/2000/svg";
const f2 = (n) => (Math.round(n * 100) / 100).toString();
function E(g, tag, a) { const e = document.createElementNS(NS, tag); for (const k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]); g.append(e); return e; }
const mx = (a, p, b) => `color-mix(in srgb, var(${a}) ${p}%, var(${b}))`;
const S = (fill, stroke, sw, extra = "") => `fill: ${fill || "none"};${stroke ? ` stroke: ${stroke}; stroke-width: ${sw};` : ""} ${extra}`;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const deg = (v) => (Math.atan2(v[1], v[0]) * 180) / Math.PI;

const C = {
  equip: mx("--stage-ink-2", 24, "--stage-bg-2"), equipEdge: mx("--stage-ink-2", 60, "--stage-bg"),
  metal: "var(--stage-ink-2)", light: "var(--stage-ink)", plate: mx("--stage-ink-2", 34, "--stage-bg"),
  wood: mx("--anat-fat", 40, "--stage-bg-2"), woodEdge: mx("--anat-fat", 30, "--stage-bg"),
  pad: mx("--fig-kit-far", 55, "--stage-bg-2"), padEdge: mx("--fig-kit-far", 70, "--stage-bg"),
  grip: mx("--stage-bg", 70, "--stage-ink-2"), band: mx("--fx-inflame", 78, "--fig-opponent"),
  ski: "var(--fig-opponent)", grid: "var(--stage-grid)"
};

/* ---------------- geometry helpers on a built body ---------------- */
function bottomNear(body, units, xc, hw) {
  let m = Infinity;
  for (const pc of body.pieces) if (units.includes(pc.unit)) for (const q of pc.s) { const [x, y] = body.pr(q.w); if (Math.abs(x - xc) <= hw + q.r * 0.4) m = Math.min(m, y - q.r); }
  return m;
}
function extentOf(body, units) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const pc of body.pieces) if (!units || units.includes(pc.unit)) for (const q of pc.s) { const [x, y] = body.pr(q.w); x0 = Math.min(x0, x - q.r); x1 = Math.max(x1, x + q.r); y0 = Math.min(y0, y - q.r); y1 = Math.max(y1, y + q.r); }
  return { x0, x1, y0, y1 };
}
const tp = (body, id) => body.targets[id]; // world y-up

/* ---------------- placement ---------------- */
function supportPlace(type, body, target, view) {
  const m = body.facing;
  const unitsFor = { pelvis: ["torso"], upperBack: ["torso"], lowBack: ["torso"], heels: ["legR", "legL"], footR: ["legR"], footL: ["legL"], kneeR: ["legR"], kneeL: ["legL"], shinR: ["legR"], shinL: ["legL"], handL: ["armL"], handR: ["armR"] };
  let xc, top;
  if (target === "heels") { xc = (tp(body, "heelR")[0] + tp(body, "heelL")[0]) / 2; top = bottomNear(body, unitsFor.heels, xc, 9); }
  else if (target === "pelvis") { xc = tp(body, "pelvis")[0] - m * 3; top = bottomNear(body, unitsFor.pelvis, xc, 10); }
  else if (unitsFor[target]) { xc = tp(body, target)[0]; top = bottomNear(body, unitsFor[target], xc, target.startsWith("foot") ? 12 : 9); }
  else { // higher foot, else in front
    const r = bottomNear(body, ["legR"], tp(body, "footR")[0], 12), l = bottomNear(body, ["legL"], tp(body, "footL")[0], 12);
    if (Math.max(r, l) > 5) { const R = r >= l; xc = tp(body, R ? "footR" : "footL")[0]; top = Math.max(r, l); }
    else { const ext = extentOf(body); xc = (m > 0 ? ext.x1 : ext.x0) + m * 35; top = type === "step" ? 20 : type === "kerb" ? 15 : 40; }
  }
  if (!isFinite(top)) top = 40;
  top = Math.max(4, top);
  const W = { chair: 44, bench: 112, box: 46, "plyo-box": 56, step: view === "anterior" ? 86 : 64, kerb: 60, "car-seat": 50, stairs: 28 }[type] || 46;
  let x = xc;
  if (type === "chair" && view !== "anterior") x = xc + m * 6;
  if (type === "bench" && target === "upperBack") x = xc - m * 22;
  return { type, x, y: -top, w: W, h: top, facing: m, view, body, target };
}

/* ---------------- hospital equipment ----------------
 * One geometry for both renderers: placeClinic() finds the equipment's place in the room from the body, clinicPrims() returns boxes,
 * cylinders and ellipsoids in world cm { k: "box" | "cyl" | "sph", o: centre, b: [X, Y, Z] half axes, m: material name }.
 * gl/moi3d.js lights them; the SVG fallback and the exercise cards project them flat (drawClinic). */
export const CLINIC = ["hospital-bed", "walking-frame", "walking-stick", "crutches", "wheelchair", "drip-stand", "monitor", "ventilator", "pillow", "treadmill", "static-cycle", "table", "cup", "oxygen-mask", "tracheostomy", "parallel-bars",
  "_tilt", "_trainer", "_armcycle", "_bedcycle", "_towel", "_obstacle"];
/** Equipment that stays where it is in the room; everything else goes with the person. */
export const CLINIC_FIXED = ["hospital-bed", "drip-stand", "monitor", "ventilator", "treadmill", "static-cycle", "table", "cup", "parallel-bars", "_tilt", "_armcycle", "_bedcycle", "_towel", "_obstacle"];
export const TREAD_H = 14;
/** Things a pose needs that the author did not list. */
export function autoProps(pose, listed = [], onBed = false) {
  const h = pose.hints || {}, has = (...t) => t.some((x) => listed.includes(x)), out = [];
  if (onBed && !has("hospital-bed")) out.push("hospital-bed");
  if (h.tilt && !onBed) out.push("_tilt");
  if (h.pillow && !has("pillow")) out.push("pillow");
  if (h.trainer) out.push("_trainer");
  if (h.armCycle) out.push("_armcycle");
  if (h.cycle === "bed") out.push("_bedcycle");
  if (h.cycle === "seat" && !has("static-cycle", "bike")) out.push("static-cycle");
  if (h.towel) out.push("_towel");
  if ((h.table || h.lean) && !has("table", "desk", "walking-frame", "parallel-bars") && !(h.lean && has("chair", "bench", "wall"))) out.push("table");
  if (h.obstacle && !has("step", "box", "hurdle", "kerb", "foam-roller")) out.push("_obstacle");
  return out;
}
const vA = (...a) => a.reduce((p, q) => [p[0] + q[0], p[1] + q[1], p[2] + q[2]]), vM = (a, k) => [a[0] * k, a[1] * k, a[2] * k], vS = (a, b) => vA(a, vM(b, -1)), vL = (a) => Math.hypot(...a), vN = (a) => vM(a, 1 / (vL(a) || 1));
const vD = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], vX = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** World position and directions of a closed hand. */
export function grip(body, s) {
  const f = body.frames["hand" + s], S = body.scale, d = worldDir(body), pd = vM(f.l, s === "R" ? 1 : -1);
  return { p: body.place(vA(body.pts["wrist" + s], vM(f.u, 7.6 * S), vM(pd, 2.6 * S))), u: d(f.u), a: d(f.a), n: d(pd) };
}
const worldDir = (body) => { const o = body.place([0, 0, 0]); return (v) => vS(body.place(v), o); };
export function placeClinic(type, body, hints = {}, opts = {}) {
  const S = body.scale, pose = body.pose, d = worldDir(body), W = (id) => body.place(body.pts[id]), pel = W("pelvis"), bed = pose.bed;
  const lat = body.view !== "anterior", TO = lat ? [0, 0, -1] : [1, 0, 0], RT = lat ? [1, 0, 0] : [0, 0, 1];
  let f = d(body.frames.pelvis.a); f = Math.hypot(f[0], f[2]) > 0.35 ? vN([f[0], 0, f[2]]) : vN([d(body.frames.pelvis.u)[0], 0, d(body.frames.pelvis.u)[2]]);
  const r = vN(vX(f, [0, 1, 0])), P = { type, clinic: true, S, f, r, pel, lat }; // r: the person's right (unless the figure is mirrored)
  const hd = body.frames.head, hs = S * (body.kit.head || 1), face = { o: body.place(hd.o), u: d(hd.u), a: d(hd.a), l: d(hd.l), hs };
  const bedPt = (s, n, y = 0) => [bed.o[0] + bed.ax[0] * s + bed.nx[0] * n, y, bed.o[1] + bed.ax[1] * s + bed.nx[1] * n];
  const ground = (v) => [v[0], 0, v[2]];
  switch (type) {
    case "hospital-bed": {
      if (!bed) return null;
      let hn = null; if (pose.side) { const c = body.place(body.pts.cranium), q = (c[0] - bed.o[0]) * bed.ax[0] + (c[2] - bed.o[1]) * bed.ax[1]; hn = { s: q, y: c[1] - 9.2 * hs, low: Math.min(...["cranium", "face"].map((k) => body.place(body.pts[k])[1])) }; }
      return { ...P, bed, cot: !!bed.cot, back: pose.back || 0, head: hn, gown: !!opts.static };
    }
    case "walking-frame": { const held = pose.aid > 0.5 || opts.held, h = 80 * S; const g = held ? ["R", "L"].map((s) => grip(body, s).p) : [1, -1].map((k) => vA(ground(pel), vM(f, 36 * S), vM(r, k * 24 * S), [0, h, 0])); return { ...P, g }; }
    case "walking-stick": { const s = /R$/.test(opts.attach || "L") ? "R" : "L"; return { ...P, g: [grip(body, s)], side: s }; }
    case "crutches": return { ...P, g: [grip(body, "R"), grip(body, "L")], e: [W("elbowR"), W("elbowL")] };
    case "wheelchair": { const y = pel[1] - 14 * S; return { ...P, c: ground(pel), y }; }
    case "drip-stand": return { ...P, c: bed ? bedPt(-22, -(bed.hw + 17)) : vA(ground(pel), vM(f, -8), vM(TO, -40)), to: vA(W("wristL"), [0, 2.5, 0]) };
    case "monitor": return { ...P, y: bed?.cot ? bed.H + 38 : 0, c: bed?.cot ? bedPt(16, -(bed.hw + 16)) : bed ? bedPt(bed.plinth ? -40 : -66, -(bed.hw + 26)) : vA(ground(pel), vM(RT, -62 * (body.facing || 1)), vM(TO, -58)), RT, TO, to: W("wristL") };
    case "ventilator": if (bed?.cot) { const F = body.frames.pelvis, a = d(F.a), u = d(F.u), l = vN(d(vX(F.a, F.u))), v = (q) => vA(vM(a, q[0]), vM(u, q[1]), vM(l, q[2])), o = [pel[0], bed.H - NOSE.back * S, pel[2]]; return { ...P, cpap: true, c: bedPt(-(bed.Lh + 32), -14), RT, TO, face, nose: vA(o, vM(v(NOSE.p), S)), nf: vN(v(NOSE.f)), nl: vN(v(NOSE.l)), nu: u }; }
      return { ...P, c: bed ? bedPt(-(bed.Lh + 34), -6) : vA(ground(pel), vM(RT, -74 * (body.facing || 1)), vM(TO, -44)), RT, TO, face };
    case "pillow": {
      if (hints.pillow === "hold" || !(pose.side || Math.abs(pose.root.rot) > 45)) { const t = body.frames.thorax; return { ...P, p: body.place(vA(t.o, vM(t.u, -1 * S), vM(t.a, 16.5 * S))), u: d(t.u), a: d(t.a), l: d(t.l) }; }
      if (bed) return null;                                     // the bed has its own
      const c = body.place(body.pts.cranium); return { ...P, under: true, p: [c[0], Math.max(3, (c[1] - 9 * hs) / 2), c[2]], h: Math.max(3, (c[1] - 8 * hs) / 2), l: r };
    }
    case "treadmill": return { ...P, c: vA(ground(pel), vM(f, 6)) };
    case "static-cycle": { const hR = grip(body, "R").p, hL = grip(body, "L").p, h = vM(vA(hR, hL), 0.5); return { ...P, c: pel, h, hw: Math.abs(vD(vS(hR, hL), r)) / 2, feet: ["R", "L"].map((s) => { const q = body.frames["foot" + s]; return body.place(vA(q.o, vM(q.u, 9 * S), vM(q.a, -8 * S))); }) }; }
    case "table": {
      const lean = hints.lean, y = lean ? Math.min(...["elbowR", "wristR", "elbowL", "wristL"].map((k) => W(k)[1])) - 4 * S : pose.seat > 0.5 ? pel[1] + TABLE_UP * S : 74;
      const near = lean ? vD(vS(W("elbowR"), pel), f) - 8 : 24 * S; return { ...P, y, c: vA(ground(pel), vM(f, near + 29)) };
    }
    case "cup": {
      if (opts.attach) { const g = grip(body, /L$/.test(opts.attach) ? "L" : "R"); return { ...P, p: vA(g.p, vM(g.n, 3.2)), up: vN(g.a) }; }
      if (hints.table) { const g = grip(body, "R"); return { ...P, p: [g.p[0] + g.n[0] * 3.2, pel[1] + TABLE_UP * S + 5, g.p[2] + g.n[2] * 3.2], up: [0, 1, 0] }; }
      return { ...P, p: vA(ground(pel), vM(f, 46 * S), vM(r, 14 * S), [0, (pose.seat > 0.5 ? pel[1] + TABLE_UP * S : 74) + 5, 0]), up: [0, 1, 0] };
    }
    case "oxygen-mask": return { ...P, face, chest: body.place(body.world.chest) };
    case "tracheostomy": { const o = W("neckBase"), u = vN(vS(W("headBase"), o)), l = d(hd.l), a0 = d(hd.a); return { ...P, neck: { o, u, l, a: vN(vS(a0, vM(u, vD(a0, u)))) }, hs: S }; }
    case "parallel-bars": { const g = pose.ik?.R?.some((e) => e.to === "bars") ? grip(body, "R") : null; return { ...P, c: ground(pel), y: (g ? g.p[1] + 0.5 : pel[1] + 1 * S) - 2.2, out: 27.5 * S }; }
    case "_tilt": return { ...P, c: pel, u: d(body.frames.pelvis.u), a: d(body.frames.pelvis.a), l: d(body.frames.pelvis.l), foot: ["R", "L"].map((s) => W("heel" + s)) };
    case "_trainer": { const g = grip(body, "R"); return { ...P, face, g }; }
    case "_armcycle": return { ...P, g: [grip(body, "R").p, grip(body, "L").p] };
    case "_bedcycle": return { ...P, feet: ["R", "L"].map((s) => { const q = body.frames["foot" + s]; return body.place(vA(q.o, vM(q.u, 9 * S), vM(q.a, -7.5 * S))); }), hip: pel, base: bed ? bed.H : 0 };
    case "_towel": { const t = body.frames.thighR, c = body.place(vA(t.o, vM(t.u, 32 * S))), base = bed ? bed.H : 0; return { ...P, c, base, rr: Math.max(3, (c[1] - 6.5 * S - base) / 2) }; }
    case "_obstacle": return { ...P, c: vA(ground(W("footR")), vM(f, -6)), h: Math.max(6, Math.min(16, W("footR")[1] - 14)) };
  }
  return null;
}

/** Hospital cot for the infant: a low clear tub with a mattress on a wheeled stand. The viewer's side is only a rim, so nothing hides the baby. */
function cotPrims(pl, { box, cyl, sph, pipe }) {
  const b = pl.bed, H = b.H, ax = [b.ax[0], 0, b.ax[1]], nx = [b.nx[0], 0, b.nx[1]], hw = b.hw, mid = (b.Lf - b.Lh) / 2, hl = (b.Lf + b.Lh) / 2, at = (s, n, y) => [b.o[0] + ax[0] * (mid + s) + nx[0] * n, y, b.o[1] + ax[2] * (mid + s) + nx[2] * n];
  box(at(0, 0, H - 3), vM(ax, hl - 1), [0, 3, 0], vM(nx, hw - 1), "sheet"); box(at(0, 0, H - 8), vM(ax, hl + 1), [0, 2, 0], vM(nx, hw + 1), "device");
  for (const s of [-1, 1]) box(at(s * (hl + 0.6), 0, H + 5), vM(ax, 0.6), [0, 12, 0], vM(nx, hw + 1), "clear"); box(at(0, -hw - 0.6, H + 6), vM(ax, hl + 1), [0, 13, 0], vM(nx, 0.5), "clear"); box(at(0, hw + 0.4, H - 3), vM(ax, hl + 1), [0, 3.6, 0], vM(nx, 0.5), "clear");
  pipe([at(-hl - 1, -hw - 1, H + 19), at(hl + 1, -hw - 1, H + 19)], 0.8, "chrome"); for (const s of [-1, 1]) { cyl(at(s * (hl - 8), 0, 8), at(s * (hl - 8), 0, H - 10), 2.4, "steel"); cyl(at(s * (hl - 8), -hw + 2, 8), at(s * (hl - 8), hw - 2, 8), 1.8, "steel"); for (const n of [-1, 1]) sph(at(s * (hl - 8), n * (hw - 2), 4), vM(ax, 4), [0, 4, 0], vM(nx, 1.6), "rubber"); } cyl(at(-hl + 8, 0, 22), at(hl - 8, 0, 22), 1.6, "steel"); box(at(0, 0, 40), vM(ax, hl - 9), [0, 7, 0], vM(nx, hw - 4), "board");
}
/** Nose of the lying infant (gl/body.js): place in rig units from the pelvis, forward and sideways directions; baked by tools/assets3d/build_infant.py. */
const NOSE = { p: [21.8, 84.3, 11.6], f: [0.912, 0.052, 0.406], l: [-0.407, 0, 0.914], back: -16.75 };
const TRACH = { u: -2.2, a: 9, c: 2.4, w: 6.8 }; // cm in the neck frame
export function clinicPrims(pl, t = 0) {
  const out = [], { S, f, r } = pl, U = [0, 1, 0], N = (v) => vN(v);
  const box = (o, X, Y, Z, m) => out.push({ k: "box", o, b: [X, Y, Z], m });
  const cyl = (a, b, rad, m) => { const dd = vS(b, a), l = vL(dd); if (l < 0.01) return; const y = vM(dd, 1 / l), x = N(vX(Math.abs(y[1]) > 0.9 ? [1, 0, 0] : U, y)), z = vX(x, y); out.push({ k: "cyl", o: vM(vA(a, b), 0.5), b: [vM(x, rad), vM(y, l / 2), vM(z, rad)], m, a, e: b, r: rad }); };
  const sph = (o, X, Y, Z, m) => out.push({ k: "sph", o, b: [X, Y, Z], m });
  const ball = (o, q, m) => sph(o, [q, 0, 0], [0, q, 0], [0, 0, q], m);
  const pipe = (pts, rad, m) => { for (let i = 1; i < pts.length; i++) { cyl(pts[i - 1], pts[i], rad, m); if (i < pts.length - 1) ball(pts[i], rad, m); } };
  const hose = (a, b, sag, rad, m, n = 12) => { const q = []; for (let i = 0; i <= n; i++) { const u = i / n, p = vA(vM(a, 1 - u), vM(b, u)); p[1] = Math.max(1.5, p[1] - sag * 4 * u * (1 - u)); q.push(p); } pipe(q, rad, m); };
  const ring = (c, X, Y, rad, m, n = 20) => { const q = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; q.push(vA(c, vM(X, Math.cos(a)), vM(Y, Math.sin(a)))); } pipe(q, rad, m); };
  const q = (c, F, u, R) => vA(c, vM(f, F), vM(r, R), [0, u, 0]);
  const castor = (p) => { cyl([p[0], 7, p[2]], [p[0], 12, p[2]], 1.4, "steel"); out.push({ k: "cyl", o: [p[0], 4.5, p[2]], b: [vM(f, 4.5), vM(r, 1.4), [0, 4.5, 0]], m: "rubber", a: vA([p[0], 4.5, p[2]], vM(r, -1.4)), e: vA([p[0], 4.5, p[2]], vM(r, 1.4)), r: 4.5 }); };
  switch (pl.type) {
    case "hospital-bed": {
      if (pl.cot) { cotPrims(pl, { box, cyl, sph, pipe }); break; }
      const b = pl.bed, H = b.H, ax = [b.ax[0], 0, b.ax[1]], nx = [b.nx[0], 0, b.nx[1]], at = (s, n, y) => [b.o[0] + ax[0] * s + nx[0] * n, y, b.o[1] + ax[2] * s + nx[2] * n];
      const th = b.plinth ? 7 : 12, hw = b.hw, L1 = b.Lf - b.hinge, L0 = b.Lh + b.hinge, be = (pl.back * Math.PI) / 180, bu = vA(vM(ax, -Math.cos(be)), [0, Math.sin(be), 0]), bn = vA(vM(ax, Math.sin(be)), [0, Math.cos(be), 0]);
      const mat = b.plinth ? "vinyl" : "sheet";
      box(at(b.hinge + L1 / 2, 0, H - th / 2), vM(ax, L1 / 2 + 0.5), [0, th / 2, 0], vM(nx, hw), mat);
      const hc = at(b.hinge, 0, H); box(vA(hc, vM(bu, L0 / 2), vM(bn, -th / 2)), vM(bu, L0 / 2), vM(bn, th / 2), vM(nx, hw), mat);
      if (!b.plinth) { box(at(b.hinge + L1 / 2, 0, H - th - 1.5), vM(ax, L1 / 2), [0, 1.5, 0], vM(nx, hw - 1), "bedframe"); box(vA(hc, vM(bu, L0 / 2), vM(bn, -th - 1.5)), vM(bu, L0 / 2), vM(bn, 1.5), vM(nx, hw - 1), "bedframe"); }
      const y1 = H - th - (b.plinth ? 2 : 5);
      box(at((b.Lf - b.Lh) / 2, 0, y1 - 2), vM(ax, (b.Lf + b.Lh) / 2 - 3), [0, 2, 0], vM(nx, hw - 6), "steel");
      if (b.plinth) for (const s of [-b.Lh + 12, b.Lf - 14]) for (const n of [-hw + 8, hw - 8]) cyl(at(s, n, 0), at(s, n, y1), 2.2, "steel");
      else {
        for (const s of [-b.Lh + 16, b.Lf - 18]) for (const n of [-hw + 7, hw - 7]) { const p = at(s, n, 0); cyl([p[0], 9, p[2]], [p[0], y1 - 3, p[2]], 2, "steel"); out.push({ k: "cyl", o: [p[0], 5.5, p[2]], b: [vM(ax, 5.5), vM(nx, 2), [0, 5.5, 0]], m: "rubber", a: vA([p[0], 5.5, p[2]], vM(nx, -2)), e: vA([p[0], 5.5, p[2]], vM(nx, 2)), r: 5.5 }); }
        // head and foot boards
        box(at(-b.Lh - 3.5, 0, H + 12), vM(ax, 1.6), [0, 24, 0], vM(nx, hw), "board"); box(at(b.Lf + 3.5, 0, H + 4), vM(ax, 1.6), [0, 15, 0], vM(nx, hw), "board");
        // rail on the far side only, so it never hides the person or blocks the edge they sit on
        const n0 = -hw - 1.5; for (const y of [10, 19, 28]) cyl(at(-50, n0, H + y), at(28, n0, H + y), 1.1, "chrome"); for (const s of [-50, -11, 28]) cyl(at(s, n0, H - 8), at(s, n0, H + 28), 1.2, "chrome");
        // pillow: fills the space between the mattress and the head
        const hd = pl.head, along = hd ? (b.hinge - hd.s) / Math.max(0.3, Math.cos(be)) : L0 - 20, cs = Math.max(20, Math.min(L0 - 16, along + 2)), base = vA(hc, vM(bu, cs));
        const gap = hd && Math.cos(be) > 0.05 ? (hd.y - (H + (b.hinge - hd.s) * Math.tan(be))) * Math.cos(be) : 9, h = Math.max(3.4, Math.min(9, gap / 2 + 1.6));
        sph(vA(base, vM(bn, h * 0.75)), vM(bu, 17), vM(bn, h), vM(nx, 31), "pillow");
      }
      break;
    }
    case "walking-frame": {
      const [a, b] = pl.g, side = N(vS([a[0], 0, a[2]], [b[0], 0, b[2]])), fw0 = N(vX(U, side)), fw = vD(fw0, f) < 0 ? vM(fw0, -1) : fw0, h = (a[1] + b[1]) / 2, bot = [];
      for (const g of [a, b]) {
        const s = g === a ? 1 : -1, p = (F, y, o = 0) => vA([g[0], 0, g[2]], vM(fw, F), vM(side, s * o), [0, y, 0]);
        pipe([p(20, 5, 3), p(14, h - 3), p(9, h), p(-9, h), p(-14, h - 3), p(-20, 1, 3)], 1.3, "chrome"); cyl(p(-8, h), p(7, h), 1.9, "rubber"); cyl(p(-17.4, h * 0.42, 1.8), p(17.4, h * 0.42, 1.8), 1.1, "chrome");
        cyl(p(-20, 0, 3), p(-20, 4, 3), 2, "rubber"); const w = p(20, 5, 3); out.push({ k: "cyl", o: w, b: [vM(fw, 5), vM(side, 1.4), [0, 5, 0]], m: "rubber", a: vA(w, vM(side, -1.4)), e: vA(w, vM(side, 1.4)), r: 5 }); bot.push([p(17, h * 0.55, 1.5), p(15, h * 0.85, 0.5)]);
      }
      cyl(bot[0][0], bot[1][0], 1.2, "chrome"); cyl(bot[0][1], bot[1][1], 1.2, "chrome"); break;
    }
    case "walking-stick": { const g = pl.g[0], h = Math.max(6, g.p[1]), foot = [g.p[0] + f[0] * 3, 0, g.p[2] + f[2] * 3], top = [g.p[0], h, g.p[2]]; if (h > 45) { pipe([foot, vA(foot, [0, 3, 0])], 1.9, "rubber"); cyl(vA(foot, [0, 2, 0]), vA(top, vM(f, 3)), 1.15, "wood"); cyl(vA(top, vM(f, -7)), vA(top, vM(f, 6)), 1.6, "woodDark"); ball(vA(top, vM(f, 6)), 1.6, "woodDark"); } break; }
    case "crutches": pl.g.forEach((g, i) => { const e = pl.e[i], h = g.p, up = N(vS(e, h)), foot = [h[0] + r[0] * (i ? -7 : 7), 0, h[2] + r[2] * (i ? -7 : 7)], back = vA(h, vM(up, 24), vM(f, -5)); cyl(foot, vA(foot, [0, 4, 0]), 2, "rubber"); cyl(vA(foot, [0, 3, 0]), vA(h, vM(f, -2)), 1.2, "chrome"); cyl(vA(h, vM(f, -2)), back, 1.2, "chrome"); cyl(vA(h, vM(f, -4)), vA(h, vM(f, 7)), 1.7, "rubber"); ring(back, vM(f, 6), vM(r, 6), 1, "rubber", 12); }); break;
    case "wheelchair": {
      const c = pl.c, y = pl.y, w = 23 * S; box(q(c, 4, y - 2.5, 0), vM(f, 21), [0, 2.5, 0], vM(r, w - 1), "vinylDark"); const bk = N(vA(U, vM(f, -0.12))); box(vA(q(c, -18, y + 22, 0), vM(f, 0)), vM(N(vA(f, [0, 0.12, 0])), 1.6), vM(bk, 21), vM(r, w - 1), "vinylDark");
      for (const s of [-1, 1]) { const o = s * (w + 4), wc = q(c, -4, 30, o); ring(wc, vM(f, 29), [0, 29, 0], 1.5, "rubber", 28); ring(vA(wc, vM(r, s * 2.4)), vM(f, 25.5), [0, 25.5, 0], 0.7, "chrome", 28); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 6, dv = vA(vM(f, 28 * Math.cos(a)), [0, 28 * Math.sin(a), 0]); cyl(vS(wc, dv), vA(wc, dv), 0.22, "chrome"); } ball(wc, 2.6, "steel");
        const k = s * w; pipe([q(c, -19, y + 46, k), q(c, -17, y, k), q(c, 23, y - 1, k), q(c, 28, 14, k)], 1.2, "frameBlue"); pipe([q(c, -20, y + 46, k), q(c, -30, y + 46, k)], 1.6, "rubber"); cyl(q(c, -17, 24, k), q(c, -17, y, k), 1.2, "frameBlue"); cyl(q(c, -17, 24, k), q(c, 22, 24, k), 1.1, "frameBlue"); cyl(q(c, 20, 24, k), q(c, 20, y, k), 1.1, "frameBlue");
        box(q(c, -2, y + 20, k), vM(f, 13), [0, 1.4, 0], vM(r, 2), "vinylDark"); cyl(q(c, 10, y, k), q(c, 10, y + 19, k), 1, "frameBlue"); const cw = q(c, 24, 8, s * (w - 3)); ring(cw, vM(f, 7), [0, 7, 0], 1.3, "rubber", 14); cyl(cw, q(c, 20, 24, k), 1, "steel"); box(q(c, 42, pl.foot ?? 3, s * 9 * S), vM(f, 9), [0, 0.8, 0], vM(r, 7.5), "steel"); cyl(q(c, 28, 14, k), q(c, 36, 4, s * 15 * S), 1.1, "frameBlue"); }
      break;
    }
    case "drip-stand": { const c = pl.c, y = 188; for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3, e = vA(c, [Math.cos(a) * 24, 4, Math.sin(a) * 24]); cyl(vA(c, [0, 8, 0]), e, 1.2, "steel"); ball([e[0], 2.6, e[2]], 2.6, "rubber"); } cyl(vA(c, [0, 6, 0]), vA(c, [0, y, 0]), 1.2, "chrome"); const h = vA(c, vM(r, 11), [0, y, 0]), h2 = vA(c, vM(r, -11), [0, y, 0]); cyl(h, h2, 0.8, "chrome");
      const bag = vA(h, [0, -14, 0]); box(bag, vM(r, 5.5), [0, 9.5, 0], vM(f, 1.8), "fluid"); cyl(h, vA(h, [0, -5, 0]), 0.5, "chrome"); cyl(vA(bag, [0, -9, 0]), vA(bag, [0, -17, 0]), 1.5, "clear"); box(vA(c, [0, 112, 0], vM(r, 2)), vM(r, 7), [0, 9, 0], vM(f, 5), "device"); hose(vA(bag, [0, -17, 0]), pl.to, 26, 0.45, "clear", 14); break; }
    case "monitor": { const c = pl.c, y = pl.y || 138, R = pl.RT, T = pl.TO; box(vA(c, [0, 4, 0]), vM(R, 21), [0, 1.6, 0], vM(T, 21), "steel"); for (const i of [-1, 1]) for (const j of [-1, 1]) ball(vA(c, vM(R, i * 18), vM(T, j * 18), [0, 2.6, 0]), 2.6, "rubber"); cyl(vA(c, [0, 5, 0]), vA(c, [0, y - 14, 0]), 1.9, "chrome"); box(vA(c, [0, y, 0]), vM(R, 25), [0, 18, 0], vM(T, 4), "device"); box(vA(c, [0, y + 1, 0], vM(T, 4.2)), vM(R, 22.5), [0, 14.5, 0], vM(T, 0.4), "ecg"); if (!pl.y) box(vA(c, [0, 92, 0]), vM(R, 17), [0, 1.2, 0], vM(T, 13), "steel"); break; }
    case "ventilator": { const c = pl.c, R = pl.RT, T = pl.TO, fc = pl.face; box(vA(c, [0, 42, 0]), vM(R, 18), [0, 34, 0], vM(T, 19), "device"); box(vA(c, [0, 4, 0]), vM(R, 23), [0, 1.8, 0], vM(T, 23), "steel"); for (const i of [-1, 1]) for (const j of [-1, 1]) ball(vA(c, vM(R, i * 19), vM(T, j * 19), [0, 2.8, 0]), 2.8, "rubber"); box(vA(c, [0, 96, 0]), vM(R, 21), [0, 15, 0], vM(T, 4), "device"); box(vA(c, [0, 97, 0], vM(T, 4.2)), vM(R, 18.5), [0, 12, 0], vM(T, 0.4), "ecg"); cyl(vA(c, [0, 74, 0]), vA(c, [0, 84, 0]), 2.2, "steel"); box(vA(c, [0, 56, 0], vM(T, 19.2)), vM(R, 12), [0, 6, 0], vM(T, 0.4), "panel");
      if (pl.cpap) { // short nasal prongs, two soft tubes and a strap: breathing support without a tube in the throat
        const n0 = vA(pl.nose, vM(pl.nf, 0.5), vM(pl.nu, -0.7)); box(n0, vM(pl.nl, 1.5), vM(pl.nu, 0.35), vM(pl.nf, 0.45), "device"); for (const s of [-1, 1]) { const st = vA(c, vM(T, 12 + s * 3), [0, 72, 0], vM(R, vD(R, vS(pl.nose, c)) > 0 ? 18 : -18)), p1 = vA(n0, vM(pl.nl, s * 1.6), vM(pl.nf, 0.1)), p2 = vA(p1, vM(pl.nl, s * 2.1), vM(pl.nf, -1.6), vM(pl.nu, 1.2)), p3 = vA(p2, vM(pl.nf, -1.2), vM(pl.nl, s * 0.9), vM(pl.nu, 3.4)), p4 = vA(p3, vM(pl.nu, 6), vM(pl.nf, 0.6)), q = [p1, p2, p3, p4]; for (let i = 1; i <= 10; i++) { const u = i / 10; q.push(vA(vM(p4, 1 - u), vM(st, u), [0, 21 * Math.sin(Math.PI * u), 0])); } pipe(q, 0.42, s > 0 ? "hoseBlue" : "clear"); }
        break; }
      const mouth = vA(fc.o, vM(fc.u, -1.6 * fc.hs), vM(fc.a, 10.6 * fc.hs)), y = vA(mouth, vM(fc.a, 9)); cyl(mouth, y, 1.1, "clear"); box(vA(mouth, vM(fc.a, 0.8)), vM(fc.l, 4.5), vM(fc.u, 1), vM(fc.a, 0.7), "device"); for (const s of [-1, 1]) { const st = vA(c, vM(T, 14 + s * 3.4), [0, 70, 0], vM(R, vD(R, vS(fc.o, c)) > 0 ? 18 : -18)); const mid = vA(vM(vA(st, y), 0.5), [0, Math.max(0, 14), 0], vM(T, s * 2)); const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push(vA(vM(st, (1 - u) * (1 - u)), vM(mid, 2 * u * (1 - u)), vM(vA(y, vM(fc.l, s * 1.2)), u * u))); } pipe(pts, 1.25, s > 0 ? "hoseBlue" : "clear"); } break; }
    case "pillow": if (pl.under) sph(pl.p, vM(f, 16), [0, pl.h + 1.5, 0], vM(pl.l, 26), "pillow"); else sph(pl.p, vM(pl.l, 19 * S), vM(pl.u, 13.5 * S), vM(pl.a, 7.2 * S), "pillow"); break;
    case "treadmill": { const c = pl.c, H = TREAD_H; box(q(c, 0, H - 3.5, 0), vM(f, 82), [0, 3, 0], vM(r, 24), "belt"); for (const s of [-1, 1]) { box(q(c, 0, H - 3.5, s * 29), vM(f, 86), [0, 4, 0], vM(r, 5), "device"); cyl(q(c, 72, H, s * 31), q(c, 60, 122, s * 31), 2.6, "steel"); pipe([q(c, 62, 104, s * 31), q(c, 10, 98, s * 31), q(c, 6, H, s * 31)], 1.7, "rubber"); } box(q(c, 84, H + 1, 0), vM(f, 14), [0, 8, 0], vM(r, 33), "device"); box(q(c, 60, 124, 0), vM(N(vA(f, [0, 0.5, 0])), 3), vM(N(vA(U, vM(f, -0.5))), 11), vM(r, 33), "device"); box(vA(q(c, 60, 126, 0), vM(N(vA(f, [0, 0.5, 0])), -3.2)), vM(N(vA(f, [0, 0.5, 0])), 0.4), vM(N(vA(U, vM(f, -0.5))), 7), vM(r, 15), "panel"); break; }
    case "static-cycle": {
      const c = [pl.c[0], 0, pl.c[2]], y = pl.c[1] - 15.5 * S, cr = vM(vA(...pl.feet), 0.5), cx = vD(vS(cr, c), f), cy = cr[1], hx = vD(vS(pl.h, c), f), hy = pl.h[1] - 2.6;
      box(q(c, -26, 3, 0), vM(f, 4), [0, 3, 0], vM(r, 26), "device"); box(q(c, hx + 16, 3, 0), vM(f, 4), [0, 3, 0], vM(r, 26), "device"); pipe([q(c, -26, 6, 0), q(c, cx + 6, 15, 0), q(c, hx + 16, 6, 0)], 3.4, "frameBlue"); cyl(q(c, cx + 2, 12, 0), q(c, -4, y - 4, 0), 2.6, "frameBlue"); cyl(q(c, cx + 12, 14, 0), q(c, hx - 2, hy + 1, 0), 2.6, "frameBlue");
      out.push({ k: "cyl", o: q(c, cx + 30, 34, 0), b: [vM(f, 23), vM(r, 3.2), [0, 23, 0]], m: "device", a: q(c, cx + 30, 34, -3.2), e: q(c, cx + 30, 34, 3.2), r: 23 }); box(q(c, cx + 4, cy, 0), vM(f, 9), [0, 9, 0], vM(r, 4.4), "device");
      sph(q(c, -4, y, 0), vM(f, 14), [0, 3.4, 0], vM(r, 10), "rubber"); for (const s of [1, -1]) { cyl(q(c, hx - 5, hy, s * pl.hw), q(c, hx + 6, hy, s * pl.hw), 1.7, "rubber"); } cyl(q(c, hx + 3, hy, -pl.hw), q(c, hx + 3, hy, pl.hw), 1.5, "steel"); box(q(c, hx + 9, hy + 12, 0), vM(N(vA(f, [0, 0.4, 0])), 1.6), vM(N(vA(U, vM(f, -0.4))), 8), vM(r, 11), "device"); box(q(c, hx + 6.6, hy + 13, 0), vM(N(vA(f, [0, 0.4, 0])), 0.4), vM(N(vA(U, vM(f, -0.4))), 5.5), vM(r, 8), "panel");
      pl.feet.forEach((p, i) => { const s = i ? -1 : 1, e = vA(cr, vM(r, s * 5)), k = vS(p, e), pe = vA(p, vM(r, -vD(k, r) + s * 0)); cyl(vA(cr, vM(r, s * 4)), pe, 1.4, "steel"); cyl(pe, p, 1, "steel"); box(p, vM(f, 5), [0, 1.1, 0], vM(r, 5), "rubber"); }); break;
    }
    case "table": { const c = pl.c, y = pl.y; box(q(c, 0, y - 1.5, 0), vM(f, 30), [0, 1.5, 0], vM(r, 48), "wood"); for (const s of [-1, 1]) for (const g of [-1, 1]) cyl(q(c, g * 25, 0, s * 43), q(c, g * 25, y - 3, s * 43), 1.9, "steel"); break; }
    case "cup": { const a = vA(pl.p, vM(pl.up, -5)), b = vA(pl.p, vM(pl.up, 5)); cyl(a, b, 3.7, "cup"); cyl(vA(pl.p, vM(pl.up, 4.7)), vA(pl.p, vM(pl.up, 5.1)), 3.1, "tea"); break; }
    case "tracheostomy": { // tube, neck flange and ties; the opening is in the midline just above the breastbone
      const F = pl.neck, h = pl.hs, p = (u, a, l) => vA(F.o, vM(F.u, u * h), vM(F.a, a * h), vM(F.l, l * h)), A = N(vA(F.a, vM(F.u, -0.25))), B = N(vX(A, F.l)), c = p(TRACH.u, TRACH.a, 0);
      for (const s of [-1, 1]) sph(vA(c, vM(F.l, s * 1.7 * h), vM(A, -0.25 * h)), vM(N(vA(F.l, vM(A, -s * 0.3))), 2.1 * h), vM(B, 1.15 * h), vM(A, 0.28 * h), "white");
      cyl(vA(c, vM(A, -1.5 * h)), vA(c, vM(A, 1.7 * h)), 0.85 * h, "white"); cyl(vA(c, vM(A, 1.5 * h)), vA(c, vM(A, 2.5 * h)), 1.05 * h, "clear"); cyl(vA(c, vM(A, 2.5 * h)), vA(c, vM(A, 2.56 * h)), 0.7 * h, "rubber");
      for (const s of [-1, 1]) { const q = []; for (let i = 0; i <= 10; i++) { const t = (0.2 + (0.8 * i) / 10) * Math.PI; q.push(p(TRACH.u + (i / 10) * 7.6, TRACH.c + Math.cos(t) * (TRACH.a - TRACH.c), s * Math.sin(t) * TRACH.w)); } q[0] = vA(c, vM(F.l, s * 3.3 * h), vM(A, -0.8 * h)); pipe(q, 0.42 * h, "hoseBlue"); }
      break;
    }
    case "oxygen-mask": { const F = pl.face, h = F.hs, p = (u, a, l) => vA(F.o, vM(F.u, u * h), vM(F.a, a * h), vM(F.l, l * h)); sph(p(-0.6, 8.6, 0), vM(F.l, 3.7 * h), vM(F.u, 4.4 * h), vM(F.a, 3.6 * h), "mask"); cyl(p(-2, 11.2, 0), p(-3.6, 13.8, 0), 1.2, "clear"); for (const s of [-1, 1]) pipe([p(-0.6, 9, s * 3.4), p(0.6, 5, s * 6.6), p(2, -1, s * 7.9), p(3.4, -7, s * 6), p(3.6, -9, 0)], 0.3, "band"); hose(p(-3.6, 13.8, 0), vA(pl.chest, vM(pl.f, 1)), 3, 0.5, "hoseGreen", 8); break; }
    case "parallel-bars": { const c = pl.c, y = pl.y; for (const s of [-1, 1]) { const o = s * pl.out; cyl(q(c, -130, y, o), q(c, 150, y, o), 2.1, "wood"); for (const g of [-105, 10 + 0, 125]) { cyl(q(c, g, 0, o + s * 5), q(c, g, y - 6, o + s * 5), 1.9, "steel"); cyl(q(c, g, y - 6, o + s * 5), q(c, g, y, o), 1.4, "steel"); } } for (const g of [-105, 125]) box(q(c, g, 0.8, 0), vM(f, 5), [0, 0.8, 0], vM(r, pl.out + 9), "steel"); break; }
    case "_tilt": { const at = (a, u, l) => vA(pl.c, vM(pl.a, a * S), vM(pl.u, u * S), vM(pl.l, l * S)); box(at(-13.2, -4, 0), vM(pl.a, 3), vM(pl.u, 94 * S), vM(pl.l, 30), "vinyl"); box(at(-17.4, -4, 0), vM(pl.a, 1.4), vM(pl.u, 92 * S), vM(pl.l, 24), "steel"); box(at(-2, -97, 0), vM(pl.a, 17), vM(pl.u, 1.2), vM(pl.l, 28), "steel"); for (const [u, w] of [[12, 21], [-44, 20]]) for (const s of [-1, 1]) { pipe([at(-14, u, s * (w + 1)), at(u > 0 ? 6 : 4, u, s * w), at(u > 0 ? 12.5 : 8.5, u, s * (w - 11)), at(u > 0 ? 13 : 8.5, u, 0)], 1.7, "strap"); }
      const mid = at(-21, -30, 0); cyl(mid, [mid[0], 6, mid[2]], 4, "steel"); box([mid[0], 4, mid[2]], vM(f, 42), [0, 3, 0], vM(r, 30), "device"); break; }
    case "_trainer": { const F = pl.face, h = F.hs, m = vA(F.o, vM(F.u, -1.7 * h), vM(F.a, 10 * h)), g = pl.g, b = vA(g.p, vM(g.n, 1.5)), top = vA(b, vM(N(vS(m, b)), 0)); const e = vA(m, vM(F.a, 8 * h)); cyl(m, e, 1.6, "clear"); cyl(vA(e, vM(F.u, 2.5)), vA(e, vM(F.u, -12)), 2.7, "hoseBlue"); void top; break; }
    case "_armcycle": { const [a, b] = pl.g, c = vM(vA(a, b), 0.5), o = [c[0], 0, c[2]], y = c[1] - 2.6, d1 = vA(a, [0, -2.6, 0]), d2 = vA(b, [0, -2.6, 0]); const e = vA([c[0], y, c[2]], vM(f, 0)); box(vA(e, vM(f, 3)), vM(f, 11), [0, 11, 0], vM(r, 4), "device"); for (const [p, s] of [[d1, 1], [d2, -1]]) { const i = vA(p, vM(r, -s * 5)), j = vA(e, vM(r, vD(vS(i, e), r))); cyl(j, i, 1.3, "steel"); cyl(e, j, 1.2, "steel"); cyl(i, vA(p, vM(r, s * 5)), 1.6, "rubber"); } cyl(vA(o, [0, 3, 0], vM(f, 4)), vA(e, vM(f, 4)), 3, "steel"); box(vA(o, [0, 1.8, 0], vM(f, 8)), vM(f, 26), [0, 1.8, 0], vM(r, 22), "device"); break; }
    case "_bedcycle": { const c = vM(vA(...pl.feet), 0.5), ay = N([c[0] - pl.hip[0], 0, c[2] - pl.hip[2]]), side = vX(ay, U), z = (F, y, R) => vA([c[0], y, c[2]], vM(ay, F), vM(side, R)); box(z(14, (c[1] + pl.base) / 2 + 1, 0), vM(ay, 11), [0, (c[1] - pl.base) / 2 + 3, 0], vM(side, 5), "device"); cyl(c, z(14, c[1], 0), 2.4, "device"); box(z(6, pl.base + 1.4, 0), vM(ay, 28), [0, 1.4, 0], vM(side, 17), "steel"); pl.feet.forEach((p) => { const pe = vA(p, vM(side, -vD(vS(p, c), side) + Math.sign(vD(vS(p, c), side)) * 4)); cyl(c, pe, 1.4, "steel"); cyl(pe, p, 1, "steel"); const q0 = N(vS(p, pl.hip)); box(p, vM(q0, 1.2), vM(N(vX(side, q0)), 9), vM(side, 5), "rubber"); }); break; }
    case "_towel": { const c = pl.c, side = N(vX(vN([vS(c, pl.pel)[0], 0, vS(c, pl.pel)[2]]), U)); cyl(vA([c[0], pl.base + pl.rr, c[2]], vM(side, -17)), vA([c[0], pl.base + pl.rr, c[2]], vM(side, 17)), pl.rr, "towel"); break; }
    case "_obstacle": { const c = pl.c; box(vA(c, [0, pl.h / 2, 0]), vM(f, 4), [0, pl.h / 2, 0], vM(r, 34), "vinyl"); break; }
  }
  return out;
}
const CMAT = {
  white: ["var(--stage-ink)", 1], sheet: [mx("--stage-ink", 72, "--anat-fluid"), 1], pillow: [mx("--stage-ink", 90, "--anat-fluid"), 1], vinyl: [mx("--fig-kit-far", 62, "--stage-ink-2"), 1], vinylDark: [mx("--fig-kit-far", 40, "--stage-bg"), 1], bedframe: [mx("--stage-ink-2", 62, "--stage-bg"), 1], board: [mx("--anat-fluid", 34, "--stage-ink-2"), 1],
  steel: [mx("--stage-ink-2", 78, "--stage-bg"), 0], chrome: ["var(--stage-ink-2)", 0], rubber: [mx("--stage-ink-2", 30, "--stage-bg"), 0], wood: [C.wood, 1], woodDark: [mx("--anat-fat", 48, "--stage-bg"), 0], frameBlue: [mx("--fig-kit", 70, "--stage-bg"), 0], device: [mx("--stage-ink-2", 46, "--stage-bg-2"), 1], panel: [mx("--fig-kit", 40, "--stage-bg"), 1], ecg: ["var(--stage-bg)", 1],
  fluid: [mx("--anat-fluid", 70, "--stage-ink"), 1], clear: [mx("--anat-fluid", 60, "--stage-ink-2"), 0], hoseBlue: ["var(--fig-kit)", 0], hoseGreen: ["var(--fx-heal)", 0], mask: [mx("--fx-heal", 45, "--stage-ink"), 1], band: ["var(--fx-heal)", 0], cup: ["var(--fig-opponent)", 1], tea: [mx("--fig-opponent", 40, "--stage-bg"), 0], belt: [mx("--stage-ink-2", 26, "--stage-bg"), 1], strap: ["var(--fig-opponent)", 0], towel: [mx("--stage-ink", 70, "--fig-kit"), 1]
};
/** Flat drawing of the same geometry. part: "back" | "front" splits it around the figure. */
function drawClinic(g, pl, o) {
  const ax = pl.lat ? 0 : 2, dp = (p) => (pl.lat ? -p[2] : p[0]), P2 = (p) => [p[ax], -p[1]], mid = pl.mid ?? dp(pl.pel), list = clinicPrims(pl, o.t || 0);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; const see = (x, y, r = 0) => { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); };
  const small = pl.type === "cup" || pl.type === "oxygen-mask" || pl.type === "tracheostomy" || pl.type === "pillow" || pl.type === "_trainer";
  for (const q of list.map((z) => ({ z, d: dp(z.o) })).sort((a, b) => a.d - b.d)) {
    const z = q.z, front = small || q.d > mid + 6; if (pl.part && (pl.part === "front") !== front) continue;
    const [fill, edge] = CMAT[z.m] || [C.metal, 0]; let d = "";
    if (z.k === "cyl") { const a = P2(z.a), b = P2(z.e); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > z.r * 0.9 || z.r < 2.2) d = hullPath([[...a, z.r], [...b, z.r]]); else { const h = (v) => Math.hypot(...v); const X = P2(z.b[0]), Y = P2(z.b[2]); void h; const pts = []; for (let i = 0; i < 24; i++) { const t = (i / 24) * 6.2832; pts.push([P2(z.o)[0] + X[0] * Math.cos(t) + Y[0] * Math.sin(t), P2(z.o)[1] + X[1] * Math.cos(t) + Y[1] * Math.sin(t)]); } d = "M" + pts.map((p) => p.map(f2).join(",")).join("L") + "Z"; } see(...a, z.r); see(...b, z.r); }
    else if (z.k === "sph") { const c = P2(z.o), V2 = z.b.map(P2); const pts = []; for (let i = 0; i < 28; i++) { const t = (i / 28) * 6.2832, u = [Math.cos(t), Math.sin(t)], l = Math.hypot(...V2.map((v) => v[0] * u[0] + v[1] * u[1])) || 1; const p = V2.reduce((s, v) => { const k = (v[0] * u[0] + v[1] * u[1]) / l; return [s[0] + v[0] * k, s[1] + v[1] * k]; }, [0, 0]); pts.push([c[0] + p[0], c[1] + p[1]]); see(c[0] + p[0], c[1] + p[1]); } d = "M" + pts.map((p) => p.map(f2).join(",")).join("L") + "Z"; }
    else { const c = P2(z.o), V2 = z.b.map(P2), pts = []; for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) { const x = c[0] + i * V2[0][0] + j * V2[1][0] + k * V2[2][0], y = c[1] + i * V2[0][1] + j * V2[1][1] + k * V2[2][1]; pts.push([x, y, 0.35]); see(x, y); } d = hullPath(pts); }
    E(g, "path", { d, style: S(fill, edge ? "var(--stage-bg)" : null, 0.5) });
    if (z.m === "ecg") { const c = P2(z.o), w = Math.abs(z.b[0][ax]) * 0.86, h = z.b[1][1]; let s = `M${f2(c[0] - w)},${f2(c[1])}`; for (let i = 0; i < 3; i++) { const a = c[0] - w + (2 * w * i) / 3, u = (2 * w) / 3; s += `L${f2(a + u * 0.4)},${f2(c[1])}l${f2(u * 0.06)},${f2(-h * 0.7)}l${f2(u * 0.07)},${f2(h * 0.95)}l${f2(u * 0.06)},${f2(-h * 0.25)}L${f2(a + u)},${f2(c[1])}`; } E(g, "path", { d: s, style: S(null, "var(--fx-heal)", 0.8, "stroke-linejoin: round") }); }
  }
  return x0 < x1 ? bb(x0, x1, y0, y1) : null;
}

export function placeProp(type, body, hints = {}, opts = {}) {
  if (CLINIC.includes(type)) { const pl = placeClinic(type, body, hints, opts); if (!pl) return null; pl.mid = body.depth === undefined ? undefined : (pl.lat ? -pl.pel[2] : pl.pel[0]); return ["oxygen-mask", "tracheostomy", "_trainer", "cup"].includes(type) ? { ...pl, front: true } : type === "pillow" && !pl.under ? { ...pl, front: true } : [{ ...pl, part: "back" }, { ...pl, part: "front", front: true }]; }
  const view = opts.view || body.view, m = body.facing;
  const F = opts.frames || targetFrames(body);
  const attach = opts.attach;
  if (BALL_R[type]) {
    const r = BALL_R[type];
    let fr = attach ? F[attach] : null;
    if (!fr && type === "ball-soccer") { const toe = F.toeR.p; return { type, x: toe[0] + m * (r + 3), y: -r, r, front: true }; }
    if (!fr) fr = F.handR;
    const isHand = /^(hand|wrist)/.test(attach || "handR"), isFoot = /^(foot|toe|heel)/.test(attach || "");
    let x = fr.p[0], y = fr.p[1];
    if (isHand) { x += fr.dir[0] * r * 0.55; y += fr.dir[1] * r * 0.55 + r * 0.25; }
    if (isFoot) { x += m * (r + 1); y = Math.min(y, -r); }
    return { type, x, y: Math.min(y, -r), r, front: view === "anterior" || !/L$/.test(attach || "R") };
  }
  if (type === "skis") return ["R", "L"].map((s) => ({ type, x: F["sole" + s].p[0], y: F["sole" + s].p[1], dir: F["sole" + s].dir, side: s, front: s === "R" || view === "anterior", hands: [F.handR.p, F.handL.p], poles: s === "R" }));
  if (["dumbbell", "kettlebell", "hammer", "racquet", "cricket-bat", "golf-club", "climbing-hold", "barbell"].includes(type)) {
    const hold = attach ? (/L$/.test(attach) ? "L" : "R") : (hints.hold || "R");
    const two = (type === "dumbbell" || type === "kettlebell" || type === "climbing-hold") && hold === "both";
    if (two) return ["R", "L"].map((s) => ({ type, x: F["hand" + s].p[0], y: F["hand" + s].p[1], dir: F["hand" + s].dir, side: s, front: view === "anterior" || s === "R" }));
    if (hold === "both" || type === "barbell") {
      const a = F.handR.p, b = F.handL.p;
      return { type, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, dir: F.handR.dir, side: "R", front: true, view };
    }
    const s = hold === "L" ? "L" : "R";
    const fr = attach && F[attach] ? F[attach] : F["hand" + s];
    return { type, x: fr.p[0], y: fr.p[1], dir: fr.dir, side: s, front: view === "anterior" || s === "R", view };
  }
  if (SUPPORT_PROPS.includes(type)) {
    const target = attach && !/^(hand|foot|toe|heel|knee|shin)/.test(attach) ? attach : attach || hints.support || (opts.seat || (type === "chair" && body.pose.seat > 0.4) ? "pelvis" : null);
    const pl = supportPlace(type, body, target, view);
    if (type === "chair" && hints.rise) { const p = tp(body, "pelvis"); pl.h = 41 * body.scale; pl.y = -pl.h; pl.x = p[0] - (view === "anterior" ? 0 : m * 24); }
    if (type === "car-seat") { pl.back = tp(body, "upperBack"); pl.low = tp(body, "lowBack"); pl.head = tp(body, "head"); }
    if (type === "chair") pl.back = tp(body, "upperBack");
    return pl;
  }
  switch (type) {
    case "mat": { const ext = extentOf(body); return { type, x0: ext.x0 - 10, x1: ext.x1 + 10 }; }
    case "wall": {
      const where = hints.wall || "back";
      if (view === "anterior") return { type, x: (body.bounds.x0 + body.bounds.x1) / 2, w: body.bounds.x1 - body.bounds.x0 + 80, panel: true };
      if (where === "front") { const ext = extentOf(body, ["armR", "armL"]); return { type, x: m > 0 ? ext.x1 + 0.5 : ext.x0 - 0.5, dirn: m }; }
      const ext = extentOf(body, ["torso"]); return { type, x: m > 0 ? ext.x0 - 0.5 : ext.x1 + 0.5, dirn: -m };
    }
    case "foam-roller": { const id = attach || hints.roller || "upperBack"; const p = tp(body, id); const top = bottomNear(body, ["torso"], p[0], 10); return { type, x: p[0], r: Math.max(5, Math.min(9, (top > 0 ? top : 15) / 2)), view }; }
    case "resistance-band": {
      const s = /L$/.test(attach || hints.band || "R") ? "L" : "R", h = F["hand" + s].p;
      const anchor = view === "anterior" ? [h[0] + (s === "R" ? 1 : -1) * m * 70, h[1]] : [h[0] + m * 62, h[1] + 4];
      return { type, p1: h, p2: anchor, front: true };
    }
    case "desk": case "keyboard": {
      const hR = F.handR.p, hL = F.handL.p, hx = (hR[0] + hL[0]) / 2, hy = Math.max(hR[1], hL[1]);
      return { type, x: hx, y: hy + 2.6, facing: m, view, front: type === "keyboard" };
    }
    case "hurdle": { const ext = extentOf(body, ["legR", "legL"]); return { type, x: (m > 0 ? ext.x1 : ext.x0) + m * 40, view }; }
    case "ice-patch": { const a = tp(body, "heelR")[0], b = tp(body, "heelL")[0]; return { type, x: (a + b) / 2, w: 120 }; }
    case "bike": { return { type, x: tp(body, "pelvis")[0], seatY: -bottomNear(body, ["torso", "legR", "legL"], tp(body, "pelvis")[0], 10), hands: [F.handR.p, F.handL.p], facing: m, view }; }
  }
  return null;
}

export function placeStaticProps(ids, body, hints = {}, opts = {}) {
  const frames = targetFrames(body);
  const out = [];
  for (const id of ids) { const pl = placeProp(id, body, hints, { ...opts, frames }); if (pl) out.push(...[].concat(pl)); }
  if (hints.desk && !ids.includes("desk")) { const pl = placeProp("desk", body, hints, { ...opts, frames }); if (pl) out.push(pl); }
  if (hints.rise && !ids.some((i) => SUPPORT_PROPS.includes(i))) out.push(placeProp("chair", body, hints, { ...opts, frames, seat: true }));
  if (opts.seat && !body.pose.bed && !ids.some((i) => SUPPORT_PROPS.includes(i) && i !== "table")) { const pl = placeProp(hints.seatProp || "chair", body, hints, { ...opts, frames, seat: true }); if (pl) out.push(...[].concat(pl)); }
  if (hints.anchor === "ankles") out.push({ type: "_anchor", x: (body.targets.heelR[0] + body.targets.heelL[0]) / 2, y: -Math.max(body.targets.heelR[1], body.targets.heelL[1]) - 4, front: true });
  if (hints.arcAt) { const p = body.targets[hints.arcAt]; out.push({ type: "_arc", x: p[0], y: -p[1], front: true }); }
  return out;
}

/* ---------------- prop drawings ---------------- */
const bb = (x0, x1, ys0, ys1) => ({ x0, x1, y0: -ys1, y1: -ys0 }); // from screen y-range to world y-up
function rotG(g, x, y, a, flip) { return E(g, "g", { transform: `translate(${f2(x)} ${f2(y)}) rotate(${f2(a)})${flip ? " scale(1,-1)" : ""}` }); }

function drawBall(g, pl, t) {
  const { x, y } = pl, r = pl.r || BALL_R[pl.type], spin = ((pl.ang || 0) + (pl.free ? (pl.spin || 0) * 220 : 0));
  const G = rotG(g, x, y, spin);
  const edge = "var(--stage-bg)";
  switch (pl.type) {
    case "ball-soccer": {
      E(G, "circle", { r: f2(r), style: S(C.light, edge, 0.7) });
      const pts = [...Array(5)].map((_, i) => { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36]; });
      E(G, "path", { d: "M" + pts.map((p) => p.map(f2).join(",")).join("L") + "Z", style: S("var(--stage-bg-2)") });
      E(G, "path", { d: pts.map((p) => `M${f2(p[0])},${f2(p[1])}L${f2(p[0] * 2.5)},${f2(p[1] * 2.5)}`).join(""), style: S(null, "var(--stage-bg-2)", 0.8) });
      break;
    }
    case "ball-basketball":
      E(G, "circle", { r: f2(r), style: S(mx("--fig-opponent", 78, "--fx-inflame"), edge, 0.7) });
      E(G, "path", { d: `M0,${-r}V${r}M${-r},0H${r}M${-r * 0.7},${-r * 0.7}Q${-r * 0.2},0 ${-r * 0.7},${r * 0.7}M${r * 0.7},${-r * 0.7}Q${r * 0.2},0 ${r * 0.7},${r * 0.7}`, style: S(null, mx("--stage-bg", 80, "--fig-opponent"), 0.75) });
      break;
    case "ball-rugby":
      E(G, "ellipse", { rx: f2(r * 1.45), ry: f2(r * 0.9), style: S(mx("--anat-marrow", 55, "--stage-ink"), edge, 0.7) });
      E(G, "path", { d: `M${-r * 0.6},${-r * 0.25}Q0,${-r * 0.45} ${r * 0.6},${-r * 0.25}`, style: S(null, "var(--stage-ink)", 0.6, "stroke-dasharray: 1 1") });
      break;
    case "ball-cricket":
      E(G, "circle", { r: f2(r), style: S(mx("--fx-injury", 62, "--fx-bleed"), edge, 0.4) });
      E(G, "path", { d: `M${-r},0Q0,${-r * 0.3} ${r},0`, style: S(null, "var(--stage-ink)", 0.35, "opacity: .8") });
      break;
    case "ball-tennis":
      E(G, "circle", { r: f2(r), style: S(mx("--fx-force", 62, "--fx-heal"), edge, 0.35) });
      E(G, "path", { d: `M${-r * 0.8},${-r * 0.5}Q0,0 ${-r * 0.8},${r * 0.5}M${r * 0.8},${-r * 0.5}Q0,0 ${r * 0.8},${r * 0.5}`, style: S(null, "var(--stage-ink)", 0.35) });
      break;
    case "ball-volleyball":
      E(G, "circle", { r: f2(r), style: S(C.light, edge, 0.7) });
      E(G, "path", { d: `M0,0Q${r * 0.5},${-r * 0.5} ${r * 0.2},${-r}L${r},${-r * 0.1}Q${r * 0.4},${r * 0.1} 0,0Z`, style: S(mx("--fx-force", 45, "--stage-ink")) });
      E(G, "path", { d: `M0,0Q${-r * 0.6},${-r * 0.2} ${-r * 0.8},${-r * 0.6}M0,0Q${-r * 0.1},${r * 0.6} ${-r * 0.5},${r * 0.86}M0,0Q${r * 0.6},${r * 0.3} ${r * 0.85},${r * 0.5}`, style: S(null, "var(--stage-bg-2)", 0.7) });
      break;
  }
  return bb(x - r * 1.5, x + r * 1.5, y - r, y + r);
}

const HAND = (pl) => [pl.x, pl.y, deg(pl.dir || [0, 1])];
const DRAW = {
  racquet(g, pl) {
    const [x, y, a] = HAND(pl), G = rotG(g, x, y, a);
    E(G, "rect", { x: -3, y: -1.3, width: 28, height: 2.6, rx: 1, style: S(C.grip) });
    E(G, "path", { d: "M25,-1.2L31,-6M25,1.2L31,6", style: S(null, C.metal, 1.2) });
    let s = "";
    for (let xx = 33; xx <= 59; xx += 3.4) { const k = Math.sqrt(Math.max(0, 1 - ((xx - 46) / 16.5) ** 2)) * 12.5; s += `M${f2(xx)},${f2(-k)}V${f2(k)}`; }
    for (let yy = -11; yy <= 11; yy += 3.4) { const k = Math.sqrt(Math.max(0, 1 - (yy / 12.5) ** 2)) * 16.5; s += `M${f2(46 - k)},${f2(yy)}H${f2(46 + k)}`; }
    E(G, "path", { d: s, style: S(null, "var(--stage-ink)", 0.3, "opacity: .45") });
    E(G, "ellipse", { cx: 46, rx: 17, ry: 13, style: S(null, C.metal, 1.6) });
    return bb(x - 64, x + 64, y - 64, y + 64);
  },
  "cricket-bat"(g, pl) {
    const [x, y, a] = HAND(pl), G = rotG(g, x, y, a);
    E(G, "rect", { x: -4, y: -1.5, width: 30, height: 3, rx: 1.2, style: S(C.grip) });
    E(G, "path", { d: "M26,-4.2L82,-5.3Q86,-5.3 86,-1V1Q86,5.3 82,5.3L26,4.2Z", style: S(C.wood, C.woodEdge, 0.6) });
    E(G, "path", { d: "M30,0L82,0", style: S(null, C.woodEdge, 0.5, "opacity: .6") });
    return bb(x - 88, x + 88, y - 88, y + 88);
  },
  "golf-club"(g, pl) {
    const [x, y, a] = HAND(pl), G = rotG(g, x, y, a);
    E(G, "path", { d: "M-2,0L100,0", style: S(null, C.metal, 0.9) });
    E(G, "path", { d: "M-2,0L22,0", style: S(null, C.grip, 2) });
    E(G, "path", { d: "M99,-1.5L104,-1.5Q107,-1.5 107,2L107,4Q107,6 104,6L98,6Z", style: S(C.metal, "var(--stage-bg)", 0.4) });
    return bb(x - 108, x + 108, y - 108, y + 108);
  },
  hammer(g, pl) {
    const [x, y, a] = HAND(pl), G = rotG(g, x, y, a);
    E(G, "rect", { x: -4, y: -1.3, width: 34, height: 2.6, rx: 1, style: S(C.wood, C.woodEdge, 0.4) });
    E(G, "path", { d: "M27,-7H33V3Q33,6 30,7L27,7Z", style: S(C.metal, "var(--stage-bg)", 0.5) });
    return bb(x - 36, x + 36, y - 36, y + 36);
  },
  dumbbell(g, pl) {
    const [x, y, a] = HAND(pl), G = rotG(g, x, y, a + 90);
    E(G, "rect", { x: -9, y: -0.9, width: 18, height: 1.8, style: S(C.metal) });
    for (const sx of [-1, 1]) {
      E(G, "rect", { x: f2(sx > 0 ? 7.5 : -12), y: -6.8, width: 4.5, height: 13.6, rx: 1.4, style: S(C.plate, C.equipEdge, 0.5) });
      E(G, "rect", { x: f2(sx > 0 ? 12 : -13.6), y: -4.2, width: 1.6, height: 8.4, rx: 0.6, style: S(C.metal) });
    }
    return bb(x - 15, x + 15, y - 15, y + 15);
  },
  kettlebell(g, pl) {
    const { x, y } = pl;
    E(g, "path", { d: `M${f2(x - 5.5)},${f2(y + 5)}Q${f2(x - 6)},${f2(y - 3.5)} ${f2(x)},${f2(y - 3.5)}Q${f2(x + 6)},${f2(y - 3.5)} ${f2(x + 5.5)},${f2(y + 5)}`, style: S(null, C.plate, 2.2) });
    E(g, "path", { d: `M${f2(x - 8)},${f2(y + 24)}A10.5,10.5 0 1,1 ${f2(x + 8)},${f2(y + 24)}Z`, style: S(C.plate, C.equipEdge, 0.6) });
    E(g, "ellipse", { cx: f2(x - 3.5), cy: f2(y + 13), rx: 2.5, ry: 3.5, style: S("var(--stage-ink)", null, 0, "opacity: .12") });
    return bb(x - 11, x + 11, y - 4, y + 25);
  },
  barbell(g, pl, o) {
    const { x, y } = pl;
    if ((o.view || pl.view) === "anterior") {
      E(g, "path", { d: `M${f2(x - 108)},${f2(y)}H${f2(x + 108)}`, style: S(null, C.metal, 2.2) });
      for (const sx of [-1, 1]) for (const off of [70, 76]) E(g, "rect", { x: f2(x + sx * off - 2.3), y: f2(y - 22.5), width: 4.6, height: 45, rx: 1.2, style: S(C.plate, C.equipEdge, 0.5) });
      return bb(x - 110, x + 110, y - 23, y + 23);
    }
    E(g, "circle", { cx: f2(x), cy: f2(y), r: 22.5, style: S(C.plate, C.equipEdge, 0.7) });
    E(g, "circle", { cx: f2(x), cy: f2(y), r: 16, style: S(null, C.equipEdge, 0.6, "opacity: .7") });
    E(g, "circle", { cx: f2(x), cy: f2(y), r: 2.8, style: S(C.metal) });
    return bb(x - 23, x + 23, y - 23, y + 23);
  },
  "climbing-hold"(g, pl) {
    const { x, y } = pl;
    E(g, "path", { d: `M${f2(x - 5)},${f2(y - 3)}Q${f2(x)},${f2(y - 8)} ${f2(x + 6)},${f2(y - 2)}Q${f2(x + 5)},${f2(y + 3)} ${f2(x - 1)},${f2(y + 2)}Q${f2(x - 6)},${f2(y + 1)} ${f2(x - 5)},${f2(y - 3)}Z`, style: S("var(--fig-opponent)", "var(--stage-bg)", 0.5) });
    return bb(x - 7, x + 7, y - 8, y + 4);
  },
  skis(g, pl, o) {
    const { x, y } = pl;
    if ((o.view || pl.view) === "anterior") { E(g, "rect", { x: f2(x - 5), y: f2(y + 0.3), width: 10, height: 2.6, rx: 1.2, style: S(C.ski, "var(--stage-bg)", 0.4) }); return bb(x - 6, x + 6, y, y + 3); }
    const a = deg(pl.dir), flip = Math.cos((a * Math.PI) / 180) < 0;
    const G = rotG(g, x, y, a, flip);
    E(G, "path", { d: "M-74,0.4L86,0.4Q96,0.4 99,-7L97.4,-7.6Q94.5,-1.8 86,-1.8L-74,-1.8Q-77,-1.8 -77,-0.7Q-77,0.4 -74,0.4Z", style: S(C.ski, "var(--stage-bg)", 0.4) });
    E(G, "rect", { x: -9, y: -3.8, width: 22, height: 2.2, rx: 0.8, style: S(C.metal) });
    if (pl.poles && pl.hands) for (const h of pl.hands) {
      const tipx = h[0] - (pl.dir[0] >= 0 ? 1 : -1) * 22, tipy = Math.min(-1, h[1] + 95);
      E(g, "path", { d: `M${f2(h[0])},${f2(h[1] - 4)}L${f2(tipx)},${f2(tipy)}`, style: S(null, C.metal, 0.8) });
      E(g, "circle", { cx: f2(tipx + (h[0] - tipx) * 0.08), cy: f2(tipy + (h[1] - tipy) * 0.08), r: 2, style: S(null, C.metal, 0.6) });
    }
    return bb(x - 100, x + 100, y - 10, y + 10);
  },
  box(g, pl) { return boxLike(g, pl, false); },
  "plyo-box"(g, pl) { return boxLike(g, pl, true); },
  step(g, pl) {
    const { x, w, h } = pl, x0 = x - w / 2;
    E(g, "rect", { x: f2(x0), y: f2(-h), width: f2(w), height: f2(h), rx: 2.5, style: S(C.equip, C.equipEdge, 0.6) });
    E(g, "rect", { x: f2(x0 + 1), y: f2(-h), width: f2(w - 2), height: 2.4, rx: 1.2, style: S(mx("--stage-ink-2", 45, "--stage-bg")) });
    return bb(x0, x0 + w, -h, 0);
  },
  kerb(g, pl) {
    const { x, h } = pl, m = pl.facing || 1, a = m > 0 ? x - 18 : x - 600, w = 618;
    E(g, "rect", { x: f2(a), y: f2(-h), width: f2(w), height: f2(h), style: S(mx("--stage-ink-2", 34, "--stage-bg-2"), C.equipEdge, 0.6) });
    E(g, "path", { d: `M${f2(a)},${f2(-h + 0.8)}H${f2(a + w)}`, style: S(null, "var(--stage-ink-2)", 0.8, "opacity: .7") });
    return bb(x - 20, x + 20, -h, 0);
  },
  hurdle(g, pl, o) {
    const { x } = pl;
    if ((o.view || pl.view) === "anterior") {
      for (const sx of [-50, 50]) { E(g, "rect", { x: f2(x + sx - 1.2), y: -86, width: 2.4, height: 86, style: S(C.metal) }); E(g, "rect", { x: f2(x + sx - 14), y: -2.2, width: 28, height: 2.2, style: S(C.metal) }); }
      E(g, "rect", { x: f2(x - 52), y: -91, width: 104, height: 9, style: S(C.light, "var(--stage-bg)", 0.4) });
      for (let i = -40; i <= 40; i += 20) E(g, "rect", { x: f2(x + i - 5), y: -91, width: 10, height: 9, style: S(mx("--fx-injury", 70, "--stage-bg")) });
      return bb(x - 53, x + 53, -91, 0);
    }
    E(g, "rect", { x: f2(x - 1.2), y: -86, width: 2.4, height: 86, style: S(C.metal) });
    E(g, "rect", { x: f2(x - 24), y: -2.2, width: 48, height: 2.2, style: S(C.metal) });
    E(g, "rect", { x: f2(x - 2.8), y: -92, width: 5.6, height: 10, rx: 0.8, style: S(C.light, "var(--stage-bg)", 0.4) });
    return bb(x - 25, x + 25, -92, 0);
  },
  bike(g, pl, o) {
    const m = pl.facing || 1, x = pl.x, sy = pl.seatY ?? -60;
    const hands = pl.hands || [[x + m * 60, -100], [x + m * 60, -100]], hx = (hands[0][0] + hands[1][0]) / 2, hy = Math.max(hands[0][1], hands[1][1]);
    if ((o.view || pl.view) === "anterior") {
      E(g, "ellipse", { cx: f2(x), cy: -34, rx: 3, ry: 34, style: S(null, C.grip, 2.4) });
      E(g, "path", { d: `M${f2(x - 22)},${f2(hy + 1)}H${f2(x + 22)}M${f2(x)},${f2(hy + 1)}V-34`, style: S(null, C.metal, 1.6) });
      return bb(x - 23, x + 23, Math.min(hy, sy) - 4, 0);
    }
    const rw = [x - m * 42, -34], fw = [hx + m * 18, -34], bbp = [x + m * 6, -30], st = [x - m * 2, sy + 2], ht = [hx + m * 4, hy + 10];
    for (const w of [rw, fw]) { E(g, "circle", { cx: f2(w[0]), cy: f2(w[1]), r: 33, style: S(null, C.grip, 2.6) }); E(g, "circle", { cx: f2(w[0]), cy: f2(w[1]), r: 30.5, style: S(null, C.metal, 0.4, "opacity: .5") }); }
    E(g, "path", { d: `M${f2(rw[0])},${f2(rw[1])}L${f2(bbp[0])},${f2(bbp[1])}L${f2(st[0])},${f2(st[1])}L${f2(rw[0])},${f2(rw[1])}M${f2(bbp[0])},${f2(bbp[1])}L${f2(ht[0])},${f2(ht[1])}L${f2(st[0])},${f2(st[1] + 3)}M${f2(ht[0])},${f2(ht[1])}L${f2(fw[0])},${f2(fw[1])}M${f2(ht[0])},${f2(ht[1])}L${f2(hx)},${f2(hy)}`, style: S(null, C.metal, 1.6, "stroke-linejoin: round") });
    E(g, "path", { d: `M${f2(st[0] - m * 10)},${f2(sy)}H${f2(st[0] + m * 8)}`, style: S(null, C.grip, 3, "stroke-linecap: round") });
    return bb(Math.min(rw[0], fw[0]) - 34, Math.max(rw[0], fw[0]) + 34, Math.min(hy, sy) - 4, 0);
  },
  "car-seat"(g, pl, o) {
    const m = pl.facing || 1, x = pl.x, top = -pl.h;
    const fill = mx("--stage-ink-2", 20, "--stage-bg-2"), edge = C.equipEdge;
    if ((o.view || pl.view) === "anterior") {
      E(g, "rect", { x: f2(x - 27), y: f2(top - 70), width: 54, height: 70, rx: 9, style: S(fill, edge, 0.6) });
      E(g, "rect", { x: f2(x - 14), y: f2(top - 92), width: 28, height: 18, rx: 6, style: S(fill, edge, 0.6) });
      E(g, "rect", { x: f2(x - 28), y: f2(top), width: 56, height: 12, rx: 5, style: S(fill, edge, 0.6) });
      return bb(x - 28, x + 28, top - 92, 0);
    }
    const low = pl.low ? [pl.low[0], -pl.low[1]] : [x - m * 12, top - 20], hi = pl.back ? [pl.back[0], -pl.back[1]] : [x - m * 16, top - 50];
    let ux = hi[0] - low[0], uy = hi[1] - low[1]; const n = Math.hypot(ux, uy) || 1; ux /= n; uy /= n;
    const nx = -m * Math.abs(uy), ny = m * ux * Math.sign(-uy || 1) * 0; // behind the back
    const b0 = [low[0] - m * 3, top + 2], b1 = [b0[0] + ux * 66, b0[1] + uy * 66];
    const bt = 11;
    E(g, "path", { d: `M${f2(b0[0])},${f2(b0[1])}L${f2(b1[0])},${f2(b1[1])}L${f2(b1[0] - m * bt)},${f2(b1[1] + 2)}L${f2(b0[0] - m * bt)},${f2(b0[1] + 4)}Z`, style: S(fill, edge, 0.6, "stroke-linejoin: round") });
    const hr = pl.head ? [pl.head[0] - m * 13, -pl.head[1]] : [b1[0] + ux * 10, b1[1] + uy * 10];
    E(g, "rect", { x: f2(hr[0] - 5.5), y: f2(hr[1] - 9), width: 11, height: 18, rx: 4.5, style: S(fill, edge, 0.6) });
    E(g, "path", { d: `M${f2(hr[0])},${f2(hr[1] + 9)}L${f2(b1[0] - m * 4)},${f2(b1[1])}`, style: S(null, C.metal, 1) });
    E(g, "path", { d: `M${f2(b0[0] - m * bt)},${f2(top)}L${f2(x + m * 28)},${f2(top - 3)}Q${f2(x + m * 32)},${f2(top + 2)} ${f2(x + m * 28)},${f2(top + 10)}L${f2(b0[0] - m * bt)},${f2(top + 12)}Z`, style: S(fill, edge, 0.6) });
    void nx; void ny;
    const xs = [b0[0] - m * bt, x + m * 32, hr[0]];
    return bb(Math.min(...xs) - 6, Math.max(...xs) + 6, Math.min(b1[1], hr[1] - 9), top + 12);
  },
  chair(g, pl, o) {
    const m = pl.facing || 1, x = pl.x, top = -pl.h, w = pl.w || 44;
    const fill = C.wood, edge = C.woodEdge;
    if ((o.view || pl.view) === "anterior") {
      E(g, "rect", { x: f2(x - 24), y: f2(top - 44), width: 48, height: 26, rx: 3, style: S(fill, edge, 0.6) });
      E(g, "rect", { x: f2(x - 25), y: f2(top), width: 50, height: 4, rx: 1.5, style: S(fill, edge, 0.6) });
      for (const sx of [-21, 18]) E(g, "rect", { x: f2(x + sx), y: f2(top + 4), width: 3, height: f2(-top - 4), style: S(fill, edge, 0.5) });
      return bb(x - 25, x + 25, top - 44, 0);
    }
    const xb = x - m * w / 2, xf = x + m * w / 2;
    const a = Math.min(xb, xf);
    E(g, "rect", { x: f2(a), y: f2(top), width: f2(w), height: 4, rx: 1.5, style: S(fill, edge, 0.6) });
    E(g, "path", { d: `M${f2(xf - m * 3)},${f2(top + 4)}V0M${f2(xb + m * 3)},${f2(top + 4)}V0`, style: S(null, edge, 3) });
    E(g, "path", { d: `M${f2(xb + m * 1.5)},${f2(top)}L${f2(xb - m * 3)},${f2(top - 44)}`, style: S(null, fill, 3.4, "stroke-linecap: round") });
    E(g, "path", { d: `M${f2(xb - m * 0.5)},${f2(top - 26)}L${f2(xb - m * 2.6)},${f2(top - 42)}`, style: S(null, fill, 7, "stroke-linecap: round") });
    return bb(a - 6, a + w + 6, top - 46, 0);
  },
  bench(g, pl, o) {
    const x = pl.x, top = -pl.h, L = pl.w || 112;
    if ((o.view || pl.view) === "anterior") {
      E(g, "rect", { x: f2(x - 15), y: f2(top), width: 30, height: 6, rx: 2.5, style: S(C.pad, C.padEdge, 0.6) });
      E(g, "rect", { x: f2(x - 3), y: f2(top + 6), width: 6, height: f2(-top - 6), style: S(C.metal) });
      E(g, "rect", { x: f2(x - 20), y: -2.5, width: 40, height: 2.5, style: S(C.metal) });
      return bb(x - 20, x + 20, top, 0);
    }
    E(g, "rect", { x: f2(x - L / 2), y: f2(top), width: f2(L), height: 6, rx: 2.5, style: S(C.pad, C.padEdge, 0.6) });
    E(g, "rect", { x: f2(x - L / 2 + 4), y: f2(top + 6), width: f2(L - 8), height: 2.6, style: S(C.metal) });
    for (const sx of [-L / 2 + 10, L / 2 - 12]) E(g, "rect", { x: f2(x + sx), y: f2(top + 8), width: 2.6, height: f2(-top - 8), style: S(C.metal) });
    return bb(x - L / 2, x + L / 2, top, 0);
  },
  "resistance-band"(g, pl) {
    const [a, b] = [pl.p1, pl.p2];
    const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 + 4;
    E(g, "path", { d: `M${f2(a[0])},${f2(a[1])}Q${f2(cx)},${f2(cy)} ${f2(b[0])},${f2(b[1])}`, style: S(null, C.band, 1.5, "stroke-linecap: round") });
    E(g, "rect", { x: f2(b[0] - 1.5), y: f2(b[1] - 4), width: 3, height: 8, rx: 1, style: S(C.metal) });
    return bb(Math.min(a[0], b[0]) - 2, Math.max(a[0], b[0]) + 2, Math.min(a[1], b[1]) - 4, Math.max(a[1], b[1], cy) + 4);
  },
  mat(g, pl) {
    E(g, "rect", { x: f2(pl.x0), y: -2, width: f2(pl.x1 - pl.x0), height: 2.6, rx: 1.1, style: S(mx("--fig-kit-far", 62, "--stage-bg-2"), mx("--fig-kit", 40, "--stage-bg"), 0.5) });
    return bb(pl.x0, pl.x1, -1.5, 0.6);
  },
  "foam-roller"(g, pl, o) {
    const { x } = pl, r = pl.r || 7.5;
    if ((o.view || pl.view) === "anterior") { E(g, "rect", { x: f2(x - 45), y: f2(-2 * r), width: 90, height: f2(2 * r), rx: f2(r), style: S(C.pad, C.padEdge, 0.6) }); return bb(x - 45, x + 45, -2 * r, 0); }
    E(g, "circle", { cx: f2(x), cy: f2(-r), r: f2(r), style: S(C.pad, C.padEdge, 0.6) });
    E(g, "circle", { cx: f2(x), cy: f2(-r), r: f2(r * 0.32), style: S(C.padEdge) });
    return bb(x - r, x + r, -2 * r, 0);
  },
  wall(g, pl) {
    const fill = mx("--stage-ink-2", 15, "--stage-bg-2");
    if (pl.panel) { E(g, "rect", { x: f2(pl.x - pl.w / 2), y: -235, width: f2(pl.w), height: 235, style: S(fill, C.grid, 0.8) }); return null; }
    const x = pl.x, d = pl.dirn || -1, a = d > 0 ? x : x - 14;
    E(g, "rect", { x: f2(a), y: -240, width: 14, height: 240, style: S(fill) });
    E(g, "path", { d: `M${f2(x)},-240V0`, style: S(null, "var(--stage-ink-2)", 0.8, "opacity: .7") });
    return bb(Math.min(a, a + 14), Math.max(a, a + 14), -120, 0);
  },
  stairs(g, pl) {
    const m = pl.facing || 1, x0 = pl.x - m * 14;
    let d = `M${f2(x0)},0`;
    for (let i = 0; i < 5; i++) d += `V${-(i + 1) * 17}H${f2(x0 + m * (i + 1) * 28)}`;
    d += "V0Z";
    E(g, "path", { d, style: S(C.equip, C.equipEdge, 0.6, "stroke-linejoin: round") });
    return bb(Math.min(x0, x0 + m * 140), Math.max(x0, x0 + m * 140), -85, 0);
  },
  "ice-patch"(g, pl) {
    E(g, "ellipse", { cx: f2(pl.x), cy: 0.5, rx: f2(pl.w / 2), ry: 2.6, style: S(mx("--anat-fluid", 55, "--stage-bg"), null, 0, "opacity: .85") });
    E(g, "path", { d: `M${f2(pl.x - pl.w * 0.3)},0L${f2(pl.x - pl.w * 0.12)},-0.4M${f2(pl.x + pl.w * 0.05)},0.6L${f2(pl.x + pl.w * 0.3)},0.2`, style: S(null, "var(--stage-ink)", 0.6, "opacity: .55; stroke-linecap: round") });
    return bb(pl.x - pl.w / 2, pl.x + pl.w / 2, -1, 3);
  },
  desk(g, pl, o) {
    const m = pl.facing || 1, top = pl.y, x = pl.x;
    const fill = C.wood, edge = C.woodEdge;
    if ((o.view || pl.view) === "anterior") {
      E(g, "rect", { x: f2(x - 60), y: f2(top), width: 120, height: 3.2, style: S(fill, edge, 0.5) });
      for (const sx of [-56, 53]) E(g, "rect", { x: f2(x + sx), y: f2(top + 3), width: 3, height: f2(-top - 3), style: S(fill, edge, 0.4) });
      return bb(x - 60, x + 60, top, 0);
    }
    const a = x - m * 22, b = x + m * 78, lo = Math.min(a, b);
    E(g, "rect", { x: f2(lo), y: f2(top), width: 100, height: 3.2, style: S(fill, edge, 0.5) });
    E(g, "path", { d: `M${f2(b - m * 4)},${f2(top + 3)}V0`, style: S(null, edge, 3) });
    E(g, "rect", { x: f2(b - m * 18 - 2), y: f2(top - 36), width: 4, height: 30, rx: 1, style: S(C.equip, C.equipEdge, 0.5) });
    E(g, "path", { d: `M${f2(b - m * 18)},${f2(top - 6)}V${f2(top)}`, style: S(null, C.equipEdge, 1.6) });
    return bb(lo, lo + 100, top - 36, 0);
  },
  keyboard(g, pl, o) {
    const w = (o.view || pl.view) === "anterior" ? 44 : 30;
    E(g, "rect", { x: f2(pl.x - w / 2), y: f2(pl.y - 1.4), width: w, height: 2.2, rx: 0.8, style: S(C.equip, C.equipEdge, 0.4) });
    return bb(pl.x - w / 2, pl.x + w / 2, pl.y - 1.4, pl.y + 1);
  },
  _anchor(g, pl) {
    E(g, "path", { d: `M${f2(pl.x)},${f2(pl.y)}V0`, style: S(null, C.metal, 2) });
    E(g, "circle", { cx: f2(pl.x), cy: f2(pl.y), r: 4.2, style: S(C.pad, C.padEdge, 0.6) });
    return bb(pl.x - 5, pl.x + 5, pl.y - 5, 0);
  },
  _arc(g, pl) {
    E(g, "circle", { cx: f2(pl.x), cy: f2(pl.y), r: 8, style: S(null, "var(--fx-highlight)", 0.7, "stroke-dasharray: 2 1.6; opacity: .8") });
    return bb(pl.x - 9, pl.x + 9, pl.y - 9, pl.y + 9);
  }
};
function boxLike(g, pl, plyo) {
  const { x, w, h } = pl, x0 = x - w / 2;
  if (plyo) {
    E(g, "path", { d: `M${f2(x0)},0L${f2(x0 + 4)},${f2(-h)}H${f2(x0 + w - 4)}L${f2(x0 + w)},0Z`, style: S(C.wood, C.woodEdge, 0.6, "stroke-linejoin: round") });
    E(g, "rect", { x: f2(x - 7), y: f2(-h + 7), width: 14, height: 4, rx: 2, style: S("var(--stage-bg)", null, 0, "opacity: .6") });
  } else {
    E(g, "rect", { x: f2(x0), y: f2(-h), width: f2(w), height: f2(h), rx: 1.2, style: S(C.equip, C.equipEdge, 0.6) });
    E(g, "path", { d: `M${f2(x0 + 1)},${f2(-h + 1)}H${f2(x0 + w - 1)}`, style: S(null, "var(--stage-ink-2)", 0.6, "opacity: .55") });
  }
  return bb(x0, x0 + w, -h, 0);
}

/** Draw a placed prop. Returns a world (y-up) bbox or null. */
export function drawProp(g, type, pl, opts = {}) {
  if (!pl) return null;
  const G = E(g, "g", { class: "prop prop-" + type });
  if (BALL_R[type]) return drawBall(G, pl, opts.t || 0);
  if (pl.clinic) return drawClinic(G, pl, opts);
  const fn = DRAW[type];
  if (!fn) return null;
  return fn(G, pl, opts);
}

/* ---------------- environments ---------------- */
const X0 = -1500, XW = 3000;
function ground(g, fill, edge) {
  E(g, "rect", { x: X0, y: 0, width: XW, height: 700, style: S(fill) });
  E(g, "path", { d: `M${X0},0H${X0 + XW}`, style: S(null, edge, 0.9) });
}
function backWall(g, h = 320, op = 0.5) { E(g, "rect", { x: X0, y: -h, width: XW, height: h, style: S("var(--stage-bg-2)", null, 0, `opacity: ${op}`) }); }
function lines(g, ys, color, w0, w1, op0, op1, dash) {
  ys.forEach((y, i) => { const u = ys.length > 1 ? i / (ys.length - 1) : 0; E(g, "path", { d: `M${X0},${y}H${X0 + XW}`, style: S(null, color, f2(w0 + (w1 - w0) * u), `opacity: ${f2(op0 + (op1 - op0) * u)};${dash ? " stroke-dasharray: " + dash : ""}`) }); });
}
const refX = (o, id, d = 0) => (o.ref ? o.ref.targets[id][0] : d);
const refM = (o) => (o.ref ? o.ref.facing : 1);

const ENV = {
  plain(g) { ground(g, mx("--fig-ground", 50, "--stage-bg"), "var(--fig-ground)"); },
  pitch(g) {
    ground(g, mx("--fx-heal", 11, "--stage-bg"), mx("--fx-heal", 26, "--stage-bg"));
    let d = "";
    for (let i = -10; i < 10; i += 2) d += `M${i * 150},0h150v700h-150Z`;
    E(g, "path", { d, style: S(mx("--fx-heal", 15, "--stage-bg")) });
    lines(g, [9], "var(--stage-ink)", 1.1, 1.1, 0.16, 0.16);
    let tf = "";
    for (let i = 0; i < 130; i++) { const x = X0 + i * 23 + rnd(i) * 12, h = 1.5 + rnd(i + 99) * 2.5; tf += `M${f2(x)},0.4l${f2(-0.6 + rnd(i + 7))},${f2(-h)}`; }
    E(g, "path", { d: tf, style: S(null, mx("--fx-heal", 30, "--stage-bg"), 0.6, "stroke-linecap: round") });
  },
  court(g, o) {
    ground(g, mx("--anat-fat", 12, "--stage-bg"), mx("--anat-fat", 28, "--stage-bg"));
    lines(g, [4, 10, 18, 29, 44], mx("--anat-fat", 22, "--stage-bg"), 0.5, 1.2, 0.55, 0.3);
    lines(g, [7], "var(--stage-ink)", 1.3, 1.3, 0.26, 0.26);
    const hx = refX(o, "pelvis") + (o.view === "anterior" ? 430 : refM(o) * 470);
    E(g, "path", { d: `M${f2(hx + 70)},0V-330H${f2(hx + 18)}M${f2(hx + 12)},-392V-288`, style: S(null, C.grid, 3) });
    E(g, "ellipse", { cx: f2(hx - 8), cy: -305, rx: 22, ry: 3, style: S(null, mx("--fig-opponent", 45, "--stage-bg"), 1.4) });
    E(g, "path", { d: `M${f2(hx - 26)},-304l5,24M${f2(hx - 12)},-303l2,24M${f2(hx + 4)},-303l-2,24M${f2(hx + 12)},-304l-5,24`, style: S(null, C.grid, 0.8) });
  },
  track(g) {
    ground(g, mx("--fx-injury", 14, "--stage-bg"), mx("--fx-injury", 24, "--stage-bg"));
    lines(g, [4, 11, 21, 35, 54], "var(--stage-ink)", 0.7, 1.6, 0.32, 0.12);
  },
  gym(g) {
    backWall(g, 340, 0.55);
    E(g, "path", { d: `M${X0},-12H${X0 + XW}`, style: S(null, C.grid, 1.2) });
    E(g, "path", { d: "M300,0V-235M420,0V-235M292,-150H428M300,-235H420", style: S(null, C.grid, 2.4) });
    E(g, "circle", { cx: 300, cy: -150, r: 22, style: S(null, C.grid, 2) });
    E(g, "circle", { cx: 420, cy: -150, r: 22, style: S(null, C.grid, 2) });
    ground(g, mx("--stage-ink-2", 9, "--stage-bg"), C.grid);
    let d = ""; for (let i = -15; i <= 15; i++) d += `M${i * 100},0l${f2(i * 6)},700`;
    E(g, "path", { d, style: S(null, C.grid, 0.6, "opacity: .5") });
  },
  road(g) {
    E(g, "path", { d: "M520,0V-420Q520,-440 500,-440H470", style: S(null, C.grid, 3) });
    ground(g, mx("--stage-ink-2", 11, "--stage-bg"), mx("--stage-ink-2", 30, "--stage-bg"));
    lines(g, [16], "var(--stage-ink)", 2, 2, 0.3, 0.3, "60 45");
    lines(g, [44], "var(--stage-ink)", 3, 3, 0.18, 0.18, "90 60");
  },
  home(g) {
    backWall(g, 300, 0.5);
    E(g, "rect", { x: X0, y: -11, width: XW, height: 11, style: S(mx("--stage-ink-2", 13, "--stage-bg")) });
    E(g, "rect", { x: -390, y: -212, width: 96, height: 212, style: S(null, C.grid, 2.6) });
    E(g, "rect", { x: 230, y: -195, width: 72, height: 52, style: S(null, C.grid, 2) });
    ground(g, mx("--anat-fat", 9, "--stage-bg"), mx("--anat-fat", 20, "--stage-bg"));
    lines(g, [6, 15, 28], mx("--anat-fat", 16, "--stage-bg"), 0.5, 1, 0.5, 0.3);
    E(g, "rect", { x: -120, y: 0.4, width: 240, height: 3.2, rx: 1.5, style: S(mx("--fig-opponent", 16, "--stage-bg")) });
  },
  stairs(g, o) {
    ground(g, mx("--fig-ground", 46, "--stage-bg"), "var(--fig-ground)");
    const m = refM(o), ext = o.ref ? (m > 0 ? o.ref.bounds.x1 : o.ref.bounds.x0) : 40, x0 = ext + m * 30;
    let d = `M${f2(x0)},0`;
    for (let i = 0; i < 7; i++) d += `V${-(i + 1) * 17}H${f2(x0 + m * (i + 1) * 28)}`;
    d += "V0Z";
    E(g, "path", { d, style: S(mx("--stage-ink-2", 16, "--stage-bg-2"), C.grid, 0.8, "stroke-linejoin: round") });
    E(g, "path", { d: `M${f2(x0 + m * 14)},-105L${f2(x0 + m * 182)},-207`, style: S(null, mx("--stage-ink-2", 45, "--stage-bg"), 2.2) });
    let b = ""; for (let i = 0; i < 7; i++) { const x = x0 + m * (14 + i * 28); b += `M${f2(x)},${-(i + 1) * 17}V${f2(-105 - i * 17)}`; }
    E(g, "path", { d: b, style: S(null, C.grid, 1) });
  },
  snow(g) {
    E(g, "path", { d: "M-1500,0L-1050,-330L-760,-190L-420,-450L-60,-210L260,-380L640,-160L980,-420L1500,-200V0Z", style: S(mx("--stage-ink-2", 12, "--stage-bg")) });
    E(g, "path", { d: "M-480,-400L-420,-450L-350,-395L-395,-405ZM920,-370L980,-420L1050,-365L1000,-372ZM210,-345L260,-380L320,-338Z", style: S(mx("--stage-ink", 30, "--stage-bg")) });
    ground(g, mx("--stage-ink", 19, "--stage-bg"), mx("--stage-ink", 34, "--stage-bg"));
    lines(g, [7, 9.5], "var(--stage-bg)", 0.8, 0.8, 0.25, 0.25);
    let d = ""; for (let i = 0; i < 90; i++) d += `M${f2(X0 + rnd(i) * XW)},${f2(3 + rnd(i + 50) * 60)}h0.8`;
    E(g, "path", { d, style: S(null, "var(--stage-ink)", 0.8, "opacity: .35; stroke-linecap: round") });
  },
  office(g, o) {
    backWall(g, 300, 0.5);
    E(g, "rect", { x: -560, y: -255, width: 210, height: 140, style: S(null, C.grid, 2.4) });
    E(g, "path", { d: "M-455,-255V-115M-560,-185H-350", style: S(null, C.grid, 1.4) });
    ground(g, mx("--stage-ink-2", 8, "--stage-bg"), C.grid);
    if (o.ref && o.ref.pose.seat > 0.5) {
      const pl = placeProp("desk", o.ref, {}, { view: o.view, frames: o.frames });
      if (pl) DRAW.desk(g, pl, { view: o.view });
    } else DRAW.desk(g, { x: 140, y: -74, facing: 1, view: o.view }, { view: o.view });
  },
  car(g, o) {
    const m = refM(o), view = o.view;
    const F = o.frames;
    const px = refX(o, "pelvis", 0);
    E(g, "rect", { x: X0, y: 0, width: XW, height: 700, style: S(mx("--stage-ink-2", 8, "--stage-bg")) });
    if (view === "anterior") {
      E(g, "path", { d: `M${f2(px - 120)},-150Q${f2(px)},-175 ${f2(px + 120)},-150L${f2(px + 135)},-40M${f2(px - 120)},-150L${f2(px - 135)},-40`, style: S(null, C.grid, 3) });
      if (o.ref) { const pl = placeProp("car-seat", o.ref, {}, { view, frames: F, seat: true }); if (pl) DRAW["car-seat"](g, pl, { view }); }
      return;
    }
    const hx = F ? (F.handR.p[0] + F.handL.p[0]) / 2 : px + m * 60, hy = F ? (F.handR.p[1] + F.handL.p[1]) / 2 : -95;
    const roofY = o.ref ? -o.ref.bounds.y1 - 10 : -150;
    E(g, "path", { d: `M${f2(px - m * 150)},${f2(roofY)}H${f2(px + m * 55)}L${f2(hx + m * 62)},${f2(hy + 5)}`, style: S(null, C.grid, 3, "stroke-linejoin: round") });
    E(g, "path", { d: `M${f2(px - m * 150)},${f2(roofY)}V${f2(roofY + 50)}M${f2(px - m * 120)},-30H${f2(hx + m * 70)}`, style: S(null, C.grid, 2) });
    E(g, "path", { d: `M${f2(hx + m * 62)},${f2(hy + 5)}Q${f2(hx + m * 30)},${f2(hy + 2)} ${f2(hx + m * 16)},${f2(hy + 22)}L${f2(hx + m * 30)},${f2(hy + 34)}L${f2(hx + m * 72)},${f2(hy + 34)}Z`, style: S(mx("--stage-ink-2", 14, "--stage-bg-2"), C.grid, 0.8) });
    E(g, "ellipse", { cx: f2(hx + m * 2), cy: f2(hy + 2), rx: 3, ry: 18, transform: `rotate(${f2(-m * 22)} ${f2(hx + m * 2)} ${f2(hy + 2)})`, style: S(null, mx("--stage-ink-2", 45, "--stage-bg"), 2.4) });
    E(g, "path", { d: `M${f2(hx + m * 4)},${f2(hy + 4)}L${f2(hx + m * 30)},${f2(hy + 18)}`, style: S(null, mx("--stage-ink-2", 40, "--stage-bg"), 2.2) });
    if (o.ref) { const pl = placeProp("car-seat", o.ref, {}, { view, frames: F, seat: true }); if (pl) DRAW["car-seat"](g, pl, { view }); }
  },
  "climbing-wall"(g, o) {
    const holdCols = ["var(--fig-opponent)", "var(--fx-heal)", "var(--fx-force)"];
    if (o.view === "anterior") {
      E(g, "rect", { x: X0, y: -800, width: XW, height: 800, style: S(mx("--fig-opponent", 7, "--stage-bg-2")) });
      for (let i = 0; i < 70; i++) { const x = -700 + (i % 10) * 140 + rnd(i) * 70, y = -40 - Math.floor(i / 10) * 95 - rnd(i + 3) * 40; E(g, "ellipse", { cx: f2(x), cy: f2(y), rx: f2(3 + rnd(i + 9) * 3), ry: f2(2.5 + rnd(i + 5) * 2), style: S(holdCols[i % 3], null, 0, "opacity: .55") }); }
      ground(g, mx("--fig-ground", 46, "--stage-bg"), "var(--fig-ground)");
      E(g, "rect", { x: -300, y: -10, width: 600, height: 10, rx: 3, style: S(C.pad) });
      return;
    }
    const m = refM(o);
    let face = 45;
    if (o.frames) face = (m > 0 ? Math.max(o.frames.handR.p[0], o.frames.handL.p[0]) : Math.min(o.frames.handR.p[0], o.frames.handL.p[0])) + m * 4;
    const a = m > 0 ? face : face - 60;
    E(g, "rect", { x: f2(a), y: -800, width: 60, height: 800, style: S(mx("--fig-opponent", 9, "--stage-bg-2")) });
    E(g, "path", { d: `M${f2(face)},-800V0`, style: S(null, C.grid, 1.2) });
    let hd = "";
    for (let i = 0; i < 18; i++) { const y = -25 - i * 38 - rnd(i) * 14; hd += `M${f2(face)},${f2(y - 3)}q${f2(-m * 5)},2 0,${f2(5 + rnd(i + 4) * 2)}Z`; }
    E(g, "path", { d: hd, style: S("var(--fig-opponent)", null, 0, "opacity: .75") });
    ground(g, mx("--fig-ground", 46, "--stage-bg"), "var(--fig-ground)");
    E(g, "rect", { x: f2(m > 0 ? face - 220 : face), y: -9, width: 220, height: 9, rx: 3, style: S(C.pad) });
  },
  "hospital-ward"(g) {
    backWall(g, 320, 0.75);
    E(g, "path", { d: `M${X0},-92H${X0 + XW}`, style: S(null, C.grid, 1.4) });
    E(g, "rect", { x: -190, y: -154, width: 340, height: 28, rx: 2, style: S(mx("--stage-ink-2", 20, "--stage-bg-2"), C.grid, 0.8) });
    E(g, "path", { d: "M-184,-159H144", style: S(null, "var(--stage-ink)", 2, "opacity: .35") });
    for (let i = 0; i < 8; i++) E(g, "circle", { cx: -165 + i * 41, cy: -140, r: 5, style: S(null, mx("--stage-ink-2", 50, "--stage-bg"), 1.2) });
    E(g, "path", { d: `M${X0},-232H${X0 + XW}`, style: S(null, mx("--stage-ink-2", 45, "--stage-bg"), 1.6) });
    let c = ""; for (let i = 0; i < 12; i++) c += `M${-330 + i * 10},-230V-26`;
    E(g, "rect", { x: -335, y: -230, width: 120, height: 204, style: S(mx("--fig-kit-far", 34, "--stage-bg-2")) }); E(g, "path", { d: c, style: S(null, mx("--fig-kit-far", 60, "--stage-bg"), 2, "opacity: .6") });
    E(g, "rect", { x: 200, y: -225, width: 120, height: 110, style: S(mx("--anat-fluid", 16, "--stage-bg-2"), C.grid, 2.4) }); E(g, "path", { d: "M260,-225V-115", style: S(null, C.grid, 1.6) });
    ground(g, mx("--stage-ink-2", 13, "--stage-bg"), mx("--stage-ink-2", 32, "--stage-bg"));
  },
  icu(g) {
    backWall(g, 320, 0.4);
    E(g, "path", { d: "M-130,-320V-180", style: S(null, mx("--stage-ink-2", 30, "--stage-bg"), 9) });
    E(g, "rect", { x: -160, y: -180, width: 60, height: 66, rx: 3, style: S(mx("--stage-ink-2", 24, "--stage-bg"), C.grid, 1) });
    E(g, "rect", { x: -156, y: -174, width: 52, height: 32, rx: 2, style: S("var(--stage-bg)", C.grid, 0.8) });
    E(g, "path", { d: "M-152,-158h14l3,-10l4,16l3,-6h20", style: S(null, "var(--fx-heal)", 1.2, "opacity: .8") });
    E(g, "path", { d: "M130,0V-215H320V0M225,-215V0", style: S(null, C.grid, 2) });
    ground(g, mx("--stage-ink-2", 8, "--stage-bg"), C.grid);
  },
  "rehab-gym"(g) {
    backWall(g, 320, 0.8);
    E(g, "rect", { x: -300, y: -216, width: 360, height: 176, style: S(mx("--stage-ink-2", 16, "--stage-bg-2"), C.grid, 1.4) });
    E(g, "path", { d: "M-212,-216V-40M-124,-216V-40M-36,-216V-40", style: S(null, C.grid, 1) });
    E(g, "path", { d: "M-280,-90H-40M-265,0V-90M-160,0V-90M-55,0V-90", style: S(null, mx("--anat-fat", 32, "--stage-bg"), 3) });
    let r = "M112,0V-232M204,0V-232"; for (let i = 1; i < 15; i++) r += `M112,${-i * 15.5}H204`;
    E(g, "path", { d: r, style: S(null, mx("--anat-fat", 30, "--stage-bg"), 2.4) });
    E(g, "rect", { x: 230, y: -26, width: 150, height: 9, rx: 3, style: S(C.pad) }); E(g, "rect", { x: 240, y: -17, width: 130, height: 17, style: S(C.wood) });
    ground(g, mx("--stage-ink-2", 15, "--stage-bg"), mx("--stage-ink-2", 34, "--stage-bg"));
    lines(g, [8], "var(--fig-kit)", 1.6, 1.6, 0.4, 0.4);
  },
  "dance-studio"(g) {
    backWall(g, 300, 0.5);
    E(g, "rect", { x: -620, y: -262, width: 1240, height: 236, style: S("var(--stage-bg-2)", C.grid, 1.2) });
    let d = ""; for (let i = 0; i < 9; i++) d += `M${-560 + i * 150},-30L${-470 + i * 150},-255`;
    E(g, "path", { d, style: S(null, "var(--stage-ink)", 3, "opacity: .035") });
    E(g, "path", { d: "M-620,-105H620", style: S(null, mx("--anat-fat", 40, "--stage-bg"), 2.6, "stroke-linecap: round") });
    E(g, "path", { d: "M-500,-105v-12M0,-105v-12M500,-105v-12", style: S(null, C.grid, 1.6) });
    ground(g, mx("--anat-fat", 16, "--stage-bg"), mx("--anat-fat", 30, "--stage-bg"));
    lines(g, [5, 13, 25, 42], mx("--anat-fat", 24, "--stage-bg"), 0.5, 1, 0.5, 0.25);
  },
  pool(g, o) {
    const m = refM(o), ext = o.ref ? (m > 0 ? o.ref.bounds.x1 : o.ref.bounds.x0) : 90, edge = ext + m * 70;
    backWall(g, 260, 0.4);
    const deckFill = mx("--anat-fluid", 10, "--stage-bg-2");
    const a = m > 0 ? X0 : edge, w = m > 0 ? edge - X0 : X0 + XW - edge;
    E(g, "rect", { x: f2(a), y: 0, width: f2(w), height: 700, style: S(deckFill) });
    E(g, "path", { d: `M${f2(a)},0H${f2(a + w)}`, style: S(null, mx("--anat-fluid", 30, "--stage-bg"), 0.9) });
    let t = ""; for (let i = 0; i < 60; i++) { const x = (m > 0 ? edge : edge) - m * i * 30; t += `M${f2(x)},0V700`; }
    E(g, "path", { d: t, style: S(null, C.grid, 0.5, "opacity: .5") });
    const wa = m > 0 ? edge : X0, ww = m > 0 ? X0 + XW - edge : edge - X0;
    E(g, "rect", { x: f2(wa), y: 9, width: f2(ww), height: 700, style: S(mx("--anat-fluid", 22, "--stage-bg")) });
    let wv = `M${f2(wa)},9`; for (let x = 0; x < ww; x += 24) wv += `q6,-2.4 12,0t12,0`;
    E(g, "path", { d: wv, style: S(null, mx("--anat-fluid", 50, "--stage-bg"), 1) });
    let r = ""; for (let x = 20; x < ww; x += 9) r += `M${f2(wa + x)},14h3`;
    E(g, "path", { d: r, style: S(null, mx("--fx-injury", 50, "--stage-ink"), 2, "opacity: .5; stroke-linecap: round") });
  }
};

/** Draw environment `id` (falls back to plain). */
export function drawEnvironment(g, id, o = {}) {
  const G = E(g, "g", { class: "env env-" + (ENV[id] ? id : "plain") });
  (ENV[id] || ENV.plain)(G, o);
  return G;
}
