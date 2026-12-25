/**
 * Figure rig — articulated mannequin for the MOI phase and for exercise illustrations. OWNER: A2.
 *
 * MODEL ("2.5-D"): every pose has two angle tables, exactly as in catalogue JOINTS:
 *   lat — sagittal angles as seen in the lateral view   (figure faces +x, R limbs are the NEAR side)
 *   ant — frontal angles as seen in the anterior view   (figure faces viewer, patient's R on viewer's LEFT)
 * plus a few hidden extras (x: trunkRot, pelvisRot, neckRot, toeOutL/R, supL/R, gripL/R).
 * Each segment's absolute projected angle in each plane is accumulated along the chain, and the two
 * projections are combined into one 3-D direction. The view being rendered is always EXACT (the angles you
 * author are the angles you see); the other table only adds believable foreshortening and depth ordering.
 * Limbs/torso/head are sphere-swept volumes, so every projection is a hull of circles (smooth, scale-free).
 *
 * WORLD: units cm, ground y = 0, y up. Screen x = root.x + projected x (mirrored for facing "left").
 * ROOT: { x, lift, rot, roll, yaw, grounded }
 *   rot  = pitch, + = falls forward / face-down (lateral view: in-plane; anterior view: toward the viewer)
 *   roll = sideways, + = topples toward the patient's RIGHT (anterior view: in-plane, head moves to screen −x)
 *   yaw  = turn about vertical, + = turns toward the patient's right (lateral view: +90 shows the front)
 *   grounded (default true): lowest body point touches y = 0, then `lift` raises. false: pelvis at standing
 *   height + lift. Values interpolate, so a keyframe can blend into/out of free flight.
 *
 * Exports: poseAt, resolvePose, presetPose, skeleton, bodyTargets, buildBody, drawBody, renderFigure,
 *          hullPath, svg helpers (used by moi.js / props.js).
 */
import { JOINT_NAMES, BODY_TARGETS, POSE_PRESETS } from "./catalogue.js";
import { PRESETS, STAND } from "./poses.js";
import { drawProp, placeStaticProps, autoProps, PROP_IDS } from "./props.js";

export const NS = "http://www.w3.org/2000/svg";
const D2R = Math.PI / 180;
const EPS = 0.08;
const ROOT_KEYS = ["x", "lift", "rot", "roll", "yaw", "grounded"];
const X_KEYS = ["trunkRot", "pelvisRot", "neckRot", "toeOutL", "toeOutR", "supL", "supR", "gripL", "gripR"];
export const X_DEFAULTS = { trunkRot: 0, pelvisRot: 0, neckRot: 0, toeOutL: 9, toeOutR: 9, supL: 0, supR: 0, gripL: 0.15, gripR: 0.15 };

/* ---------------- small helpers ---------------- */
export const fmt = (n) => (Math.round(n * 100) / 100).toString();
export function svgEl(name, attrs, parent) {
  const e = document.createElementNS(NS, name);
  if (attrs) for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.append(e);
  return e;
}
export const mixc = (a, p, b) => `color-mix(in srgb, var(${a}) ${p}%, var(${b}))`;
export const clamp = (x, lo = 0, hi = 1) => (x < lo ? lo : x > hi ? hi : x);
export const lerp = (a, b, u) => a + (b - a) * u;
export const EASE = {
  linear: (u) => u,
  in: (u) => u * u * u,
  out: (u) => 1 - Math.pow(1 - u, 3),
  inOut: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2)
};
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** p + sum of k_i * v_i */
const at = (p, ...kv) => { let r = p; for (let i = 0; i < kv.length; i += 2) r = add(r, mul(kv[i + 1], kv[i])); return r; };
function rotAxis(v, k, ang) { // Rodrigues, k unit
  const c = Math.cos(ang), s = Math.sin(ang), kv = cross(k, v), kd = dot(k, v) * (1 - c);
  return [v[0] * c + kv[0] * s + k[0] * kd, v[1] * c + kv[1] * s + k[1] * kd, v[2] * c + kv[2] * s + k[2] * kd];
}
const rotX = (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; };
const rotY = (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; };
const rotZ = (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };

/* ---------------- direction reconstruction ---------------- */
/** Segment frame from absolute projected angles. th: sagittal (Rz sense, deg), ph: frontal (Rx sense, deg).
 *  up: rest direction +Y (trunk/neck/head/pelvis) else −Y (limbs). Returns { u (axis, prox→dist / base→top), a (anterior), l (left) } */
function segFrame(th, ph, up, main, twist = 0) {
  const t = th * D2R, p = ph * D2R;
  let sx, sy, fz, fy;
  if (up) { sx = -Math.sin(t); sy = Math.cos(t); fz = Math.sin(p); fy = Math.cos(p); }
  else { sx = Math.sin(t); sy = -Math.cos(t); fz = -Math.sin(p); fy = -Math.cos(p); }
  if (sy * fy < 0) { if (main === "anterior") sy = -sy; else fy = -fy; }
  const Fy = Math.hypot(fy, EPS), Sy = Math.hypot(sy, EPS);
  const u = norm(main === "anterior" ? [sx * Fy, fy * Sy, fz * Sy] : [sx * Fy, sy * Fy, fz * Sy]);
  const aref = up ? [sy, -sx, 0] : [-sy, sx, 0];
  let a = sub(aref, mul(u, dot(aref, u)));
  if (Math.hypot(a[0], a[1], a[2]) < 1e-4) a = [0, 0, 1];
  a = norm(a);
  let l = up ? cross(a, u) : cross(u, a);
  if (twist) { const tw = (up ? 1 : -1) * twist * D2R; a = rotAxis(a, u, tw); l = rotAxis(l, u, tw); }
  return { u, a, l };
}

/* ---------------- kits ---------------- */
const SKIN = ["var(--fig-skin)", "var(--fig-skin-far)"];
export const KIT_DEFS = {
  athlete: { scale: 1, sleeves: "short", legs: "shorts",
    c: { skin: SKIN, shirt: ["var(--fig-kit)", "var(--fig-kit-far)"], shorts: [mixc("--fig-kit", 46, "--stage-bg"), mixc("--fig-kit-far", 46, "--stage-bg")],
      shoe: [mixc("--stage-ink", 82, "--fig-kit"), mixc("--stage-ink-2", 62, "--fig-kit-far")], sole: [mixc("--stage-bg", 55, "--fig-kit"), mixc("--stage-bg", 75, "--fig-kit-far")],
      hair: [mixc("--stage-bg", 70, "--fig-skin-far"), mixc("--stage-bg", 82, "--fig-skin-far")] } },
  opponent: { scale: 1.02, sleeves: "short", legs: "shorts",
    c: { skin: SKIN, shirt: ["var(--fig-opponent)", "var(--fig-opponent-far)"], shorts: [mixc("--fig-opponent", 42, "--stage-bg"), mixc("--fig-opponent-far", 42, "--stage-bg")],
      shoe: [mixc("--stage-ink-2", 80, "--stage-bg"), mixc("--stage-ink-2", 50, "--stage-bg")], sole: ["var(--stage-bg)", "var(--stage-bg)"],
      hair: [mixc("--fig-opponent-far", 55, "--stage-bg"), mixc("--fig-opponent-far", 35, "--stage-bg")] } },
  "older-adult": { scale: 0.96, sleeves: "long", legs: "trousers", posture: { trunk: 8, neck: -5, hipL: 3, hipR: 3, kneeL: 6, kneeR: 6 },
    c: { skin: SKIN, shirt: [mixc("--fig-opponent", 38, "--fig-skin-far"), mixc("--fig-opponent-far", 40, "--stage-bg-2")], shorts: [mixc("--stage-ink-2", 48, "--stage-bg"), mixc("--stage-ink-2", 30, "--stage-bg")],
      shoe: [mixc("--fig-opponent-far", 60, "--stage-bg"), mixc("--fig-opponent-far", 38, "--stage-bg")], sole: ["var(--stage-bg)", "var(--stage-bg)"],
      hair: [mixc("--stage-ink", 80, "--stage-ink-2"), mixc("--stage-ink-2", 85, "--stage-bg")] } },
  child: { scale: 0.7, head: 1.3, legScale: 0.93, sleeves: "short", legs: "shorts",
    c: { skin: SKIN, shirt: [mixc("--fx-heal", 62, "--fig-kit"), mixc("--fx-heal", 38, "--fig-kit-far")], shorts: [mixc("--fig-opponent", 48, "--stage-bg"), mixc("--fig-opponent-far", 48, "--stage-bg")],
      shoe: [mixc("--fig-opponent", 70, "--stage-ink"), mixc("--fig-opponent-far", 70, "--stage-bg")], sole: ["var(--stage-bg)", "var(--stage-bg)"],
      hair: [mixc("--fig-opponent-far", 62, "--stage-bg"), mixc("--fig-opponent-far", 40, "--stage-bg")] } },
  infant: { scale: 0.30, head: 1.3, legScale: 0.93   /* drawn from its own lying figure (gl/body.js); poses do not bend it */, sleeves: "short", legs: "shorts",
    c: { skin: SKIN, shirt: [mixc("--fx-heal", 62, "--fig-kit"), mixc("--fx-heal", 38, "--fig-kit-far")], shorts: [mixc("--fig-opponent", 48, "--stage-bg"), mixc("--fig-opponent-far", 48, "--stage-bg")],
      shoe: [mixc("--fig-opponent", 70, "--stage-ink"), mixc("--fig-opponent-far", 70, "--stage-bg")], sole: ["var(--stage-bg)", "var(--stage-bg)"],
      hair: [mixc("--fig-opponent-far", 62, "--stage-bg"), mixc("--fig-opponent-far", 40, "--stage-bg")] } },
  worker: { scale: 1, sleeves: "long", legs: "trousers", vest: true, boots: true,
    c: { skin: SKIN, shirt: [mixc("--stage-ink-2", 58, "--stage-bg"), mixc("--stage-ink-2", 36, "--stage-bg")], shorts: [mixc("--fig-kit-far", 58, "--stage-bg"), mixc("--fig-kit-far", 36, "--stage-bg")],
      vest: [mixc("--fx-force", 82, "--fig-opponent"), mixc("--fx-force", 50, "--fig-opponent-far")], stripe: ["var(--stage-ink)", "var(--stage-ink-2)"],
      shoe: [mixc("--fig-opponent-far", 62, "--stage-bg"), mixc("--fig-opponent-far", 40, "--stage-bg")], sole: ["var(--stage-bg)", "var(--stage-bg)"],
      hair: [mixc("--stage-bg", 70, "--fig-opponent-far"), mixc("--stage-bg", 82, "--fig-opponent-far")] } }
};
{ // hospital pyjamas and non-slip socks, on the adult and on the older body
  const cloth = { skin: SKIN, shirt: [mixc("--anat-fluid", 42, "--stage-ink-2"), mixc("--anat-fluid", 30, "--stage-bg-2")], shorts: [mixc("--anat-fluid", 32, "--stage-ink-2"), mixc("--anat-fluid", 22, "--stage-bg-2")],
    shoe: [mixc("--stage-ink-2", 72, "--stage-bg"), mixc("--stage-ink-2", 46, "--stage-bg")], sole: [mixc("--stage-ink-2", 60, "--stage-bg"), mixc("--stage-ink-2", 36, "--stage-bg")] };
  KIT_DEFS.patient = { scale: 1, sleeves: "short", legs: "trousers", c: { ...cloth, hair: KIT_DEFS.athlete.c.hair } };
  KIT_DEFS["patient-older"] = { ...KIT_DEFS["older-adult"], sleeves: "short", c: { ...cloth, hair: KIT_DEFS["older-adult"].c.hair } };
}
const OUTLINE = "var(--stage-bg)";

