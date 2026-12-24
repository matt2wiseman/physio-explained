/**
 * gl/closeup3d.js — the `closeup` phase on real 3-D anatomy (assets/3d/scene-<id>.bin, baked from Z-Anatomy, CC BY-SA 4.0).
 * Same authored actions as closeup.js (ANIMATION_DSL §1.3); geometry, tissue shading and injury effects are 3-D.
 * Every frame is a pure function of (phase, t).
 *   · tears open along the tissue's own fibre direction: the ends recoil and fray
 *   · fractured bone is split by a jagged surface, the fragment moves, and marrow shows inside
 *   · when a bone moves, whatever is attached to it is dragged and stretched with it
 */
import { getGL, program, mesh, V, orthoMatrix, lightMatrix, shadowPass, bindShadow, beginFrame, fetchBin, NOISE as NOISE_FS, TONEMAP, SHADOW as SHADOW_M } from "./core.js";
import * as F from "../closeup-fx.js";

// screen derivatives do not exist in vertex shaders; close-ups work in centimetres, so the shadow offset is smaller
const NOISE = NOISE_FS.replace(/vec3 bump\([\s\S]*?\n[^\n]*\n/, ""), SHADOW = SHADOW_M.replace("n*.7", "n*.10");
const CACHE = new Map();
export function loadScene3D(id) {
  if (!id || !getGL()) return Promise.resolve(null);
  if (!CACHE.has(id)) { const e = { s: null }; e.p = fetchBin(new URL(`../../../assets/3d/scene-${id}.bin`, import.meta.url)).then((ab) => (e.s = parse(ab))).catch(() => (e.s = null)); CACHE.set(id, e); }
  return CACHE.get(id).p;
}
export const getScene3D = (id) => CACHE.get(id)?.s || null;

const BANDS = new Set(["ligament", "tendon", "nerve", "vessel", "fascia", "muscle", "capsule"]);
const LINK = { humerus: ["humeralCartilage", "capitellarCartilage", "distalHumeralPhysis"], femur: ["femoralHead", "femoralCartilage", "trochlearCartilage", "distalFemoralPhysis"], tibia: ["tibialCartilage", "plafondCartilage", "tibialPeriosteum", "tibialApophysis", "lateralMeniscus", "medialMeniscus", "meniscus", "proximalTibialPhysis"], patella: ["patellarCartilage"], talus: ["tibiotalarCartilage", "talarDomeCartilage"], scapula: ["glenoidCartilage", "labrum"], pelvis: ["labrum", "hipCartilage"], calcaneus: ["calcanealApophysis"] };
// the point of a structure that a "move to anchor" / "rotate" refers to (its joint end, not its middle)
const NECK = V.norm([-0.76, -0.62, -0.15]);
const DEEP = new Set(["caudaEquina", "spinalCanal", "ligamentumFlavum", "acl", "pcl", "conoidLigament", "trapezoidLigament", "interosseousLigament", "lisfrancLigament"]);
// where a broad structure is hurt or labelled when the author gives no named point
const SITE = { "thorax-ribs:internalOblique": "rib10Inferior", "thorax-ribs:externalOblique": "rib10Inferior", "thorax-ribs:intercostals": "rib7Lateral", "hip-anterior:femur": "headNeckJunction", "hip-anterior:femoralHead": "subcapital", "hip-lateral:gluteusMediusTendon": "lateralFacet", "lumbar-sagittal:ligamentumFlavum": "canalL4L5", "lumbar-sagittal:caudaEquina": "canalL4L5", "lumbar-sagittal:spinalCanal": "canalL4L5" };
const PIVOT = { humerus: ["glenohumeralJointCentre"], patella: ["patellaCentre"], ulna: ["olecranon"], radius: ["radialHead"], clavicle: ["scJoint"], proximalPhalanx1: ["firstMTPJoint"], distalPhalanx1: ["firstMTPJoint"], fdpTendon: 1 };
const pivotOf = (sc, q) => { const k = PIVOT[q.id]; if (typeof k === "number") return q.at(k); for (const a of k || []) if (sc.A[a]) return sc.A[a]; return q.t === "bone" && q.id === "femoralHead" ? q.c : q.at(0.5); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u;
const ease = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };

function parse(ab) {
  const { gl } = getGL(), n = new DataView(ab).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))), st = 20;
  const o = 4 + n, vb = new Uint8Array(ab, o, H.nv * st), dv = new DataView(ab, o, H.nv * st), I = H.i32 ? new Uint32Array(ab.slice(o + H.nv * st, o + H.nv * st + H.ni * 4)) : new Uint16Array(ab.slice(o + H.nv * st, o + H.nv * st + H.ni * 2));
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, vb, gl.STATIC_DRAW);
  const m = mesh([{ loc: 0, buf, size: 3, type: gl.SHORT, stride: st, offset: 0 }, { loc: 1, buf, size: 1, type: gl.UNSIGNED_SHORT, norm: true, stride: st, offset: 6 }, { loc: 2, buf, size: 3, type: gl.BYTE, norm: true, stride: st, offset: 8 }, { loc: 3, buf, size: 1, type: gl.UNSIGNED_BYTE, stride: st, offset: 11 }, { loc: 4, buf, size: 2, type: gl.SHORT, stride: st, offset: 12 }, { loc: 5, buf, size: 1, type: gl.UNSIGNED_BYTE, norm: true, stride: st, offset: 16 }], I);
  const pos = (i) => [dv.getInt16(i * st, true) * H.scale, dv.getInt16(i * st + 2, true) * H.scale, dv.getInt16(i * st + 4, true) * H.scale];
  const S = {}, T = H.view.toward;
  for (const id in H.S) {
    const q = { id, ...H.S[id] }; q.CL = new Float32Array(q.C); q.at = (u) => { const x = clamp(u) * 23, i = Math.min(22, Math.floor(x)), f = x - i; return [0, 1, 2].map((k) => lerp(q.CL[i * 3 + k], q.CL[i * 3 + 3 + k], f)); };
    // sample vertices for picking label points and attachments
    const step = Math.max(1, Math.floor(q.n / 900)) | 0; q.smp = []; for (let k = q.s; k < q.s + q.n; k += step) { const vi = I[k]; q.smp.push([pos(vi), dv.getUint16(vi * st + 6, true) / 65535, V.dot([dv.getInt8(vi * st + 8), dv.getInt8(vi * st + 9), dv.getInt8(vi * st + 10)], T) / 127]); }
    q.front = (p) => { let best = p, bs = 1e9; for (const [x, , f] of q.smp) { const d = V.sub(x, p), z = V.dot(d, T), l2 = V.dot(d, d) - z * z; const c = l2 + (f < 0.15 ? 1.2 : 0) - 0.12 * z; if (c < bs) { bs = c; best = x; } } return best; };
    S[id] = q;
  }
  const bones = Object.values(S).filter((q) => q.t === "bone");
  for (const q of Object.values(S)) if (BANDS.has(q.t) || q.t === "bursa" || q.t === "fatpad") q.att = [0, 1].map((e) => { const p = q.at(e); let b = null, d = 1e9; for (const x of bones) for (const [y] of x.smp) { const l = V.len(V.sub(y, p)); if (l < d) { d = l; b = x.id; } } return { id: b, p }; });
  return { H, m, S, A: H.A, W: H.view, prep: new WeakMap() };
}

/* ------------------------------------------------------------ directions */
const ANAT = { superior: [0, 1, 0], inferior: [0, -1, 0], medial: [1, 0, 0], lateral: [-1, 0, 0], anterior: [0, 0, 1], posterior: [0, 0, -1], proximal: [0, 1, 0], distal: [0, -1, 0] };
function dir3(sc, d) {
  const { right, up } = sc.W;
  if (d === 90 && sc.H.id === "long-bone") return ANAT.superior;
  if (d === 270 && sc.H.id === "peripheral-nerve") return ANAT.medial;   // pressure from the skin side
  if (typeof d === "number") { const r = (d * Math.PI) / 180; return V.add(V.mul(right, Math.cos(r)), V.mul(up, Math.sin(r))); }
  if (sc.H.dirs?.[d]) return V.norm(sc.H.dirs[d]);
  if (ANAT[d]) return ANAT[d];
  return { up, down: V.mul(up, -1), right, left: V.mul(right, -1) }[d] || V.mul(up, -1);
}