/* ---------------- pose resolution & interpolation ---------------- */
const isEx = (name) => name.startsWith("ex-");
const num = (v, d) => (typeof v === "number" && isFinite(v) ? v : d);

function baseRoot() { return { x: 0, lift: 0, rot: 0, roll: 0, yaw: 0, grounded: 1 }; }
const NOEXTRA = { ik: null, back: 0, cyc: 0, aid: 0, amp: 0, side: false, rest: "", off: null, bed: null };
/** Fresh copy of the standing pose (full pose object). */
export function standPose() {
  return { lat: { ...STAND.lat }, ant: { ...STAND.ant }, x: { ...X_DEFAULTS, ...(STAND.x || {}) }, root: baseRoot(),
    flat: { lat: { L: true, R: true }, ant: { L: true, R: true } }, seat: 0, hints: null, name: "stand", ...NOEXTRA };
}
/** Leg angles for pedalling: both ankles ride a circle; phase a in radians. where: "seat" (upright cycle) | "bed" (in-bed cycle). */
export function cycleLegs(where, a, pelvis = 0) {
  const c = where === "bed" ? { x: 26, y: -58, r: 11 } : { x: 14, y: -63, r: 15 }, o = {};
  for (const s of ["R", "L"]) {
    const q = a + (s === "R" ? 0 : Math.PI), x = c.x + c.r * Math.cos(q), y = c.y - c.r * Math.sin(q);
    const d = Math.min(84.5, Math.hypot(x, y)), al = Math.atan2(x, -y), g = Math.acos(d / 85), th = (al + g) / D2R, kn = (2 * g) / D2R;
    o["hip" + s] = th + pelvis; o["knee" + s] = kn; o["ankle" + s] = where === "bed" ? 4 : kn - th - 8 + 8 * Math.sin(q);
  }
  return o;
}
function presetRoot(P, view) { return { ...(P.r || {}), ...((view === "anterior" ? P.ra : P.rl) || {}) }; }

/** Does preset `name` exist with a table for `view`? (ex-* presets may lack anterior) */
export function hasView(name, view) {
  const P = PRESETS[name];
  if (!P) return false;
  return view === "lateral" ? true : !!(P.ant || !isEx(name));
}

/** Apply preset `name` on top of full pose `prev` (keeps root.x). Unknown names → warn, keep prev angles. */
function applyPreset(prev, name, view, warn) {
  const P = PRESETS[name];
  const out = { lat: { ...STAND.lat }, ant: { ...STAND.ant }, x: { ...X_DEFAULTS, ...(STAND.x || {}) }, root: { ...baseRoot(), x: prev.root.x },
    flat: { lat: { L: true, R: true }, ant: { L: true, R: true } }, seat: 0, hints: null, name, ...NOEXTRA };
  if (!P) { if (warn) warn(`[rig] unknown pose preset "${name}"`); return { ...prev, lat: { ...prev.lat }, ant: { ...prev.ant }, x: { ...prev.x }, root: { ...prev.root } }; }
  for (const tbl of ["lat", "ant"]) {
    const src = P[tbl] || {};
    for (const k in src) {
      const v = src[k];
      if (v === "flat") { out.flat[tbl][k.endsWith("L") ? "L" : "R"] = true; continue; }
      out[tbl][k] = v;
      if (k === "ankleL") out.flat[tbl].L = false;
      if (k === "ankleR") out.flat[tbl].R = false;
    }
  }
  Object.assign(out.x, P.x || {});
  const r = presetRoot(P, view);
  for (const k of ROOT_KEYS) if (k !== "x" && r[k] !== undefined) out.root[k] = k === "grounded" ? (r[k] ? 1 : 0) : r[k];
  out.seat = P.seat === true ? 1 : P.seat || 0;
  if (P.ik) { out.ik = {}; for (const s of ["R", "L"]) if (P.ik[s]) out.ik[s] = [{ to: P.ik[s], w: 1 }]; }
  out.back = P.back || 0; out.aid = P.aid ? 1 : 0; out.amp = P.amp ? 1 : 0; out.side = !!P.side; out.rest = P.bed || "";
  if (P.hints?.cycle) { out.cyc = 1; Object.assign(out.lat, cycleLegs(P.hints.cycle, 0.5, out.lat.pelvis)); if (P.hints.cycle === "seat") out.flat.lat = { L: false, R: false }; }
  out.hints = P.hints || null;
  return out;
}

/** Recompute "flat" ankles so planted feet stay level with the ground. */
function flatten(p) {
  const L = p.lat, A = p.ant, r = p.root;
  for (const s of ["L", "R"]) {
    if (p.flat.lat[s]) L["ankle" + s] = r.rot + L.pelvis - L["hip" + s] + L["knee" + s];
    if (p.flat.ant[s]) { const sg = s === "R" ? 1 : -1; A["ankle" + s] = sg * (A.pelvis - r.roll) + A["hip" + s] + A["knee" + s]; }
  }
  return p;
}

/** Resolve one keyframe on top of the previous full pose: prev ⊕ preset ⊕ joints overrides ⊕ root. */
export function resolvePose(prev, kf, view, warn) {
  let p = kf.pose ? applyPreset(prev, kf.pose, view, warn)
    : { ...prev, lat: { ...prev.lat }, ant: { ...prev.ant }, x: { ...prev.x }, root: { ...prev.root }, flat: { lat: { ...prev.flat.lat }, ant: { ...prev.flat.ant } } };
  const tbl = view === "anterior" ? "ant" : "lat";
  for (const [k, v] of Object.entries(kf.joints || {})) {
    if (!JOINT_NAMES.includes(k)) { if (warn) warn(`[rig] unknown joint "${k}"`); continue; }
    if (typeof v !== "number" || !isFinite(v)) continue;
    p[tbl][k] = v;
    if (k === "ankleL") p.flat[tbl].L = false;
    if (k === "ankleR") p.flat[tbl].R = false;
    if (/^(shoulder|elbow)/.test(k) && p.ik) { p.ik = { ...p.ik }; delete p.ik[k.slice(-1)]; }  // the author takes this arm over
    if (/^(hip|knee)/.test(k)) p.cyc = 0;
  }
  if (kf.x) for (const k of X_KEYS) if (typeof kf.x[k] === "number") p.x[k] = kf.x[k];
  if (kf.root) for (const k of ROOT_KEYS) if (kf.root[k] !== undefined) p.root[k] = k === "grounded" ? (kf.root[k] ? 1 : 0) : num(kf.root[k], p.root[k]);
  return flatten(p);
}

/** Full pose for a preset name (+ optional view-table joint overrides). */
export function presetPose(name, view = "lateral", joints = {}, root = {}) {
  return resolvePose(standPose(), { pose: name, joints, root }, view);
}

function mixIk(a, b, u) {
  if (!a && !b) return null;
  const o = {};
  for (const s of ["R", "L"]) {
    const l = [];
    for (const [src, k] of [[a, 1 - u], [b, u]]) for (const e of src?.[s] || []) { const w = e.w * k, f = l.find((q) => q.to === e.to); if (f) f.w += w; else if (w > 0) l.push({ to: e.to, w }); }
    if (l.length) o[s] = l;
  }
  return o;
}
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
function rootQuat(r) { const h = D2R / 2, X = [Math.sin(-r.roll * h), 0, 0, Math.cos(r.roll * h)], Z = [0, 0, Math.sin(-r.rot * h), Math.cos(r.rot * h)], Y = [0, Math.sin(r.yaw * h), 0, Math.cos(r.yaw * h)]; return qmul(Y, qmul(Z, X)); }
function slerp(a, b, u) {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; if (d < 0) { b = b.map((x) => -x); d = -d; }
  const t = Math.acos(clamp(d)), k = t < 1e-4 ? [1 - u, u] : [Math.sin((1 - u) * t) / Math.sin(t), Math.sin(u * t) / Math.sin(t)], q = a.map((x, i) => x * k[0] + b[i] * k[1]), n = Math.hypot(...q);
  return q.map((x) => x / n);
}

function lerpPose(a, b, u) {
  // getting in or out of bed: the legs swing over the edge first, the knees bend once they are clear, and the turn away from the bed waits until the person is up
  const inOut = a.bed && a.rest !== b.rest && a.side !== b.side ? (a.side ? 1 : -1) : 0, up = a.bed && a.rest === "edge" && b.rest === "" ? 1 : a.bed && b.rest === "edge" && a.rest === "" ? -1 : 0;
  const part = (p, q, dir) => { const v = clamp(((dir > 0 ? u : 1 - u) - p) / (q - p)), e = v * v * (3 - 2 * v); return dir > 0 ? e : 1 - e; };
  // side-lying to sitting (log roll): hips and knees bend and the shins clear the edge first, then the trunk comes up around the hip that rests on the mattress
  const roll = inOut !== 0 && Math.abs((inOut > 0 ? a : b).root.roll) > 45;
  const uTurn = roll ? part(0, 0.5, inOut) : inOut ? part(0, 0.62, inOut) : up ? part(0.45, 1, up) : u, uKnee = roll ? part(0, 0.42, inOut) : inOut ? part(0.5, 1, inOut) : u, uHip = roll ? uKnee : u, uRoot = roll ? part(0.32, 1, inOut) : u;
  const o = { lat: {}, ant: {}, x: {}, root: {}, flat: { lat: {}, ant: {} }, seat: lerp(a.seat, b.seat, u), hints: u < 0.5 ? a.hints : b.hints, name: u < 0.5 ? a.name : b.name,
    ik: mixIk(a.ik, b.ik, u), back: lerp(a.back || 0, b.back || 0, u), cyc: lerp(a.cyc || 0, b.cyc || 0, u), aid: lerp(a.aid || 0, b.aid || 0, u), amp: u < 0.5 ? a.amp : b.amp, side: u <= 0 ? a.side : u >= 1 ? b.side : a.side || b.side, rest: u < 0.5 ? a.rest : b.rest, upright: a.rest !== "lie" && b.rest !== "lie", bed: a.bed || b.bed || null, lift0: b.lift0 || 0,
    off: a.off || b.off ? [0, 1].map((i) => lerp(a.off?.[i] || 0, b.off?.[i] || 0, inOut ? uTurn : u)) : null };
  for (const t of ["lat", "ant"]) { for (const k of JOINT_NAMES) o[t][k] = lerp(num(a[t][k], 0), num(b[t][k], 0), t === "lat" && k[0] === "k" ? uKnee : k[0] === "h" ? uHip : u); for (const s of ["L", "R"]) o.flat[t][s] = a.flat[t][s] && b.flat[t][s]; }
  for (const k of X_KEYS) o.x[k] = lerp(num(a.x[k], X_DEFAULTS[k]), num(b.x[k], X_DEFAULTS[k]), u);
  for (const k of ROOT_KEYS) o.root[k] = lerp(num(a.root[k], 0), num(b.root[k], 0), k === "yaw" ? uTurn : k === "rot" || k === "roll" ? uRoot : u);
  // big turns while lying (rolling over, proning): interpolate the orientation itself, the pitch/roll/yaw route would tumble
  if ((a.side || b.side) && (Math.abs(a.root.roll) > 45 || Math.abs(b.root.roll) > 45 || Math.abs(a.root.yaw - b.root.yaw) > 120)) o.root.q = slerp(rootQuat(a.root), rootQuat(b.root), uRoot);
  return flatten(o);
}