/* ------------------------------------------------------------- planning */
const DUR = { _: 0.7, stress: 1.6, bleed: 1.8, effuse: 1.4, pressure: 1.4, scatter: 2.4, herniate: 1.6, haematoma: 1.3, degenerate: 1.2, swell: 1.1, inflame: 1.1, camera: 1.2, tear: 0.9, fracture: 0.7, move: 1, stretch: 1, impact: 1, pain: 0.5, label: 0.4, arrow: 0.5, separate: 1 };
const HOT = { blood: [0.30, 0.012, 0.010], inflame: [0.85, 0.13, 0.05], bruise: [0.32, 0.02, 0.035], chalk: [0.98, 0.96, 0.88], raw: [0.48, 0.10, 0.06], bone: [0.80, 0.70, 0.52], stress: [0.95, 0.20, 0.06] };
function plan(sc, phase, warn) {
  let P = sc.prep.get(phase); if (P) return P;
  const list = [], first = {}, last = {}, moved = new Set(); let idx = 0;
  const pt = (at) => (typeof at === "string" && sc.A[at] ? sc.A[at] : null);
  for (const a0 of phase.actions || []) {
    const a = { ...a0, i: idx++, dur: a0.dur > 0 ? a0.dur : DUR[a0.do] ?? DUR._ };
    if (!Number.isFinite(a.t)) continue;
    a.pt = pt(a.at); const q = a.target ? sc.S[a.target] : null; if (q && !a.pt && (q.t === "muscle" || a.at === undefined) && !["move", "rotate"].includes(a.do)) a.pt = pt(SITE[`${sc.H.id}:${a.target}`]);
    if (a.target && !q) { warn(`3-D scene "${sc.H.id}" has no "${a.target}" (${a.do})`); continue; }
    if (typeof a.at === "string" && !a.pt) warn(`3-D scene "${sc.H.id}" has no anchor "${a.at}"`);
    if (q) {
      a.q = q; if (!["fade", "hide", "unhighlight"].includes(a.do)) { first[q.id] ??= a.t; last[q.id] = a.t + a.dur; }
      if (["move", "rotate"].includes(a.do)) moved.add(q.id);
      const s = a.pt ? (q.t === "muscle" ? nearU(q, a.pt) : proj(q, a.pt)) : typeof a.at === "number" ? clamp(a.at, 0.02, 0.98) : 0.5; a.s = s;
      if (!a.pt) a.fp = ["herniate", "fissure"].includes(a.do) ? V.add(q.c, V.mul(dir3(sc, "posterior"), q.w * 0.75)) :  a.do === "avulse" ? q.at(a.end === "from" ? 0 : 1) : ["label", "highlight"].includes(a.do) && a.at === undefined ? null : q.at(s); else a.fp = a.pt;
    }
    if (a.to && typeof a.to === "string") a.tp = pt(a.to);
    list.push(a);
  }
  list.sort((x, y) => x.t - y.t || x.i - y.i);
  // callouts: newest per structure, at most three at once
  const labels = [], foc = {}, act = [], ahead = {}; for (const a of list) if (a.q && a.pt && !["move", "camera"].includes(a.do)) ahead[a.q.id] ??= a.pt;
  for (const a of list) {
    if (a.q && a.fp && !["label", "highlight"].includes(a.do)) foc[a.q.id] = a.fp;
    const text = a.do === "label" ? a.text || a.label : !["arrow", "camera"].includes(a.do) ? a.label : null; if (!text) continue;
    const L = { key: a.q ? a.q.id : `s${a.i}`, q: a.q, text: String(text), t0: a.t, t1: Infinity, p: (a.do === "label" && a.pt) || (a.q && foc[a.q.id]) || a.pt || (a.q && ahead[a.q.id]) || (a.q?.t === "space" ? V.add(a.q.c, V.mul(sc.W.up, a.q.r * 0.45)) : null) || (a.q ? a.q.front(a.q.at(0.5)) : null) };
    const same = act.findIndex((x) => x.key === L.key); if (same >= 0) act.splice(same, 1)[0].t1 = L.t0; if (act.length >= 3) act.shift().t1 = L.t0; act.push(L); labels.push(L);
  }
  // structures buried behind bone are shown through a cutaway that opens as they become the subject
  const wins = []; for (const a of list) if (a.q && !["fade", "hide", "unhighlight", "reset"].includes(a.do) && DEEP.has(a.q.id) && sc.H.id !== "lumbar-axial") { const l = wins[wins.length - 1]; if (l?.q === a.q) continue; if (l) l.t1 = a.t; { const c = sc.A.canalL4L5 && nearU(a.q, sc.A.canalL4L5); wins.push({ q: a.q, t0: a.t, t1: Infinity, u: c === undefined ? [0.04, 0.96] : [Math.max(0.02, c - 3.2 / a.q.L), Math.min(0.98, c + 3.2 / a.q.L)], r: c === undefined ? 0 : 1.15 }); } }
  const thin = {}; for (const a of list) if (a.q && a.q.t !== "bone" && a.q.t !== "space" && !(["muscle", "fascia"].includes(a.q.t)) && !["fade", "hide", "unhighlight", "reset"].includes(a.do)) for (const o of covers(sc, a.q)) thin[o] ??= { t: a.t, by: a.q.id };
  for (const o in thin) thin[o].k = first[o] === undefined ? 0.14 : 0.42;
  for (const o in thin) if (first[o] !== undefined) thin[o].k = 0.55;
  P = { thin, wins, list, labels, first, last, moved, end: phase.duration || 9 }; sc.prep.set(phase, P); return P;
}
/** Soft structures that lie in front of q, with the share of q each one covers. */
function covers(sc, q) {
  if (q.cov) return q.cov; const { right, up, toward } = sc.W, cell = 0.4, k = (p) => `${Math.round(V.dot(p, right) / cell)},${Math.round(V.dot(p, up) / cell)}`, out = [], mine = q.smp.filter((x) => x[2] > 0);
  for (const id in sc.S) { const o = sc.S[id]; if (o === q || o.id.startsWith(q.id) || q.id.startsWith(o.id) || ["bone", "cartilage", "space", "disc", "brain", "physis"].includes(o.t)) continue; const g = new Map(); for (const [p, , f] of o.smp) if (f > 0) { const c = k(p), z = V.dot(p, toward); if (!(g.get(c) >= z)) g.set(c, z); } let h = 0; for (const [p] of mine) if ((g.get(k(p)) ?? -1e9) > V.dot(p, toward) + 0.06) h++; if (mine.length && h / mine.length > 0.18) out.push(o.id); }
  return (q.cov = out);
}
/** Fibre parameter u of the sampled surface point nearest to p (broad muscles, whose centre line says little). */
function nearU(q, p) { let b = 0.5, d = 1e9; for (const [x, u] of q.smp) { const l = V.len(V.sub(x, p)); if (l < d) { d = l; b = u; } } return clamp(b, 0.03, 0.97); }
function proj(q, p) { let b = 0.5, d = 1e9; for (let i = 0; i <= 46; i++) { const l = V.len(V.sub(q.at(i / 46), p)); if (l < d) { d = l; b = i / 46; } } return clamp(b, 0.03, 0.97); }

const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function rotM(ax, deg) { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), t = 1 - c, [x, y, z] = V.norm(ax); return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; }
const mv = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
const rigid = (R, pivot, d) => ({ R, t: V.add(V.sub(pivot, mv(R, pivot)), d) });
const ap = (T, p) => V.add(mv(T.R, p), T.t);
const compose = (A, B) => ({ R: [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => A.R[i * 3] * B.R[j] + A.R[i * 3 + 1] * B.R[3 + j] + A.R[i * 3 + 2] * B.R[6 + j])), t: ap(A, B.t) });
const ID = { R: I3, t: [0, 0, 0] };
const mat = (T) => new Float32Array([T.R[0], T.R[3], T.R[6], 0, T.R[1], T.R[4], T.R[7], 0, T.R[2], T.R[5], T.R[8], 0, T.t[0], T.t[1], T.t[2], 1]);