/** Resolve a keyframe list (one actor, sorted by t) into full poses. Cached by the caller. */
export function resolveKeyframes(kfs, view, warn) {
  let prev = standPose();
  const out = [];
  for (const kf of kfs) { prev = resolvePose(prev, kf, view, warn); out.push({ t: num(kf.t, 0), ease: kf.ease || "inOut", pose: prev }); }
  return out;
}

/** poseAt(resolvedOrRawKeyframes, t, view) → interpolated full pose. Pure: any t, any order. */
export function poseAt(kfs, t, view = "lateral", warn) {
  const R = kfs.length && kfs[0].pose && typeof kfs[0].pose === "object" ? kfs : resolveKeyframes(kfs, view, warn);
  if (!R.length) return standPose();
  if (t <= R[0].t) return R[0].pose;
  for (let i = 1; i < R.length; i++) {
    if (t <= R[i].t) {
      const a = R[i - 1], b = R[i], span = b.t - a.t;
      const u = span <= 1e-9 ? 1 : (EASE[b.ease] || EASE.inOut)(clamp((t - a.t) / span));
      return lerpPose(a.pose, b.pose, u);
    }
  }
  return R[R.length - 1].pose;
}

/* ---------------- 3-D camera ----------------
 * With the WebGL figure the MOI is seen by a real (orthographic, long-lens) camera: turned slightly toward the
 * front and looking slightly down, so depth and the ground plane read. Every overlay goes through the same
 * projection. Without WebGL the camera is flat and the original pure side / front views are used. */
const CAM = { on: false, lateral: { yaw: 24, pitch: 9 }, anterior: { yaw: 16, pitch: 9 } };
export function setCamera3D(on) { CAM.on = !!on; }
export const camera3D = () => CAM.on;
/** { right, up, toward } unit vectors in rig world axes (x forward, y up, z left) + the axis a facing flip mirrors. */
export function viewBasis(view, flat = false) {
  const lat = view !== "anterior", c = CAM[lat ? "lateral" : "anterior"], on = CAM.on && !flat;
  const ya = on ? c.yaw * D2R : 0, pi = on ? c.pitch * D2R : 0;
  const t0 = lat ? [Math.sin(ya), 0, -Math.cos(ya)] : [Math.cos(ya), 0, -Math.sin(ya)];
  const right = lat ? [Math.cos(ya), 0, Math.sin(ya)] : [Math.sin(ya), 0, Math.cos(ya)];
  const toward = [t0[0] * Math.cos(pi), Math.sin(pi), t0[2] * Math.cos(pi)];
  const up = [-t0[0] * Math.sin(pi), Math.cos(pi), -t0[2] * Math.sin(pi)];
  return { right, up, toward, axis: lat ? 0 : 2 };
}

/* ---------------- hands placed by inverse kinematics ----------------
 * Each target returns { p: where the palm touches, n: direction the palm faces, u: finger direction, pole: elbow direction }
 * in the body frame. o = outward (away from the midline) for that side. */
function legPoint(c, s, along, seg = "thigh") {
  const sg = s === "R" ? 1 : -1, H = s === "R" ? c.hipR : c.hipL || c.hip;
  const th = c.thP + num(c.L["hip" + s], 0), ph = c.phP + sg * num(c.A["hip" + s], 0), f = segFrame(th, ph, false, c.main);
  if (seg === "thigh") return { p: at(H, along * c.LS, f.u), f };
  const K = at(H, 42.5 * c.LS, f.u), g = segFrame(th - num(c.L["knee" + s], 0), ph + sg * num(c.A["knee" + s], 0), false, c.main);
  return { p: at(K, along * c.LS, g.u), f: g };
}
const HAND_TARGETS = {
  sternum: (c, o) => ({ p: at(c.T12, 15 * c.S, c.ft.u, 13.6 * c.S, c.ft.a, 1.5 * c.S, o), n: mul(c.ft.a, -1), u: at([0, 0, 0], -0.85, o, 0.5, c.ft.u), pole: at([0, 0, 0], -1, c.ft.u, 0.8, o) }),
  belly: (c, o) => ({ p: at(c.T12, -5 * c.S, c.ft.u, 12.5 * c.S, c.ft.a, 4 * c.S, o), n: mul(c.ft.a, -1), u: at([0, 0, 0], -1, o, 0.12, c.ft.u), pole: at([0, 0, 0], -1, c.ft.u, 0.8, o, -0.4, c.ft.a) }),
  pillow: (c, o) => ({ p: at(c.T12, -1 * c.S, c.ft.u, 22 * c.S, c.ft.a, 7 * c.S, o), n: mul(c.ft.a, -1), u: at([0, 0, 0], -1, o, 0.25, c.ft.u), pole: at([0, 0, 0], -1, c.ft.u, 0.9, o) }),
  ribs: (c, o) => ({ p: at(c.T12, 5 * c.S, c.ft.u, 9 * c.S, c.ft.a, 11.5 * c.S, o), n: at([0, 0, 0], -0.8, c.ft.a, -0.6, o), u: at([0, 0, 0], -0.75, o, 0.6, c.ft.a, -0.15, c.ft.u), pole: at([0, 0, 0], 1, o, -0.45, c.ft.u, -0.35, c.ft.a) }),
  temple: (c, o) => ({ p: at(c.HB, 9.5 * c.HS, c.fh.u, 3 * c.HS, c.fh.a, 9 * c.HS, o), n: mul(o, -1), u: at([0, 0, 0], 0.75, c.fh.u, -0.75, c.fh.a, -0.1, o), pole: at([0, 0, 0], 1, o, -0.5, c.ft.u, 0.6, c.ft.a) }),
  forehead: (c, o) => ({ p: at(c.HB, 11.5 * c.HS, c.fh.u, 8.5 * c.HS, c.fh.a, 5 * c.HS, o), n: at([0, 0, 0], -0.8, c.fh.a, -0.45, o), u: at([0, 0, 0], 0.9, c.fh.u, -0.6, o), pole: at([0, 0, 0], 0.9, o, -0.6, c.ft.u, 0.3, c.ft.a) }),
  brow: (c, o) => ({ p: at(c.HB, 8.2 * c.HS, c.fh.u, 8.4 * c.HS, c.fh.a, 6 * c.HS, o), n: at([0, 0, 0], -0.8, c.fh.a, -0.5, o), u: at([0, 0, 0], 0.8, c.fh.u, -0.6, o), pole: at([0, 0, 0], 0.35, o, -1, c.ft.u) }),
  cheek: (c, o) => ({ p: at(c.HB, -7.6 * c.HS, c.fh.u, 8.4 * c.HS, c.fh.a, 7.6 * c.HS, o), n: at([0, 0, 0], -0.75, c.fh.a, -0.8, o), u: at([0, 0, 0], 0.95, c.fh.u, -0.25, c.fh.a, 0.12, o), pole: at([0, 0, 0], 0.45, o, -1, c.ft.u, 0.35, c.ft.a) }),
  chin: (c, o) => ({ p: at(c.HB, -11.5 * c.HS, c.fh.u, 11.6 * c.HS, c.fh.a, 4.6 * c.HS, o), n: mul(c.fh.a, -1), u: at([0, 0, 0], 0.8, c.fh.u, -0.62, o), pole: at([0, 0, 0], 0.5, o, -1, c.ft.u, 0.2, c.ft.a) }),
  mouth: (c, o) => ({ p: at(c.HB, -2.5 * c.HS, c.fh.u, 11.6 * c.HS, c.fh.a, 1.5 * c.HS, o), n: mul(c.fh.a, -1), u: at([0, 0, 0], -0.8, o, 0.5, c.fh.u), pole: at([0, 0, 0], 0.7, o, -0.9, c.ft.u) }),
  trainer: (c, o) => ({ p: at(c.HB, -6 * c.HS, c.fh.u, 18 * c.HS, c.fh.a, 1.5 * c.HS, o), n: mul(o, -1), u: at([0, 0, 0], 1, c.fh.u, 0.15, c.fh.a, -0.35, o), pole: at([0, 0, 0], 0.4, o, -1, c.ft.u) }),
  thighMid: (c, o, s) => { const q = legPoint(c, s, 26); return { p: at(q.p, 7.6 * c.S, q.f.a, 1 * c.S, o), n: mul(q.f.a, -1), u: at([0, 0, 0], 1, q.f.u, -0.3, o), pole: at([0, 0, 0], 0.7, o, -0.5, c.ft.a, -0.4, c.ft.u) }; },
  thighLow: (c, o, s) => { const q = legPoint(c, s, 34); return { p: at(q.p, 7 * c.S, q.f.a, 1 * c.S, o), n: mul(q.f.a, -1), u: at([0, 0, 0], 1, q.f.u, -0.35, o), pole: at([0, 0, 0], 0.8, o, -0.5, c.ft.a) }; },
  kneeRest: (c, o, s) => { const q = legPoint(c, s, 48); return { p: at(q.p, 4 * c.S, q.f.a, -4 * c.S, o), n: at([0, 0, 0], -0.8, q.f.a, -0.5, o), u: at([0, 0, 0], 0.8, q.f.u, -0.6, o, -0.45, q.f.a), pole: at([0, 0, 0], 0.5, o, -1, q.f.a, -0.6, q.f.u) }; },
  calfOut: (c, o) => { const q = legPoint(c, "R", 15, "shank"); return { p: at(q.p, -5.6 * c.S, q.f.a, 3.5 * c.S, o), n: at([0, 0, 0], 0.8, q.f.a, -0.6, o), u: at([0, 0, 0], 0.6, q.f.u, -0.6, q.f.a, -0.5, o), pole: at([0, 0, 0], 1, o, 0.3, c.ft.u) }; },
  calfIn: (c, o) => { const q = legPoint(c, "R", 11, "shank"); return { p: at(q.p, 3.5 * c.S, q.f.a, 4.5 * c.S, o), n: at([0, 0, 0], -0.5, q.f.a, -0.8, o), u: at([0, 0, 0], 0.7, q.f.u, -0.6, q.f.a), pole: at([0, 0, 0], 1, o, 0.3, c.ft.u) }; },
  // points on equipment, measured from the pelvis (forward, up, outward) in cm
  frame: { fwd: 30, up: -4, out: 24, n: [0, -0.25, -1], u: [0.55, -1, 0], pole: [-1, -0.2, 0.35] },
  stick: { fwd: 17, up: -4, out: 27, n: [0, -0.2, -1], u: [0.5, -1, 0], pole: [-1, -0.2, 0.3] },
  bars: { fwd: 16, up: 1, out: 27, n: [0, -0.8, -0.6], u: [0.6, -0.8, 0.1], pole: [-1, 0, 0.5] },
  rim: { fwd: 5, up: 2, out: 26.5, n: [0, -0.3, -1], u: [0.5, -1, 0], pole: [-1, 0.2, 0.7] },
  handlebar: { fwd: 50, up: 22, out: 17, n: [0.25, -1, 0], u: [1, -0.1, -0.1], pole: [-0.2, -1, 0.7] },
  crankR: { fwd: 52, up: 38, out: 11, n: [0.2, -1, 0], u: [1, 0, 0], pole: [0, -1, 0.6] },
  crankL: { fwd: 36, up: 24, out: 11, n: [0.2, -1, 0], u: [1, 0, 0], pole: [0, -1, 0.6] },
  cup: { fwd: 58, up: 24, out: 11, n: [0, 0, -1], u: [1, 0.1, 0], pole: [0, -1, 0.5] },
  tableTop: { fwd: 36, up: 18.6, out: 12, n: [0, -1, 0], u: [0.8, 0, -0.6], pole: [0, -0.6, 1] }
};
export const HAND_TARGET_IDS = Object.keys(HAND_TARGETS);
export const TABLE_UP = 18;          // table top above the hip joint, matches the "cup" and "tableTop" hand targets
function armIk(list, s, Sh, c) {
  const sg = s === "R" ? 1 : -1, o = mul(c.fp.l, -sg), z = [0, 0, -sg];
  let p = [0, 0, 0], n = [0, 0, 0], u = [0, 0, 0], pole = [0, 0, 0], w = 0;
  c = { ...c, hipL: s === "L" ? c.hip : null };
  for (const e of list) {
    let q = typeof e.to === "string" ? HAND_TARGETS[e.to] : e.to; if (!q) continue;
    if (typeof q === "function") q = q(c, o, s);
    else { const v = (a) => at([a[0], a[1], 0], a[2], z); q = { p: v([q.fwd * c.S, q.up * c.S, q.out * c.S]), n: v(q.n || [0, -1, 0]), u: v(q.u || [1, 0, 0]), pole: v(q.pole || [-1, -0.5, 0.5]) }; }
    p = at(p, e.w, q.p); n = at(n, e.w, norm(q.n)); u = at(u, e.w, norm(q.u)); pole = at(pole, e.w, norm(q.pole)); w += e.w;
  }
  if (w < 1e-4) return null;
  p = mul(p, 1 / w); u = norm(u); n = norm(sub(n, mul(u, dot(n, u))));
  const l = mul(n, sg), a = cross(l, u);                                  // palm faces the midline when the arm hangs
  const T = at(p, -7.6 * c.S, u, -2.7 * c.S, n), d0 = sub(T, Sh), D = Math.hypot(...d0), d = clamp(D, 14 * c.S, 56.4 * c.S), k = mul(d0, 1 / (D || 1));
  const A = 31 * c.S, B = 26 * c.S, x = (A * A - B * B + d * d) / (2 * d), h = Math.sqrt(Math.max(0, A * A - x * x));
  let q = sub(pole, mul(k, dot(pole, k))); q = norm(q);
  const E = at(Sh, x, k, h, q), W = at(Sh, d, k), ua = norm(sub(E, Sh)), uf = norm(sub(W, E));
  const fr = (v) => { let aa = cross(o, v); aa = norm(aa); if (dot(aa, [1, 0, 0]) < -0.2 && Math.abs(v[1]) > 0.5) aa = mul(aa, -1); return { u: v, a: aa, l: cross(v, aa) }; };
  return { w: clamp(w), fa: fr(ua), ff: fr(uf), fw: { u, a, l }, miss: Math.max(0, D - 56.4 * c.S) };
}
/** Shortest-way blend of two orthonormal frames. */
function blendFrame(f, g, k) {
  if (k >= 0.9999) return g; if (k <= 1e-4) return f;
  let u = at(mul(f.u, 1 - k), k, g.u); if (Math.hypot(...u) < 0.15) u = at(u, 0.3, f.a); u = norm(u);
  let a = at(mul(f.a, 1 - k), k, g.a); if (Math.hypot(...a) < 0.15) a = at(a, 0.3, f.l); a = sub(a, mul(u, dot(a, u))); a = norm(Math.hypot(...a) < 1e-3 ? f.l : a);
  return { u, a, l: cross(u, a) };
}

/* ---------------- the hospital bed as a support surface ----------------
 * bed = { o: [x, z] point under the lying pelvis, ax: unit vector toward the foot end, nx: toward the side people get out,
 *         H mattress height, hinge (cm along ax), Lh / Lf head and foot lengths from the pelvis, hw half width, S, plinth }.
 * grounding drops the body until it rests on whatever is under it: mattress, raised backrest or floor. */
const MAT_SINK = 1.6, LOW = /^leg/;
function bedLift(pieces, bed, back, place, upright) {
  const tb = Math.tan(clamp(back, 0, 80) * D2R), cb = Math.cos(clamp(back, 0, 80) * D2R); let y0 = -Infinity;
  for (const pc of pieces) {
    if (pc.unit === "armR" || pc.unit === "armL") continue;
    for (const q of pc.s) {
      const w = place(q.w), dx = w[0] - bed.o[0], dz = w[2] - bed.o[1], s = dx * bed.ax[0] + dz * bed.ax[1], n = Math.abs(dx * bed.nx[0] + dz * bed.nx[1]);
      const e = clamp(1 - (n - bed.hw) / 5) * clamp(1 + (s + bed.Lh) / 3) * clamp(1 - (s - bed.Lf) / 5);
      let top = q.r - MAT_SINK + bed.H; const t = bed.hinge - s; if (tb > 0.001 && t > -8) top = Math.max(top, bed.H - MAT_SINK + t * tb + q.r / cb);
      // sitting on the edge, standing up or walking: feet and shins are beside the bed and only ever meet the floor
      y0 = Math.max(y0, lerp(q.r, top, upright && LOW.test(pc.unit) ? 0 : e) - q.w[1]);
    }
  }
  return y0;
}
const bedH = new Map();
/** Mattress height that lets this body sit on the edge with the feet flat on the floor. */
export function bedHeight(kit) {
  if (!bedH.has(kit)) {
    const b = buildBody(presetPose("bed-edge", "lateral"), "lateral", { kit }); let m = Infinity;
    for (const p of b.pieces) if (p.unit === "torso") for (const q of p.s) m = Math.min(m, q.w[1] - q.r);
    bedH.set(kit, m + MAT_SINK);
  }
  return bedH.get(kit);
}
/** How a resolved pose uses a bed: "lie" | "edge" | "out". */
export const bedUse = (p) => p.rest || (Math.abs(p.root.rot) > 45 || Math.abs(p.root.roll) > 45 ? "lie" : p.seat > 0.5 ? "edge" : "out");
/**
 * Put one hospital bed into a list of resolved poses (one actor): fixes the bed in the room, moves the person between
 * the middle of the mattress, its edge and the floor beside it, and marks the poses so grounding uses the mattress. Mutates `poses`.
 */
export function attachBed(poses, view, kit, facing, opts = {}) {
  const S = KIT_DEFS[kit]?.scale || 1, use = poses.map(bedUse), li = use.indexOf("lie"), ei = use.indexOf("edge"), hasLie = li >= 0;
  const lat = view !== "anterior", TO = lat ? [0, -1] : [1, 0], RT = lat ? [1, 0] : [0, 1];
  const ref = poses[hasLie ? li : ei >= 0 ? ei : 0], b = buildBody({ ...ref, off: null, bed: null }, view, { kit, facing });
  const flatDir = (p, q) => { const a = b.place(p), c = b.place(q), d = [c[0] - a[0], c[2] - a[2]], l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l]; };
  const d2 = (a, c) => a[0] * c[0] + a[1] * c[1];
  let ax, nx;
  if (hasLie) { ax = flatDir(b.pts.neckBase, b.pts.pelvis); nx = [-ax[1], ax[0]]; if (d2(nx, TO) < 0) nx = nx.map((v) => -v); }
  else { nx = flatDir(b.pts.pelvis, at(b.pts.pelvis, 10, b.frames.pelvis.l[1] > 0.9 ? [1, 0, 0] : b.frames.pelvis.a)); ax = [-nx[1], nx[0]]; if ((Math.abs(d2(ax, TO)) > 0.3 ? d2(ax, TO) : d2(ax, RT)) < 0) ax = ax.map((v) => -v); }
  const hw = opts.plinth ? 32 : kit === "infant" ? 21 : 43, nE = hw - 21 * S, nO = hw + 17 * S, base = hasLie ? 0 : nO, pc = b.place(b.pts.pelvis);
  const bed = { o: [pc[0] - nx[0] * base, pc[2] - nx[1] * base], ax, nx, hw, H: opts.H || (kit === "infant" ? 78 : bedHeight(kit)), hinge: -5 * S, Lh: opts.plinth ? 52 * S : kit === "infant" ? 40 : 92, Lf: opts.plinth ? 112 : kit === "infant" ? 30 : 117, cot: kit === "infant", S, plinth: !!opts.plinth, base, hasLie };
  // someone standing beside the bed stands clear of it: nothing below the knee may overlap the mattress
  const clear = (p) => {
    const q = buildBody({ ...p, off: null, bed: null }, view, { kit, facing }), c = q.place(q.pts.pelvis); let m = 0;
    for (const pc of q.pieces) if (LOW.test(pc.unit)) for (const s of pc.s) { const w = q.place(s.w); if (w[1] < bed.H) m = Math.min(m, (w[0] - c[0]) * nx[0] + (w[2] - c[2]) * nx[1] - s.r); }
    return Math.max(nO, hw + 2 - m);
  };
  poses.forEach((p, i) => {
    const n = use[i] === "lie" ? 0 : use[i] === "edge" ? nE : lerp(p.seat > 0.02 ? nO : clear(p), nE, p.seat || 0);
    p.off = [nx[0] * (n - base), nx[1] * (n - base)]; p.bed = bed; p.rest = use[i] === "out" ? "" : use[i];
    if (hasLie && lat && use[i] !== "lie" && !p.root.yaw && (use[i] === "edge" || p.seat > 0)) p.root = { ...p.root, yaw: 90 };
  });
  return bed;
}