/* ---------------------------------------------------------------- state */
function stateAt(sc, P, t, rm) {
  const st = {}, sp = { arrows: [], impacts: [], pains: [], cam: { p: [0, 0, 0], z: 1 }, shake: 0, extra: [], flash: 0 };
  const { toward, up } = sc.W;
  for (const id in sc.S) {
    const q = sc.S[id], g = q.g; let op = g ?? 1;
    if (g !== undefined && P.first[id] !== undefined && (q.t !== "space" || g > 0)) {
      const veil = q.t === "muscle" && !(g > 0) && P.list.some((a) => a.do === "fracture" && a.t < P.first[id]); const full = veil ? 0.38 : { capsule: 0.42, fascia: 0.6, muscle: 1, bursa: 0.75, fatpad: 0.95, physis: 1, space: 0.75 }[q.t] ?? 1; op = lerp(g, full, ease((t - P.first[id] + 0.7) / 0.9));
      // superficial tissue that has made its point thins out so deeper events can be seen
      if (g < 0.5 && ["muscle", "capsule", "fascia"].includes(q.t)) { const later = P.list.find((a) => a.q && a.q.id !== id && a.t > P.last[id] + 0.3 && !["muscle", "fascia"].includes(a.q.t)); if (later) op = lerp(op, q.t === "muscle" ? 0.45 : 0.16, ease((t - later.t + 0.3) / 1)); }
    }
    st[id] = { q, op, glow: 0, pulse: 0, irr: 0, spasm: 0, infl: 0, swell: 0, thick: 0, str: 0, con: 0, atr: 0, deg: 0, mv: [0, 0, 0], rot: null, spots: [], cut: null, frac: null, pinch: 0, ps: 0.5, fluid: null, her: null, occ: -1, shear: 0, press: 0 };
  }
  for (const a of P.list) {
    if (t < a.t) continue;
    const age = t - a.t, p = ease(age / a.dur), q = a.q, s = q && st[q.id], R = q ? Math.max(0.12, q.w) : 1;
    const spot = (pos, r, c, k) => s.spots.push({ p: pos, r, c, a: k * p });
    switch (a.do) {
      case "camera": { const to = a.pt || (q ? q.at(0.5) : [0, 0, 0]), z = clamp(a.zoom ?? 1.4, 0.6, 3.2); sp.cam = { p: V.lerp(sp.cam.p, Math.abs(z - 1) <= 0.001 ? [0, 0, 0] : to, p), z: lerp(sp.cam.z, z, p) }; break; }
      case "arrow": sp.arrows.push({ a, age, p: ease(age / 0.5) }); break;
      case "impact": sp.impacts.push({ a, age }); if (age < 0.5 && !rm) sp.shake += Math.sin(age * 60) * (1 - age / 0.5) * 0.10; break;
      case "pain": sp.pains.push({ a, age }); break;
      case "highlight": s.glow = lerp(s.glow, 1, p); break;
      case "unhighlight": s.glow = lerp(s.glow, 0, p); break;
      case "pulse": s.pulse = p; break;
      case "fade": { const to = clamp(a.to ?? 0.3); s.op = lerp(s.op, q.t === "muscle" && to < 0.5 ? to * 0.4 : to, p); break; }
      case "show": s.op = lerp(s.op, 1, p); break;
      case "hide": s.op = lerp(s.op, 0, p); break;
      case "swell": s.swell = lerp(s.swell, a.amount ?? 0.5, p); s.infl = Math.max(s.infl, 0.22 * p); break;
      case "inflame": s.infl = lerp(s.infl, a.amount ?? 0.7, p); s.swell = Math.max(s.swell, 0.3 * p); break;
      case "move": { if (q.id === "femoralHead") break; const u = clamp((q.id === "patella" ? 4 : 2) * R, 0.8, 6); const d = a.tp ? V.sub(a.tp, a.pt || pivotOf(sc, q)) : V.mul(dir3(sc, a.dir), (a.amount ?? 0.3) * u); s.mv = a.tp ? V.lerp(s.mv, d, p) : V.add(s.mv, V.mul(d, p)); break; }
      case "rotate": s.rot = { deg: (s.rot?.deg || 0) + (a.deg || 0) * p }; break;
      case "reset": { const k = 1 - p; s.mv = V.mul(s.mv, k); if (s.rot) s.rot.deg *= k; for (const n of ["str", "con", "spasm", "pinch", "irr", "swell", "infl", "glow", "pulse", "press"]) s[n] *= k; if (s.frac) s.frac.k *= k; if (s.her) s.her.k *= k; if (s.fluid) s.fluid.a *= k; for (const x of s.spots) x.a *= 0.35 + 0.65 * k; break; }
      case "stretch": s.str = lerp(s.str, a.amount ?? 0.4, p); break;
      case "contract": s.con = lerp(s.con, a.amount ?? 0.5, p); break;
      case "atrophy": s.atr = lerp(s.atr, a.amount ?? 0.4, p); break;
      case "thicken": s.thick = lerp(s.thick, a.amount ?? 0.5, p); break;
      case "tighten": s.thick = lerp(s.thick, 0.5 * (a.amount ?? 0.5), p); s.con = lerp(s.con, 0.4 * (a.amount ?? 0.5), p); s.infl = Math.max(s.infl, 0.25 * p); break;
      case "spasm": s.spasm = p; s.con = Math.max(s.con, 0.35 * p); break;
      case "irritate": s.irr = p; s.infl = Math.max(s.infl, 0.35 * p); break;
      case "degenerate": s.deg = p; s.thick = Math.max(s.thick, 0.28 * p); break;
      case "calcify": spot(q.front(a.pt || q.at(a.s)), Math.max(0.28, R * 0.55), HOT.chalk, 0.95); break;
      case "ossify": spot(q.front(a.pt || q.at(a.s)), R * 0.75, HOT.bone, 0.95); break;
      case "haematoma": spot(q.front(a.pt || q.at(a.s)), clamp(R * 1.15, 0.8, 3), HOT.blood, 0.95); s.bul = { s: a.s, k: 0.22 * p }; break;
      case "bruise": spot(a.pt || q.front(q.at(0.5)), Math.min(1.5, R * 0.8), HOT.bruise, 0.85); break;
      case "stress": { const f = a.pt || q.front(q.at(0.5)); spot(f, Math.min(1.3, R * 0.7), HOT.stress, 0.75); s.crack = { p: f, k: ease((age - a.dur * 0.45) / a.dur) }; break; }
      case "strain": case "tear": {
        if (q.t === "cartilage") { s.ctear = { p: q.front(a.pt || q.at(a.s)), k: p, pat: a.pattern || "longitudinal" }; spot(q.front(a.pt || q.at(a.s)), 0.5, HOT.raw, 0.6); break; }
        const g = a.grade ?? (q.t === "vessel" ? 3 : 2), vas = q.t === "muscle" || q.t === "ligament" || q.t === "tendon" || q.t === "capsule";
        s.cut = { s: a.s, g, k: p, P: g < 3 && (q.w > 2.4 || SITE[`${sc.H.id}:${q.id}`]) ? [...q.front(a.pt || q.at(a.s)), 3.2] : null }; if (vas) spot(q.at(a.s), Math.max(0.35, Math.min(q.t === "muscle" ? 2.6 : 1.1, R * (q.t === "muscle" ? 1.0 : 1.7))), HOT.blood, g === 1 ? 0.55 : 0.85); break;
      }
      case "avulse": s.cut = { s: a.end === "from" ? 0.03 : 0.97, g: 3, k: p, av: a.end === "from" ? 0 : 1 }; spot(q.at(a.end === "from" ? 0.04 : 0.96), 0.6, HOT.blood, 0.8); { const b = q.att?.[a.end === "from" ? 0 : 1], bs = b && st[b.id]; if (bs) bs.frac = { pat: "avulsion", tend: 1, p: b.p, k: p, disp: true, along: V.norm(V.sub(q.at(a.end === "from" ? 0.3 : 0.7), b.p)) }; } break;
      case "fracture": s.frac = { pat: a.pattern || "transverse", p: a.pt || (q.t === "physis" ? q.at(0.5) : q.at(0.5)), k: p, disp: !!a.displaced }; if (q.t === "physis") physisBone(sc, st, q, s, a, p, "I"); else spot(a.pt || q.at(0.5), Math.min(1.6, R * 0.8), HOT.blood, 0.75); break;
      case "separate": physisBone(sc, st, q, s, a, p, a.grade || "II"); break;
      case "lesion": s.lesion = { p: a.pt || q.front(q.at(a.s)), k: p, d: a.depth || "partial" }; break;
      case "compress": if (["nerve", "vessel"].includes(q.t)) { s.pinch = (q.id === "caudaEquina" ? 0.34 : 0.62) * p * (a.amount ?? 1); s.ps = a.s; if (q.t === "nerve") s.irr = Math.max(s.irr, 0.7 * p); } else { s.squash = 0.4 * p * (a.amount ?? 1); } break;
      case "entrap": s.pinch = 0.6 * p; s.ps = a.s; s.irr = Math.max(s.irr, 0.6 * p); if (!/^(wrist-hand|elbow-medial|ankle-medial|hip-posterior)$/.test(sc.H.id)) sp.extra.push({ k: "ring", p: q.at(a.s), ax: V.norm(V.sub(q.at(a.s + 0.03), q.at(a.s - 0.03))), r: Math.min(R * 1.35, 0.5), a: p }); break;
      case "occlude": s.pinch = Math.max(s.pinch, 0.45 * p); s.ps = a.s; s.occ = a.s; break;
      case "herniate": case "fissure": { const d = dir3(sc, String(a.dir || "posterior").replace("posterolateral-left", "PL").replace("posterolateral-right", "PR")); const h = { "posterolateral-left": [0.72, 0, -0.7], "posterolateral-right": [-0.72, 0, -0.7], "foraminal-left": [0.95, 0, -0.3], "foraminal-right": [-0.95, 0, -0.3] }[a.dir] || d; const gk = a.do === "fissure" ? 0.0 : { bulge: 0.3, protrusion: 0.6, extrusion: 1, sequestration: 1.15 }[a.grade] ?? 0.6; s.her = { d: V.norm(h), k: gk * p, f: p }; s.op = Math.min(s.op, 1); break; }
      case "bleed": s.fluid = { c: [0.42, 0.012, 0.010], a: 0.66 * p, k: p, blood: 1 }; break;
      case "effuse": s.fluid = { c: [0.80, 0.58, 0.20], a: 0.5 * p * (0.6 + 0.4 * (a.amount ?? 0.6)), k: p }; break;
      case "pressure": if (q.t === "space") s.fluid = { c: [0.75, 0.10, 0.06], a: 0.34 * p, k: p }; s.press = (a.amount ?? 0.7) * p; s.infl = Math.max(s.infl, 0.3 * p); break;
      case "impinge": s.squash = 0.45 * p; s.infl = Math.max(s.infl, 0.8 * p); break;
      case "accelerate": { const d = dir3(sc, a.dir === "coup" ? "anterior" : a.dir === "contrecoup" ? "posterior" : a.dir || "anterior"); const w = Math.sin(clamp(age / a.dur) * Math.PI * 2.2) * Math.exp(-age * 0.9); s.mv = V.add(s.mv, V.mul(d, -0.9 * w)); if (age > a.dur * 0.3) for (const k of [1, -1]) s.spots.push({ p: V.add(q.at(0.5), V.mul(d, -k * 7.6)), r: 2.6, c: HOT.bruise, a: 0.8 * ease((age - a.dur * 0.3) / 0.8) }); break; }
      case "shear": s.shear = p; break;
      case "scatter": { const from = s.scat ? s.scat.to : q.c, to = a.tp || a.pt || q.c, via = sc.S.posteriorCanal; let c = V.lerp(from, to, p); if (via) { const near = (x) => V.len(V.sub(x, q.c)) < 0.16 ? (sc.A.commonCrus ? proj(via, sc.A.commonCrus) : 0.95) : proj(via, x), u0 = near(from), u1 = near(to), h0 = V.len(V.sub(from, via.at(u0))) > 0.05, h1 = V.len(V.sub(to, via.at(u1))) > 0.05, m = via.at(lerp(u0, u1, clamp((p - (h0 ? 0.2 : 0)) / (1 - (h0 ? 0.2 : 0) - (h1 ? 0.2 : 0))))); c = h0 && p < 0.2 ? V.lerp(from, via.at(u0), p / 0.2) : h1 && p > 0.8 ? V.lerp(via.at(u1), to, (p - 0.8) / 0.2) : m; } s.scat = { to: c, k: 1, tight: clamp(p * 5) }; break; }
      default: break;
    }
  }
  for (const id in st) { const s = st[id]; if (s.q.t === "space" && !(s.q.g > 0)) s.op = s.fluid ? s.fluid.a : (s.q.g ?? 0) + (P.first[id] !== undefined && s.glow ? 0.14 * s.glow : 0); if (s.deg && s.q.t === "disc") s.squash = Math.max(s.squash || 0, 0.35 * s.deg); }
  for (const o in P.thin) { const x = P.thin[o], s = st[o]; s.op *= lerp(1, x.k, ease((t - x.t + 0.5) / 0.9) ); }
  // rigid transforms for bones, then everything attached follows
  const T = {}, own = (s) => { const c = pivotOf(sc, s.q); return s.rot || V.len(s.mv) ? rigid(s.rot ? rotM(toward, s.rot.deg) : I3, c, s.mv) : ID; };
  for (const id in st) T[id] = own(st[id]);
  const link = sc.H.id.startsWith("knee") ? { ...LINK, tibia: [...LINK.tibia, "fibula"] } : LINK;
  for (const b in link) if (T[b]) for (const c of link[b]) if (T[c]) { if (P.moved.has(b) || !P.moved.has(c)) { T[c] = T[b]; P.moved.delete(c); } else if (/^femoralHead$/.test(c)) T[b] = T[c]; }
  if (T.ulna && T.radius && P.list.some((a) => a.q?.id === "ulna" && a.tp)) T.radius = T.ulna;
  if (T.humeralCartilage && T.humerus === T.humeralCartilage) for (const c of LINK.humerus) if (T[c] && !P.moved.has(c)) T[c] = T.humerus;
  const boneT = (e) => { if (!e?.id) return ID; const s = st[e.id], base = T[e.id]; if (s?.frac?.T && sideOf(s.frac, e.p) < 0) return compose(base, s.frac.T); return base; };
  for (const id in st) { const f = st[id].frac; if (f) prepFrac(sc, st[id], f, up); }
  for (const id in st) { const s = st[id]; s.T0 = s.T1 = T[id]; if (s.q.att && !P.moved.has(id)) { s.T0 = boneT(s.q.att[0]); s.T1 = s.cut?.av === 1 ? s.T0 : boneT(s.q.att[1]); if (s.cut?.av === 0) s.T0 = s.T1; } }
  let win = null; const mvd = P.list.find((a) => a.q?.t === "bone" && ["move", "rotate"].includes(a.do)), wk = mvd ? 1 - ease((t - mvd.t) / 0.5) : 1;
  for (const w of P.wins) { const k = ease((t - w.t0 + 0.5) / 0.9) * (1 - ease((t - w.t1 + 0.5) / 0.5)) * wk; if (k > 0.01) win = { q: w.q, k, u: w.u, r: w.r }; }
  return { st, sp, win };
}
function physisBone(sc, st, q, s, a, p, grade) {
  const c = q.at(0.5); let best = null, d = 1e9; for (const id in st) { const b = st[id]; if (b.q.t !== "bone") continue; for (const [x] of b.q.smp) { const l = V.len(V.sub(x, c)); if (l < d) { d = l; best = b; } } }
  s.spots.push({ p: c, r: 1.6, c: HOT.blood, a: 0.8 * p });
  if (/Apophysis/.test(q.id)) { if (best) best.frac = { pat: "avulsion", p: q.c, k: p, disp: true, apo: q.w * 0.85, along: V.norm(V.add(V.mul(sc.W.up, 0.5), V.norm(V.sub(q.c, best.q.at(proj(best.q, q.c)))))) }; return; }
  const ep = Object.values(st).find((b) => /Epiphysis/.test(b.q.id) && V.len(V.sub(b.q.at(0.5), c)) < 5);
  const lateral = V.norm(V.add(sc.W.right, V.mul(sc.W.toward, 0.2)));
  if (ep) { ep.mv = V.add(ep.mv, V.mul(lateral, 0.55 * p)); s.mv = V.add(s.mv, V.mul(lateral, 0.42 * p)); if (/III|IV/.test(grade)) ep.frac = { pat: "split", p: ep.q.at(0.5), k: p, disp: true }; if (/II|IV/.test(grade) && grade !== "III" && best) best.frac = { pat: "avulsion", p: V.add(c, V.add(V.mul(lateral, 1.4), V.mul(sc.W.up, 0.6))), k: p, disp: true, along: lateral }; }
  else if (best) best.frac = { pat: "physis", p: c, k: p, disp: true, small: 1 };
}
/** Fill in plane, extent and fragment motion of a fracture. */
function prepFrac(sc, s, f, up) {
  const q = s.q, r = Math.max(0.35, Math.min(q.w * 1.15, 2.6)); let ax = V.norm(V.sub(q.at(proj(q, f.p) + 0.09), q.at(proj(q, f.p) - 0.09))); if (!Number.isFinite(ax[0])) ax = V.mul(up, -1);
  const neck = sc.H.id === "hip-anterior" && /^femur/.test(q.id) && sc.A.subcapital; if (neck) ax = NECK;
  if (f.pat === "physis" && !neck) ax = V.mul(up, V.dot(ax, up) < 0 ? -1 : 1);
  const side = V.norm(V.cross(ax, sc.W.toward)); f.ax = ax; f.r = r; f.side = side;
  const M = { transverse: 0, oblique: 1, spiral: 2, comminuted: 3, avulsion: 4, stress: 5, compression: 6, greenstick: 0, "hill-sachs": 7, osteochondral: 4, split: 8, physis: 0, buckle: 6, torus: 6, burst: 6, wedge: 6 }; f.m = M[f.pat] ?? 0;
  f.n = f.m === 1 && !neck ? V.norm(V.add(ax, V.mul(side, 0.85))) : f.m === 8 ? side : ax;
  if (f.m === 4) { f.r = f.apo ? f.apo : f.tend ? Math.min(0.42, q.w * 0.5) : q.w < 1 ? Math.max(0.16, q.w * 0.55) : f.small ? 0.5 : 0.85; f.T = { R: I3, t: V.mul(f.along || V.norm(V.add(sc.W.toward, V.mul(up, 0.5))), (f.apo ? 0.3 : 0.25 + 0.6 * f.r) * f.k) }; }
  else if (neck && f.disp) f.T = f.pat === "physis" ? rigid(rotM(sc.W.toward, -5 * f.k), f.p, V.mul([-0.45, 0.75, 0.55], 1.0 * f.k)) : rigid(rotM(sc.W.toward, -7 * f.k), f.p, V.mul([-0.12, 1, 0], 1.25 * f.k));
  else if (f.disp && ![5, 6, 7].includes(f.m)) f.T = rigid(rotM(sc.W.toward, 9 * f.k * (f.m === 8 ? 0.4 : 1)), f.p, V.add(V.mul(side, 0.42 * r * f.k * (f.pat === "physis" ? 0.7 : 1)), V.mul(ax, (f.m === 3 ? 0.10 : -0.12) * r * f.k + 0.04)));
}
/** Same side test as the shader (without the jagged noise): < 0 = moving fragment. */
function sideOf(f, p) { const d = V.sub(p, f.p); if (f.m === 4) return V.len(d) - f.r; if (f.m === 2) { const h = V.dot(d, f.ax), a = Math.atan2(V.dot(d, V.cross(f.ax, f.side)), V.dot(d, f.side)); return -(h - 1.3 * f.r * Math.sin(a)); } return -V.dot(d, f.n); }