/* ---------------- body construction ---------------- */
function rootRotate(v, r) { // Ry(yaw)·Rz(−rot)·Rx(−roll)
  if (r.q) { const q = r.q, c = cross(q, v), t = add(c, mul(v, q[3])), d = cross(q, t); return at(v, 2, d); }
  let w = rotX(v, -r.roll * D2R);
  w = rotZ(w, -r.rot * D2R);
  return rotY(w, r.yaw * D2R);
}

/**
 * Build the 3-D figure for one frame. pose: full pose object. opts: { kit, facing, view }.
 * Returns body = { view, kitName, pts (world 3-D named points), p2(name) → [sx, y], pieces/units for drawing, targets, frames, bounds }.
 */
export function buildBody(pose, view = "lateral", opts = {}) {
  const kitName = KIT_DEFS[opts.kit] ? opts.kit : "athlete";
  const K = KIT_DEFS[kitName];
  const S = K.scale || 1, HS = (K.head || 1), LS = K.legScale || 1;
  const main = view === "anterior" && !pose.side ? "anterior" : "lateral";
  const L = { ...pose.lat }, A = pose.ant, X = pose.x, R = pose.root;
  if (K.posture) for (const k in K.posture) L[k] = (L[k] || 0) + K.posture[k];
  if (K.posture && pose.flat.lat.R) L.ankleR = R.rot + L.pelvis - L.hipR + L.kneeR;
  if (K.posture && pose.flat.lat.L) L.ankleL = R.rot + L.pelvis - L.hipL + L.kneeL;

  const P = {}; // named 3-D points (body frame, then world)
  const F = {}; // frames
  const sph = []; // { id, p, r, unit, role }
  const sp = (unit, role, p, r) => { const o = { p, r: r * S, unit, role }; sph.push(o); return o; };
  const O = [0, 0, 0];

  // pelvis
  const thP = -num(L.pelvis, 0), phP = num(A.pelvis, 0);
  const fp = segFrame(thP, phP, true, main, X.pelvisRot);
  F.pelvis = { o: O, ...fp };
  P.pelvis = O;
  P.hipR = at(O, -8.5 * S, fp.l); P.hipL = at(O, 8.5 * S, fp.l);
  const B = at(O, 9 * S, fp.u, -1 * S, fp.a);
  // lumbar & thorax
  const thL = thP - 0.4 * L.trunk, phL = phP - 0.45 * A.trunk;
  const fl = segFrame(thL, phL, true, main, X.pelvisRot + 0.35 * X.trunkRot);
  const T12 = at(B, 17 * S, fl.u);
  const thT = thL - 0.6 * L.trunk, phT = phL - 0.55 * A.trunk;
  const ft = segFrame(thT, phT, true, main, X.pelvisRot + X.trunkRot);
  const NB = at(T12, 30.5 * S, ft.u);
  F.lumbar = { o: B, ...fl }; F.thorax = { o: T12, ...ft };
  P.lumbarBase = B; P.t12 = T12; P.neckBase = NB;
  // the shoulder girdle rises and glides in as the arm passes ~60° (scapulohumeral rhythm)
  const girdle = (s, sg) => { const u = segFrame(thT + num(L["shoulder" + s], 0), phT + sg * num(A["shoulder" + s], 0), false, main).u; const e = clamp((Math.acos(clamp(-dot(u, ft.u), -1, 1)) / D2R - 60) / 115); return at(T12, (25.5 + 5.2 * e) * S, ft.u, (0.4 + 1.2 * e) * S, ft.a, -sg * (17.5 - 3.2 * e) * S, ft.l); };
  P.shoulderR = girdle("R", 1);
  P.shoulderL = girdle("L", -1);
  // neck & head
  const thN = thT - 0.6 * L.neck, phN = phT - 0.6 * A.neck;
  const fn = segFrame(thN, phN, true, main, X.pelvisRot + X.trunkRot + 0.5 * X.neckRot);
  const HB = at(NB, 8.5 * S, fn.u);
  const thH = thN - 0.4 * L.neck, phH = phN - 0.4 * A.neck;
  const fh = segFrame(thH, phH, true, main, X.pelvisRot + X.trunkRot + X.neckRot);
  F.head = { o: HB, ...fh }; P.headBase = HB;
  const hs = S * HS;
  P.cranium = at(HB, 9.3 * hs, fh.u, 1.3 * hs, fh.a);
  P.face = at(HB, 2.9 * hs, fh.u, 4.3 * hs, fh.a);
  P.nose = at(HB, 6.2 * hs, fh.u, 10.3 * hs, fh.a);
  P.earR = at(HB, 7.0 * hs, fh.u, -1.9 * hs, fh.a, -8.6 * hs, fh.l);
  P.earL = at(HB, 7.0 * hs, fh.u, -1.9 * hs, fh.a, 8.6 * hs, fh.l);
  P.head = at(HB, 8 * hs, fh.u, 2 * hs, fh.a);

  // torso stations: [frame, u, f, halfSpread, r]
  const st = (fr, o, u, f, w, r) => { const c = at(o, u * S, fr.u, f * S, fr.a); return [at(c, -w * S, fr.l), at(c, w * S, fr.l), r]; };
  const STN = {
    P0: st(fp, O, -6.5, 0, 5.0, 8.8), P1: st(fp, O, 0, -1.8, 5.6, 10.7), P2: st(fp, O, 8, -0.6, 5.2, 10.0),
    L1: st(fl, B, 2, -0.2, 4.4, 9.6), L2: st(fl, B, 10, 0.2, 3.9, 9.1), L3: st(fl, B, 17, 0.7, 4.8, 10.2),
    T1: st(ft, T12, 7, 1.4, 5.6, 11.2), T2: st(ft, T12, 15, 1.6, 6.4, 11.5), T3: st(ft, T12, 22, 0.6, 7.6, 10.2),
    T4: st(ft, T12, 27, -0.9, 10.2, 6.6), T5: st(ft, T12, 30.6, -1.1, 1.4, 5.6)
  };
  const pieces = []; // { unit, role, s: [sphereObj...] }
  const piece = (unit, role, list) => { pieces.push({ unit, role, s: list }); };
  const stPair = (n, grow = 0) => [{ p: STN[n][0], r: (STN[n][2] + grow) * S }, { p: STN[n][1], r: (STN[n][2] + grow) * S }];
  const torsoChain = (names, role, grow = 0) => { for (let i = 0; i < names.length - 1; i++) piece("torso", role, [...stPair(names[i], grow), ...stPair(names[i + 1], grow)]); };

  piece("torso", "skin", [{ p: NB, r: 5.4 * S }, { p: HB, r: 4.8 * S }]); // neck
  torsoChain(["P0", "P1", "P2", "L1"], "shorts");
  torsoChain(["L1", "L2", "L3", "T1", "T2", "T3", "T4", "T5"], "shirt");
  if (K.vest) torsoChain(["L1", "L2", "L3", "T1", "T2", "T3"], "vest", 0.5);

  // head pieces
  piece("head", "skin", [{ p: P.cranium, r: 9.2 * hs }, { p: P.face, r: 6.3 * hs }]);
  piece("head", "skin", [{ p: P.face, r: 6.3 * hs }, { p: P.nose, r: 1.55 * hs }]);
  piece("head", "skin", [{ p: P.earR, r: 2.0 * hs }]);
  piece("head", "skin", [{ p: P.earL, r: 2.0 * hs }]);

  // arms
  const tgtExtra = {}, ikMiss = {};
  for (const s of ["R", "L"]) {
    const sg = s === "R" ? 1 : -1, U = "arm" + s;
    const Sh = P["shoulder" + s];
    const thA = thT + num(L["shoulder" + s], 0), phA = phT + sg * num(A["shoulder" + s], 0);
    let fa = segFrame(thA, phA, false, main);
    let E = at(Sh, 31 * S, fa.u);
    const thF = thA + num(L["elbow" + s], 0), phF = phA - sg * num(A["elbow" + s], 0);
    let ff = segFrame(thF, phF, false, main);
    let W = at(E, 26 * S, ff.u);
    const sup = num(X["sup" + s], 0), wsg = sup > 90 ? -1 : 1;
    const thW = thF + wsg * num(L["wrist" + s], 0), phW = phF + sg * num(A["wrist" + s], 0);
    let fw = segFrame(thW, phW, false, main);
    if (pose.ik?.[s]?.length) { // the hand is placed on a point of the body (or a prop): two-bone inverse kinematics
      const r = armIk(pose.ik[s], s, Sh, { S, LS: S * LS, HS: hs, O, fp, ft, fh, T12, HB, NB, L, A, thP, phP, main, hip: P["hip" + s], hipR: P.hipR });
      if (r) { const k = r.w; ikMiss[s] = r.miss * k; fa = blendFrame(fa, r.fa, k); ff = blendFrame(ff, r.ff, k); fw = blendFrame(fw, r.fw, k); E = at(Sh, 31 * S, fa.u); W = at(E, 26 * S, ff.u); }
    }
    P["elbow" + s] = E; P["wrist" + s] = W; F["arm" + s] = { o: Sh, ...fa }; F["forearm" + s] = { o: E, ...ff }; F["hand" + s] = { o: W, ...fw };
    const Am = at(Sh, 12.5 * S, fa.u, 0.3 * S, fa.a), Fm = at(E, 8 * S, ff.u, 0.4 * S, ff.a);
    piece(U, "skin", [{ p: Sh, r: 5.0 * S }, { p: Am, r: 4.4 * S }]);
    piece(U, "skin", [{ p: Am, r: 4.4 * S }, { p: E, r: 3.5 * S }]);
    piece(U, "skin", [{ p: E, r: 3.5 * S }, { p: Fm, r: 3.85 * S }]);
    piece(U, "skin", [{ p: Fm, r: 3.85 * S }, { p: W, r: 2.45 * S }]);
    if (K.sleeves === "long") {
      piece(U, "shirt", [{ p: Sh, r: 5.6 * S }, { p: Am, r: 4.95 * S }]);
      piece(U, "shirt", [{ p: Am, r: 4.95 * S }, { p: E, r: 4.1 * S }]);
      piece(U, "shirt", [{ p: E, r: 4.1 * S }, { p: Fm, r: 4.35 * S }]);
      piece(U, "shirt", [{ p: Fm, r: 4.35 * S }, { p: at(E, 22 * S, ff.u), r: 3.3 * S }]);
    } else piece(U, "shirt", [{ p: Sh, r: 5.65 * S }, { p: at(Sh, 11.5 * S, fa.u, 0.2 * S, fa.a), r: 5.0 * S }]);
    // hand (width axis = fw.a, thumb on the anterior side; flips when supinated)
    const g = clamp(num(X["grip" + s], 0.15)), ts = wsg;
    const hp = (along, wide, nrm = 0) => at(W, along * S, fw.u, wide * S, fw.a, nrm * S, fw.l);
    const palm = [hp(4, 1.3), hp(4, -1.3)], kn = [hp(lerp(9.2, 8.3, g), 1.5), hp(lerp(9.2, 8.3, g), -1.5)];
    const tip = [hp(lerp(16.2, 7.6, g), lerp(1.0, 1.3, g)), hp(lerp(16.2, 7.6, g), lerp(-1.0, -1.3, g))];
    piece(U, "skin", [{ p: W, r: 2.4 * S }, { p: palm[0], r: 2.6 * S }, { p: palm[1], r: 2.6 * S }]);
    piece(U, "skin", [{ p: palm[0], r: 2.6 * S }, { p: palm[1], r: 2.6 * S }, { p: kn[0], r: lerp(2.25, 2.85, g) * S }, { p: kn[1], r: lerp(2.25, 2.85, g) * S }]);
    piece(U, "skin", [{ p: kn[0], r: lerp(2.25, 2.85, g) * S }, { p: kn[1], r: lerp(2.25, 2.85, g) * S }, { p: tip[0], r: lerp(1.55, 2.5, g) * S }, { p: tip[1], r: lerp(1.55, 2.5, g) * S }]);
    piece(U, "skin", [{ p: hp(2.6, ts * 2.4), r: 1.55 * S }, { p: hp(lerp(7.2, 6.4, g), ts * lerp(4.6, 3.4, g)), r: 1.25 * S }]);
    P["hand" + s] = hp(lerp(7.5, 5.5, g), 0);
    P["fingertip" + s] = hp(lerp(17.5, 9.5, g), 0);
    tgtExtra["arm" + s] = Am; tgtExtra["forearm" + s] = at(E, 13 * S, ff.u);
  }

  // legs
  for (const s of ["R", "L"]) {
    const sg = s === "R" ? 1 : -1, U = "leg" + s;
    const H = P["hip" + s], LL = S * LS;
    const thTh = thP + num(L["hip" + s], 0), phTh = phP + sg * num(A["hip" + s], 0);
    const fth = segFrame(thTh, phTh, false, main);
    const Kn = at(H, 42.5 * LL, fth.u);
    const thS = thTh - num(L["knee" + s], 0), phS = phTh + sg * num(A["knee" + s], 0);
    const fs = segFrame(thS, phS, false, main);
    const An = at(Kn, 42.5 * LL, fs.u);
    F["thigh" + s] = { o: H, ...fth }; F["shank" + s] = { o: Kn, ...fs };
    P["knee" + s] = Kn; P["ankle" + s] = An;
    const Tm = at(H, 19 * LL, fth.u, 0.8 * S, fth.a);
    const C = at(Kn, 13 * LL, fs.u, -1.5 * S, fs.a), Lo = at(Kn, 29 * LL, fs.u, -0.4 * S, fs.a);
    piece(U, "skin", [{ p: H, r: 8.0 * S }, { p: Tm, r: 7.1 * S }]);
    piece(U, "skin", [{ p: Tm, r: 7.1 * S }, { p: Kn, r: 5.2 * S }, { p: at(Kn, 1.7 * S, fth.a, -1.2 * S, fth.u), r: 4.2 * S }]);
    const stump = s === "R" && pose.amp === 1;
    piece(U, "skin", [{ p: Kn, r: 5.0 * S }, { p: C, r: 5.5 * S }]);
    if (stump) piece(U, "shoe", [{ p: at(Kn, 11 * LL, fs.u, -0.6 * S, fs.a), r: 5.9 * S }, { p: at(Kn, 17 * LL, fs.u, -0.6 * S, fs.a), r: 5.0 * S }]);  // stump sock
    else {
    piece(U, "skin", [{ p: C, r: 5.5 * S }, { p: Lo, r: 3.9 * S }]);
    piece(U, "skin", [{ p: Lo, r: 3.9 * S }, { p: An, r: 3.35 * S }]);
    }
    P["stump" + s] = at(Kn, 17 * LL, fs.u, -0.6 * S, fs.a);
    if (K.legs === "trousers") {
      piece(U, "shorts", [{ p: H, r: 8.7 * S }, { p: Tm, r: 7.8 * S }]);
      piece(U, "shorts", [{ p: Tm, r: 7.8 * S }, { p: Kn, r: 6.0 * S }]);
      piece(U, "shorts", [{ p: Kn, r: 5.9 * S }, { p: C, r: 6.1 * S }]);
      if (!stump) piece(U, "shorts", [{ p: C, r: 6.1 * S }, { p: at(An, 3 * S, fs.u.map((v) => -v)), r: 4.9 * S }]);
    } else piece(U, "shorts", [{ p: H, r: 8.75 * S }, { p: at(H, 18.5 * LL, fth.u, 0.7 * S, fth.a), r: 7.95 * S }]);
    // foot frame: Ry(sg·toeOut)·Rz(θf)·Rx(φf)
    const thF = thS + num(L["ankle" + s], 0), phF = phS - sg * num(A["ankle" + s], 0), yaw = sg * num(X["toeOut" + s], 9) * D2R;
    const fr = (v, th) => rotY(rotZ(rotX(v, phF * D2R), th * D2R), yaw);
    const fa = fr([1, 0, 0], thF), fu = fr([0, 1, 0], thF), fl2 = fr([0, 0, 1], thF);
    const thT2 = thF + num(L["toe" + s], 0);
    const ta = fr([1, 0, 0], thT2), tu = fr([0, 1, 0], thT2);
    const fp2 = (al, upv, side) => at(An, al * S, fa, upv * S, fu, side * S, fl2);
    const boot = K.boots ? 0.5 : 0;
    const heel = fp2(-4.0, -3.7, 0), mid = fp2(4.4, -2.6, 0), ballM = fp2(12, -4.6, sg * 2.4), ballL = fp2(11.6, -4.6, -sg * 2.6), collar = fp2(0.4, -0.3, 0);
    const mtp = fp2(12, -4.5, 0), toe = at(mtp, 4.4 * S, ta, -0.15 * S, tu);
    F["foot" + s] = { o: An, u: fa, a: fu, l: fl2 };
    F["toes" + s] = { o: mtp, u: ta, a: tu, l: fl2 };
    P["heel" + s] = heel; P["foot" + s] = fp2(5, -3, 0); P["toe" + s] = toe; P["mtp" + s] = mtp;
    if (!stump) {
    piece(U, "shoe", [{ p: collar, r: (3.7 + boot) * S }, { p: heel, r: (3.4 + boot) * S }, { p: mid, r: (4.2 + boot * 0.6) * S }]);
    piece(U, "shoe", [{ p: mid, r: (4.2 + boot * 0.6) * S }, { p: ballM, r: (2.45 + boot * 0.4) * S }, { p: ballL, r: (2.45 + boot * 0.4) * S }]);
    piece(U, "shoe", [{ p: ballM, r: (2.45 + boot * 0.4) * S }, { p: ballL, r: (2.45 + boot * 0.4) * S }, { p: toe, r: (2.1 + boot * 0.4) * S }]);
    if (K.boots) piece(U, "shoe", [{ p: collar, r: 4.3 * S }, { p: at(An, 6 * S, fs.u.map((v) => -v)), r: 4.0 * S }]);
    const sb = (c, r, up) => at(c, -(r + 0.45) * S, up);
    const soleR = 1.15;
    piece(U, "sole", [{ p: sb(heel, 3.4 + boot, fu), r: soleR * S }, { p: sb(ballM, 2.45 + boot * 0.4, fu), r: soleR * S }, { p: sb(ballL, 2.45 + boot * 0.4, fu), r: soleR * S }, { p: sb(toe, 2.1 + boot * 0.4, tu), r: 0.95 * S }]);
    }
    tgtExtra["thigh" + s] = at(H, 21 * LL, fth.u);
    tgtExtra["shin" + s] = at(Kn, 19 * LL, fs.u, 3.6 * S, fs.a);
    tgtExtra["calf" + s] = at(Kn, 13 * LL, fs.u, -6.4 * S, fs.a);
    tgtExtra["groin" + s] = at(H, 7 * LL, fth.u, 4 * S, fth.a, sg * 4.5 * S, fp.l);
  }
  // torso targets
  tgtExtra.upperBack = at(T12, 15 * S, ft.u, -10.5 * S, ft.a);
  tgtExtra.lowBack = at(B, 8 * S, fl.u, -9.6 * S, fl.a);
  tgtExtra.chest = at(T12, 15 * S, ft.u, 12.5 * S, ft.a);
  tgtExtra.abdomen = at(B, 6 * S, fl.u, 9.5 * S, fl.a);
  tgtExtra.neck = at(NB, 4 * S, fn.u);
  tgtExtra.pelvisT = at(O, 3 * S, fp.u);

  // ---- world transform & grounding ----
  const r = R;
  const xform = (v) => rootRotate(v, r);
  for (const o of pieces) for (const q of o.s) q.w = xform(q.p);
  for (const k in P) P[k] = xform(P[k]);
  for (const k in tgtExtra) tgtExtra[k] = xform(tgtExtra[k]);
  for (const k in F) { const f = F[k]; F[k] = { o: xform(f.o), u: xform(f.u), a: xform(f.a), l: xform(f.l) }; }
  let minY = Infinity;
  for (const o of pieces) for (const q of o.s) minY = Math.min(minY, q.w[1] - q.r);
  const gnd = clamp(num(r.grounded, 1));
  const m = opts.facing === "left" ? -1 : 1, off = pose.off || [0, 0], lateral = view !== "anterior", rx = num(r.x, 0) + off[lateral ? 0 : 1], oz = off[lateral ? 1 : 0];
  const ax = lateral ? 0 : 2, place = (v) => { const w = [v[0], v[1], v[2]]; w[ax] = rx + m * w[ax]; w[2 - ax] += oz; return w; };       // body → world (facing + position)
  const low = pose.bed ? bedLift(pieces, pose.bed, pose.back || 0, place, pose.upright ?? pose.rest !== "lie") : -minY;
  const y0 = lerp(92 * S * LS + 7 * S * (LS - 1), low, gnd) + num(r.lift, 0);
  const shift = (v) => [v[0], v[1] + y0, v[2]];
  for (const o of pieces) for (const q of o.s) q.w = shift(q.w);
  for (const k in P) P[k] = shift(P[k]);
  for (const k in tgtExtra) tgtExtra[k] = shift(tgtExtra[k]);
  for (const k in F) F[k].o = shift(F[k].o);

  // ---- projection ----
  const cam = viewBasis(view);
  const pr0 = (v) => [rx + m * (lateral ? v[0] : v[2]), v[1]], depth0 = (v) => (lateral ? -v[2] - oz : v[0] + oz);
  const pd0 = (v) => [m * (lateral ? v[0] : v[2]), v[1]];
  const pr = CAM.on ? (v) => { const w = place(v); return [dot(w, cam.right), dot(w, cam.up)]; } : pr0;
  const depth = CAM.on ? (v) => dot(place(v), cam.toward) : depth0;
  const pd = CAM.on ? (v) => { const w = [v[0], v[1], v[2]]; w[ax] *= m; return [dot(w, cam.right), dot(w, cam.up)]; } : pd0; // projected direction (no offset)

  // units: depth sort + far test
  const fwd = xform([1, 0, 0]);
  const frontal = lateral ? Math.abs(fwd[2]) > 0.7 : Math.abs(fwd[0]) > 0.7; // body faces the camera
  const dTorso = depth(P.t12);
  const unitDepth = {
    torso: dTorso, head: Math.max(depth(P.cranium), dTorso) + 0.5,
    armR: (depth(P.elbowR) + depth(P.wristR) + depth(P.shoulderR)) / 3, armL: (depth(P.elbowL) + depth(P.wristL) + depth(P.shoulderL)) / 3,
    legR: (depth(P.kneeR) + depth(P.ankleR)) / 2, legL: (depth(P.kneeL) + depth(P.ankleL)) / 2
  };
  const sortKey = { ...unitDepth };
  if (frontal) { for (const s of ["L", "R"]) { sortKey["leg" + s] = unitDepth["leg" + s] - 9; sortKey["arm" + s] = unitDepth["arm" + s] + 13; } }
  const far = {};
  for (const u in unitDepth) far[u] = u !== "torso" && u !== "head" && unitDepth[u] < dTorso - 5;

  // targets
  const T = {
    head: P.head, neck: tgtExtra.neck, upperBack: tgtExtra.upperBack, lowBack: tgtExtra.lowBack, pelvis: tgtExtra.pelvisT, chest: tgtExtra.chest, abdomen: tgtExtra.abdomen
  };
  for (const s of ["L", "R"]) {
    Object.assign(T, {
      ["shoulder" + s]: P["shoulder" + s], ["arm" + s]: tgtExtra["arm" + s], ["elbow" + s]: P["elbow" + s], ["forearm" + s]: tgtExtra["forearm" + s],
      ["wrist" + s]: P["wrist" + s], ["hand" + s]: P["hand" + s], ["hip" + s]: P["hip" + s], ["groin" + s]: tgtExtra["groin" + s], ["thigh" + s]: tgtExtra["thigh" + s],
      ["knee" + s]: P["knee" + s], ["shin" + s]: tgtExtra["shin" + s], ["calf" + s]: tgtExtra["calf" + s], ["ankle" + s]: P["ankle" + s], ["heel" + s]: P["heel" + s],
      ["foot" + s]: P["foot" + s], ["toe" + s]: P["toe" + s]
    });
  }
  const targets = {}, targetDepth = {};
  for (const id of BODY_TARGETS) { targets[id] = pr(T[id]); targetDepth[id] = depth(T[id]); }

  // bounds (y-up)
  let x0 = Infinity, x1 = -Infinity, ya = Infinity, yb = -Infinity;
  for (const o of pieces) for (const q of o.s) { const [x, y] = pr(q.w); x0 = Math.min(x0, x - q.r); x1 = Math.max(x1, x + q.r); ya = Math.min(ya, y - q.r); yb = Math.max(yb, y + q.r); }

  /** The same body seen without the 3-D camera: props are placed in the pure side/front plane, then drawn in 3-D. */
  const flatView = () => {
    if (!CAM.on) return out;
    const T0 = {}, D0 = {};
    for (const id of BODY_TARGETS) { T0[id] = pr0(T[id]); D0[id] = depth0(T[id]); }
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
    for (const o of pieces) for (const q of o.s) { const [x, y] = pr0(q.w); a0 = Math.min(a0, x - q.r); a1 = Math.max(a1, x + q.r); b0 = Math.min(b0, y - q.r); b1 = Math.max(b1, y + q.r); }
    return { ...out, pr: pr0, pd: pd0, depth: depth0, targets: T0, targetDepth: D0, bounds: { x0: a0, x1: a1, y0: b0, y1: b1 }, flatView: null };
  };
  const out = {
    place, pr3: CAM.on ? (w) => [dot(w, cam.right), dot(w, cam.up)] : (w) => [w[ax], w[1]], flatView, rootX: rx, rootZ: oz, ikMiss, world: T,
    view: lateral ? "lateral" : "anterior", kitName, kit: K, scale: S, facing: m, pose, pieces, unitDepth, sortKey, far, frontal,
    pts: P, frames: F, targets, targetDepth, pr, pd, depth,
    bounds: { x0, x1, y0: ya, y1: yb }, // world y-up
    minY: ya
  };
  return out;
}

/* ---------------- hull of circles → SVG path (screen coords, y down) ---------------- */
export function circlePath(x, y, r) { return `M${fmt(x - r)},${fmt(y)}a${fmt(r)},${fmt(r)} 0 1,1 ${fmt(2 * r)},0a${fmt(r)},${fmt(r)} 0 1,1 ${fmt(-2 * r)},0Z`; }
export function hullPath(circles) {
  const cs = [];
  for (let i = 0; i < circles.length; i++) {
    const c = circles[i];
    if (!(c[2] > 0.01)) continue;
    let inside = false;
    for (let j = 0; j < circles.length; j++) {
      if (i === j) continue;
      const d = circles[j], dd = Math.hypot(c[0] - d[0], c[1] - d[1]);
      if (dd + c[2] <= d[2] + 1e-6 && (d[2] > c[2] + 1e-9 || j < i)) { inside = true; break; }
    }
    if (!inside) cs.push(c);
  }
  if (!cs.length) return "";
  if (cs.length === 1) return circlePath(cs[0][0], cs[0][1], cs[0][2]);
  const N = 28, pts = [];
  for (let ci = 0; ci < cs.length; ci++) for (let k = 0; k < N; k++) { const a = (2 * Math.PI * k) / N; pts.push([cs[ci][0] + cs[ci][2] * Math.cos(a), cs[ci][1] + cs[ci][2] * Math.sin(a), ci]); }
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop();
  const h = lo.concat(up);
  // runs of the same circle (cyclic)
  const runs = [];
  for (const p of h) { if (runs.length && runs[runs.length - 1].ci === p[2]) runs[runs.length - 1].pts.push(p); else runs.push({ ci: p[2], pts: [p] }); }
  if (runs.length > 1 && runs[0].ci === runs[runs.length - 1].ci) { runs[0].pts = runs.pop().pts.concat(runs[0].pts); }
  if (runs.length === 1) { const c = cs[runs[0].ci]; return circlePath(c[0], c[1], c[2]); }
  const n = runs.length;
  const pin = new Array(n), pout = new Array(n);
  for (let i = 0; i < n; i++) {
    const A = cs[runs[i].ci], Bc = cs[runs[(i + 1) % n].ci];
    const ex = runs[i].pts[runs[i].pts.length - 1], en = runs[(i + 1) % n].pts[0];
    const dx = Bc[0] - A[0], dy = Bc[1] - A[1], d = Math.hypot(dx, dy);
    let ok = false;
    if (d > 1e-6) {
      const k = (A[2] - Bc[2]) / d;
      if (Math.abs(k) < 1) {
        const ux = dx / d, uy = dy / d, s = Math.sqrt(1 - k * k);
        const n1 = [ux * k - uy * s, uy * k + ux * s], n2 = [ux * k + uy * s, uy * k - ux * s];
        let mx = (ex[0] - A[0]) / A[2] + (en[0] - Bc[0]) / Bc[2], my = (ex[1] - A[1]) / A[2] + (en[1] - Bc[1]) / Bc[2];
        const nn = n1[0] * mx + n1[1] * my >= n2[0] * mx + n2[1] * my ? n1 : n2;
        pout[i] = [A[0] + A[2] * nn[0], A[1] + A[2] * nn[1]];
        pin[(i + 1) % n] = [Bc[0] + Bc[2] * nn[0], Bc[1] + Bc[2] * nn[1]];
        ok = true;
      }
    }
    if (!ok) { pout[i] = [ex[0], ex[1]]; pin[(i + 1) % n] = [en[0], en[1]]; }
  }
  let d = `M${fmt(pin[0][0])},${fmt(pin[0][1])}`;
  for (let i = 0; i < n; i++) {
    const c = cs[runs[i].ci];
    const a0 = Math.atan2(pin[i][1] - c[1], pin[i][0] - c[0]), a1 = Math.atan2(pout[i][1] - c[1], pout[i][0] - c[0]);
    let span = a1 - a0; while (span < 0) span += 2 * Math.PI; while (span >= 2 * Math.PI) span -= 2 * Math.PI;
    if (span > 1e-4) d += `A${fmt(c[2])},${fmt(c[2])} 0 ${span > Math.PI ? 1 : 0},1 ${fmt(pout[i][0])},${fmt(pout[i][1])}`;
    const nx = pin[(i + 1) % n];
    d += `L${fmt(nx[0])},${fmt(nx[1])}`;
  }
  return d + "Z";
}