/* -------------------------------------------------------------- shaders */
const VS = `
layout(location=0) in vec3 aP; layout(location=1) in float aU; layout(location=2) in vec3 aN; layout(location=3) in float aK; layout(location=4) in vec2 aQ; layout(location=5) in float aAO;
uniform mat4 uVP,uT0,uT1,uTF; uniform float uSc; uniform vec3 uCL[24]; uniform float uLen,uR; uniform vec4 uCut; uniform vec4 uShape; uniform vec4 uPinch; uniform vec3 uBul; uniform vec4 uHer; uniform float uSq; uniform vec3 uUp; uniform vec3 uCen; uniform float uTime; uniform float uFragSide; uniform float uSpasm; uniform vec4 uScat;
out vec3 vW,vN,vP; out float vU,vAO; out vec2 vQ; flat out int vK; out vec3 vC; out float vG;
${NOISE}
vec3 cl(float u){float x=clamp(u,0.,1.)*23.;int i=int(min(x,22.));return mix(uCL[i],uCL[i+1],x-float(i));}
void main(){ vec3 p=aP*uSc,n=aN; vP=p; vU=aU; vQ=aQ/500.; vK=int(aK+.5); vAO=aAO;
 float u=aU; vec3 c=cl(u); vec3 r=p-c; float rs=1.;
 // uShape: x stretch, y contract, z atrophy(+)/thicken(-), w swell
 float mid=sin(3.1416*u); rs*=1.-.38*uShape.x*mid; rs*=1.+.42*uShape.y*mid; rs*=1.-.55*uShape.z*mid; 
 if(uSpasm>0.) rs*=1.+.05*uSpasm*sin(uTime*34.+u*9.);
 rs*=1.-uPinch.x*exp(-pow((u-uPinch.y)*uLen/max(uR*1.6,.2),2.)); rs*=1.+uBul.x*exp(-pow((u-uBul.y)*uLen/max(uR*1.4,.3),2.));
 float u2=u; if(uCut.x>0.&&uCut.z>2.5){ float g=uCut.w*.5/uLen*uCut.x; float s=uCut.y; if(u<s) u2=u*(1.-g/max(s,.05)); else u2=1.-(1.-u)*(1.-g/max(1.-s,.05)); float e=exp(-abs(u-s)*uLen/max(uR*1.3,.25)); rs*=1.+.22*e*uCut.x; r+=normalize(r+1e-4)*0.; c=cl(u2); c.y-=e*.10*uR*uCut.x; }
 if(uShape.y>0.) c=mix(c,cl(.5+(u2-.5)*(1.-.12*uShape.y)),1.);
 p=c+r*rs; p+=n*uShape.w*(.10+.10*uR)*(1.+.25*sin(p.x*5.+p.y*4.));
 if(uSq>0.){ float h=dot(p-uCen,uUp); p-=uUp*h*uSq; vec3 o=p-uCen; o-=uUp*dot(o,uUp); p+=o*uSq*.22; }
 vG=0.; if(uHer.w>0.){ vec3 o=vP-uCen; o-=uUp*dot(o,uUp); float a=dot(normalize(o+1e-4),uHer.xyz); float k=smoothstep(.72,1.,a)*smoothstep(.35,1.,length(o)/max(uR,.1)); p+=uHer.xyz*k*uHer.w*.75; vG=k; }
 if(uScat.w>0.){ p=(p-uCen)*vec3(.7,.8,.42)+uScat.xyz; }
 float m=smoothstep(.04,.96,u); if(uCut.x>0.&&uCut.z>2.5) m=mix(m,step(uCut.y,u),uCut.x); mat4 T0=uT0,T1=uT1; vec3 a0=(T0*vec4(p,1.)).xyz,a1=(T1*vec4(p,1.)).xyz; vec3 w=mix(a0,a1,m); n=mix(mat3(T0)*n,mat3(T1)*n,m);
 if(uFragSide<0.){ w=mat3(T0)*(uTF*vec4(p,1.)).xyz+T0[3].xyz; n=mat3(T0)*(mat3(uTF)*n); }
 vW=w; vN=n;
 int k=vK; vC= k==0?vec3(.56,.44,.29): k==1?vec3(.44,.54,.58): k==2?vec3(.62,.50,.35): k==3?vec3(.66,.58,.45): k==4?vec3(.27,.030,.022): k==5?vec3(.82,.60,.16): k==6?vec3(.56,.030,.022): k==7?vec3(.085,.11,.32): k==8?vec3(.56,.48,.36): k==9?vec3(.50,.62,.72): k==10?vec3(.80,.52,.15): k==11?vec3(.62,.50,.44): k==12?vec3(.52,.55,.52): k==13?vec3(.55,.42,.22): k==14?vec3(.66,.45,.40): k==15?vec3(.6,.4,.3): k==16?vec3(.42,.58,.64): vec3(.9,.9,.85);
 gl_Position=uVP*vec4(w,1.); if(k==2||k==3||k==5||k==6||k==7) gl_Position.z-=.0016; if(k==1) gl_Position.z-=.0012; }`;