/* ---------------- drawing ---------------- */
const ROLE_ORDER = { skin: 0, shorts: 1, shirt: 2, vest: 3, stripe: 4, shoe: 5, sole: 6 };
/** Ordered draw units (back → front). */
export function unitOrder(body) { return ["torso", "head", "armR", "armL", "legR", "legL"].sort((a, b) => body.sortKey[a] - body.sortKey[b] || (a === "head" ? 1 : b === "head" ? -1 : 0)); }

/**
 * Draw `body` into SVG group g (screen units: cm, y DOWN). opts: { outline (cm, default 0.85), shading (bool), only: [units], dy: extra y shift }
 * Returns the created <g>.
 */
export function drawBody(g, body, opts = {}) {
  const root = svgEl("g", { class: "rig-figure" }, g);
  const ow = opts.outline ?? 0.85;
  const shade = opts.shading !== false;
  const sx = opts.dx || 0, sy = opts.dy || 0;
  const scr = (w) => { const p = body.pr(w); return [p[0] + sx, -p[1] + sy]; };
  const units = unitOrder(body).filter((u) => !opts.only || opts.only.includes(u));
  const C = body.kit.c;
  for (const u of units) {
    const ps = body.pieces.filter((p) => p.unit === u).sort((a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role]);
    if (!ps.length) continue;
    const far = body.far[u] ? 1 : 0;
    const ug = svgEl("g", { class: "rig-" + u }, root);
    const circ = ps.map((p) => p.s.map((q) => { const [x, y] = scr(q.w); return [x, y, q.r]; }));
    // outline: expanded hulls
    let od = "";
    for (const c of circ) od += hullPath(c.map(([x, y, r]) => [x, y, r + ow]));
    svgEl("path", { d: od, style: `fill: ${OUTLINE}` }, ug);
    // fills by role
    let cur = null, dd = "";
    const flush = () => { if (dd) svgEl("path", { d: dd, style: `fill: ${(C[cur] || C.skin)[far]}` }, ug); dd = ""; };
    ps.forEach((p, i) => { if (p.role !== cur) { flush(); cur = p.role; } dd += hullPath(circ[i]); });
    flush();
    if (shade) {
      // soft cel shading: highlight up-left, core shadow down-right (stays inside each piece)
      let hl = "", sh = "";
      ps.forEach((p, i) => {
        if (p.role === "sole" || p.role === "stripe") return;
        hl += hullPath(circ[i].map(([x, y, r]) => [x - 0.27 * r, y - 0.3 * r, r * 0.5]));
        sh += hullPath(circ[i].map(([x, y, r]) => [x + 0.3 * r, y + 0.32 * r, r * 0.48]));
      });
      svgEl("path", { d: sh, style: `fill: var(--stage-bg); opacity: ${far ? 0.16 : 0.13}` }, ug);
      svgEl("path", { d: hl, style: `fill: var(--stage-ink); opacity: ${far ? 0.05 : 0.11}` }, ug);
    }
    if (u === "head") drawHeadDetails(ug, body, scr, far);
  }
  return root;
}

function drawHeadDetails(g, body, scr, far) {
  const P = body.pts, F = body.frames.head, hs = body.scale * (body.kit.head || 1);
  const [cx, cy] = scr(P.cranium), R = 9.2 * hs + 0.35;
  // hair cap: covers the part of the cranium toward up-back
  const h3 = norm(add(mul(F.u, 0.86), mul(F.a, -0.5)));
  const h2 = body.pd(h3), hl = Math.hypot(h2[0], h2[1]);
  if (hl > 0.25) {
    const th = Math.atan2(-h2[1], h2[0]); // screen angle (y down) of the hair direction
    const kitHair = /older/.test(body.kitName) ? 0.42 : body.kitName === "child" ? 0.12 : 0.26;
    const dlt = R * kitHair * hl, beta = Math.acos(Math.max(-1, Math.min(1, dlt / R)));
    const e1 = [cx + R * Math.cos(th - beta), cy + R * Math.sin(th - beta)], e2 = [cx + R * Math.cos(th + beta), cy + R * Math.sin(th + beta)];
    const ctrl = [cx + Math.cos(th) * (dlt - R * 0.3), cy + Math.sin(th) * (dlt - R * 0.3)];
    const d = `M${fmt(e1[0])},${fmt(e1[1])}A${fmt(R)},${fmt(R)} 0 ${beta > Math.PI / 2 ? 1 : 0},1 ${fmt(e2[0])},${fmt(e2[1])}Q${fmt(ctrl[0])},${fmt(ctrl[1])} ${fmt(e1[0])},${fmt(e1[1])}Z`;
    svgEl("path", { d, style: `fill: ${body.kit.c.hair[far]}` }, g);
  }
  // near ear cue (lateral-ish views)
  for (const s of ["R", "L"]) {
    const e = P["ear" + s];
    if (body.depth(e) > body.depth(P.cranium) + 4.5 * hs) {
      const [ex, ey] = scr(e), ua = body.pd(F.u), ang = Math.atan2(-ua[1], ua[0]) * 180 / Math.PI;
      svgEl("ellipse", { cx: fmt(ex), cy: fmt(ey), rx: fmt(2.9 * hs), ry: fmt(1.9 * hs), transform: `rotate(${fmt(ang)} ${fmt(ex)} ${fmt(ey)})`, style: `fill: none; stroke: ${mixc("--fig-skin", 55, "--stage-bg")}; stroke-width: ${fmt(0.55 * hs)}; opacity: .7` }, g);
    }
  }
}

/** Contact shadow under a body (screen units). */
export function drawShadow(g, body, opts = {}) {
  const low = body.bounds.y0;
  const k = clamp(1 - low / 90);
  if (k <= 0.02) return;
  let xs = [];
  for (const id of ["heelR", "heelL", "toeR", "toeL", "kneeR", "kneeL", "handR", "handL", "pelvis", "head"]) { const [x, y] = body.targets[id]; if (y < low + 14) xs.push(x); }
  if (!xs.length) xs = [(body.bounds.x0 + body.bounds.x1) / 2];
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, w = (Math.max(...xs) - Math.min(...xs)) / 2 + 16 * body.scale;
  svgEl("ellipse", { cx: fmt(cx + (opts.dx || 0)), cy: fmt(1.2), rx: fmt(w * (0.7 + 0.3 * k)), ry: fmt(3.4 * body.scale), style: `fill: var(--stage-bg); opacity: ${fmt(0.55 * k)}` }, g);
}

/* ---------------- public geometry API ---------------- */
function poseFromAngles(view, angles, root) {
  if (typeof angles === "string") return presetPose(angles, view, {}, root || {});
  if (angles && angles.lat && angles.ant) { const p = { ...angles, root: { ...baseRoot(), ...(angles.root || {}), ...(root || {}) } }; return p.flat ? p : { ...p, flat: { lat: {}, ant: {} } }; }
  return resolvePose(standPose(), { joints: angles || {}, root: root || {} }, view);
}
/** skeleton(view, angles, root) → { joints: { pelvis, hipR, kneeR, ankleR, heelR, toeR, shoulderR, elbowR, wristR, handR, neckBase, head, ... : [x, y] }, bounds }
 *  `angles`: preset name, a full pose, or a { joint: degrees } map in this view's semantics (merged over stand). World cm, y UP. */
export function skeleton(view, angles, root, opts = {}) {
  const b = buildBody(poseFromAngles(view, angles, root), view, opts);
  const joints = {};
  for (const k of ["pelvis", "lumbarBase", "t12", "neckBase", "headBase", "head", "cranium", "shoulderR", "shoulderL", "elbowR", "elbowL", "wristR", "wristL", "handR", "handL", "fingertipR", "fingertipL",
    "hipR", "hipL", "kneeR", "kneeL", "ankleR", "ankleL", "heelR", "heelL", "footR", "footL", "mtpR", "mtpL", "toeR", "toeL"]) joints[k] = b.pr(b.pts[k]);
  return { joints, bounds: b.bounds };
}
/** bodyTargets(view, angles, root) → { kneeR: [x, y], ... } for EVERY BODY_TARGETS id (world cm, y UP). */
export function bodyTargets(view, angles, root, opts = {}) { return buildBody(poseFromAngles(view, angles, root), view, opts).targets; }

/** Screen-space (y-down) frames for props: position + unit direction of hands/feet/forearms. */
export function targetFrames(body) {
  const out = {};
  const f = (id, frame, pt) => { const p = body.pr(pt), d = body.pd(frame.u); const n = Math.hypot(d[0], d[1]) || 1; out[id] = { p: [p[0], -p[1]], dir: [d[0] / n, -d[1] / n], len: n }; };
  for (const s of ["L", "R"]) {
    f("hand" + s, body.frames["hand" + s], body.pts["hand" + s]);
    f("wrist" + s, body.frames["hand" + s], body.pts["wrist" + s]);
    f("forearm" + s, body.frames["forearm" + s], body.pts["wrist" + s]);
    f("foot" + s, body.frames["foot" + s], body.pts["foot" + s]);
    f("toe" + s, body.frames["foot" + s], body.pts["toe" + s]);
    f("heel" + s, body.frames["foot" + s], body.pts["heel" + s]);
    const sole = body.pr(body.pts["mtp" + s]), hl = body.pr(body.pts["heel" + s]);
    out["sole" + s] = { p: [(sole[0] + hl[0]) / 2, -(Math.min(sole[1], hl[1]) - 3.6 * body.scale)], dir: out["foot" + s].dir };
  }
  for (const id of BODY_TARGETS) if (!out[id]) { const p = body.targets[id]; out[id] = { p: [p[0], -p[1]], dir: [1, 0], len: 1 }; }
  return out;
}

/* ---------------- static figure for exercise cards ---------------- */
let figSeq = 0;
/**
 * renderFigure({ view, pose, joints, props, width, height, kit, background, padding, label }) → SVGSVGElement
 * Auto-fits the viewBox around the figure and its props. `background: false` omits the dark lightbox panel.
 */
export function renderFigure(opts = {}) {
  const was = CAM.on; CAM.on = false;   // exercise cards are flat drawings: never inherit the player's 3-D camera
  try { return figureSvg(opts); } finally { CAM.on = was; }
}
function figureSvg(opts) {
  const { pose = "stand", joints = {}, props = [], width = 160, height = 120, kit = "athlete", background = true } = opts;
  let view = opts.view === "anterior" ? "anterior" : "lateral";
  const name = PRESETS[pose] ? pose : "stand";
  if (view === "anterior" && !hasView(name, "anterior")) view = "lateral";
  const p = presetPose(name, view, joints);
  const onBed = props.includes("hospital-bed") || (PRESETS[name].bed && !props.includes("mat") && !props.includes("bench")) || p.hints?.plinth;
  if (onBed) attachBed([p], view, kit, "right", { plinth: p.hints?.plinth });
  if (props.includes("treadmill")) p.root = { ...p.root, lift: p.root.lift + 14 };
  const body = buildBody(p, view, { kit });
  const svg = svgEl("svg", { xmlns: NS, width, height, role: "img", class: "rig-svg", "aria-label": POSE_PRESETS[name] || name, preserveAspectRatio: "xMidYMid meet" });
  const title = svgEl("title", null, svg); title.textContent = POSE_PRESETS[name] || name;
  const id = `rig-fig-${++figSeq}`;
  const g = svgEl("g", { class: "rig-root", "data-fig": id });
  const placed = placeStaticProps([...props.filter((x) => PROP_IDS.includes(x)), ...autoProps(p, props, onBed)], body, p.hints || {}, { seat: p.seat > 0.5, view, static: true });
  const back = svgEl("g", null, g), mid = svgEl("g", null, g), front = svgEl("g", null, g);
  let bx0 = body.bounds.x0, bx1 = body.bounds.x1, by0 = Math.min(0, body.bounds.y0), by1 = body.bounds.y1;
  for (const pl of placed) {
    const bb = drawProp(pl.front ? front : back, pl.type, pl, { view });
    if (bb) { bx0 = Math.min(bx0, bb.x0); bx1 = Math.max(bx1, bb.x1); by0 = Math.min(by0, bb.y0); by1 = Math.max(by1, bb.y1); }
  }
  drawShadow(back, body);
  drawBody(mid, body, { outline: 0.95 });
  // fit
  const pad = (opts.padding ?? 0.1);
  let w = bx1 - bx0, h = by1 - by0;
  const cx = (bx0 + bx1) / 2, cy = -(by0 + by1) / 2;
  w *= 1 + 2 * pad; h *= 1 + 2 * pad;
  const ar = width / height;
  if (w / h > ar) h = w / ar; else w = h * ar;
  const vb = [cx - w / 2, cy - h / 2, w, h];
  // keep the ground line visible near the bottom when there's room
  svg.setAttribute("viewBox", vb.map(fmt).join(" "));
  if (background) {
    svgEl("rect", { x: fmt(vb[0]), y: fmt(vb[1]), width: fmt(vb[2]), height: fmt(vb[3]), rx: fmt(vb[2] * 0.04), style: "fill: var(--stage-bg)" }, svg);
    svgEl("rect", { x: fmt(vb[0]), y: "0", width: fmt(vb[2]), height: fmt(Math.max(0, vb[1] + vb[3])), style: "fill: var(--stage-bg-2)" }, svg);
  }
  svgEl("line", { x1: fmt(vb[0]), x2: fmt(vb[0] + vb[2]), y1: "0", y2: "0", style: "stroke: var(--stage-grid); stroke-width: " + fmt(Math.max(0.6, vb[2] / 260)) }, svg);
  svg.append(g);
  return svg;
}