const FRAC = `
uniform vec4 uF0; uniform vec3 uFn; uniform vec3 uFax; uniform vec3 uFs; uniform float uFr; uniform float uFragSide;
float fsdf(vec3 p){ int m=int(uF0.w+.5); vec3 d=p-uF0.xyz; float j=(vnoise(p*3.4)-.5)*.34*min(uFr,1.2)+(vnoise(p*9.)-.5)*.10*min(uFr,1.2);
 if(m==4) return length(d)-uFr+j; if(m==2){ float h=dot(d,uFax),a=atan(dot(d,cross(uFax,uFs)),dot(d,uFs)); return -(h-1.3*uFr*sin(a))+j*.5; }
 if(m==3) j*=2.2; return -dot(d,uFn)+j; }
`;
const FS = `
in vec3 vW,vN,vP; in float vU,vAO; in vec2 vQ; flat in int vK; in vec3 vC; in float vG; out vec4 o;
uniform vec3 uView,uKey,uKeyC,uSky,uGnd,uRim,uRimDir; uniform float uTime,uLen,uR,uOp; uniform vec4 uCut; uniform vec4 uSpot[6]; uniform vec4 uSpotC[6]; uniform int uNS; uniform float uGlow,uInfl,uDeg,uIrr,uOcc,uShear,uPress; uniform vec4 uCrack; uniform vec4 uLes; uniform float uLesD; uniform vec4 uCT; uniform float uCTp; uniform float uFrK; uniform vec3 uFluid; uniform float uFluidK; uniform float uStr; uniform vec3 uUp; uniform vec3 uCen; uniform vec4 uCutP; uniform vec4 uWin[9]; uniform float uWinR,uWinOn;
${NOISE}${TONEMAP}${SHADOW}${FRAC}
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
void main(){
 vec3 n=normalize(vN),v=uView; bool back=dot(n,v)<0.; float hole=0.; int k=vK; vec3 c=vC; float rough=.5,spec=.045,sss=0.,al=uOp; vec3 em=vec3(0);
 float ul=vU*uLen, ns=1./clamp(uR,.12,2.);
 // fibres run along the tissue; q is the position across them
 vec3 fq=vec3(vQ*ns*5.5,ul*.35); float fib=vnoise(fq*1.0)*.55+vnoise(vec3(vQ*ns*13.,ul*.6))*.45;
 bool fibrous=k==2||k==3||k==4||k==5||k==11;
 float we=0.; if(uWinOn>.5&&uWinR>0.){ float m=9.; for(int i=0;i<9;i++){ vec3 d=vW-uWin[i].xyz; float z=dot(d,uView); float l=length(d-uView*z)/uWinR; if(z>-.1) m=min(m,l); } if(uWinOn>1.5){ if(m>=1.||back) discard; al*=.05+.55*pow(1.-max(dot(n,v),0.),2.4); } else if(m<1.) discard; if(uWinOn<1.5) we=1.-smoothstep(1.,1.07,m); }
 // ---- tears open between fibres
 if(uCut.x>0.){ float uLat=uCutP.w>0.?smoothstep(uCutP.w,uCutP.w*.45,length(vP-uCutP.xyz)):1.; float d=(vU-uCut.y)*uLen; float fr=(vnoise(vec3(vQ*ns*8.,3.))-.5)+(vnoise(vec3(vQ*ns*20.,7.))-.5)*.7; float amp=uCut.z>2.5? clamp(uR*.9,.2,1.) : clamp(uR*.8,.18,1.4); float w= uCut.z>2.5? .08 : (uCut.z>1.5? max(uR*.55,.14)*(uCutP.w>0.?1.5:smoothstep(-.15,.45,vQ.x*ns*.6+.25)) : max(uR*.22,.05)*step(.60,vnoise(vec3(vQ*ns*7.,1.)))); w*=uLat; bool hit=uCut.z>2.5? abs(d)<(.09+amp*.75*(.35+fr))*uCut.x : abs(d+fr*amp*uCut.x)<w*uCut.x; if(hit){ if(uCut.z>2.5||!back) discard; hole=1.; } float near=exp(-abs(d)/clamp(uR*1.1,.25,1.6))*uCut.x*uLat; c=mix(c,vec3(.33,.02,.015),near*.55*step(.35,fib)); }
 // ---- fracture surfaces
 float fe=0.; if(uFrK>0.){ float s=fsdf(vP); if(uFragSide!=0.&&s*uFragSide<0.) discard; int m=int(uF0.w+.5); float lim= m==5? smoothstep(uFr*1.5,uFr*.4,length(vP-uF0.xyz)):1.; if(m==6) lim=0.; fe=(1.-smoothstep(.0,.055+.03*uFr,abs(s)))*uFrK*lim; if(m==3){ vec3 g=vP*1.5/max(uFr,.5); float cr=abs(vnoise(g*1.7)-.5); fe=max(fe,(1.-smoothstep(.0,.03,cr))*smoothstep(uFr*1.5,uFr*.5,length(vP-uF0.xyz))*uFrK); } if(m==6){ float q=abs(dot(vP-uF0.xyz,uFax)+(vnoise(vP*4.)-.5)*.4); fe=(1.-smoothstep(.02,.12,q))*uFrK*.9; } }
 if(uCrack.w>0.){ vec3 d=vP-uCrack.xyz; float l=length(d); float s=abs(dot(d,uFax)+(vnoise(vP*6.)-.5)*.22); fe=max(fe,(1.-smoothstep(.012,.05,s))*smoothstep(uR*.95,uR*.5,l)*uCrack.w); }
 if(back){ n=-n; if(k==0||k==16){ float ca=vnoise(vP*11.)*.6+vnoise(vP*23.)*.4; c=mix(vec3(.34,.13,.08),vec3(.62,.43,.27),smoothstep(.36,.60,ca)); rough=.45; } else if(k==4){ c=vec3(.30,.03,.022)*(.6+.8*fib); } else if(fibrous) c*=.55+.5*fib; else c*=.7; }
 else if(k==0){ float a=fbm(vP*1.3),b=vnoise(vP*9.); c*=.80+.30*a+.10*b; c=mix(c,vec3(.55,.30,.20),smoothstep(.55,.8,fbm(vP*.8+4.))*.28); rough=.56-.1*a; n=normalize(n+(vec3(vnoise(vP*6.),vnoise(vP*6.+9.),vnoise(vP*6.+17.))-.5)*.05); c*=mix(vec3(.62,.44,.34),vec3(1.),vAO); }
 else if(k==1||k==16){ rough=.20; spec=.05; sss=.6; c*=.92+.12*vnoise(vP*3.); if(k==16) c*=.9+.08*sin(dot(vP,uUp)*22.); }
 else if(k==2||k==3){ c*=.62+.72*fib; rough=.36; spec=.055; sss=.25; float wv=sin(ul*(k==3?9.:7.)+vQ.x*ns*3.)*.5+.5; c*=1.-.16*wv*(1.-uStr*1.6); }
 else if(k==4){ float bun=vnoise(vec3(vQ*ns*3.2,ul*.22)); c*=.50+.60*fib+.45*bun; float fat=smoothstep(.70,.80,vnoise(vec3(vQ*ns*7.,ul*.25+3.))); c=mix(c,vec3(.50,.25,.18),fat*.22); rough=.40; spec=.05; sss=.5; float e=smoothstep(.07,.0,vU)+smoothstep(.93,1.,vU); c=mix(c,vec3(.70,.60,.48)*(.6+.7*fib),clamp(e,0.,1.)*.75); }
 else if(k==5){ c*=.72+.45*vnoise(vec3(vQ*ns*4.,ul*.8)); rough=.35; float vs=smoothstep(.62,.70,vnoise(vec3(vQ*ns*3.,ul*1.4+5.))); c=mix(c,vec3(.55,.08,.05),vs*.4); }
 else if(k==6||k==7){ rough=.22; float f=sin(ul*7.-uTime*7.)*.5+.5; bool dead=uOcc>=0.&&vU>uOcc; c*=dead?vec3(.35,.4,.55):vec3(.85+.35*f); }
 else if(k==8){ float h=dot(vP-uCen,uUp); float ly=sin(length(vP.xz-uCen.xz)*17.+h*3.)*.5+.5; float cr=sin(h*22.+atan(vP.x-uCen.x,vP.z-uCen.z)*9.)*.5+.5; c*=.70+.22*ly+.22*cr; rough=.36; sss=.3; float core=smoothstep(.62,.40,length(vP.xz-uCen.xz)/max(uR*1.25,.3)); c=mix(c,vec3(.58,.24,.15),core*step(.35,abs(dot(n,uUp)))*.9); }
 else if(k==10){ float lb=vnoise(vP*5.); c*=.68+.55*lb; n=normalize(n+(vec3(vnoise(vP*5.),vnoise(vP*5.+9.),vnoise(vP*5.+17.))-.5)*.8); rough=.32; sss=.5; }
 else if(k==14){ float a=vnoise(vP*2.); c*=.82+.25*a; float vs=smoothstep(.60,.66,abs(vnoise(vP*1.4)-.5)*2.+.1); c=mix(c,vec3(.45,.07,.06),(1.-vs)*0.); rough=.26; sss=.5; c*=mix(vec3(.45,.24,.22),vec3(1.),vAO); }
 else if(k==11||k==12){ rough=.25; c*=.8+.35*fib; }
 else if(k==17){ rough=.15; spec=.1; }
 if(k==13||uFluidK>0.){ float a=fbm(vP*1.4+vec3(0,uTime*.12,0)); if(uFluidK>0.){ c=uFluid*(.55+.8*a); rough=.6; spec=.01; } }
 // ---- pathology tints
 c=mix(c,vec3(.10,.004,.003),fe); c=mix(c,vec3(.55,.40,.26),we*.8);
 if(uDeg>0.){ float m=fbm(vP*2.6); vec3 dc=k==1?vec3(.46,.36,.22):vec3(.50,.36,.20); c=mix(c,dc*(.55+.8*m),uDeg*(.55+.35*m)); if(k==1||k==0){ float pit=smoothstep(.56,.70,m)*uDeg; c=mix(c,vec3(.42,.20,.12),pit*.8); rough=mix(rough,.7,uDeg); } n=normalize(n+(vec3(vnoise(vP*8.),vnoise(vP*8.+9.),vnoise(vP*8.+17.))-.5)*.5*uDeg); float nv2=smoothstep(.70,.78,vnoise(vec3(vQ*ns*4.,ul*2.)));  c=mix(c,vec3(.55,.03,.02),nv2*uDeg*.35*float(fibrous)); }
 if(uInfl>0.){ float a=fbm(vP*1.8+vec3(0,0,uTime*.08)); c=mix(c,vec3(.66,.06,.03),uInfl*(.30+.42*a)); em+=vec3(.55,.05,.015)*uInfl*.10*(1.+.35*sin(uTime*2.6)); }
 for(int i=0;i<uNS;i++){ float d=length(vP-uSpot[i].xyz)/max(uSpot[i].w,.05); d+=(vnoise(vP*2.6/max(uSpot[i].w,.3))-.5)*.75; float g=smoothstep(1.15,.25,d)*uSpotC[i].a; c=mix(c,uSpotC[i].rgb*(.7+.5*vnoise(vP*6.)),g*.92); if(uSpotC[i].b>.8){ c=mix(c,vec3(.34,.16,.10),smoothstep(.25,.0,abs(d-1.05))*uSpotC[i].a*.8); } if(uSpotC[i].r>.84&&uSpotC[i].g<.3) em+=vec3(.7,.10,.02)*g*.16*(1.+.4*sin(uTime*3.)); }
 if(uLes.w>0.){ float d=length(vP-uLes.xyz)+(vnoise(vP*5.)-.5)*.35; float g=smoothstep(.95,.80,d)*uLes.w; vec3 base=uLesD<.5?vec3(.50,.52,.48):(uLesD<1.5?vec3(.66,.42,.30):vec3(.42,.09,.05)); float edge=smoothstep(.12,.0,abs(d-.86))*uLes.w; c=mix(c,base*(.6+.6*vnoise(vP*11.)),g); c*=1.-.6*edge; rough=mix(rough,.75,g); }
 if(uCT.w>0.){ vec3 d=vP-uCT.xyz; float s; if(uCTp<.5) s=abs(dot(d,uUp)*.4+vQ.x*.9+(vnoise(vP*7.)-.5)*.12); else s=abs((vU-uCen.x*0.-0.)*0.+d.x*.5+d.z*.8+(vnoise(vP*7.)-.5)*.10); float g=(1.-smoothstep(.02,.075,s))*smoothstep(1.1,.6,length(d))*uCT.w; c=mix(c,vec3(.16,.015,.010),g); }
 if(uShear>0.){ float s=smoothstep(.46,.50,abs(fract(vP.y*1.1+vnoise(vP*1.4)*1.5)-.5)); c=mix(c,vec3(.85,.10,.04),s*uShear*.75); em+=vec3(.6,.05,.02)*s*uShear*.3; }
 if(vG>0.) c=mix(c,vec3(.60,.20,.12),vG*.55);
 // ---- light
 float sh=shadowAt(vW,n); vec3 L=uKey; float nl=dot(n,L),nv=max(dot(n,v),1e-3); vec3 h=normalize(L+v); float fr=pow(1.-max(dot(h,v),0.),5.),nh=max(dot(n,h),0.);
 vec3 diff=mix(vec3(max(nl,0.)),pow(clamp((nl+vec3(.45,.20,.15))/(1.+vec3(.45,.20,.15)),0.,1.),vec3(1.5)),sss)*mix(sh,1.,.12*sss);
 float ao=k==13?1.:mix(1.,vAO,.9); vec3 amb=mix(uGnd,uSky,n.y*.5+.5)*ao; vec3 col=c*(diff*uKeyC*mix(.45,1.,ao)+amb*(1.+.5*sss));
 float a=rough*rough; float sp=0.; if(fibrous&&!back){ sp=ggx(nh,a*1.3)*.6+ggx(nh,a*.35)*.25*fib; } else sp=ggx(nh,a); col+=uKeyC*sp*(spec+(1.-spec)*fr)*.25/max(nv,.25)*max(nl,0.)*sh;
 float rim=pow(1.-nv,2.6)*(k==13?0.:1.); col+=uRim*rim*max(dot(n,uRimDir)*.6+.4,0.)*.55*mix(.4,1.,ao);
 col+=em*3.; if(uIrr>0.&&k==5){ float w=fract(uTime*.75-vU*1.7); float f=exp(-pow((w-.5)*7.,2.)); col+=vec3(1.,.72,.12)*f*uIrr*1.5*(.6+.4*sin(uTime*23.)); }
 if(uGlow>0.) col+=vec3(.05,.62,.74)*(.015+.62*pow(1.-nv,3.4))*uGlow*(k==14?.25:1.);
 if(k==9){ rough=.12; spec=.06; } if(k==9) al*=.30+.70*pow(1.-nv,1.4); if(k==11||k==12) al*=.55+.45*pow(1.-nv,1.5); if(k==13) al*=smoothstep(.0,.75,nv)*(.7+.5*fbm(vP*1.1+vec3(uTime*.1)));
 if(hole>.5) col=vec3(.085,.007,.005)*(.5+fib);
 o=vec4(toSRGB(col*1.06)*al,al); }`;
const FSD = `in vec3 vW,vN,vP; in float vU,vAO; in vec2 vQ; flat in int vK; in vec3 vC; in float vG; uniform float uFrK;
${NOISE}${FRAC} void main(){ if(uFrK>0.&&uFragSide!=0.&&fsdf(vP)*uFragSide<0.) discard; }`;
const BVS = `layout(location=0) in vec2 aP; out vec2 vP; void main(){ vP=aP; gl_Position=vec4(aP,.9999,1.); }`;
const BFS = `in vec2 vP; out vec4 o; uniform float uTime; ${NOISE} void main(){ float d=length(vP*vec2(.8,.9)-vec2(-.1,.15)); vec3 c=mix(vec3(.105,.135,.155),vec3(.018,.026,.034),smoothstep(0.,1.25,d)); c+=.012*fbm(vec3(vP*1.6,uTime*.03)); o=vec4(c+(h31(vec3(gl_FragCoord.xy,1.))-.5)/255.,1.); }`;

let QUAD = null, RING = null, ICO = null;
function extras() {
  if (QUAD) return; QUAD = mesh([{ loc: 0, size: 2, data: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]) }]);
  const P = [], N = [], I = [], U = 40, W = 12; for (let i = 0; i <= U; i++) for (let j = 0; j <= W; j++) { const a = (i / U) * 6.28318, b = (j / W) * 6.28318, c = [Math.cos(a), 0, Math.sin(a)], q = [Math.cos(b) * c[0], Math.sin(b), Math.cos(b) * c[2]]; P.push(c[0] + 0.24 * q[0], 0.24 * q[1] * 1.6, c[2] + 0.24 * q[2]); N.push(...q); if (i < U && j < W) { const k = i * (W + 1) + j; I.push(k, k + 1, k + W + 1, k + 1, k + W + 2, k + W + 1); } }
  RING = mesh([{ loc: 0, size: 3, data: new Float32Array(P) }, { loc: 1, size: 3, data: new Float32Array(N) }], new Uint16Array(I));
  const p2 = [], i2 = []; for (let j = 0; j <= 24; j++) for (let i = 0; i <= 36; i++) { const a = (i / 36) * 6.28318, b = (j / 24) * 3.14159; p2.push(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)); if (i < 36 && j < 24) { const k = j * 37 + i; i2.push(k, k + 1, k + 37, k + 1, k + 38, k + 37); } } const f = new Float32Array(p2); ICO = mesh([{ loc: 0, size: 3, data: f }, { loc: 1, size: 3, data: f }], new Uint16Array(i2));
}
const XVS = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat3 uB; uniform vec3 uO; uniform mat4 uVP; uniform float uRough; uniform float uTime; out vec3 vW,vN,vL; ${NOISE}
void main(){ vec3 p=aP; p*=1.+uRough*(vnoise(aP*2.6+2.)-.45); vL=p; vW=uB*p+uO; vN=normalize(uB*aN); gl_Position=uVP*vec4(vW,1.); }`;
const XFS = `in vec3 vW,vN,vL; out vec4 o; uniform vec3 uC; uniform float uA; uniform vec3 uView,uKey,uKeyC,uSky,uGnd; ${NOISE}${TONEMAP}
void main(){ vec3 n=normalize(vN); if(dot(n,uView)<0.) n=-n; vec3 h=normalize(uKey+uView); float s=pow(max(dot(n,h),0.),70.); vec3 c=uC*(.75+.5*fbm(vL*2.2)); c=c*(max(dot(n,uKey)*.7+.3,0.)*uKeyC+mix(uGnd,uSky,n.y*.5+.5))+s*.5; o=vec4(toSRGB(c)*uA,uA); }`;

/* ---------------------------------------------------------------- frame */
function camera(sc, S, t, dur, rm) {
  const W = sc.W, yaw = rm ? 0 : 0.17 * Math.sin((t / Math.max(dur, 4)) * Math.PI * 1.25 - 0.62), c = Math.cos(yaw), s = Math.sin(yaw);
  const right = V.add(V.mul(W.right, c), V.mul(W.toward, -s)), toward = V.add(V.mul(W.toward, c), V.mul(W.right, s)), up = W.up;
  const px = (800 / sc.H.width) * S.sp.cam.z; const ctr = S.sp.cam.p; const k = 1 - 1 / S.sp.cam.z; const cen = V.mul(ctr, S.sp.cam.z > 1 ? Math.min(1, 1.6 * k) : 1);
  const proj2 = (p) => { const d = V.sub(p, cen); return [400 + V.dot(d, right) * px + S.sp.shake * 40, 225 - V.dot(d, up) * px]; };
  return { right, up, toward, px, cen, proj2 };
}
function draw(sc, S, cam, t, w, h) {
  const { gl } = getGL(); extras();
  const sx = cam.px / 400, sy = cam.px / 225, near = -60, far = 60, B = { right: cam.right, up: cam.up, toward: cam.toward };
  const vp = orthoMatrix(B, sx, sy, -V.dot(cam.cen, cam.right) * sx + S.sp.shake * 0.1, -V.dot(cam.cen, cam.up) * sy, near + V.dot(cam.cen, cam.toward), far + V.dot(cam.cen, cam.toward));
  const key = V.norm(V.add(V.add(V.mul(cam.toward, 0.72), V.mul(cam.right, -0.52)), V.mul(cam.up, 0.62))), rimDir = V.norm(V.add(V.mul(cam.toward, -0.7), V.add(V.mul(cam.right, 0.7), V.mul(cam.up, 0.35))));
  const R = sc.H.width * 0.62, lightM = lightMatrix(key, [0, 0, 0], R), E = { uView: cam.toward, uKey: key, uKeyC: [1.68, 1.57, 1.42], uSky: [0.29, 0.33, 0.38], uGnd: [0.25, 0.20, 0.18], uRim: [0.95, 1.2, 1.45], uRimDir: rimDir, uShadow: 0, uLightM: lightM, uShadowOn: 1, uTime: t, uUp: sc.W.up };
  const W1 = S.win, WP = new Float32Array(36); if (W1) for (let i = 0; i < 9; i++) WP.set([...W1.q.at(lerp(W1.u[0], W1.u[1], i / 8)), 0], i * 4);
  E.uWin = WP; E.uWinR = W1 ? W1.k * (W1.r || Math.max(W1.q.w * 1.5 + 0.35, W1.q.L / 13)) : 0;
  const all = Object.values(S.st).filter((s) => s.op > 0.012);
  const set = (P, s, side, depth) => {
    const q = s.q, c = s.cut, f = s.frac;
    const nar = clamp(1 - (q.w - 2.5) / 2);   // sheets and cages must not shrink towards their middle
    const gap = c ? (c.g > 2.5 ? clamp(0.12 * q.L, 0.35, 2.2) * (c.av !== undefined ? 1.2 : 1) : 0) : 0;
    P.set({ uT0: mat(s.T0), uT1: mat(s.T1), uTF: mat(f?.T || ID), uSc: sc.H.scale, uCL: q.CL, uLen: q.L, uR: q.w, uCut: c ? [c.k, c.s, c.g, gap] : [0, 0, 0, 0], uCutP: c?.P || [0, 0, 0, 0], uShape: [s.str * nar, s.con * nar, (s.atr - s.thick * 0.9) * nar, s.swell + (s.press || 0) * 0.5], uPinch: [s.pinch, s.ps, 0, 0], uBul: s.bul ? [s.bul.k, s.bul.s, 0] : [0, 0, 0], uHer: s.her ? [...s.her.d, s.her.k] : [0, 0, 0, 0], uSq: s.squash || 0, uUp: sc.W.up && q.t === "disc" ? [0, 1, 0] : [0, 1, 0], uCen: q.c, uFragSide: side, uSpasm: s.spasm, uScat: s.scat ? [...s.scat.to, s.scat.k] : [0, 0, 0, 0],
      uWinOn: S.win && S.win.q !== q ? (P.glass ? 2 : 1) : 0, uFrK: f ? f.k : 0, uF0: f ? [...f.p, f.m] : [0, 0, 0, 0], uFn: f ? f.n : [0, 1, 0], uFax: f ? f.ax : s.crack && sc.H.id === "hip-anterior" && q.id === "femur" ? NECK : s.crack ? V.norm(V.sub(q.at(proj(q, s.crack.p) + 0.05), q.at(proj(q, s.crack.p) - 0.05))) : [0, 1, 0], uFs: f ? f.side : [1, 0, 0], uFr: f ? f.r : 1 });
    if (depth) return;
    const sp = new Float32Array(24), sc2 = new Float32Array(24); const ls = s.spots.slice(-6); ls.forEach((x, i) => { sp.set([...x.p, x.r], i * 4); sc2.set([...x.c, x.a], i * 4); });
    P.set({ uSpot: sp, uSpotC: sc2, uNS: ls.length, uGlow: s.glow * (0.75 + 0.25 * Math.sin(t * 2.4)) + s.pulse * (0.45 + 0.45 * Math.sin(t * 4)), uInfl: s.infl, uDeg: s.deg, uIrr: s.irr, uOcc: s.occ, uShear: s.shear, uPress: s.press, uCrack: s.crack ? [...s.crack.p, s.crack.k] : [0, 0, 0, 0], uLes: s.lesion ? [...s.lesion.p, s.lesion.k] : [0, 0, 0, 0], uLesD: s.lesion ? { partial: 0, full: 1, osteochondral: 2 }[s.lesion.d] ?? 0 : 0, uCT: s.ctear ? [...s.ctear.p, s.ctear.k] : [0, 0, 0, 0], uCTp: s.ctear && s.ctear.pat === "radial" ? 1 : 0, uFluid: s.fluid ? s.fluid.c : [0, 0, 0], uFluidK: s.fluid ? s.fluid.k : 0, uStr: s.str, uOp: s.op });
  };
  const elems = (q) => gl.drawElements(gl.TRIANGLES, q.n, sc.m.itype, q.s * sc.m.isize);
  const pass = (P, s, depth) => { if (s.frac?.T) { for (const side of [1, -1]) { set(P, s, side, depth); elems(s.q); } } else { set(P, s, 0, depth); elems(s.q); } };
  shadowPass(() => { const P = program("cu-depth", VS, FSD).use(); P.set({ uVP: lightM, uTime: t }); gl.bindVertexArray(sc.m.vao); for (const s of all) if (s.op > 0.85 && s.q.t !== "space") pass(P, s, true); });
  beginFrame(w, h); bindShadow(0);
  const bg = program("cu-bg", BVS, BFS).use(); bg.set({ uTime: t }); gl.depthMask(false); gl.bindVertexArray(QUAD.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true);
  const P = program("cu", VS, FS).use(); P.set({ uVP: vp, ...E }); gl.bindVertexArray(sc.m.vao);
  const soft = (s) => s.op < 0.985 || ["membrane"].includes(s.q.t) || s.q.t === "space" || (s.q.t === "bursa") || (s.q.t === "capsule");
  for (const s of all) if (!soft(s)) pass(P, s, false);
  // extras: nucleus of a herniating disc, entrapment rings
  const drawX = (m, B3, O, C, A, rough) => { const X = program("cu-x", XVS, XFS).use(); X.set({ uVP: vp, ...E, uB: new Float32Array(B3), uO: O, uC: C, uA: A, uRough: rough }); gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.count, m.itype, 0); };
  for (const s of all) if (s.her && s.her.f > 0) {   // annular fissure track, then nuclear material tracking out along it
    const q = s.q, k = s.her.k, d = s.her.d, ax = sc.H.id === "lumbar-axial", lift = ax ? V.mul(sc.W.toward, 0.42) : [0, 0, 0], rim = ax ? (Math.abs(d[0]) < 0.3 ? sc.A.central : d[0] > 0 ? sc.A.posterolateralLeft : sc.A.posterolateralRight) : V.add(q.c, V.mul(d, q.w));
    const e = V.norm(V.sub(rim, q.c)), l = V.len(V.sub(rim, q.c)), sd = V.norm(V.cross(sc.W.toward, e)), nm = V.cross(e, sd), f = Math.max(s.her.f, k), C0 = [0.80, 0.42, 0.26];
    const tl = l * 0.42 * f; drawX(ICO, [...V.mul(e, tl), ...V.mul(nm, 0.16), ...V.mul(sd, 0.10 + 0.22 * k)], ap(s.T0, V.add(V.add(q.c, lift), V.mul(e, l * 0.62))), k > 0.05 ? C0 : [0.34, 0.10, 0.07], 1, 0.25);
    if (k > 0.05) { const a = q.w * (0.10 + 0.17 * k), o = V.add(V.add(rim, lift), V.mul(e, (k - 0.55) * (ax ? 0.75 : q.w * 0.35))); drawX(ICO, [...V.mul(e, a * 1.25), ...V.mul(nm, a * 0.9), ...V.mul(sd, a * 1.35)], ap(s.T0, o), C0, 1, 0.42); }
  }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const x of S.sp.extra) if (x.k === "ring") { const y = x.ax, u = V.norm(V.cross(Math.abs(y[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], y)), z = V.cross(u, y), r = x.r * lerp(1.5, 0.78, x.a); drawX(RING, [...V.mul(u, r), ...V.mul(y, r), ...V.mul(z, r)], x.p, [0.70, 0.58, 0.44], x.a, 0.15); }
  // translucent tissue: depth pre-pass per structure so inner faces do not show through, back → front
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); P.use(); gl.bindVertexArray(sc.m.vao);
  if (S.win) { P.glass = true; gl.depthMask(false); for (const s of all) if (!soft(s) && s.q !== S.win.q && ["bone", "cartilage"].includes(s.q.t)) pass(P, s, false); P.glass = false; gl.depthMask(true); }   // the cut-away part stays as a faint glass outline
  const zf = (s) => (s.q.zf ??= Math.max(...s.q.smp.map(([p]) => V.dot(p, sc.W.toward)))), order = all.filter((x) => soft(x) && !(x.q.t === "space" && !(x.q.g > 0))), firm = (s) => s.op > 0.55;
  // nearly solid tissue first (own depth pre-pass), then faint tissue back → front without writing depth, so a ghost never blanks what lies behind it
  for (const s of order.filter(firm).sort((a, b) => zf(a) - zf(b))) { gl.colorMask(false, false, false, false); pass(P, s, false); gl.colorMask(true, true, true, true); gl.depthMask(false); gl.depthFunc(gl.EQUAL); pass(P, s, false); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); }
  gl.enable(gl.CULL_FACE); gl.depthMask(false); for (const s of order.filter((s) => !firm(s)).sort((a, b) => zf(a) - zf(b))) pass(P, s, false); gl.depthMask(true); gl.disable(gl.CULL_FACE);
  gl.enable(gl.CULL_FACE); gl.depthMask(false); for (const s of all) if (s.q.t === "space" && !(s.q.g > 0)) pass(P, s, false);
  gl.disable(gl.CULL_FACE); gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null);
  return true;
}

/* -------------------------------------------------------------- overlay */
const { el, C, mix } = F;
const tw = (s, fs) => { let w = 0; for (const c of s) w += /[iljtfrI.,:;'|()\- ]/.test(c) ? 0.34 : /[mwMW]/.test(c) ? 0.88 : /[A-Z]/.test(c) ? 0.70 : 0.585; return w * fs; };
function occupancy(sc, S, cam) {
  const g = new Uint8Array(80 * 45); for (const id in S.st) { const s = S.st[id]; if (s.op < 0.3) continue; const w = s.q.t === "bone" ? 1 : 2; for (const [p] of s.q.smp) { const q = cam.proj2(p), i = (q[0] / 10) | 0, j = (q[1] / 10) | 0; if (i >= 0 && j >= 0 && i < 80 && j < 45) g[j * 80 + i] = Math.max(g[j * 80 + i], w); } } return (x, y) => { const i = (x / 10) | 0, j = (y / 10) | 0; return i < 0 || j < 0 || i > 79 || j > 44 ? 0 : g[j * 80 + i]; };
}
function overlay(root, sc, P, S, cam, t, rm) {
  root.replaceChildren(); const fixed = [], pos = cam.proj2; const inView = (p) => p[0] > -20 && p[0] < 820 && p[1] > -20 && p[1] < 470;
  const tr = (q, p) => { const s = q && S.st[q.id]; return s ? ap(s.T1 === s.T0 ? s.T0 : { R: s.T0.R, t: V.lerp(s.T0.t, s.T1.t, 0.5) }, p) : p; };
  for (const { a, age, p } of S.sp.arrows) {
    if (!a.pt) continue; const hold = a.hold ?? 4, op = p * (age > hold ? 1 - clamp((age - hold) / 0.6) : 1); if (op < 0.02) continue;
    const d3 = dir3(sc, a.dir ?? "down"), x = V.dot(d3, cam.right), y = -V.dot(d3, cam.up), l = Math.hypot(x, y), at = pos(a.pt), k = { s: 0.7, m: 1, l: 1.35 }[a.size] || 1; let lx, ly, anc = "middle";
    if (l < 0.42) { F.oopMarker(root, at[0], at[1], 11 * k, V.dot(d3, cam.toward) > 0, op); lx = at[0] + 18; ly = at[1] + 5; anc = "start"; }
    else { const u = [x / l, y / l], wob = rm ? 0 : 3 * Math.sin(t * 4), tip = [at[0] - u[0] * (8 - wob), at[1] - u[1] * (8 - wob)], tl = [tip[0] - u[0] * 66 * k, tip[1] - u[1] * 66 * k], d = F.arrowD(tl, tip, 11 * k); el("path", { d, fill: "#000", opacity: 0.45 * op, transform: "translate(1.5 2.5)" }, root); el("path", { d, fill: C("fx-force"), stroke: mix("fx-force", "stage-bg", 60), "stroke-width": 0.8, opacity: op, "stroke-linejoin": "round" }, root); anc = Math.abs(u[0]) < 0.4 ? "middle" : u[0] > 0 ? "end" : "start"; lx = tl[0] - u[0] * 8; ly = tl[1] + (Math.abs(u[1]) > 0.7 ? (u[1] > 0 ? -5 : 15) : 5); }
    if (a.label) { const lines = F.wrapLabel(a.label, 24), w = Math.max(...lines.map((s) => tw(s, 13.5))), h = lines.length * 16; const bx = clamp(anc === "end" ? lx - w : anc === "middle" ? lx - w / 2 : lx, 6, 794 - w), by = clamp(anc === "middle" && ly < at[1] ? ly - h : ly - 13, 44, 380 - h); let yy = by; for (let n = 0; n < 6; n++) { const o = fixed.find((f) => bx < f.box.x + f.box.w + 6 && bx + w + 6 > f.box.x && yy < f.box.y + f.box.h + 4 && yy + h + 4 > f.box.y); if (!o) break; yy = o.box.y + o.box.h + 6 + h < 380 ? o.box.y + o.box.h + 6 : o.box.y - h - 6; }
      fixed.push({ box: { x: bx, y: yy, w, h }, lines, fs: 13.5, op, col: "fx-force" }); }
  }
  for (const { a, age } of S.sp.impacts) { const u = age / 1; if (u >= 1 || !a.pt) continue; const p = pos(a.pt); F.cloud(root, p[0], p[1], 46 * (1 - u * 0.4), 46 * (1 - u * 0.4), "stage-ink", 0.7 * (1 - u) * (1 - u)); el("circle", { cx: p[0], cy: p[1], r: 10 + 70 * F.easeOut(u), fill: "none", stroke: C("fx-force"), "stroke-width": 3 * (1 - u) + 0.4, "stroke-opacity": 1 - u }, root); }
  for (const { a, age } of S.sp.pains) { if (!a.pt) continue; const fade = a.hold ? 1 - clamp((age - a.hold) / 0.5) : 1, p = pos(a.pt), g = F.easeOut(age / 0.5) * fade, k = rm ? 1 : 1 + 0.14 * Math.sin(t * 6); if (g < 0.02) continue; F.cloud(root, p[0], p[1], 40 * k * g, 40 * k * g, "fx-pain", 0.75 * g); el("circle", { cx: p[0], cy: p[1], r: 5 * k, fill: C("fx-pain"), opacity: 0.95 * g }, root); }
  const items = []; for (const L of P.labels) { if (L.t0 > t || !L.p) continue; const op = clamp((t - L.t0) / 0.35) * (t >= L.t1 ? 1 - clamp((t - L.t1) / 0.4) : 1); if (op < 0.02) continue; const p = pos(tr(L.q, L.p)); if (!inView(p)) continue; items.push({ pt: [clamp(p[0], 8, 792), clamp(p[1], 8, 380)], lines: F.wrapLabel(L.text, 26), fs: 14.5, op, target: L.key, key: L.key + L.t0 }); }
  if (!items.length && !fixed.length) return;
  const occ = occupancy(sc, S, cam); const vb = [0, 40, 800, 345];
  const key = items.map((i) => i.key).join("|") + "#" + fixed.length + "@" + S.sp.cam.z.toFixed(2); let box = root.__k === key ? root.__b : null;
  if (!box) { box = F.placeLabels([...fixed.map((f) => ({ fixed: f.box, lines: f.lines, fs: f.fs, pt: [f.box.x, f.box.y] })), ...items], vb, occ, 1).slice(fixed.length); root.__k = key; root.__b = box; }
  const text = (b, lines, fs, op, col) => { const w = Math.max(...lines.map((s) => tw(s, fs))) + 12, hh = lines.length * fs * 1.18 + 7; el("rect", { x: b.x - 3, y: b.y - 3, width: w, height: hh, rx: 5, fill: "#070d11", "fill-opacity": 0.62 * op }, root); const g = el("text", { x: b.x + 3, y: b.y + fs * 0.95, fill: C(col), "font-size": fs, "font-weight": 600, opacity: op, style: `font-family:${F.FONT}` }, root); lines.forEach((l, i) => { el("tspan", { x: b.x + 3, dy: i ? fs * 1.18 : 0 }, g).textContent = l; }); };
  items.forEach((it, i) => { const b = box[i]; if (!b) return; const g = el("g", { opacity: it.op }, root); el("path", { d: `M${b.lx},${b.ly}L${it.pt[0]},${it.pt[1]}`, stroke: "#fff", "stroke-width": 1.3, "stroke-opacity": 0.85, fill: "none" }, g); el("circle", { cx: it.pt[0], cy: it.pt[1], r: 3.4, fill: "#fff", stroke: "#0b1217", "stroke-width": 1.2 }, g); });
  for (const f of fixed) text(f.box, f.lines, f.fs, f.op, f.col); items.forEach((it, i) => box[i] && text(box[i], it.lines, it.fs, it.op, "stage-ink"));
}
export function renderCloseup3D(g, phase, t, ctx, sc) {
  const warn = (m) => ctx.warn?.(`[anim] closeup: ${m}`), rm = !!ctx.reducedMotion, P = plan(sc, phase, warn), S = stateAt(sc, P, t, rm), cam = camera(sc, S, t, phase.duration || 9, rm);
  let root = g.__ov; if (!root || root.parentNode !== g) { g.replaceChildren(); root = g.__ov = el("g", { class: "closeup3d" }, g); }
  F.ensureDefs(ctx.defs || g); overlay(root, sc, P, S, cam, t, rm);
  return { viewBox: [0, 0, 800, 450], anchors: {}, ready: true, paint3d: (w, h) => draw(sc, S, cam, t, w, h) };
}
