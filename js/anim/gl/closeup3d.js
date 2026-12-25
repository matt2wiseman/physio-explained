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

/* ================================================================ medical
 * Organs, brain, airways, valves, skin, implants and the vessel/nerve disease actions (ANIMATION_DSL §1.3).
 * Scenes and phases that use none of these run the original shaders unchanged; the rest compile the same source with `#define MED`.
 * Plan time: finds the lumen centre line through the mesh at `at` (works on branching trees). Frame time: turns actions into
 * uniforms (wall displacement, patches, tissue-wide motion) and instanced contents (plaque, clot, cells, stent, mucus, jets). */
const MEDT = new Set(["organ", "airway", "valve", "skin", "implant"]);
const CONT = new Set(["beat", "breathe", "fibrillate", "fire", "flow", "recover", "resect", "insert", "loosen"]);
const MEDDO = { vessel: ["narrow", "clot", "embolise", "dilate", "rupture", "dissect", "spasm", "stent", "flow"], nerve: ["demyelinate", "degenerate", "fire"], space: ["air"], brain: ["infarct", "bleed", "atrophy", "lesion", "oedema", "wave", "activate"] };
const MEDALL = new Set(["narrow", "clot", "embolise", "dilate", "rupture", "dissect", "stent", "flow", "demyelinate", "fire", "air", "infarct", "wave", "activate", "oedema", "consolidate", "collapse", "fibrose", "cavitate", "split", "defect", "beat", "breathe", "hypertrophy", "fibrillate", "resect", "recover", "constrict", "plug", "clear", "widen", "aspirate", "stenose", "leak", "vegetate", "replace", "burn", "ulcerate", "incise", "graft", "heal", "insert", "loosen"]);
const GENERIC = new Set(["highlight", "unhighlight", "pulse", "label", "fade", "show", "hide", "swell", "inflame", "move", "rotate", "reset", "arrow", "impact", "camera", "pain"]);
/** Does the medical code draw this action? (everything new, plus old action names on the new structure types) */
const isMed = (d, t) => !GENERIC.has(d) && (!!MEDDO[t]?.includes(d) || MEDT.has(t) || MEDALL.has(d));
const MDUR = { narrow: 1.4, clot: 1.4, embolise: 1.8, dilate: 1.4, rupture: 1.6, dissect: 1.6, stent: 1.4, flow: 0.4, demyelinate: 1.2, fire: 0.3, air: 1.4, infarct: 1.8, wave: 3, activate: 0.8, oedema: 1.4, consolidate: 1.6, collapse: 1.6, fibrose: 1.6, cavitate: 1.8, split: 1.6, defect: 1.4, beat: 0.4, breathe: 0.4, hypertrophy: 1.6, fibrillate: 0.4, resect: 1.4, recover: 2, constrict: 1.2, plug: 1.1, clear: 1.8, widen: 1, aspirate: 1.8, stenose: 1.4, leak: 0.5, vegetate: 1.3, replace: 1.2, burn: 1.2, ulcerate: 1.6, incise: 1.2, graft: 1, heal: 2, insert: 1.4, loosen: 0.6 };
const TINT = { liver: [0.27, 0.050, 0.030], rightKidney: [0.33, 0.075, 0.050], leftKidney: [0.33, 0.075, 0.050], spleen: [0.24, 0.045, 0.075], pancreas: [0.70, 0.46, 0.26], stomach: [0.62, 0.34, 0.27], largeBowel: [0.60, 0.36, 0.27], smallBowel: [0.66, 0.33, 0.26], bladder: [0.62, 0.42, 0.34], eye: [0.80, 0.80, 0.78], breast: [0.76, 0.52, 0.26], inguinalNodes: [0.52, 0.30, 0.24], axillaryNodes: [0.52, 0.30, 0.24], parotid: [0.68, 0.46, 0.30], hairFollicles: [0.20, 0.10, 0.06], lymphatics: [0.36, 0.52, 0.30], lymphVessels: [0.36, 0.52, 0.30] };

/* ---- lumen tracing: mesh graph, centre line through a point, downstream part of a tree */
function graphOf(sc, qs) {
  const key = qs.map((q) => q.id).join("+"); sc.graphs ??= new Map(); if (sc.graphs.has(key)) return sc.graphs.get(key);
  const { dv, I, st, scale } = sc.raw, pos = [], u = [], own = [], src = [], map = new Map(), nb = [];
  qs.forEach((q, qi) => {
    const loc = new Map(), wid = (vi) => { let w = loc.get(vi); if (w !== undefined) return w; const o = vi * st, a = dv.getInt16(o, true), b = dv.getInt16(o + 2, true), c = dv.getInt16(o + 4, true), k = `${qi},${a},${b},${c}`; w = map.get(k); if (w === undefined) { w = pos.length; map.set(k, w); pos.push([a * scale, b * scale, c * scale]); u.push(dv.getUint16(o + 6, true) / 65535); own.push(qi); src.push([]); nb.push([]); } src[w].push(vi); loc.set(vi, w); return w; };
    for (let i = q.s; i < q.s + q.n; i += 3) { const a = wid(I[i]), b = wid(I[i + 1]), c = wid(I[i + 2]); for (const [x, y] of [[a, b], [b, c], [c, a]]) if (x !== y) { nb[x].push(y); nb[y].push(x); } }
  });
  // connected parts, and a grid so that a path can hop the small gaps between separately modelled segments
  const comp = new Int32Array(pos.length).fill(-1); let nc = 0; for (let i = 0; i < pos.length; i++) if (comp[i] < 0) { const q = [i]; comp[i] = nc; while (q.length) for (const y of nb[q.pop()]) if (comp[y] < 0) { comp[y] = nc; q.push(y); } nc++; }
  const cell = 0.45, grid = new Map(), gk = (p, d = [0, 0, 0]) => `${Math.floor(p[0] / cell) + d[0]},${Math.floor(p[1] / cell) + d[1]},${Math.floor(p[2] / cell) + d[2]}`; if (nc > 1) pos.forEach((p, i) => { const k = gk(p); (grid.get(k) || grid.set(k, []).get(k)).push(i); });
  const hops = (i) => { const o = []; if (nc < 2) return o; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) for (const j of grid.get(gk(pos[i], [x, y, z])) || []) if (comp[j] !== comp[i]) o.push([j, V.len(V.sub(pos[j], pos[i])) * 8 + 0.6]); return o; };
  let el = 0, n = 0; for (let i = 0; i < pos.length; i += 7) if (nb[i].length) { el += V.len(V.sub(pos[i], pos[nb[i][0]])); n++; }
  const G = { qs, pos, u, own, src, nb, hops, el: el / Math.max(1, n) }; sc.graphs.set(key, G); return G;
}
const nearV = (G, p, f) => { let b = 0, d = 1e9; for (let i = 0; i < G.pos.length; i++) { if (f && !f(i)) continue; const l = V.len(V.sub(G.pos[i], p)); if (l < d) { d = l; b = i; } } return b; };
function shortest(G, a, goal, ok, hop) {
  const D = new Map([[a, 0]]), prev = new Map(), H = [[0, a]], done = new Set();
  const push = (x) => { let i = H.length; H.push(x); while (i) { const j = (i - 1) >> 1; if (H[j][0] <= H[i][0]) break; [H[j], H[i]] = [H[i], H[j]]; i = j; } };
  const pop = () => { const r = H[0], x = H.pop(); if (H.length) { H[0] = x; let i = 0; for (;;) { let m = i; for (const j of [2 * i + 1, 2 * i + 2]) if (j < H.length && H[j][0] < H[m][0]) m = j; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m; } } return r; };
  while (H.length) { const [d, v] = pop(); if (done.has(v)) continue; done.add(v); if (v === goal) break; const go = (y, w) => { if (done.has(y) || (ok && !ok(y))) return; const e = d + w; if (e < (D.get(y) ?? 1e9)) { D.set(y, e); prev.set(y, v); push([e, y]); } }; for (const y of G.nb[v]) go(y, V.len(V.sub(G.pos[y], G.pos[v]))); if (hop) for (const [y, w] of G.hops(v)) go(y, w); }
  const back = (g) => { const o = [g]; let x = g; while (x !== a) { x = prev.get(x); if (x === undefined) return null; o.push(x); } return o.reverse(); };
  return { D, back };
}
/** Surface path → centres and radii of the lumen it runs along. */
function lumen(G, vs) {
  const P = vs.map((v) => G.pos[v]), cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + V.len(V.sub(P[i], P[i - 1])));
  const L = cum[cum.length - 1], n = clamp(Math.round(L / Math.max(G.el * 1.2, 0.12)), 2, 44) | 0, sm = P.map((_, i) => { let s = [0, 0, 0], k = 0; for (let j = Math.max(0, i - 4); j <= Math.min(P.length - 1, i + 4); j++) { s = V.add(s, P[j]); k++; } return V.mul(s, 1 / k); }), C = [], R = []; let j = 0;
  for (let i = 0; i <= n; i++) {
    const x = (L * i) / n; while (j < cum.length - 1 && cum[j] < x) j++; const v = vs[j], tan = V.norm(V.sub(sm[Math.min(sm.length - 1, j + 5)], sm[Math.max(0, j - 5)])), dl = G.el * 0.75 + 0.02, seen = new Set([v]), q = [v]; let s = [0, 0, 0], k = 0; const ring = [];
    while (q.length && ring.length < 400) { const y = q.pop(); ring.push(y); s = V.add(s, G.pos[y]); k++; for (const z of G.nb[y]) if (!seen.has(z)) { seen.add(z); const d = V.sub(G.pos[z], G.pos[v]); if (Math.abs(V.dot(d, tan)) < dl && V.dot(d, d) < 30) q.push(z); } }
    const c = V.mul(s, 1 / k); let r = 0; for (const y of ring) { const d = V.sub(G.pos[y], c), z = V.dot(d, tan); r += Math.sqrt(Math.max(0, V.dot(d, d) - z * z)); } C.push(c); R.push(r / k);
  }
  for (let w = 0; w < 2; w++) for (let i = 1; i < n; i++) { C[i] = V.add(V.mul(C[i], 0.5), V.mul(V.add(C[i - 1], C[i + 1]), 0.25)); R[i] = R[i] * 0.5 + (R[i - 1] + R[i + 1]) * 0.25; }
  return curve(C, R);
}
function curve(C, R) {
  const cum = [0]; for (let i = 1; i < C.length; i++) cum.push(cum[i - 1] + V.len(V.sub(C[i], C[i - 1]))); const len = cum[cum.length - 1] || 1e-3;
  const at = (s) => { s = clamp(s, 0, len); let i = 0; while (i < cum.length - 2 && cum[i + 1] < s) i++; const f = clamp((s - cum[i]) / Math.max(1e-6, cum[i + 1] - cum[i])); return { p: V.lerp(C[i], C[i + 1], f), ax: V.norm(V.sub(C[Math.min(C.length - 1, i + 2)], C[Math.max(0, i - 1)])), R: Math.max(0.02, lerp(R[i], R[i + 1], f)) }; };
  return { C, R, cum, len, at };
}
const isVein = (q) => q.k0 === 7 || /vein|cava|saphen/i.test(q.id), isLymph = (q) => /lymph/i.test(q.id);
const klass = (sc, q) => Object.values(sc.S).filter((o) => o.t === q.t && (q.t !== "vessel" || (isVein(o) === isVein(q) && isLymph(o) === isLymph(q))));
/** The branch through p: centre line from the structure's start to the farthest point downstream; s0 = position of p; down = vertices beyond p. */
function course(sc, q, p) {
  sc.courses ??= new Map(); const key = q.id + p.map((x) => x.toFixed(2)); if (sc.courses.has(key)) return sc.courses.get(key);
  const G = graphOf(sc, [q]), v0 = nearV(G, p), u0 = G.u[v0], e = Math.max(0.004, (G.el * 1.2) / q.L), half = (sg) => { const { D, back } = shortest(G, v0, -1, (y) => (G.u[y] - u0) * sg >= -e); let b = v0, bu = -1; for (const [y] of D) { const x = (G.u[y] - u0) * sg; if (x > bu) { bu = x; b = y; } } return { D, path: back(b) || [v0] }; };
  const dn = half(1), up = half(-1), C = lumen(G, [...up.path.slice().reverse(), ...dn.path.slice(1)]); let s0 = 0, bd = 1e9; C.C.forEach((c, i) => { const l = V.len(V.sub(c, G.pos[v0])); if (l < bd) { bd = l; s0 = C.cum[i]; } });
  const down = []; for (const y of dn.D.keys()) down.push(y); C.s0 = s0; C.down = { G, vs: down, p: C.at(s0).p, R: C.at(s0).R }; sc.courses.set(key, C); return C;
}
function route(sc, q, from, to) {
  const G = graphOf(sc, klass(sc, q)), a = nearV(G, from, (i) => G.qs[G.own[i]] === q), b = nearV(G, to), vs = shortest(G, a, b, null, true).back(b); if (!vs || vs.length < 3) return Object.assign(curve([from, to], [q.w, q.w]), { ids: [q.id], end: q });
  const C = lumen(G, vs); C.ids = [...new Set(vs.map((v) => G.qs[G.own[v]].id))]; C.end = G.qs[G.own[b]]; return C;
}
/** Up to n well-separated branches, start → tip (for moving blood cells). */
function branches(sc, q, n) {
  if (q.br) return q.br; const G = graphOf(sc, [q]), v0 = G.u.indexOf(Math.min(...G.u)), { D, back } = shortest(G, v0, -1, null, true), tips = [], ord = [...D.keys()].sort((a, b) => D.get(b) - D.get(a));
  for (const v of ord) { if (tips.length >= n) break; if (D.get(v) < 0.3 * D.get(ord[0])) break; if (tips.every((x) => V.len(V.sub(G.pos[x], G.pos[v])) > Math.max(1.2, q.L * 0.12)) && !G.nb[v].some((y) => (D.get(y) ?? 0) > D.get(v))) tips.push(v); }
  return (q.br = tips.map((v) => lumen(G, back(v))));
}
/** Local wall-to-centre distance per vertex: half the distance to the nearest surface facing the other way. */
function wallR(sc, q) {
  if (q.wr) return; q.wr = true; const { dv, I, st, scale } = sc.raw; sc.R ??= new Float32Array(sc.H.nv); const ids = Uint32Array.from(new Set(I.subarray(q.s, q.s + q.n))), n = ids.length, D = new Float32Array(n * 6), lim = q.t === "nerve" ? 0.8 : 3.2;
  for (let i = 0; i < n; i++) { const o = ids[i] * st; for (let k = 0; k < 3; k++) { D[i * 6 + k] = dv.getInt16(o + k * 2, true) * scale; D[i * 6 + 3 + k] = dv.getInt8(o + 8 + k) / 127; } }
  const ord = Uint32Array.from({ length: n }, (_, i) => i).sort((i, j) => D[i * 6 + 1] - D[j * 6 + 1]);
  for (let o = 0; o < n; o++) { const a = ord[o] * 6, x = D[a], y = D[a + 1], z = D[a + 2], nx = D[a + 3], ny = D[a + 4], nz = D[a + 5]; let b = lim * lim; for (const g of [1, -1]) for (let k = o + g; k >= 0 && k < n; k += g) { const c = ord[k] * 6, dy = D[c + 1] - y; if (dy * dy >= b) break; const dx = D[c] - x, dz = D[c + 2] - z, l = dx * dx + dy * dy + dz * dz; if (l >= b || nx * D[c + 3] + ny * D[c + 4] + nz * D[c + 5] > -0.5) continue; const h = -(dx * nx + dy * ny + dz * nz); if (h > 0 && h * h > 0.36 * l) b = l; } sc.R[ids[ord[o]]] = b >= lim * lim * 0.99 ? 0 : Math.sqrt(b) / 2; }
  sc.Rdirty = true;
}
/** Spiral flap of a dissection, stored per vertex: channel a = inside the false lumen, channel b = distance along the vessel. */
function dissectMask(sc, a, P, q, p) {
  const G = graphOf(sc, [q]), v0 = nearV(G, p), { D, back } = shortest(G, v0, -1, null, true); let far = v0, d = -1; for (const [y, l] of D) if (l > d) { d = l; far = y; }
  const C = lumen(G, back(far)), n = C.C.length, T = C.C.map((_, i) => V.norm(V.sub(C.C[Math.min(n - 1, i + 1)], C.C[Math.max(0, i - 1)]))), X = []; let x = sc.W.toward; for (let i = 0; i < n; i++) { x = V.norm(V.sub(x, V.mul(T[i], V.dot(x, T[i])))); X.push(x); }
  const ca = (P.ch[q.id] = (P.ch[q.id] ?? -1) + 1) % 4, cb = (P.ch[q.id] += 1) % 4; P.mask ??= new Uint8Array(sc.H.nv * 4); a.dch = [ca, cb]; a.dl = C.len; const tw = Math.min(0.5, 2.6 / C.len);
  G.pos.forEach((y, k) => { let b = 0, l = 1e9; for (let i = 0; i < n; i++) { const e = V.sub(y, C.C[i]), m = V.dot(e, e); if (m < l) { l = m; b = i; } } const e = V.sub(y, C.C[b]), z = V.dot(e, T[b]), s = C.cum[b] + z, an = Math.atan2(V.dot(e, V.cross(T[b], X[b])), V.dot(e, X[b])) - s * tw, w = z < -0.4 * C.R[b] && b === 0 ? 0 : 0.5 + 1.3 * (Math.cos(an) - 0.25); for (const v of G.src[k]) { P.mask[v * 4 + ca] = Math.round(255 * clamp(w)); P.mask[v * 4 + cb] = Math.round(255 * clamp(s / C.len)); } });
}
function maskDown(sc, a, P, q, D, k = 0) {
  const ch = (P.ch[q.id] = (P.ch[q.id] ?? -1) + 1) % 4; P.mask ??= new Uint8Array(sc.H.nv * 4);
  // the pulmonary tree branches both ways from its trunk: beyond the clot = where the way from the trunk leads through it
  if (/pulmonaryArt/.test(q.id) && sc.A.saddle) { const G = D.G, v0 = nearV(G, D.p), r = shortest(G, nearV(G, sc.A.saddle), -1, null, true).D, f = shortest(G, v0, -1, null, true).D, b0 = r.get(v0), sd = V.dot(V.sub(D.p, sc.A.saddle), sc.W.right), sx = Math.abs(sd), sg = Math.sign(sd); if (b0 > 0) D = { ...D, vs: [...f.keys()].filter((y) => f.get(y) < r.get(y) - b0 * 0.5 || (sx > 2.5 && V.dot(V.sub(G.pos[y], D.p), sc.W.right) * sg > D.R)) }; }
  for (const y of D.vs) { const w = clamp((V.len(V.sub(D.G.pos[y], D.p)) - D.R * 0.6) / (D.R * 2 + 0.3)); for (const v of D.G.src[y]) P.mask[v * 4 + ch] = Math.round(255 * w); } a.pale = { id: q.id, ch }; void k;
}
const tubeQ = (q) => q.t === "vessel" || q.t === "airway" || q.t === "nerve";
const finite = (x, d) => (Number.isFinite(x) ? x : d);
/** The point an action refers to, on the surface that faces the viewer when none is given. */
const sitePt = (sc, a, q) => a.pt || (typeof a.at === "number" ? (tubeQ(q) && sc.raw && branches(sc, q, 4)[0] ? ((C) => C.at(C.len * a.s).p)(q.br[0]) : q.at(a.s)) : ["vessel", "nerve", "airway"].includes(q.t) ? q.at(0.5) : q.front(q.c));
const topOf = (sc, list) => { let b = null, y = -1e9; for (const q of list) for (const [p] of q.smp) { const h = V.dot(p, sc.W.up); if (h > y) { y = h; b = p; } } return b; };
/** "occlude" of a vessel in the organ scenes is drawn as a real clot; the pulmonary arteries take it at the right main branch when only a fraction is given. */
function remap(sc, a, q, pt) { if (a.do !== "occlude" || q.t !== "vessel" || !(sc.med || /^brain/.test(sc.H.id))) return; a.do = "clot"; if (/pulmonaryArter/.test(q.id) && !a.pt && sc.A.rightPulmonaryArtery) { a.at = "rightPulmonaryArtery"; a.pt = pt(a.at); a.amount = Math.max(finite(a.amount, 0.9), 0.9); } }
/** A pain glow belongs on a structure: an anchor that would float beside every visible one is moved to the nearest, preferring those the phase acts on. */
function painAt(sc, S, p) {
  const W = sc.W, lim = sc.H.width * 0.03; let b = null, bd = 1e9, near = 1e9;
  for (const s of Object.values(S.st)) { if (s.op < 0.35 || s.q.t === "space") continue; const w = S.P.list.some((a) => a.q === s.q) ? 0.55 : 1; for (const [x0, u] of s.q.smp) { if (s.q.t === "muscle" && (s.con > 0.02 || s.spasm > 0.02) && (u < 0.2 || u > 0.8)) continue; const x = V.add(x0, s.mv), d0 = V.sub(x, p), d = V.len(V.sub(d0, V.mul(W.toward, V.dot(d0, W.toward)))); near = Math.min(near, d); if (d * w < bd) { bd = d * w; b = V.lerp(x, V.add(s.q.c, s.mv), s.q.t === "muscle" ? 0.3 : 0.12); } } }
  return near > lim && b ? b : p;
}
function medPlan(sc, a, P) {
  const q = a.q; a.amt = clamp(finite(a.amount, 0.7)); a.rad = a.radius > 0 ? a.radius : 0; a.has = !!a.pt || typeof a.at === "number";
  const tube = q.t === "vessel" || q.t === "airway" || q.t === "nerve", d = a.do; if (tube) wallR(sc, q);
  if (q.t === "vessel" && d === "flow") a.br = branches(sc, q, 4);
  else if (tube && !(d === "spasm" && !a.has) && !["fire"].includes(d)) a.C = course(sc, q, sitePt(sc, a, q));
  if (d === "dissect") dissectMask(sc, a, P, q, sitePt(sc, a, q));
  if (q.t === "vessel" && ["clot", "occlude"].includes(d)) maskDown(sc, a, P, q, a.C.down);
  if (d === "embolise" && a.C) { const c0 = a.C.at(a.C.s0).p; a.path = a.tp ? route(sc, q, c0, a.tp) : Object.assign(curve(...(() => { const n = 24, C = [], R = []; for (let i = 0; i <= n; i++) { const x = a.C.at(lerp(a.C.s0, a.C.len * 0.985, i / n)); C.push(x.p); R.push(x.R); } return [C, R]; })()), { ids: [q.id], end: q }); for (const i of a.path.ids) wallR(sc, sc.S[i]); maskDown(sc, a, P, a.path.end, course(sc, a.path.end, a.path.at(a.path.len).p).down); }
  if (q.t === "airway" && ["clear", "aspirate"].includes(d)) { const list = klass(sc, q), up = list.filter((o) => /pharynx|trachea/i.test(o.id)), top = topOf(sc, up.length ? up : list), here = a.C.at(a.C.s0).p; a.path = route(sc, q, here, top); for (const i of a.path.ids) wallR(sc, sc.S[i]); }
}

/* ---- frame state */
const newMed = () => ({ on: false, inst: [], u: null, wave: null, stain: null, push: [], dil: [], cr: null });
const newS = () => ({ f: 1, ev: {}, ves: [], mp: [], dil: 0, hyp: 0, spl: 0, col: 0, atr: 0, shr: 0, anc: null, vall: 0, bead: 0, glass: 0, pale: [0, 0, 0, 0], fire: null, blk: null, dmy: null, dgn: null, hole: null, dis: null, val: {}, lvl: null, loos: 0, rev: 2, cont: {} });
function medReset(s, p, keep) { const m = s.m, k = 1 - p * (1 - keep); if (m.cav) m.cav.heal = p; m.f *= k; for (const n of ["dil", "hyp", "spl", "col", "atr", "shr", "vall", "loos"]) m[n] *= k; for (const l of Object.values(m.ev)) for (const e of l) e.k *= k; for (const x of m.mp) x.k *= k; for (const x of [m.fire, m.blk, m.dmy, m.dgn, m.dis, m.hole]) if (x) x.k *= k; for (const x of Object.values(m.val)) x.k *= k; if (!keep) for (const x of Object.values(m.cont)) x.k *= k; }
const PT = { heart: 1, brain: 2, consolidate: 3, fibrose: 4, oedema: 5, tumour: 6, blood: 7, activate: 8, burn: 9, ulcer: 10, incise: 11, graft: 12, scar: 13, plaque: 14, pale: 15, sah: 16, dusk: 17 };
/** The tongue base and soft palate fall back on to the pharyngeal wall. */
function osa(sc, st, q, at, k) { for (const id of ["softPalate", "tongue", "epiglottis"]) { const o = st[id]; if (!o) continue; let d = V.sub(q.c, o.q.c); d = V.sub(d, V.mul(sc.W.up, V.dot(d, sc.W.up))); d = V.sub(d, V.mul(sc.W.toward, V.dot(d, sc.W.toward))); const w = id === "tongue" ? 1 : id === "softPalate" ? 0.55 : 0.5; o.mv = V.add(o.mv, V.mul(V.norm(d), 2.0 * k * w)); } }
/** Blood in the basal cisterns: dark pools that hug the vessels of the circle of Willis from below, spreading out from the source, plus staining of the grooves of the brain. */
function cisterns(sc, st, sp, q, c, A, p) {
  const W = sc.W, L = 1.6 + 3.4 * A;
  q.pool ??= (() => { const C = []; for (const o of Object.values(sc.S)) if (o.t === "vessel") for (const [x] of o.smp) { const d = V.len(V.sub(x, c)); if (d > 6) continue; if (C.some((y) => V.len(V.sub(y.x, x)) < 0.62)) continue; C.push({ x, d }); } return C.sort((a, b) => a.d - b.d).slice(0, 60); })();
  const rr = L * ease(p); q.pool.forEach((y, i) => { const g = clamp((rr - y.d) / 0.7 + 0.35 * clamp(rr)); if (g <= 0) return; const z = (h1(i) - 0.5) * 0.5, r = (0.40 + 0.34 * h1(i + 5)) * g * (1 - 0.35 * y.d / 6); lump(sp, 0, V.add(y.x, V.add(V.mul(W.toward, -0.34 - 0.3 * h1(i + 2)), V.add(V.mul(W.right, z), V.mul(W.up, (h1(i + 8) - 0.5) * 0.5)))), r, [0.085, 0.004, 0.006, 1], 0.7, sc, [1.35, 1.1, 0.55]); });
  const x = { type: PT.sah, p: c, r: Math.max(0.05, rr * 1.35), k: clamp(p * 3), x: 0, y: 0, b: 0, q: [0, 0, 0] }; for (const o of Object.values(st)) if (o.q.t === "brain") o.m.mp.push(x);
}
/** Heights of the bases and of the mid zones: lung water collects low down. */
function lungSpan(sc) { return (sc.lspan ??= (() => { const y = []; for (const o of Object.values(sc.S)) if (o.k0 === 19) for (const [p] of o.smp) y.push(V.dot(p, sc.W.up)); const a = Math.min(...y), b = Math.max(...y); return [lerp(a, b, 0.22), lerp(a, b, 0.72), 1]; })()); }
/** Where a label on a lobe that is going to collapse should point: the shrunken lobe, not the empty space it leaves. */
function cavPt(sc, list, a) { const q = a.q, cv = q && a.do === "label" && list.find((x) => x.do === "cavitate" && x.q === q && x.t < a.t + 0.5); return cv ? V.add(q.front(V.lerp(cv.pt || cv.fp || q.c, q.c, 0.42)), V.mul(sc.W.toward, -0.6)) : null; }
function lobePt(sc, list, a) { const q = a.q; if (!q || q.k0 !== 19 || a.do !== "label") return null; const c = list.find((x) => x.do === "collapse" && x.q === q && x.t < a.t + 0.5); return c ? V.lerp(q.c, hilum(sc, q), 0.5 * clamp(finite(c.amount, 0.7) * 1.25)).map((v, i) => v - (finite(c.amount, 0.7) > 0.7 ? 0.9 : -0.8) * sc.W.up[i]) : null; }
function medState(sc, P, a, s, sp, st, t, age, p, rm) {
  const q = a.q, m = s.m, d = a.do, A = a.amt, T = q.t, site = a.has || a.pt ? sitePt(sc, a, q) : null, front = () => (a.pt ? a.pt : q.front(site || q.c));
  const patch = (type, r, o = {}) => { const whole = !site && !o.at; const x = { type, p: o.at || (whole ? q.c : a.pt || site), r: whole ? 1e3 : Math.max(0.03, (a.rad || r) * (o.grow === false ? 1 : 0.15 + 0.85 * p)), k: whole ? p * (o.a ?? 1) : (o.a ?? 1) * clamp(p * 3), x: o.x ?? 0, y: o.y ?? 0, b: (o.bump || 0) * p, q: o.q || [0, 0, 0] }; m.mp.push(x); return x; };
  const ev = (n, o) => (m.ev[n] ??= []).push({ a, k: p, A, age, ...o }), R = Math.max(0.15, q.r); if (s.op < 0.02 && q.t !== "space" && d !== "insert" && d !== "resect") s.op = 1;
  if (T === "vessel" && MEDDO.vessel.includes(d)) { if (d === "spasm" && !a.has) { m.vall = lerp(m.vall, -0.62 * A, p); m.bead = 1; } else ev(d); return; }
  if (T === "airway") { if (["constrict", "widen", "collapse"].includes(d) && !a.has) { if (d === "collapse" && q.id === "pharynx") osa(sc, st, q, null, p * A); m.vall = lerp(m.vall, { constrict: -0.75, widen: 0.4, collapse: -0.93 }[d] * A / 0.7 * (d === "widen" ? 1 : 0.85), p); if (d === "constrict") s.infl = Math.max(s.infl, 0.75 * p); m.bead = 0; } else { ev(d); if (d === "collapse" && q.id === "pharynx") osa(sc, st, q, site, p * A); } return; }
  if (T === "nerve") {
    if (d === "fire") { m.fire = { k: p * (0.5 + 0.6 * A), a }; return; }
    if (d === "demyelinate") { m.dmy = { k: p * clamp(0.35 + A), u: a.has ? nearU(q, sitePt(sc, a, q)) : 0.5, w: a.has ? (a.rad || q.L * 0.09) / q.L : 0.6 }; return; }
    if (d === "degenerate") { m.dgn = { k: p * clamp(0.3 + A), u: a.has ? nearU(q, sitePt(sc, a, q)) : 0 }; return; }
  }
  if (T === "valve") { if (["stenose", "leak", "vegetate", "replace"].includes(d)) { m.val[d] = { k: p, A }; return; } }
  if (T === "space" && d === "bleed") { cisterns(sc, st, sp, q, site || q.c, A, p); return; }
  if (T === "space" && d === "air") { s.fluid = { c: [0.022, 0.045, 0.075], a: 0.62 * p * (0.6 + 0.57 * A), k: p, air: 1 }; if (m.lvl) m.lvl = null; return; }
  if (T === "implant") { if (d === "insert") { ev("insert"); return; } if (d === "loosen") { m.loos = p * A; return; } }
  if (T === "skin") {
    if (d === "burn") { patch(PT.burn, clamp(R * 0.35, 1, 3.5), { at: !site && sc.H.id === "skin-layers" ? sc.A.surfaceCentre : undefined, x: A, bump: sc.H.id === "skin-layers" && (q.id !== "epidermis" || A >= 0.72) ? 0 : A > 0.3 && A < 0.72 ? 0.10 : A >= 0.72 ? -0.05 : 0.02 }); s.infl = Math.max(s.infl, 0.10 * p); return; }
    if (d === "ulcerate") { const r = a.rad || clamp(R * 0.22, 0.9, 2.4); sp.md.cr = { p: site || front(), r: r * (0.55 + 0.45 * p), A: A * p, k: 1, id: q.id }; const S0 = sc.H.id === "skin-layers"; for (const o of S0 ? Object.values(st).filter((o) => o.q.t === "skin") : [s]) o.m.mp.push({ type: PT.ulcer, p: site || front(), r, k: p, x: S0 ? 0 : A, y: 0, b: S0 ? 0 : -0.22 * A * p, q: [0, 0, 0] }); return; }
    if (d === "incise") { const c = site || front(), h = a.rad || clamp(R * 0.4, 1.2, 5), e0 = a.tp ? c : V.add(c, V.mul(Math.abs(V.dot(sc.W.up, [0, 1, 0])) > 0.5 && sc.H.id === "skin-layers" ? sc.W.right : sc.W.up, h)), e1 = a.tp || V.add(c, V.sub(c, e0)); m.mp.push({ type: PT.incise, p: e0, r: (0.10 + 0.26 * A) * (sc.H.id === "abdomen-anterior" ? 1.5 : 1), k: 1, x: sc.H.id === "abdomen-anterior" ? 1 : 0, y: A, b: 0, q: V.lerp(e0, e1, ease(age / a.dur)) }); return; }
    if (d === "graft") { const c = sp.md.cr; patch(PT.graft, c ? c.r * 1.1 : clamp(R * 0.3, 1, 3.5), { at: site || c?.p, grow: false }); if (c) c.graft = p; return; }
    if (d === "heal") { const k = 1 - p; let pt = site; if (sc.H.id === "skin-layers") for (const o of Object.values(st)) if (o !== s && o.q.t === "skin") { const sc1 = o.m.mp.find((x) => [PT.burn, PT.ulcer, PT.graft].includes(x.type)); if (sc1) o.m.mp.push({ ...sc1, type: PT.scar, k: 0.9 * p, b: 0, y: 0 }); for (const x of o.m.mp) if ([PT.burn, PT.ulcer, PT.graft].includes(x.type)) { x.k *= k; x.b *= k; } o.infl *= k; } for (const x of m.mp) { if ([PT.burn, PT.ulcer, PT.incise, PT.graft].includes(x.type)) { pt = null; m.mp.push({ ...x, type: x.type === PT.incise ? PT.incise : PT.scar, k: x.type === PT.incise ? x.k * p : 0.85 * p, b: 0, y: x.type === PT.incise ? -1 : 0 }); x.k *= k; x.b *= k; if (m.mp.length > 14) break; } } if (sp.md.cr) { sp.md.cr.heal = p; sp.md.cr.A *= 1 - 0.96 * p; } if (pt) patch(PT.scar, clamp(R * 0.2, 0.6, 2)); s.infl *= k; return; }
  }
  if (d === "defect") { m.dfc = { p: site ? q.front(site) : front(), r: (a.rad || 0.35 + 0.35 * A) * (0.05 + 0.95 * p), k: p }; return; }
  if (d === "clot" && T === "organ") { // stationary clot on the lining of a chamber: pale head, dark red body
    const c = a.pt || (site ? q.front(site) : front()), r = a.rad || 0.45 + 0.45 * A, W = sc.W, B = (x, y, z, k, i, pale) => { const g = clamp(p * 1.5 - i * 0.1) * k * r; lump(sp, 0, V.add(c, V.add(V.mul(W.right, x * r), V.add(V.mul(W.up, y * r), V.mul(W.toward, (0.25 + z) * r)))), g, pale ? [0.62, 0.36, 0.27, 1] : [0.27, 0.022, 0.030, 1], pale ? 0.75 : 0.5, sc, [1.1, 0.92, 0.8]); };
    B(0, 0, 0, 0.78, 0, 0); B(0.62, 0.22, 0.05, 0.56, 1, 0); B(-0.58, -0.18, 0.05, 0.58, 2, 0); B(0.1, -0.58, 0.05, 0.52, 3, 0); B(-0.2, 0.42, 0.3, 0.44, 2, 1); B(0.30, 0.02, 0.52, 0.42, 3, 1); B(-0.34, -0.12, 0.46, 0.34, 4, 1); return; }
  if (d === "split") { m.spl = lerp(m.spl, A, p); return; }
  if (d === "insert" && T === "vessel") { ev("insert"); return; }
  if (d === "cavitate") { const c0 = q.front(V.lerp(a.pt || site || front(), q.c, 0.42)), r = clamp(R * 0.30, 0.6, 2.6) * (0.55 + 0.6 * A) * (0.15 + 0.85 * p), c = V.add(c0, V.mul(V.norm(V.sub(q.c, c0)), r * 0.35)); m.cav = { p: c, r, k: p, heal: 0 }; patch(PT.consolidate, r * 2.3, { at: c, a: 0.95 }); return; }
  if (["organ", "brain", "skin"].includes(T) || ["resect", "recover", "infarct", "oedema", "atrophy", "lesion", "bleed"].includes(d)) {
    const lung = q.k0 === 19, brain = T === "brain" || T === "nerve", inw = (c, k) => V.add(c, V.mul(V.norm(V.sub(q.c, c)), k)), core = sc.H.id === "spinal-cord" || /Capsule|Thalamus|Putamen|striat|nigra|pons|midbrain|medulla|cord|Horn|spinal/i.test(a.at || q.id); switch (d) {
      case "beat": case "breathe": case "fibrillate": m.cont[d] = { t0: a.t, k: p, A }; return;
      case "wave": sp.md.wave = { p: site || q.front(q.at(0.05)), r: ease(0) + (age / a.dur) * (a.rad || 13) * (0.55 + 0.65 * A), k: clamp(p * 4) * (1 - clamp((age - a.dur * 1.25) / 1.2)) }; return;
      case "activate": patch(PT.activate, clamp(R * 0.6, 0.6, 2.6), { a: 0.55 + 0.5 * A, grow: false }); return;
      case "infarct": { if (brain) { const x = patch(PT.brain, core ? clamp(R * 0.5, 0.12, 0.65) * (0.7 + 0.7 * A) : clamp(Math.max(R, 3.6) * (0.35 + 0.6 * A), 0.4, 6), { a: 1, x: clamp(age / (a.dur * 1.6)), bump: core ? 0 : 0.05 }); if (T === "nerve") m.blk = { k: p, u: site ? nearU(q, site) : 0.5 }; if (site) { const hind = (o) => /cerebell|brainstem|pons|medulla|midbrain/i.test(o.id); for (const o of Object.values(st)) if (o !== s && (o.q.t === "brain" || (core && o.q.t === "nerve")) && hind(o.q) === hind(q)) { o.m.mp.push(x); if (o.q.t === "nerve" && V.len(V.sub(o.q.front(site), site)) < x.r) o.m.blk = { k: p, u: nearU(o.q, site) }; } } } else { const r = R * (0.42 + 0.62 * A); const x = patch(PT.heart, r, { a: 0.95, x: clamp(age / (a.dur * 1.8)), bump: -0.04 }); m.akin = { p: x.p, r: Math.min(x.r, 40), k: p }; } return; }
      case "bleed": { const c = a.pt || (site ? q.front(site) : front()), r = a.rad || (brain ? clamp(R * (0.22 + 0.42 * A), 0.35, 2.8) : clamp(R * (0.25 + 0.35 * A), 0.4, 3)); patch(PT.blood, r * 1.35, { at: c, a: 1, bump: brain ? 0.02 : 0 }); lump(sp, 0, brain ? inw(c, r * 0.4) : c, r * (0.12 + 0.88 * p), [0.085, 0.004, 0.006, 1], 0.55, sc, [1, 1, 0.55]); if (brain) sp.md.push.push({ p: c, r: r * 2.3, k: r * 0.42 * p, id: q.id }); else if (p > 0.35) for (let i = 0; i < 3; i++) lump(sp, 0, V.add(c, V.add(V.mul(sc.W.up, -r * (0.7 + 0.7 * i) * p), V.mul(sc.W.right, (i - 1) * r * 0.35))), r * (0.42 - 0.08 * i) * p, [0.13, 0.005, 0.006, 1], 0.5, sc, [1, 1.5, 0.6]); return; }
      case "lesion": { if (sc.H.id === "brain-base" && /pontine|vestib|acous/i.test((a.at || "") + q.id)) { const r = (a.rad || 0.45 + 0.75 * A) * (0.12 + 0.88 * p), c = V.add(a.pt || q.c, V.mul(sc.W.toward, 0.35 + r * 0.35)), Y = [0.52, 0.30, 0.11, 1], B = (dx, dy, dz, k) => lump(sp, 13, V.add(c, V.add(V.mul(sc.W.right, dx * r), V.add(V.mul(sc.W.up, dy * r), V.mul(sc.W.toward, dz * r)))), r * k, Y, 0.5, sc, [1.12, 0.95, 0.9]); B(0, 0, 0, 1); B(0.62, 0.22, 0.1, 0.62); B(-0.35, -0.42, 0.2, 0.66); sp.md.push.push({ p: c, r: r * 1.8, k: r * 0.3 * p, id: q.id }); return; } let c = a.pt || (site ? q.front(site) : front()), cord = sc.H.id === "spinal-cord", msp = (sc.H.id === "brain-deep" && /periventricular/.test(a.at || "")) || (cord && /white|column|tract/i.test(q.id) && a.type !== "tumour"); const r = a.rad || (brain ? (cord ? sc.H.width * (msp ? 0.022 + 0.02 * A : 0.012 + 0.018 * A) : msp || a.type === "plaque" ? 0.45 + 0.5 * A : clamp(R * 0.3, 0.35, 1.5) * (0.5 + 0.8 * A)) : clamp(R * 0.22, 0.25, 1.8) * (0.55 + 0.75 * A)); if (msp || a.type === "plaque") { const x = patch(PT.plaque, r * 1.3, { at: site ? q.front(site) : c }); if (!cord) for (const o of Object.values(st)) if (o !== s && (o.q.t === "nerve" || /callos|midbrain|medulla/i.test(o.q.id))) o.m.mp.push(x); return; } patch(PT.tumour, r * 1.7, { at: c, bump: 0.03 }); const k = 0.1 + 0.9 * p, c0 = c; if (brain && !core) c = inw(c0, r * 0.55); lump(sp, 6, c, r * k, [0.36, 0.21, 0.15, 1], 0.5, sc, [1, 0.95, 0.7]); for (let i = 0; i < 4; i++) { const g = i * 1.7 + 0.4; lump(sp, 6, V.add(c, V.add(V.mul(sc.W.right, Math.cos(g) * r * 0.62 * k), V.mul(sc.W.up, Math.sin(g) * r * 0.62 * k))), r * (0.52 - 0.05 * i) * k, [0.34, 0.18, 0.13, 1], 0.5, sc, [1, 1, 0.8]); } if (brain) sp.md.push.push({ p: c, r: r * 2, k: r * 0.25 * p, id: q.id }); return; }
      case "consolidate": patch(PT.consolidate, R * (0.45 + 0.75 * A), { a: 0.6 + 0.4 * A }); return;
      case "fibrose": patch(PT.fibrose, R * (0.45 + 0.75 * A), { a: 0.55 + 0.45 * A, x: lung ? 1 : 0, bump: -0.05 }); if (lung) m.anc ??= hilum(sc, q); if (!a.has) m.shr = lerp(m.shr, 0.20 * A, p); else if (!lung) m.akin = { p: site, r: R * (0.45 + 0.6 * A), k: 0.75 * p }; return;
      case "oedema": patch(PT.oedema, R * (0.5 + 0.7 * A), { a: 0.5 + 0.5 * A, x: lung ? 1 : brain ? 2 : 0, q: lung && !site ? lungSpan(sc) : undefined }); m.hyp += (brain ? 0.13 : 0.14 + 0.012 * R) * A * p; if (lung && q.g > 0) s.op = Math.max(s.op, lerp(s.op, Math.min(0.86, q.g + 0.42 * A), p)); return;
      case "collapse": if (lung) patch(PT.dusk, 1, { at: q.c, grow: false, a: 0.55 + 0.45 * A }).r = 1e3; m.col = lerp(m.col, clamp(A * 1.25), p); m.anc ??= a.pt || hilum(sc, q); return;
      case "atrophy": if (brain) m.atr = lerp(m.atr, A, p); else m.shr = lerp(m.shr, 0.42 * A, p); return;
      case "dilate": m.dil = lerp(m.dil, 0.30 * A, p); return;
      case "hypertrophy": m.hyp = Math.max(m.hyp, 0.55 * A * p); return;
      case "resect": m.res = ease(age / a.dur); s.op *= 1 - ease(age / a.dur); s.mv = V.add(s.mv, V.add(V.mul(sc.W.toward, R * 0.5 * p), V.mul(V.norm(V.add(sc.W.up, V.mul(sc.W.right, Math.sign(V.dot(q.c, sc.W.right)) || 1))), R * 0.45 * p))); return;
      case "recover": medReset(s, p, 1 - clamp(finite(a.amount, 0.9))); s.infl *= 1 - p; s.swell *= 1 - p; if (sp.md.cr) sp.md.cr.A *= 1 - p; return;
      default: break;
    }
  }
  s.glow = lerp(s.glow, 1, p); void rm;   // unknown pairing: draw attention, never fail
}
function hilum(sc, q) { let b = null, d = 1e9; for (const k in sc.A) if (/hilum/i.test(k)) { const l = V.len(V.sub(sc.A[k], q.c)); if (l < d) { d = l; b = sc.A[k]; } } return b || V.add(q.c, V.mul(sc.W.right, -Math.sign(V.dot(q.c, sc.W.right)) * q.r * 0.6)); }
function lump(sp, kind, c, r, col, rough, sc, e = [1, 1, 1], ax = null, x = 0) { if (!(r > 0.004)) return; const y = ax || sc.W.up, z0 = Math.abs(V.dot(y, sc.W.toward)) > 0.92 ? sc.W.right : sc.W.toward, u = V.norm(V.cross(y, z0)), z = V.cross(u, y); sp.md.inst.push({ g: 0, B: [...V.mul(u, r * e[0]), ...V.mul(y, r * e[1]), ...V.mul(z, r * e[2])], o: c, c: col, k: kind, x: rough, y: x, h: 1 }); }
function solid(sp, g, kind, c, ax, rr, h, col, x = 0, y = 0) { const u = V.norm(V.cross(Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], ax)), z = V.cross(u, ax); sp.md.inst.push({ g, B: [...V.mul(u, rr), ...V.mul(ax, h), ...V.mul(z, rr)], o: c, c: col, k: kind, x, y, h: 1 }); }
const h1 = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const PLQ = [0.80, 0.54, 0.16, 1], CLOT = [0.050, 0.003, 0.007, 1], RBC = [0.70, 0.035, 0.025, 1], MUC = [0.62, 0.64, 0.26, 0.93], FOOD = [0.55, 0.33, 0.13, 1];

/** Blood, plaque, clot, stent and wall shape of one vessel or airway. */
function tubeState(sc, P, sp, st, s, t, rm) { const n0 = sp.md.inst.length; tubeState1(sc, P, sp, st, s, t, rm); for (let i = n0; i < sp.md.inst.length; i++) sp.md.inst[i].xr = 1; }
function tubeState1(sc, P, sp, st, s, t, rm) {
  const q = s.q, m = s.m, E = m.ev, W = sc.W, right = (ax) => { const r = V.cross(ax, W.toward); return V.len(r) < 0.2 ? W.right : V.norm(r); }, wall = (x, half, disp, glass, bead = 0) => m.ves.push({ c: x.p, ax: x.ax, half: Math.max(0.05, half), R: x.R, disp, glass, bead });
  const each = (n, f) => { for (const e of E[n] || []) if (e.k > 0.004) f(e, e.a.C?.at(e.a.C.s0)); }; const stents = (E.stent || []).filter((e) => e.k > 0.01), open = (e) => { let k = 0; for (const x of stents) if (x.age > 0 && V.len(V.sub(x.a.C.at(x.a.C.s0).p, e.a.C.at(e.a.C.s0).p)) < 5 * e.a.C.at(e.a.C.s0).R + 0.8) k = Math.max(k, ease((x.age / x.a.dur - 0.35) / 0.65)); return k; };
  const bst = (R) => (q.t === "vessel" || q.t === "airway" ? lerp(q.t === "airway" ? 1.6 : 2.5, 1, clamp((R - 0.1) / 0.4)) : 1), lift = (x) => ({ ...x, p: V.add(x.p, V.mul(W.toward, x.R * 0.55 * bst(x.R))), R0: x.R, R: x.R * bst(x.R) });   // small vessels bulge a little at the lesion so its contents can be read
  const lum = [];   // local lumen used by the moving cells
  each("narrow", (e, x0) => { if (E.dissect?.length) return;   // narrowing beside a dissection comes from the blood in the wall, not from plaque
    const x = lift(x0), o = open(e), k = e.k * (0.35 + 0.65 * e.A) * (1 - 0.86 * o), L = e.a.rad || x0.R * lerp(6.5, 2.3, clamp((x0.R - 0.1) / 0.4)); wall(x0, L * 1.25, (x.R / x0.R - 1) * e.k - 0.16 * k + 0.06 * o, 0.92 * e.k); lum.push({ s: e.a.C, r: 1 - 0.86 * k, L }); const sd = right(x.ax), bk = V.norm(V.cross(x.ax, sd));
    const bz = V.mul(bk, V.dot(bk, W.toward) > 0 ? -1 : 1); for (const [d, w, off] of [[sd, 1, 0.1], [V.mul(sd, -1), 0.92, -0.15], [bz, 0.85, 0], [V.norm(V.add(sd, bz)), 0.8, 0.45], [V.norm(V.sub(bz, sd)), 0.8, -0.45]]) { const th = x.R * (0.10 + 0.42 * k) * w * (0.25 + 0.75 * e.k); lump(sp, 1, V.add(V.add(x.p, V.mul(d, x.R * (1 - 0.2 * k) - th * 0.95)), V.mul(x.ax, L * 0.4 * off)), 1, PLQ, 0.35, sc, [th * 1.15, L * 0.95 * (0.3 + 0.7 * e.k), th * 1.05], x.ax); } });
  each("clot", (e, x0) => { const x = x0, B = bst(x0.R), L = e.a.rad || x.R * (1.4 + 2.6 * e.A) * lerp(1, 1.7, clamp((B - 1) / 1.5)), k = e.k * (1 - (E.embolise?.length ? 0.45 * Math.max(...E.embolise.map((y) => y.k)) : 0)); wall(x, L * 1.5, 0.06 * k + (E.narrow?.length ? 0 : (B - 1) * clamp(e.k * 2)), 0.9 * clamp(e.k * 3)); lum.push({ s: e.a.C, r: 1 - e.A * k, L, stop: e.A * e.k > 0.45 }); for (let i = 0; i < 6; i++) { const g = clamp(e.k * 2.2 - Math.abs(i - 1.5) * 0.28); if (g <= 0) continue; const y = lift(e.a.C.at(e.a.C.s0 + (i - 1.8) * L * 0.42)); lump(sp, 0, V.add(y.p, V.mul(right(y.ax), (h1(i) - 0.5) * y.R * 0.25)), 1, i % 3 === 1 ? [0.13, 0.016, 0.018, 1] : CLOT, 0.55, sc, [y.R * 0.95 * g * (0.45 + 0.5 * e.A), L * 0.36 * g, y.R * 0.95 * g * (0.45 + 0.5 * e.A)], y.ax); } if (e.a.pale) m.pale[e.a.pale.ch] = e.k * e.A * (isVein(q) && !/arter/i.test(q.id) ? 0.25 : 1); });
  each("stent", (e, x) => { const L = e.a.rad || x.R * lerp(7.5, 2.9, clamp((x.R - 0.1) / 0.4)), k = ease((e.age / e.a.dur - 0.35) / 0.65), g = ease(e.age / e.a.dur / 0.35), C = e.a.C; wall(x, L * 1.2, 0.05 * k + (E.narrow?.length ? 0 : (bst(x.R) - 1) * g), 0.9 * g); const off = -(1 - g) * Math.min(C.s0, L * 3); for (let i = 0; i < 4; i++) { const y = lift(C.at(C.s0 + off + (i - 1.5) * L * 0.5)); solid(sp, 1, 4, y.p, y.ax, y.R * lerp(0.26, 0.95, k), L * 0.262, [0.62, 0.66, 0.70, g], i, k); } });
  const sacAt = (e, x, k) => { const r = (e.a.rad || clamp(x.R * 3, 0.46, 0.9)) * (0.55 + 0.65 * e.A) * k, d = V.norm(V.add(W.toward, V.add(V.mul(W.up, 0.55), V.mul(right(x.ax), 0.2)))), o = V.add(x.p, V.mul(d, x.R * 0.8 + r * 0.95)), col = [0.36, 0.020, 0.016, 1]; lump(sp, 13, o, r, col, 0, sc, [1, 1.1, 1], d); lump(sp, 13, V.add(x.p, V.mul(d, x.R * 0.7 + r * 0.15)), r * 0.46, col, 0, sc, [1, 1.3, 1], d); lump(sp, 13, V.add(o, V.add(V.mul(W.up, r * 0.62), V.mul(W.right, r * 0.42))), r * 0.5, [0.42, 0.028, 0.02, 1], 0, sc); return { o, r, d }; }, berry = (e, x) => !isVein(q) && !isLymph(q) && (e.a.type === "saccular" || (e.a.type !== "fusiform" && /^brain/.test(sc.H.id) && x.R < 0.4));
  each("dilate", (e, x) => { const sac = berry(e, x); wall(x, e.a.rad || x.R * 2.6, (sac ? 0.2 : 1.5) * e.A * e.k, 0); if (sac) sacAt(e, x, e.k); });
  // a small brain artery that will rupture carries its berry aneurysm from the start of the phase
  if (!E.dilate) for (const a of P.list) if (a.do === "rupture" && a.q === q && a.C) { const x = a.C.at(a.C.s0), e = { a, A: a.amt }; if (berry(e, x)) sacAt(e, x, ease((t + 0.2) / 0.9)); }
  each("spasm", (e, x) => wall(x, e.a.rad || x.R * 7, -0.72 * e.A * e.k, 0, 1));
  each("rupture", (e, x) => { const vd = V.norm(V.add(V.mul(W.toward, 0.75), V.mul(right(x.ax), 0.65))), big = E.dilate?.length ? 1 + 1.5 * Math.max(...E.dilate.map((y) => y.A * y.k)) : 1, Rb = x.R * big, h = V.add(x.p, V.mul(vd, x.R)); m.hole = { p: h, r: Math.max(0.1, x.R * 0.85), k: e.k, ax: x.ax }; const L = e.a.rad || clamp(Rb * 2.4, 0.5, 4) * (0.6 + 0.6 * e.A), o = V.add(x.p, V.mul(vd, Rb * 1.05)), dn = V.mul(W.up, -1), g = ease(e.age / (e.a.dur * 1.3)); lump(sp, 0, o, 1, [0.16, 0.006, 0.007, 1], 0.5, sc, [Rb * 0.42 * e.k, Rb * 0.75 * e.k, Rb * 0.42 * e.k], x.ax); for (let i = 0; i < 7; i++) { const f = clamp(g * 1.6 - i * 0.07), a = h1(i + 3) * 6.283, ds = Math.sqrt(h1(i + 9)) * L * 0.75 * f; lump(sp, 9, V.add(o, V.add(V.add(V.mul(W.right, Math.cos(a) * ds), V.mul(W.up, Math.sin(a) * ds * 0.75)), V.add(V.mul(dn, L * 0.42 * f), V.mul(W.toward, 0.12 * i * x.R)))), L * (0.30 + 0.28 * h1(i)) * f, [0.15, 0.005, 0.006, 0.84], 0.42, sc, [1, 0.85, 0.45]); } sp.md.stain = { p: V.add(o, V.mul(dn, L * 0.3 * g)), r: L * 1.25 * g, k: 0.85 * e.k }; });
  each("dissect", (e, x) => { const l = e.a.rad ? (e.a.rad * 2) / e.a.dl : 0.25 + 1.0 * e.A; m.dis = { u1: Math.min(1.05, l * e.k), k: clamp(e.k * 4), a: e.a.dch[0], b: e.a.dch[1] }; if (x.R > 0.5) return;
    // a small neck or brain artery: open window, dark blood between the wall layers, pale flap, true channel pushed aside
    const y = lift(x), B = y.R / x.R, nw = Math.max(0, ...(E.narrow || []).map((n) => n.k)), L = x.R * 7 * (0.35 + 0.65 * e.k), sd = right(x.ax), g = clamp(e.k * 1.6) * (0.62 + 0.38 * nw), c = (u, z = 0) => V.add(V.add(y.p, V.mul(sd, y.R * u)), V.mul(x.ax, L * z)); wall(x, L * 1.35, (B - 1) * clamp(e.k * 3) + 0.12 * g, 0.92 * clamp(e.k * 3));
    lump(sp, 0, c(0.92 - 0.62 * g), 1, [0.13, 0.008, 0.022, 1], 0.35, sc, [y.R * 0.62 * g, L * 0.92, y.R * 0.80], x.ax); lump(sp, 1, V.add(c(0.80 - 1.10 * g), V.mul(W.toward, y.R * 0.12)), 1, [0.78, 0.50, 0.42, 1], 0.1, sc, [y.R * 0.11, L * 0.95, y.R * 0.80], x.ax);
    for (let i = 0; i < 3; i++) lump(sp, 0, V.add(c(-0.62 + 0.36 * i, -0.62 + 0.10 * i), V.mul(W.toward, y.R * 0.45)), 1, [0.62, 0.035, 0.03, 1], 0.2, sc, [y.R * 0.24 * clamp(e.k * 2), y.R * 0.34, y.R * 0.24], x.ax); });
  each("embolise", (e) => { const C = e.a.path, u = ease(e.age / e.a.dur), y = C.at(C.len * lerp(0, 0.992, u)); for (const id of C.ids) st[id].m.glass = Math.max(st[id].m.glass, 0.8 * clamp(e.k * 5)); const r = Math.min(y.R * 0.98, C.at(0).R * (0.55 + 0.4 * e.A)) * bst(y.R); for (let i = 0; i < 4; i++) { const z = lift(C.at(C.len * 0.992 * u - (i - 1) * r * 0.75)), rr = Math.min(z.R * 0.98, r) * (1 - 0.12 * i); lump(sp, 0, V.add(z.p, V.mul(right(z.ax), (h1(i + 2) - 0.5) * r * 0.3)), 1, i % 2 ? [0.13, 0.016, 0.018, 1] : CLOT, 0.6, sc, [rr, r * 0.95, rr], z.ax); } if (u > 0.97 && e.a.pale) st[e.a.pale.id].m.pale[e.a.pale.ch] = Math.max(st[e.a.pale.id].m.pale[e.a.pale.ch], ease((e.age - e.a.dur) / 1) * 0.95 * (isVein(e.a.path.end) && !/arter/i.test(e.a.path.end.id) ? 0.25 : 1)); });
  each("flow", (e) => { m.glass = Math.max(m.glass, 0.72 * e.k); const v = Math.max(0.5, sc.H.width / 9) * (0.55 + 0.6 * e.A), col = isLymph(q) ? [0.72, 0.78, 0.42, 1] : isVein(q) ? [0.34, 0.022, 0.045, 1] : RBC; (e.a.br || []).forEach((C, b) => { const gap = Math.max(0.12, Math.min(C.len / 7, C.at(C.len / 2).R * 1.9 + 0.12)), n = Math.min(34, Math.ceil(C.len / gap)); for (let i = 0; i < n; i++) { const x = (i * gap + (rm ? 0 : (t - e.a.t) * v) + h1(i + b * 31) * gap * 0.4) % C.len, y = C.at(x); let lm = 1, stop = false; for (const l of lum) { const sl = l.s.at(l.s.s0).p, ds = V.len(V.sub(sl, y.p)); if (ds < l.L * 1.3) lm = Math.min(lm, lerp(l.r, 1, ease(ds / (l.L * 1.3)))); if (l.stop && nearU(q, sl) < x / C.len + 0.01 && ds > 0) stop = stop || (V.dot(V.sub(y.p, sl), l.s.at(l.s.s0).ax) > 0 && ds < 1e3); } if (stop) continue; const an = h1(i * 3 + b) * 6.283 + x * 0.6, rr = Math.sqrt(h1(i * 7 + b)) * y.R * 0.55 * lm, sd = right(y.ax), o = V.cross(y.ax, sd), sz = clamp(y.R * 0.60, 0.035, 0.36) * (lm < 0.5 ? 0.75 : 1), f = Math.min(1, x / 0.4, (C.len - x) / 0.3); lump(sp, 3, V.add(y.p, V.add(V.mul(sd, Math.cos(an) * rr), V.mul(o, Math.sin(an) * rr))), sz * clamp(f), col, 0, sc, [1, 1, 1], V.norm([h1(i) - 0.5 + 0.01, h1(i + 5) - 0.5, h1(i + 8) - 0.5].map((z, j) => z + W.toward[j] * 0.55)), i); } }); });
  // ---- airways
  each("constrict", (e, x) => { wall(x, e.a.rad || x.R * 2.4, -0.78 * e.A * e.k / 0.85, 0); s.infl = Math.max(s.infl, 0.3 * e.k); });
  each("widen", (e, x) => wall(x, e.a.rad || x.R * 3, 0.5 * e.A * e.k, 0)); each("collapse", (e, x) => wall(x, e.a.rad || x.R * 2.6, -0.95 * clamp(e.A * 1.3) * e.k, 0));
  const clr = Math.max(0, ...(E.clear || []).map((e) => e.k * 1)); const muc = (y0, r0, i, k, y = lift(y0), r = r0 * y.R / y0.R) => lump(sp, 2, V.add(y.p, V.mul(right(y.ax), (h1(i) - 0.5) * r * 0.5)), 1, MUC, 0.45, sc, [r * k, r * 1.25 * k, r * k], y.ax, i);
  each("plug", (e, x) => { const L = e.a.rad || x.R * 2; wall(x, L * 1.5, 0.05 * e.k + (bst(x.R) - 1) * clamp(e.k * 2), 0.9 * clamp(e.k * 3)); if (clr < 0.02) for (let i = 0; i < 5; i++) { const y = e.a.C.at(e.a.C.s0 + (i - 2) * L * 0.42); muc(y, y.R * 0.92 * (0.55 + 0.45 * e.A), i, clamp(e.k * 1.8 - 0.2 * Math.abs(i - 2))); } });
  each("clear", (e) => { const C = e.a.path, u = rm ? e.k : ease(e.age / e.a.dur); for (const id of C.ids) st[id].m.glass = Math.max(st[id].m.glass, 0.82 * clamp(e.age * 4) * (1 - ease((e.age / e.a.dur - 0.96) / 0.3))); if (u < 0.995) for (let i = 0; i < 6; i++) { const y = C.at(C.len * clamp(u * 1.12 - i * 0.025)); muc(y, Math.min(y.R * 0.8, C.at(0).R * 1.25), i, 1 - ease((u - 0.9) / 0.1)); } });
  each("aspirate", (e) => { const C = e.a.path, u = ease(e.age / e.a.dur); for (const id of C.ids) st[id].m.glass = Math.max(st[id].m.glass, 0.82 * clamp(e.age * 4)); for (let i = 0; i < 7; i++) { const y = C.at(C.len * (1 - clamp(u * (1 + i * 0.03) - (1 - u) * i * 0.03) * 0.985)), r = Math.max(Math.min(y.R * 0.5, C.at(0).R * 1.5), 0.1); lump(sp, i % 3 === 2 ? 2 : 12, V.add(V.add(y.p, V.mul(W.toward, y.R * 0.5)), V.add(V.mul(right(y.ax), (h1(i) - 0.5) * y.R * 0.9), V.mul(y.ax, (h1(i + 4) - 0.5) * r))), r * (0.6 + 0.5 * h1(i + 1)), i % 3 === 2 ? MUC : FOOD, 0.6, sc, [1, 1.15, 1], y.ax, i); } });
}
/** Valve frame: centre, opening axis (pointing along forward flow) and radius. */
function valveFrame(sc, q) {
  const hv = sc.H.vf?.[q.id]; if (hv && !q.vf) q.vf = { c: hv.slice(0, 3), ax: hv.slice(3, 6), R: hv[6], semi: /aort|pulm/i.test(q.id), mo: q.mo }; // frame and closed → open shape stored in the scene file
  if (q.vf) return q.vf; const c = [0, 1, 2].map((i) => q.smp.reduce((s, [p]) => s + p[i], 0) / q.smp.length), M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (const [p] of q.smp) { const d = V.sub(p, c); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) M[i][j] += d[i] * d[j]; } const tr = M[0][0] + M[1][1] + M[2][2]; let v = V.norm([0.31, 0.83, 0.46]); for (let k = 0; k < 60; k++) v = V.norm([0, 1, 2].map((i) => tr * v[i] - V.dot(M[i], v)));
  const S = sc.S, semi = /aort|pulm/i.test(q.id), an = sc.A[`${q.id}Centre`]; let cc = an || c;
  if (!semi) { const L = /mitral/i.test(q.id), vt = (L ? S.leftVentricleWall : S.rightVentricleWall)?.c, at = (L ? S.leftAtrium : S.rightAtrium)?.c; if (vt && at) { v = V.norm(V.sub(vt, at)); const h = q.smp.map(([p]) => [V.dot(V.sub(p, c), v), p]).sort((x, y) => x[0] - y[0]), k = Math.max(4, h.length >> 3); cc = V.mul(h.slice(0, k).reduce((s, x) => V.add(s, x[1]), [0, 0, 0]), 1 / k); } }
  else { const tgt = (/aort/i.test(q.id) ? sc.A.ascendingAorta || S.aorta?.c : S.pulmonaryTrunk?.c); if (tgt && V.dot(v, V.sub(tgt, cc)) < 0) v = V.mul(v, -1); }
  const rs = q.smp.map(([p]) => { const d = V.sub(p, cc), h = V.dot(d, v); return Math.abs(h) < 0.9 ? V.len(V.sub(d, V.mul(v, h))) : -1; }).filter((x) => x >= 0).sort((x, y) => x - y); return (q.vf = { c: cc, ax: v, R: clamp(rs[(rs.length * 0.85) | 0] || 0.9, 0.7, 1.9), semi });
}
const bump01 = (x, a, b) => { const u = (x - a) / (b - a); return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u) ** 1.2; };
function medFinish(sc, P, st, sp, t, rm) {
  const md = sp.md, all = Object.values(st), W = sc.W; md.on = true; const U = (md.u = {});
  // ---- heart: one rhythm for every heart structure, atria before ventricles
  const heart = (sc.hrt ??= (() => { const o = Object.values(sc.S).filter((q) => q.t === "organ"), v = o.filter((q) => /ventric|septum/i.test(q.id)), a = o.filter((q) => /atri/i.test(q.id)), h = v.length ? v : o.filter((q) => /heart/i.test(q.id)); const ball = (L) => { if (!L.length) return null; const n = L.reduce((s, q) => s + q.n, 0), c = L.reduce((s, q) => V.add(s, V.mul(q.c, q.n / n)), [0, 0, 0]); const r = L.flatMap((q) => q.smp.map(([p]) => V.len(V.sub(p, c)))).sort((x, y) => x - y); return { c, r: r[(r.length * 0.94) | 0] }; }; return { v: ball(h), a: ball(a), whole: !v.length }; })());
  let bt = null, fv = 0, fa = 0; for (const s of all) { const c = s.m.cont; if (!/ventric|atri|septum|heart/i.test(s.q.id)) continue; if (c.beat && c.beat.k > 0.01 && (!bt || c.beat.t0 < bt.t0)) bt = { ...c.beat }; if (c.beat) bt.A = c.beat.A, bt.k = Math.max(bt.k, c.beat.k); if (c.fibrillate) { const k = c.fibrillate.k * c.fibrillate.A / 0.7; if (/atri/i.test(s.q.id)) fa = Math.max(fa, k); else fv = Math.max(fv, k); } }
  let ph = 0.05, va = 0, aa = 0; if (bt && heart.v) { let x = t - bt.t0; if (rm) ph = 0.42; else if (fa > 0.05) { let i = 0; for (; i < 200; i++) { const T = 0.55 + 0.65 * h1(i + 2); if (x < T) { ph = Math.min(1, x / Math.min(T, 0.95)); break; } x -= T; } } else ph = (((x / 0.95) % 1) + 1) % 1; va = bump01(ph, 0.24, 0.66) * bt.k * (bt.A / 0.7) * (1 - fv); aa = bump01(ph, 0.02, 0.26) * bt.k * (1 - fa); }
  md.beat = !!bt; const semiOpen = bt ? clamp(bump01(ph, 0.27, 0.6) * 1.8) * bt.k : 0, avOpen = bt ? (ph < 0.23 || ph > 0.66 ? 1 : 1 - clamp((ph - 0.23) / 0.05) + clamp((ph - 0.61) / 0.05)) * bt.k : 0.25;
  U.uHv = heart.v ? [...heart.v.c, heart.v.r] : [0, 0, 0, 1]; U.uHa = heart.a ? [...heart.a.c, heart.a.r] : [0, 0, 0, 1]; U.uHk = [va, heart.a ? aa : 0, fv, heart.a ? fa : 0]; const ak = all.map((s) => s.m.akin && s.m.f > 0.05 && /ventric|septum|heart/i.test(s.q.id) ? { ...s.m.akin, k: s.m.akin.k * s.m.f } : null).filter(Boolean).pop(); U.uHi = ak ? [...ak.p, ak.r] : [0, 0, 0, 1]; U.uHiK = ak ? ak.k : 0;
  // ---- breathing
  const lung = (sc.lng ??= (() => { const L = Object.values(sc.S).filter((q) => q.k0 === 19 || /lobe|lung/i.test(q.id) && q.t === "organ"); if (!L.length) return { no: 1 }; const y = L.flatMap((q) => q.smp.map(([p]) => p[1])); return { a: Math.max(...y), b: Math.min(...y) }; })());
  const CL = all.filter((s) => s.q.t === "organ" && s.m.col > 0.01 && s.q.k0 === 19).slice(0, 3); U.uCl = new Float32Array(12); U.uClA = new Float32Array(9); U.uClK = [0, 0, 0]; CL.forEach((s, i) => { U.uCl.set([...s.q.c, s.q.r], i * 4); U.uClA.set(s.m.anc, i * 3); U.uClK[i] = s.m.col; });
  // branches of a lobe go where the lobe goes: pulled in with it, or taken away with it down to a stump at the hilum
  U.uLoA = new Float32Array(20); U.uLoB = new Float32Array(20); U.uLoS = new Float32Array(20); U.uLoOn = 0;
  (sc.H.lobes || []).forEach((id, i) => { const s = st[id]; if (!s || i > 4) return; const m = s.m, an = m.anc || hilum(sc, s.q); const th = P.thin[id]; U.uLoA.set([...an, Math.max(m.res || 0, th && th.k < 0.2 && !m.shr ? ease((t - th.t + 0.5) / 0.9) : 0)], i * 4); U.uLoB.set([...s.q.c, m.col], i * 4); U.uLoS.set([m.shr, 0, 0, 0], i * 4); });
  for (const s of all) if (s.m.res > 0.01) for (const x of md.inst) if (x.own === s) { x.o = V.add(x.o, s.mv); x.c = [...x.c.slice(0, 3), (x.c[3] ?? 1) * (1 - clamp(s.m.res * 1.3))]; }
  // a hole in the wall between the pumping chambers: open channel, blood streams through it from the left side to the right
  for (const s of all) { const h = s.m.dfc; if (!h || h.k < 0.01) continue; const L = sc.A.leftVentricleCentre, Rv = sc.A.rightVentricleCentre; if (!L || !Rv) continue; const d0 = V.sub(Rv, L), ax = V.norm(V.sub(d0, V.mul(W.toward, V.dot(d0, W.toward) * 0.7))), walls = all.filter((o) => o === s || /VentricleWall/.test(o.q.id)); s.op = Math.max(s.op, 1); let a = 0.4, b = -0.4; for (const o of walls) for (const [p] of o.q.smp) { const e = V.sub(p, h.p), y = V.dot(e, ax); if (Math.abs(y) < 1.7 && V.len(V.sub(e, V.mul(ax, y))) < h.r + 0.45) { a = Math.max(a, y); b = Math.min(b, y); } }
    const hole = { p: V.add(h.p, V.mul(ax, (a + b) / 2)), r: h.r * 1.3, k: 1, ax: V.mul(ax, 3 + ((a - b) / 2 + 0.15) / 10) }; for (const o of walls) o.m.hole = hole;
    solid(sp, 1, 15, V.add(h.p, V.mul(ax, (a + b) / 2)), ax, h.r * 1.05, (a - b) / 2, [0, 0, 0, 1]);
    const u = V.norm(V.cross(ax, W.toward)), tm = rm ? 0.3 : t, n = 46; for (let i = 0; i < n; i++) { const w = (h1(i + 3) + tm * 0.55) % 1, y = lerp(b - 1.5, a + 2.0, w), out = Math.max(0, y > a ? y - a : b - y), g = h.r * (0.62 + 0.62 * out), rr = g * Math.sqrt(h1(i + 9)), an = h1(i + 21) * 6.283, k = h.k * clamp(w * 7) * clamp((1 - w) * 5); if (k > 0.03) lump(sp, 3, V.add(h.p, V.add(V.mul(ax, y), V.add(V.mul(u, Math.cos(an) * rr), V.mul(W.toward, 0.16 + Math.abs(Math.sin(an)) * rr * 0.8)))), 0.13 * k, [0.95, 0.10, 0.06, 1], 0, sc, [1, 1, 1], V.norm([h1(i) - 0.5, h1(i + 5) - 0.5, 0.6]), i); } }
  // a cavity: a hole in the lobe with a thick pale wall behind it; after treatment it is smaller and scarred, not gone
  for (const s of all) { const cv = s.m.cav; if (!cv || s.m.res > 0.5) continue; const h = cv.heal, r = cv.r * lerp(1, 0.55, h), an = s.m.anc || hilum(sc, s.q), c = V.add(an, V.mul(V.sub(cv.p, an), 1 - s.m.shr)); const hole = { p: V.add(c, V.mul(W.toward, r * 0.4)), r: r * 1.24, k: 1, ax: V.mul(W.toward, 2) }; s.m.hole = hole; for (const o of all) if (/bronchialTree|pulmonary(Art|Vein)/.test(o.q.id)) o.m.hole = { ...hole, p: V.add(c, V.mul(W.toward, r * 0.8)), r: r * 1.35 };
    solid(sp, 0, 14, c, W.toward, r, r, [h, 0, 0, 1]); s.op = Math.max(s.op, lerp(s.op, 0.9, cv.k)); }
  for (const s of all) if (s.fluid?.blood) s.fluid.c = [0.17, 0.006, 0.007];
  let br = 0; for (const s of all) { const c = s.m.cont.breathe; if (c) { const x = rm ? 0.4 : (((t - c.t0) / 4) % 1), w = x < 0.4 ? ease(x / 0.4) : 1 - ease((x - 0.4) / 0.55); br = Math.max(br, w * c.k * (c.A / 0.7)); } if (/diaphragm/i.test(s.q.id) && s.con) br = Math.max(br, s.con * 1.4); }
  U.uBr = lung.no ? [0, 1, 0, 0] : [br, lung.a, lung.b, clamp((lung.a - lung.b) * 0.085, 0.5, 2.4)];
  // ---- brain atrophy opens the ventricles; organ dilatation carries its neighbours
  const vent = sc.H.id === "brain-deep" ? clamp(Math.max(0, ...all.map((s) => (s.q.t === "space" && /ventric/i.test(s.q.id) ? s.press : 0)))) : 0, batr = Math.max(0, ...all.map((s) => (s.q.t === "brain" ? s.m.atr : 0))); const dil = [];
  for (const s of all) {
    const q = s.q, m = s.m; if (q.t === "space" && /ventric/i.test(q.id) && !/Cavity/.test(q.id)) m.hyp += 0.42 * batr + 0.30 * vent;
    if (m.dil > 0.003 || (m.hyp > 0.01 && q.t === "organ" && /heart/.test(sc.H.id))) dil.push({ id: q.id, c: q.c, r: q.r * 1.1, k: m.dil + (sc.H.id === "heart-anterior" ? m.hyp / q.r : 0) });
    if (q.t === "vessel" || q.t === "airway") tubeState(sc, P, sp, st, s, t, rm);
    if (q.t === "space" && s.fluid && !s.fluid.air && /pleura|periton/i.test(q.id)) { const y = q.smp.map(([p]) => V.dot(p, W.up)), a = Math.min(...y), b = Math.max(...y), amt = clamp(finite(P.list.filter((x) => x.q === q && ["bleed", "effuse"].includes(x.do) && x.t <= t).pop()?.amount, 0.6)); m.lvl = lerp(a, b, s.fluid.k * (0.10 + 0.68 * amt)); s.fluid.a = Math.max(s.fluid.a, s.fluid.blood ? 0.86 : 0.84) * clamp(s.fluid.k * 3); }
    if (q.t === "vessel" && P.list.some((a) => a.do === "insert" && a.q === q)) { const e = m.ev.insert?.[0]; if (!e) s.op = 0; else { const k = ease(e.age / e.a.dur); s.op = clamp(k * 6); m.rev = lerp(-0.02, 1.01, k); } }
    if (q.t === "implant") { const ins = P.list.find((a) => a.do === "insert" && a.q === q); if (ins) { const e = m.ev.insert?.[0]; if (!e) s.op = 0; else { const k = ease(e.age / e.a.dur); s.op = clamp(k * 4); if (/lead|catheter|drain|wire/i.test(q.id)) m.rev = lerp(-0.02, 1.01, k); else { const ax = insAxis(sc, q, e.a); s.mv = V.add(s.mv, V.mul(ax, (q.id === "headImplant" ? 2.8 : q.r * 1.1 + 2.5) * (1 - k))); } } } m.loosF = m.loos; if (m.loos > 0.01) { for (const b of all) if (b.q.t === "bone") { let n = 0, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const [p] of b.q.smp) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); } for (const [p] of q.smp) if (p.every((v, i) => v > lo[i] && v < hi[i])) n++; if (n > q.smp.length * 0.4) b.op = Math.min(b.op, lerp(1, 0.32, clamp(m.loos * 2))); } const w = rm ? 0.5 : Math.sin(t * 5.2), sd = V.norm(V.cross(V.sub(q.at(0.9), q.at(0.1)), W.toward)); s.mv = V.add(s.mv, V.mul(sd, 0.10 * w * m.loos)); s.rot = { deg: (s.rot?.deg || 0) + 1.6 * w * m.loos }; } }
    if (q.t === "valve") {
      const F = valveFrame(sc, q), v = m.val, ste = (v.stenose?.k || 0) * (v.stenose?.A || 0) / 0.7, o = (F.semi ? semiOpen : avOpen) * (1 - 0.8 * clamp(ste)); m.vo = o; m.vf = F; m.ste = clamp(ste);
      if (F.mo && v.replace?.k > 0.01) { // cut-open valve: the frame sits in the annulus and thin new leaflets move inside it
        const k = v.replace.k, al = clamp(k * 3), oo = F.semi ? semiOpen : avOpen; m.vo = lerp(o, oo, k); m.ste *= 1 - clamp(k * 2); const c = V.add(F.c, V.add(V.mul(F.ax, -F.R * 0.62), V.mul(W.toward, 2.2 * (1 - ease(k))))); solid(sp, 2, 7, c, F.ax, F.R * 0.98, F.R * 1.0, [0.86, 0.84, 0.78, al]); solid(sp, 2, 11, V.add(c, V.mul(F.ax, F.R * 0.24)), F.ax, F.R * 0.98, F.R * 0.6, [0.55, 0.58, 0.62, al]);
      } else if (v.replace?.k > 0.01) { const k = v.replace.k, off = V.mul(W.toward, 2.2 * (1 - k) + F.R * 0.8); s.op *= 1 - clamp(k * 2.5); const c = V.add(F.c, off), al = clamp(k * 3), oo = F.semi ? semiOpen : avOpen; solid(sp, 2, 7, c, F.ax, F.R * 0.92, F.R * 1.0, [0.86, 0.84, 0.78, al]); solid(sp, 2, 11, c, F.ax, F.R * 0.76, F.R * 0.75, [0.55, 0.58, 0.62, al]); const pr = V.norm(V.cross(F.ax, Math.abs(V.dot(F.ax, W.toward)) > 0.9 ? W.right : W.toward)), pz = V.cross(F.ax, pr); for (const g of [-1, 1]) { const th = lerp(0.18, 1.35, oo), n = V.add(V.mul(F.ax, Math.cos(th)), V.mul(pr, Math.sin(th) * g)), w = V.add(V.mul(pr, Math.cos(th) * g), V.mul(F.ax, -Math.sin(th))); md.inst.push({ g: 0, B: [...V.mul(w, F.R * 0.33), ...V.mul(n, F.R * 0.05), ...V.mul(pz, F.R * 0.62)], o: V.add(c, V.mul(pr, g * F.R * 0.33 * lerp(1, 0.55, oo))), c: [0.10, 0.11, 0.13, al], k: 11, x: 0, y: 0, h: 1 }); } }
      if (v.vegetate) for (let i = 0; i < 8; i++) { const near = (q.vn ??= q.smp.filter(([p]) => V.len(V.sub(p, F.c)) < F.R * 1.25)), x = (near.length ? near : q.smp)[Math.floor(h1(i + 1) * (near.length || q.smp.length))][0]; lump(sp, 6, V.add(V.lerp(x, F.c, 0.2), V.mul(W.toward, F.R * 0.12)), F.R * (0.12 + 0.17 * h1(i + 4)) * v.vegetate.k * (0.6 + 0.6 * v.vegetate.A), [0.40, 0.27, 0.12, 1], 0.9, sc, [1, 1.2, 1]); }
      if (v.leak?.k > 0.01) { const shut = bt ? (F.semi ? (ph > 0.62 || ph < 0.2 ? 1 : 0.06) : bump01(ph, 0.24, 0.66) > 0.02 ? 1 : 0.06) : 1, L = F.R * (0.8 + 0.95 * v.leak.A) * (0.35 + 0.65 * shut); m.vmin = 0.30 * v.leak.k * v.leak.A; leakCells(sc, sp, F, v.leak, t, rm, shut); solid(sp, 1, 5, V.add(F.c, V.add(V.mul(F.ax, -L * 0.92), V.mul(W.toward, F.R * 0.5))), V.mul(F.ax, -1), F.R * (0.28 + 0.4 * v.leak.A), L, [0.95, 0.20, 0.05, 1.0 * v.leak.k * shut], 0, 1); }
    }
    if (q.t === "organ" && s.press) s.press = 0;
  }
  for (const s of all) s.m.anyGlass = s.m.glass > 0.02 || s.m.ves.some((x) => x.glass > 0.02);
  if (vent && sc.A.ventricleCentre) { md.push.push({ p: V.add(sc.A.ventricleCentre, V.mul(sc.W.up, 0.25)), r: 2.7, k: 1.5 * vent }); for (const s of all) if (/ventric/i.test(s.q.id) && s.fluid) { s.fluid.c = [0.16, 0.36, 0.44]; s.fluid.a = 0.8 * clamp(s.fluid.k * 2); s.op = Math.max(s.op, 0.8 * vent); s.infl = 0; } }
  if (batr && sc.H.id === "brain-deep" && sc.A.ventricleCentre) md.push.push({ p: sc.A.ventricleCentre, r: 2.5, k: 0.75 * batr });
  U.uDl = new Float32Array(12); U.uDlK = [0, 0, 0]; md.dil = dil.slice(0, 3); md.dil.forEach((d, i) => { U.uDl.set([...d.c, d.r], i * 4); U.uDlK[i] = d.k; });
  U.uMs = new Float32Array(12); U.uMk = [0, 0, 0]; md.push.slice(-3).forEach((d, i) => { U.uMs.set([...d.p, d.r], i * 4); U.uMk[i] = d.k; });
  U.uWv = md.wave ? [...md.wave.p, md.wave.r] : [0, 0, 0, 0]; U.uWvK = md.wave ? md.wave.k : 0; U.uStain = md.stain ? [...md.stain.p, md.stain.r] : [0, 0, 0, 1]; U.uStainK = md.stain ? md.stain.k : 0; U.uMdR = W.right; U.uMdT = W.toward; U.uMdU = W.up;
  if (md.cr && sc.H.id === "skin-layers") crater(sc, sp, st, U); else { U.uCr = [0, 0, 0, 1]; U.uCrD = 0; }
}
/** Red cells carried backwards through a valve that does not close: they start on the high-pressure side, squeeze through the gap and fan out. */
function leakCells(sc, sp, F, lk, t, rm, shut) {
  const n = 26, back = V.mul(F.ax, -1), a = V.norm(V.cross(F.ax, sc.W.toward)), b = sc.W.toward, len = F.R * (1.5 + 1.1 * lk.A), tm = rm ? 0.3 : t;
  for (let i = 0; i < n; i++) { const u = (h1(i + 3) + tm * 0.9) % 1, x = lerp(-0.9 * F.R, len, u), g = x < 0 ? 0.18 + 0.35 * -x / F.R : 0.16 + 0.42 * (x / len), r = F.R * g * Math.sqrt(h1(i + 9)), an = h1(i + 21) * 6.283, k = lk.k * clamp(u * 8) * clamp((1 - u) * 5) * (0.3 + 0.7 * shut); if (k > 0.03) lump(sp, 3, V.add(F.c, V.add(V.mul(back, x), V.add(V.mul(a, Math.cos(an) * r), V.mul(b, Math.abs(Math.sin(an)) * r + F.R * 0.15)))), 0.12 * F.R * k, [0.95, 0.10, 0.06, 1], 0, sc, [1, 1, 1], V.norm([h1(i) - 0.5, h1(i + 5) - 0.5, 0.6]), i); }
}
const INS = { stem: [0, 1, 0.05], cup: [-0.8, -0.35, 0.45], liner: [-0.8, -0.35, 0.45], headImplant: [0.6, 0.65, 0.42], femoralComponent: [0, -1, 0.25], tibialTray: [0, 1, 0.25], polyethyleneInsert: [0, 0.35, 1], tracheostomyTube: [0, 0.15, 1], prosthesis: [0, -1, 0] };
/** Joint replacement: the joint is opened before the first part goes in and closed after the last one, as at operation, so no part
 * has to pass through a neighbouring bone. Hip: the femur is held out to the side. Knee: it is bent, with the tibia drawn forward. */
const EXPOSE = {
  "hip-replacement": { by: ["cup", "liner", "stem", "headImplant"], ids: ["femur", "stem", "headImplant"], soft: ["capsule"], stay: ["sciaticNerve"], at: ["neckCut", "greaterTrochanter", "femoralCanal", "calcar", "stemTip"], G: (k) => rigid(I3, [0, 0, 0], [-6.2 * k, -2 * k, 1.5 * k]) },
  "knee-replacement": { by: ["femoralComponent", "tibialTray", "polyethyleneInsert"], ids: ["tibia", "fibula", "tibialTray", "polyethyleneInsert"], soft: ["mcl", "lcl", "patellarTendon", "jointSpace", "tibialCartilage"], at: ["tibialCut"], G: (k) => rigid(rotM([1, 0, 0], 90 * k), [0, 1.7, -0.4], [0, -3 * k - 1.6 * Math.sin(Math.PI * k), 0]) }
};
function exposure(sc, P, t) {
  const E = EXPOSE[sc.H.id]; if (!E) return null;
  const w = P.expose ??= (() => { const l = P.list.filter((a) => a.do === "insert" && a.q && E.by.includes(a.q.id)); return l.length ? [Math.min(...l.map((a) => a.t)), Math.max(...l.map((a) => a.t + a.dur))] : [1e9, 1e9]; })();
  const k = ease((t - w[0] + 0.8) / 0.8) * (1 - ease((t - w[1]) / 1)); return k > 0.001 ? { ...E, G: E.G(k), k } : null;
}
function insAxis(sc, q, a) { if (a.dir !== undefined) return dir3(sc, a.dir); if (INS[q.id]) return V.norm(INS[q.id]); const d = V.sub(q.at(0), q.at(1)); return q.L > 3 * q.w ? V.norm(d) : V.norm(V.add(q.c, V.mul(sc.W.toward, q.r))); }
function crater(sc, sp, st, U) {
  const c = sp.md.cr, up = sc.W.up, h = (p) => V.dot(p, up), near = (id) => { const q = sc.S[id]; if (!q) return null; let y = -1e9; for (const [p] of q.smp) { const d = V.sub(p, c.p), l = V.len(V.sub(d, V.mul(up, V.dot(d, up)))); if (l < Math.max(c.r, 1)) y = Math.max(y, h(p)); } return y > -1e8 ? y : null; };
  const y0 = near("epidermis") ?? h(c.p), o = V.add(c.p, V.mul(up, y0 - h(c.p))), lv = ["dermis", "fat", "fascia", "muscle", "bone"].map((i) => near(i)), dB = y0 - (lv[4] ?? y0 - 4), D = Math.max(0.02, dB * 1.03 * c.A);
  U.uCr = [...o, c.r]; U.uCrD = c.A > 0.01 ? D : 0; U.uStr2 = lv.map((x) => (x === null ? -1e3 : x)); if (U.uCrD) sp.md.inst.push({ g: 0, B: [...V.mul(sc.W.right, c.r), ...V.mul(up, D), ...V.mul(V.cross(sc.W.right, up), c.r)], o, c: [c.graft || 0, c.heal || 0, 0, 1], k: 10, x: 0, y: 0, h: 0 });
}

/* ---- GPU side */
let MI = null;
function medBind(sc, S) {
  const { gl } = getGL(), P = S.P; if (!sc.bR) { sc.R ??= new Float32Array(sc.H.nv); sc.bR = gl.createBuffer(); sc.Rdirty = true; }
  gl.bindVertexArray(sc.m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, sc.bR); if (sc.Rdirty) { gl.bufferData(gl.ARRAY_BUFFER, sc.R, gl.STATIC_DRAW); sc.Rdirty = false; } gl.enableVertexAttribArray(7); gl.vertexAttribPointer(7, 1, gl.FLOAT, false, 0, 0);
  if (P.mask) { if (!P.bD) { P.bD = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, P.bD); gl.bufferData(gl.ARRAY_BUFFER, P.mask, gl.STATIC_DRAW); } else gl.bindBuffer(gl.ARRAY_BUFFER, P.bD); gl.enableVertexAttribArray(6); gl.vertexAttribPointer(6, 4, gl.UNSIGNED_BYTE, true, 0, 0); } else { gl.disableVertexAttribArray(6); gl.vertexAttrib4f(6, 0, 0, 0, 0); }
  gl.bindVertexArray(null);
}
function medUniforms(sc, S, s, t) {
  const q = s.q, m = s.m, id = sc.H.id, hs = /^heart-/.test(id), f4 = (n) => new Float32Array(n * 4), ve = f4(4), va = f4(4), vk = f4(4), mp = f4(6), mc = f4(6), mq = new Float32Array(18), mb = new Float32Array(6);
  m.ves.slice(-4).forEach((x, i) => { ve.set([...x.c, x.half], i * 4); va.set([...x.ax, x.R], i * 4); vk.set([x.disp, x.glass, x.bead ? 1 / Math.max(0.1, x.R * 2.6) : 0, 0], i * 4); });
  const L = m.mp.filter((x) => x.k > 0.004).slice(-6); L.forEach((x, i) => { mp.set([...x.p, x.r], i * 4); mc.set([x.type, clamp(x.k), x.x, x.y], i * 4); mq.set(x.q, i * 3); mb[i] = x.b * clamp(x.k * 2); });
  const cls = q.k0 === 19 || q.t === "airway" || q.t === "space" || (q.t === "vessel" && /pulm/i.test(q.id)) || /lobe|lung/i.test(q.id) ? 1 : /rib|sternum|intercost|clavic|wall|skin|pector|serrat/i.test(q.id) ? 2 : /diaphragm/i.test(q.id) ? 3 : q.t === "organ" && /abdomen/.test(id) ? 4 : /heart/i.test(q.id) ? 5 : 0;
  const F = m.vf, W1 = S.sp.md, own = W1.dil.findIndex((d) => d.id === q.id), tint = /nigra/i.test(q.id) ? V.lerp([0.15, 0.065, 0.045], [0.52, 0.36, 0.30], m.atr) : TINT[q.id], ds = m.dis;
  const thk = q.t !== "valve" && q.mo; // muscle wall that thickens into its chamber
  return { uTubeOn: !sc.H.lobes && (q.t === "vessel" || q.t === "airway") && !/trachea|main/i.test(q.id) ? 1 : 0, uLoOn: /bronchialTree|pulmonary(Art|Vein)/.test(q.id) && sc.H.lobes ? 1 : 0, uHon: (hs && !["bone", "skin"].includes(q.t)) || /^heart$/i.test(q.id) ? 1 : 0, uBcl: cls, uVn: Math.min(4, m.ves.length), uVe: ve, uVa: va, uVk: vk, uVall: m.vall, uBead: m.bead ? 2.6 : 0, uGlass: m.glass, uSolid: 0, uPaleK: m.pale, uOrg: [m.shr, thk ? 0 : m.hyp, m.col, m.atr * (id === "brain-deep" ? 0.05 : 0.17)], uAnc: m.anc || q.c, uMN: L.length, uMP: mp, uMC: mc, uMQ: mq, uMB: mb, uDlOwn: own, uFldOn: ["bone", "implant"].includes(q.t) || /skull|mening/i.test(q.id) ? 0 : 1,
    uVc: F ? [...F.c, F.R] : [0, 0, 0, 0], uVx: F ? F.ax : [0, 1, 0], uVo: F ? (S.sp.md.beat || F.semi ? m.vo : 1) : 0, uVs: F?.semi ? 1 : 0, uMo: thk ? 2 * thk * (q.t === "bone" ? m.spl : Math.min(1, m.hyp / 0.5)) : F?.mo ? 2 * F.mo * Math.max(m.vo, m.vmin || 0) : 0, uMoOn: thk || F?.mo ? 1 : 0, uSte: F ? m.ste : 0, uDs: ds ? [ds.u1, ds.k] : [0, 0], uDsA: [0, 1, 2, 3].map((i) => (ds?.a === i ? 1 : 0)), uDsB: [0, 1, 2, 3].map((i) => (ds?.b === i ? 1 : 0)), uFire: m.fire ? [m.fire.k, t - m.fire.a.t, (m.blk || m.dgn || m.dmy)?.u ?? 2, (m.blk || m.dgn || m.dmy)?.k ?? 0] : [0, 0, 2, 0], uDmy: m.dmy ? [m.dmy.k, m.dmy.u, m.dmy.w] : [0, 0, 1], uDgn: m.dgn ? [m.dgn.k, m.dgn.u] : [0, 0], uHole: m.hole ? [...m.hole.p, m.hole.r * m.hole.k] : [0, 0, 0, 0], uHoleA: m.hole ? m.hole.ax : [0, 1, 0], uTint: tint ? [...tint, 1] : [0, 0, 0, 0], uLvC: m.lvl !== null && s.fluid ? [V.dot(q.c, sc.W.right), q.r * 0.14, q.w * 0.9] : [0, 0, 1], uLvl: m.lvl !== null && s.fluid ? [1, m.lvl] : [0, 0], uRev: m.rev, uCrOn: ["skin", "fatpad", "fascia", "muscle", "vessel", "nerve", "organ"].includes(q.t) && id === "skin-layers" ? 1 : 0, uSkin: q.t === "skin" ? 1 : 0, uWvOn: q.t === "brain" && !/cerebell|brainstem|pons|medulla|midbrain/i.test(q.id) ? 1 : 0, uAir: s.fluid?.air ? 1 : 0, uAtrF: m.atr, uFat: /^heart-(chambers|long)/.test(id) ? 0 : 1, uPulm: q.t === "vessel" && /pulmonaryArt/.test(q.id) ? 1 : 0, uLoosF: q.t === "implant" ? m.loosF || 0 : 0 };
}
function medMesh() {
  if (MI) return MI; const { gl } = getGL(), buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, 80, gl.DYNAMIC_DRAW);
  const inst = [2, 3, 4, 5].map((loc, i) => ({ loc, buf, size: 3, stride: 80, offset: i * 12, div: 1 })).concat([{ loc: 6, buf, size: 4, stride: 80, offset: 48, div: 1 }, { loc: 7, buf, size: 4, stride: 80, offset: 64, div: 1 }]);
  const mk = (U, W, f) => { const P = [], N = [], I = []; for (let i = 0; i <= U; i++) for (let j = 0; j <= W; j++) { const [p, n] = f(i / U, j / W); P.push(...p); N.push(...n); if (i < U && j < W) { const k = i * (W + 1) + j; I.push(k, k + 1, k + W + 1, k + 1, k + W + 2, k + W + 1); } } return mesh([{ loc: 0, size: 3, data: new Float32Array(P) }, { loc: 1, size: 3, data: new Float32Array(N) }, ...inst.map((x) => ({ ...x }))], new Uint16Array(I)); }, T = 6.283185;
  return (MI = { buf, m: [mk(28, 18, (a, b) => { const p = [Math.sin(b * 3.14159) * Math.cos(a * T), Math.cos(b * 3.14159), Math.sin(b * 3.14159) * Math.sin(a * T)]; return [p, p]; }), mk(48, 10, (a, b) => [[Math.cos(a * T), b * 2 - 1, Math.sin(a * T)], [Math.cos(a * T), 0, Math.sin(a * T)]]), mk(48, 12, (a, b) => { const c = [Math.cos(a * T), 0, Math.sin(a * T)], n = [Math.cos(b * T) * c[0], Math.sin(b * T), Math.cos(b * T) * c[2]]; return [[c[0] * (1 + 0.2 * Math.cos(b * T)), 0.2 * Math.sin(b * T), c[2] * (1 + 0.2 * Math.cos(b * T))], n]; })] });
}
const XR = new Set([0, 1, 2, 4, 12]);   // contents of a deep vessel or airway show faintly through whatever covers them
const GHOSTK = new Set([5, 9]);   // jets and spreading blood are translucent
function medInst(S, E, ghost, xray = 0) {
  const { gl } = getGL(), L = S.sp.md.inst.filter((x) => (GHOSTK.has(x.k) || x.c[3] < 0.9 && x.k !== 10) === ghost && (!xray || XR.has(x.k) && x.xr)); if (!L.length) return; const M = medMesh(), P = program("cu-inst", IVS, IFS).use(); P.set({ ...E, ...S.sp.md.u, uBcl: S.sp.md.u.uBr[3] ? 1 : 0, uDlOwn: -1, uFldOn: 1, uTubeOn: 1, uXr: xray }); if (ghost) gl.depthMask(false);
  for (let g = 0; g < 3; g++) { const G = L.filter((x) => x.g === g); if (!G.length) continue; const D = new Float32Array(G.length * 20); G.forEach((x, i) => D.set([...x.B, ...x.o, ...x.c, x.k, x.x, x.y, x.h && /^heart-/.test(S.id) ? 1 : 0], i * 20)); gl.bindBuffer(gl.ARRAY_BUFFER, M.buf); gl.bufferData(gl.ARRAY_BUFFER, D, gl.DYNAMIC_DRAW); gl.bindVertexArray(M.m[g].vao); if (ghost && g === 1) gl.disable(gl.DEPTH_TEST); gl.drawElementsInstanced(gl.TRIANGLES, M.m[g].count, M.m[g].itype, 0, G.length); gl.enable(gl.DEPTH_TEST); } gl.bindVertexArray(null); if (ghost) gl.depthMask(true);
}

/** A tendon sheet on the surface of a muscle belly rides on it: it shrinks and bulges about the muscle's centre line, not its own. */
const RIDES = { rfCentralTendon: "rectusFemoris" };
function rideOn(sc, S, s) {
  const q = s.q, h = S.st?.[RIDES[q.id]]; if (!h || !(h.atr || h.con || h.str || h.thick)) return null;
  if (!q.ride) { const a = proj(h.q, q.at(0)), b = proj(h.q, q.at(1)), CL = new Float32Array(72); for (let i = 0; i < 24; i++) CL.set(h.q.at(a + ((b - a) * i) / 23), i * 3); q.ride = { CL, md: [a, b - a] }; }
  return { ...q.ride, s: h };
}
function parse(ab) {
  const { gl } = getGL(), n = new DataView(ab).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n))), st = 20;
  const o = 4 + n, vb = new Uint8Array(ab, o, H.nv * st), dv = new DataView(ab, o, H.nv * st), I = H.i32 ? new Uint32Array(ab.slice(o + H.nv * st, o + H.nv * st + H.ni * 4)) : new Uint16Array(ab.slice(o + H.nv * st, o + H.nv * st + H.ni * 2));
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, vb, gl.STATIC_DRAW);
  const m = mesh([{ loc: 0, buf, size: 3, type: gl.SHORT, stride: st, offset: 0 }, { loc: 1, buf, size: 1, type: gl.UNSIGNED_SHORT, norm: true, stride: st, offset: 6 }, { loc: 2, buf, size: 3, type: gl.BYTE, norm: true, stride: st, offset: 8 }, { loc: 3, buf, size: 1, type: gl.UNSIGNED_BYTE, stride: st, offset: 11 }, { loc: 4, buf, size: 2, type: gl.SHORT, stride: st, offset: 12 }, { loc: 5, buf, size: 1, type: gl.UNSIGNED_BYTE, norm: true, stride: st, offset: 16 }, { loc: 8, buf, size: 3, type: gl.UNSIGNED_BYTE, norm: true, stride: st, offset: 17 }], I);
  const pos = (i) => [dv.getInt16(i * st, true) * H.scale, dv.getInt16(i * st + 2, true) * H.scale, dv.getInt16(i * st + 4, true) * H.scale];
  const S = {}, T = H.view.toward;
  for (const id in H.S) {
    const q = { id, ...H.S[id] }; q.k0 = dv.getUint8(I[q.s] * st + 11); q.CL = new Float32Array(q.C); q.at = (u) => { const x = clamp(u) * 23, i = Math.min(22, Math.floor(x)), f = x - i; return [0, 1, 2].map((k) => lerp(q.CL[i * 3 + k], q.CL[i * 3 + 3 + k], f)); };
    // sample vertices for picking label points and attachments
    const step = Math.max(1, Math.floor(q.n / 900)) | 0; q.smp = []; for (let k = q.s; k < q.s + q.n; k += step) { const vi = I[k]; q.smp.push([pos(vi), dv.getUint16(vi * st + 6, true) / 65535, V.dot([dv.getInt8(vi * st + 8), dv.getInt8(vi * st + 9), dv.getInt8(vi * st + 10)], T) / 127, H.W ? vi : 0]); }
    q.front = (p) => { let best = p, bs = 1e9; for (const [x, , f] of q.smp) { const d = V.sub(x, p), z = V.dot(d, T), l2 = V.dot(d, d) - z * z; const c = l2 + (f < 0.15 ? 1.2 : 0) - 0.12 * z; if (c < bs) { bs = c; best = x; } } return best; };
    S[id] = q;
  }
  const bones = Object.values(S).filter((q) => q.t === "bone");
  for (const q of Object.values(S)) if (BANDS.has(q.t) || q.t === "bursa" || q.t === "fatpad") q.att = [0, 1].map((e) => { const p = q.at(e); let b = null, d = 1e9; for (const x of bones) for (const [y] of x.smp) { const l = V.len(V.sub(y, p)); if (l < d) { d = l; b = x.id; } } return { id: b, p }; });
  const med = Object.values(S).some((q) => MEDT.has(q.t) || (q.k0 > 17 && q.k0 < 31));
  return { H, m, S, A: H.A, W: H.view, prep: new WeakMap(), raw: { dv, I, st, scale: H.scale }, med, wg: H.W || null };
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
const DUR = { _: 0.7, stress: 1.6, bleed: 1.8, effuse: 1.4, pressure: 1.4, scatter: 2.4, herniate: 1.6, haematoma: 1.3, degenerate: 1.2, swell: 1.1, inflame: 1.1, camera: 1.2, tear: 0.9, fracture: 0.7, move: 1, stretch: 1, impact: 1, pain: 0.5, label: 0.4, arrow: 0.5, separate: 1, ...MDUR };
DUR.cleft = 1.2; DUR.sac = 1.6;
const HOT = { blood: [0.30, 0.012, 0.010], inflame: [0.85, 0.13, 0.05], bruise: [0.32, 0.02, 0.035], chalk: [0.98, 0.96, 0.88], raw: [0.48, 0.10, 0.06], bone: [0.80, 0.70, 0.52], stress: [0.95, 0.20, 0.06] };
function plan(sc, phase, warn) {
  let P = sc.prep.get(phase); if (P) return P;
  const list = [], first = {}, last = {}, moved = new Set(), P0 = { med: sc.med, ch: {}, mask: null, need: new Set() }; let idx = 0;
  const pt = (at) => (typeof at === "string" && sc.A[at] ? sc.A[at] : null);
  for (const a0 of phase.actions || []) {
    const a = { ...a0, i: idx++, dur: a0.dur > 0 ? a0.dur : DUR[a0.do] ?? DUR._ };
    if (!Number.isFinite(a.t)) continue;
    a.pt = pt(a.at); const q = a.target ? sc.S[a.target] : null; if (q) remap(sc, a, q, pt); a.med = !!q && (isMed(a.do, q.t) || (a.do === "bleed" && /subarach/i.test(q.id)) || (a.do === "lesion" && q.t === "nerve" && (a.type === "tumour" || sc.H.id === "brain-base"))); if (q && !a.pt && (q.t === "muscle" || a.at === undefined) && !["move", "rotate"].includes(a.do)) a.pt = pt(SITE[`${sc.H.id}:${a.target}`]);
    if (a.target && !q) { warn(`3-D scene "${sc.H.id}" has no "${a.target}" (${a.do})`); continue; }
    if (typeof a.at === "string" && !a.pt) warn(`3-D scene "${sc.H.id}" has no anchor "${a.at}"`);
    if (q) {
      a.q = q; if (!["fade", "hide", "unhighlight"].includes(a.do) && !(["beat", "breathe", "fibrillate"].includes(a.do) && q.g > 0) && !(q.k0 === 19 && q.g > 0 && ["label", "highlight", "pulse", "oedema", "recover", "swell"].includes(a.do))) { first[q.id] ??= a.t; last[q.id] = a.t + a.dur; }
      if (["move", "rotate"].includes(a.do)) moved.add(q.id);
      const s = a.pt ? (q.t === "muscle" ? nearU(q, a.pt) : proj(q, a.pt)) : typeof a.at === "number" ? clamp(a.at, 0.02, 0.98) : 0.5; a.s = s;
      if (!a.pt) a.fp = ["herniate", "fissure"].includes(a.do) ? V.add(q.c, V.mul(dir3(sc, "posterior"), q.w * 0.75)) :  a.do === "avulse" ? q.at(a.end === "from" ? 0 : 1) : ["label", "highlight"].includes(a.do) && a.at === undefined ? null : q.at(s); else a.fp = a.pt;
    }
    if (a.to && typeof a.to === "string") a.tp = pt(a.to); if (a.med) { P0.med = true; try { medPlan(sc, a, P0); } catch (e) { warn(`${a.do} on ${a.target}: ${e.message}`); } }
    list.push(a);
  }
  list.sort((x, y) => x.t - y.t || x.i - y.i);
  // callouts: newest per structure, at most three at once
  const labels = [], foc = {}, act = [], ahead = {}; for (const a of list) if (a.q && a.pt && !["move", "camera"].includes(a.do)) ahead[a.q.id] ??= a.pt;
  for (const a of list) {
    if (a.q && a.fp && !["label", "highlight"].includes(a.do)) foc[a.q.id] = a.fp;
    const text = a.do === "label" ? a.text || a.label : !["arrow", "camera"].includes(a.do) ? a.label : null; if (!text) continue;
    const L = { key: a.q ? a.q.id : `s${a.i}`, at: a.at, q: a.q, text: String(text), t0: a.t, t1: Infinity, p: cavPt(sc, list, a) || (a.do === "label" && a.pt) || lobePt(sc, list, a) || (a.q && foc[a.q.id]) || a.pt || (a.q && ahead[a.q.id]) || (a.q?.t === "space" ? V.add(a.q.c, V.mul(sc.W.up, a.q.r * 0.45)) : null) || (a.q ? a.q.front(a.q.at(0.5)) : null) };
    const same = act.findIndex((x) => x.key === L.key); if (same >= 0) act.splice(same, 1)[0].t1 = L.t0; if (act.length >= 3) act.shift().t1 = L.t0; act.push(L); labels.push(L);
  }
  // structures buried behind bone are shown through a cutaway that opens as they become the subject
  for (const L of labels) if (L.q) for (const a of list) if (a.q === L.q && a.t > L.t0 && (a.do === "hide" || (a.do === "fade" && finite(a.to, 1) <= 0.06))) L.t1 = Math.min(L.t1, a.t); // no label on something that has been taken away
  const wins = []; for (const a of list) if (a.q && !["fade", "hide", "unhighlight", "reset"].includes(a.do) && DEEP.has(a.q.id) && sc.H.id !== "lumbar-axial") { const l = wins[wins.length - 1]; if (l?.q === a.q) continue; if (l) l.t1 = a.t; { const c = sc.A.canalL4L5 && nearU(a.q, sc.A.canalL4L5); wins.push({ q: a.q, t0: a.t, t1: Infinity, u: c === undefined ? [0.04, 0.96] : [Math.max(0.02, c - 3.2 / a.q.L), Math.min(0.98, c + 3.2 / a.q.L)], r: c === undefined ? 0 : 1.15 }); } }
  const thin = {}; for (const a of list) if (a.q && a.q.t !== "bone" && a.q.t !== "space" && !(["muscle", "fascia"].includes(a.q.t)) && !["fade", "hide", "unhighlight", "reset"].includes(a.do) && !CONT.has(a.do) && a.q.t !== "valve" && !(a.q.k0 === 19 && ["label", "highlight", "oedema", "recover"].includes(a.do))) for (const o of covers(sc, a.q)) thin[o] ??= { t: a.t, by: a.q.id };
  for (const o in thin) thin[o].k = first[o] === undefined ? 0.14 : 0.42;
  for (const o in thin) if (first[o] !== undefined) thin[o].k = 0.55;
  P = { ...P0, thin, wins, list, labels, first, last, moved, end: phase.duration || 9 }; sc.prep.set(phase, P); return P;
}
/** Soft structures that lie in front of q, with the share of q each one covers. */
function covers(sc, q) {
  if (q.cov) return q.cov; const { right, up, toward } = sc.W, cell = 0.4, k = (p) => `${Math.round(V.dot(p, right) / cell)},${Math.round(V.dot(p, up) / cell)}`, out = [], mine = q.smp.filter((x) => x[2] > 0);
  for (const id in sc.S) { const o = sc.S[id]; if (o === q || o.id.startsWith(q.id) || q.id.startsWith(o.id) || ["bone", "cartilage", "space", "disc", "brain", "physis", "valve", "implant"].includes(o.t) || (o.t === "organ" && !(o.k0 === 19 && (["airway", "vessel"].includes(q.t) || q.k0 === 19))) || (o.t === "airway" && q.t === "organ") || (o.t === "vessel" && ["organ", "brain"].includes(q.t)) || sc.H.id === "skin-layers") continue; const g = new Map(); for (const [p, , f] of o.smp) if (f > 0) { const c = k(p), z = V.dot(p, toward); if (!(g.get(c) >= z)) g.set(c, z); } let h = 0; for (const [p] of mine) if ((g.get(k(p)) ?? -1e9) > V.dot(p, toward) + 0.06) h++; if (mine.length && h / mine.length > 0.18) out.push(o.id); }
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
  const st = {}, sp = { md: newMed(), arrows: [], impacts: [], pains: [], cam: { p: [0, 0, 0], z: 1 }, shake: 0, extra: [], flash: 0, wedge: 0 };
  const { toward, up } = sc.W;
  for (const id in sc.S) {
    const q = sc.S[id], g = q.g; let op = g ?? 1;
    if (g !== undefined && P.first[id] !== undefined && (q.t !== "space" || g > 0)) {
      const veil = q.t === "muscle" && !(g > 0) && P.list.some((a) => a.do === "fracture" && a.t < P.first[id]); const full = veil ? 0.38 : { capsule: 0.42, fascia: 0.6, muscle: 1, bursa: 0.75, fatpad: 0.95, physis: 1, space: 0.75 }[q.t] ?? 1; op = lerp(g, full, ease((t - P.first[id] + 0.7) / 0.9));
      // superficial tissue that has made its point thins out so deeper events can be seen
      if (g < 0.5 && ["muscle", "capsule", "fascia"].includes(q.t)) { const later = P.list.find((a) => a.q && a.q.id !== id && a.t > P.last[id] + 0.3 && !["muscle", "fascia"].includes(a.q.t)); if (later) op = lerp(op, q.t === "muscle" ? 0.45 : 0.16, ease((t - later.t + 0.3) / 1)); }
    }
    st[id] = { q, op, glow: 0, pulse: 0, irr: 0, spasm: 0, infl: 0, swell: 0, thick: 0, str: 0, con: 0, atr: 0, deg: 0, mv: [0, 0, 0], rot: null, spots: [], cut: null, frac: null, pinch: 0, ps: 0.5, fluid: null, her: null, occ: -1, shear: 0, press: 0, m: P.med ? newS() : null };
  }
  for (const a of P.list) {
    if (t < a.t) continue;
    const age = t - a.t, p = ease(age / a.dur), q = a.q, s = q && st[q.id], R = q ? Math.max(0.12, q.w) : 1;
    const spot = (pos, r, c, k) => s.spots.push({ p: pos, r, c, a: k * p });
    if (a.med) { if (a.st !== false) { const n0 = sp.md.inst.length; medState(sc, P, a, s, sp, st, t, age, p, rm); if (s) for (let i = n0; i < sp.md.inst.length; i++) sp.md.inst[i].own = s; } continue; }
    if (a.do === "reset" && s?.m) medReset(s, p, 0);
    switch (a.do) {
      case "camera": { const to = a.pt || (q ? q.at(0.5) : [0, 0, 0]), z = clamp(a.zoom ?? 1.4, 0.6, 3.2); sp.cam = { p: V.lerp(sp.cam.p, Math.abs(z - 1) <= 0.001 ? [0, 0, 0] : to, p), z: lerp(sp.cam.z, z, p), yaw: lerp(sp.cam.yaw || 0, a.yaw ?? sp.cam.yaw ?? 0, p), pitch: lerp(sp.cam.pitch || 0, a.pitch ?? sp.cam.pitch ?? 0, p) }; break; }
      case "arrow": sp.arrows.push({ a, age, p: ease(age / 0.5) }); break;
      case "cleft": s.cleft = { p: a.fp || q.c, r: (a.rad || 0.85) * clamp(0.4 + 0.6 * (a.amount ?? 1)) * p }; break;   // back of the vertebral ring left open (spina bifida)
      case "sac": sp.extra.push({ k: "sac", p: a.fp || q.c, a: p, A: a.amount ?? 1 }); break;   // fluid-filled sac with nerve tissue bulging through the cleft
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
      case "reset": { const k = 1 - p; s.mv = V.mul(s.mv, k); if (s.rot) s.rot.deg *= k; for (const n of ["str", "con", "spasm", "pinch", "irr", "swell", "infl", "glow", "pulse", "press"]) s[n] *= k; if (s.frac) s.frac.k *= k; if (s.wcr) { s.wcr *= k; s.whl = p; } if (s.her) s.her.k *= k; if (s.fluid) s.fluid.a *= k; for (const x of s.spots) x.a *= 0.35 + 0.65 * k; break; }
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
      case "fracture": if (a.pattern === "vertebral-wedge") { if (sc.wg?.id !== q.id) { s.glow = Math.max(s.glow, p); break; } sp.wedge = lerp(sp.wedge, clamp(a.amount ?? 0.35, 0.1, 0.6), p); s.wcr = p; spot(V.add(V.add(sc.wg.hinge, V.mul(sc.wg.ant, sc.wg.D * 0.8)), V.mul(sc.wg.up, -0.36 * sc.wg.H)), 1.05, HOT.blood, 0.5); break; } s.frac = { pat: a.pattern || "transverse", p: a.pt || (q.t === "physis" ? q.at(0.5) : q.at(0.5)), k: p, disp: !!a.displaced }; if (q.t === "physis") physisBone(sc, st, q, s, a, p, "I"); else spot(a.pt || q.at(0.5), Math.min(1.6, R * 0.8), HOT.blood, 0.75); break;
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
  if (P.med) medFinish(sc, P, st, sp, t, rm);
  // rigid transforms for bones, then everything attached follows
  const T = {}, own = (s) => { const c = pivotOf(sc, s.q); return s.rot || V.len(s.mv) ? rigid(s.rot ? rotM(toward, s.rot.deg) : I3, c, s.mv) : ID; };
  for (const id in st) T[id] = own(st[id]);
  const link = sc.H.id.startsWith("knee") ? { ...LINK, tibia: [...LINK.tibia, "fibula"] } : LINK;
  for (const b in link) if (T[b]) for (const c of link[b]) if (T[c]) { if (P.moved.has(b) || !P.moved.has(c)) { T[c] = T[b]; P.moved.delete(c); } else if (/^femoralHead$/.test(c)) T[b] = T[c]; }
  if (T.ulna && T.radius && P.list.some((a) => a.q?.id === "ulna" && a.tp)) T.radius = T.ulna;
  if (T.humeralCartilage && T.humerus === T.humeralCartilage) for (const c of LINK.humerus) if (T[c] && !P.moved.has(c)) T[c] = T.humerus;
  const ex = P.med && exposure(sc, P, t); if (ex) { for (const id of ex.ids) if (T[id]) T[id] = compose(ex.G, T[id]); for (const id of ex.soft) if (st[id]) st[id].op *= 1 - ex.k; sp.expose = ex; }
  const boneT = (e) => { if (!e?.id) return ID; const s = st[e.id], base = T[e.id]; if (s?.frac?.T && sideOf(s.frac, e.p) < 0) return compose(base, s.frac.T); return base; };
  for (const id in st) { const f = st[id].frac; if (f) prepFrac(sc, st[id], f, up); }
  for (const id in st) { const s = st[id]; s.T0 = s.T1 = T[id]; if (s.q.att && !P.moved.has(id)) { s.T0 = boneT(s.q.att[0]); s.T1 = s.cut?.av === 1 ? s.T0 : boneT(s.q.att[1]); if (s.cut?.av === 0) s.T0 = s.T1; } }
  for (const id of ex?.stay || []) if (st[id]) st[id].T0 = st[id].T1 = ID;
  let win = null; const mvd = P.list.find((a) => a.q?.t === "bone" && ["move", "rotate"].includes(a.do)), wk = mvd ? 1 - ease((t - mvd.t) / 0.5) : 1;
  for (const w of P.wins) { const k = ease((t - w.t0 + 0.5) / 0.9) * (1 - ease((t - w.t1 + 0.5) / 0.5)) * wk; if (k > 0.01) win = { q: w.q, k, u: w.u, r: w.r }; }
  return { st, sp, win, P, id: sc.H.id };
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
  if (f.m === 3 && !neck && q.t === "bone") {   // shaft broken into five pieces: both shaft ends and three loose fragments between them
    const u = proj(q, f.p), c = q.at(u), R = q.smp.map(([x]) => { const d = V.sub(x, c), h = V.dot(d, ax); return Math.abs(h) < 1.2 ? V.len(V.sub(d, V.mul(ax, h))) : 0; }).filter((x) => x > 0).sort((a, b) => a - b), rr = R[R.length >> 1];
    if (rr > 0.15 && q.L > 9 * rr) {
      f.m = 9; f.p = c; f.r = rr; f.T = null; const k = f.k, fwd = V.mul(sc.W.toward, 1);
      if (f.disp) {
        f.T = rigid(rotM(sc.W.toward, 8 * k), c, V.add(V.mul(side, 0.55 * rr * k), V.mul(ax, -0.45 * rr * k)));
        const M = (o, a2, deg, d) => { const p0 = V.add(c, V.mul(o, rr * 0.8)); return rigid(rotM(a2, deg * k), p0, V.mul(V.add(V.mul(o, d), V.mul(ax, -0.2)), rr * k)); }, a1 = V.norm(V.add(V.mul(side, 0.9), V.mul(fwd, 0.55))), a3 = V.norm(V.add(V.mul(side, -0.95), V.mul(fwd, 0.45)));
        f.Tm = [M(a1, V.norm(V.add(fwd, V.mul(ax, 0.4))), 19, 1.0), M(V.mul(fwd, -1), side, 12, 0.5), M(a3, V.norm(V.add(fwd, V.mul(ax, -0.5))), -15, 0.75)];
      }
      return;
    }
  }
  if (f.m === 4) { f.r = f.apo ? f.apo : f.tend ? Math.min(0.42, q.w * 0.5) : q.w < 1 ? Math.max(0.16, q.w * 0.55) : f.small ? 0.5 : 0.85; f.T = { R: I3, t: V.mul(f.along || V.norm(V.add(sc.W.toward, V.mul(up, 0.5))), (f.apo ? 0.3 : 0.25 + 0.6 * f.r) * f.k) }; }
  else if (neck && f.disp) f.T = f.pat === "physis" ? rigid(rotM(sc.W.toward, -5 * f.k), f.p, V.mul([-0.45, 0.75, 0.55], 1.0 * f.k)) : rigid(rotM(sc.W.toward, -7 * f.k), f.p, V.mul([-0.12, 1, 0], 1.25 * f.k));
  else if (f.disp && ![5, 6, 7].includes(f.m)) f.T = rigid(rotM(sc.W.toward, 9 * f.k * (f.m === 8 ? 0.4 : 1)), f.p, V.add(V.mul(side, 0.42 * r * f.k * (f.pat === "physis" ? 0.7 : 1)), V.mul(ax, (f.m === 3 ? 0.10 : -0.12) * r * f.k + 0.04)));
}
/** Same side test as the shader (without the jagged noise): < 0 = moving fragment. */
function sideOf(f, p) { const d = V.sub(p, f.p); if (f.m === 9) return -V.dot(d, f.ax); if (f.m === 4) return V.len(d) - f.r; if (f.m === 2) { const h = V.dot(d, f.ax), a = Math.atan2(V.dot(d, V.cross(f.ax, f.side)), V.dot(d, f.side)); return -(h - 1.3 * f.r * Math.sin(a)); } return -V.dot(d, f.n); }

/* ---- vertebral wedge collapse (scenes baked with weights: header W, vertex attribute 8). k = share of the front height that is lost. */
const wedgeU = (sc, k) => { const w = sc.wg; return w && k > 0 ? { uWH: [...w.hinge, Math.atan((k * w.H) / w.D)], uWU: [...w.up, 0.55 * k * w.H], uWA: [...w.ant, 0.42 * k] } : { uWH: [0, 0, 0, 0], uWU: [0, 1, 0, 0], uWA: [0, 0, 1, 0] }; };
function wedgePt(sc, k, p) {
  if (!sc.wg || !(k > 0) || !p) return p; const w = sc.wg, C = (sc.wgc ??= new Map()), key = p.map((x) => x.toFixed(2)).join(); let x = C.get(key);
  if (!x) { let b = 0, d = 1e9; for (const q of Object.values(sc.S)) if (q.g !== 0) for (const m of q.smp) { const l = V.len(V.sub(m[0], p)); if (l < d) { d = l; b = m[3]; } } x = [0, 1, 2].map((i) => sc.raw.dv.getUint8(b * sc.raw.st + 17 + i) / 255); C.set(key, x); }
  const U = wedgeU(sc, k), a = (x[0] - 0.25) * U.uWH[3], d = V.sub(p, w.hinge), h = V.dot(d, w.up), f = V.dot(d, w.ant), c = Math.cos(a), s = Math.sin(a);
  return V.add(p, V.add(V.mul(w.up, h * c - f * s - h - U.uWU[3] * x[1]), V.mul(w.ant, h * s + f * c - f + U.uWA[3] * x[2])));
}

/* ---- medical shader chunks */
const MFIELD = `uniform vec4 uHv,uHa,uHk,uHi,uBr; uniform float uHiK; uniform int uBcl,uDlOwn; uniform float uFldOn; uniform vec4 uDl[3]; uniform float uDlK[3]; uniform vec4 uMs[3]; uniform float uMk[3]; uniform vec4 uCl[3]; uniform vec3 uClA[3]; uniform float uClK[3],uTubeOn;
vec3 field(vec3 p,float hon,float tm){ if(uTubeOn>.5){ float bw=0.; vec3 ba=p; for(int i=0;i<3;i++) if(uClK[i]>0.){ float w=uClK[i]*smoothstep(uCl[i].w*1.25,uCl[i].w*.55,length(p-uCl[i].xyz)); if(w>bw){ bw=w; ba=uClA[i]; } } vec3 bd=p-ba; float bl=length(bd)+1e-3; p=ba+bd/bl*(bl<3.6?bl:mix(bl,3.6+(bl-3.6)*.2,bw)); } vec3 r=p;
 if(uFldOn>.5) for(int i=0;i<3;i++){ if(uDlK[i]>0.){ vec3 d=p-uDl[i].xyz; float l=length(d)/uDl[i].w; r+=d*uDlK[i]*(i==uDlOwn?1.:smoothstep(1.9,.9,l)); } if(uMk[i]>0.){ vec3 d=p-uMs[i].xyz; float l=length(d)+1e-3; r+=d/l*uMk[i]*exp(-pow(l/uMs[i].w,2.)*1.2)*smoothstep(0.,uMs[i].w*.3,l); } }
 if(hon>.5){ vec3 d=p-uHv.xyz; float l=length(d)/uHv.w,w=smoothstep(1.55,.95,l); if(uHiK>0.) w*=1.-uHiK*smoothstep(1.25,.45,length(p-uHi.xyz)/uHi.w);
  r-=d*.17*uHk.x*w; float qv=vnoise(p*1.5+vec3(tm*7.,0.,tm*5.))-.5; r+=normalize(d+1e-4)*w*uHk.z*.42*qv;
  if(uHk.y+uHk.w>0.){ vec3 e=p-uHa.xyz; float m=length(e)/uHa.w,v=smoothstep(1.35,.9,m)*(1.-.6*w); r-=e*.12*uHk.y*v; r+=normalize(e+1e-4)*v*uHk.w*.34*(vnoise(p*2.3+vec3(0.,tm*11.,tm*8.))-.5); } }
 if(uBr.x>0.&&uBcl>0){ float H=max(uBr.y-uBr.z,.1),k=uBr.x,s=clamp((uBr.y-p.y)/H,0.,1.);
  if(uBcl==1){ r.y-=uBr.w*k*s*s*1.15; r.x+=p.x*.045*k*smoothstep(0.,.4,s); r.z+=p.z*.05*k*s; }
  else if(uBcl==2){ r.x+=p.x*.045*k; r.y+=uBr.w*.30*k*clamp(abs(p.x)/8.,0.,1.); r.z+=p.z*.06*k; }
  else if(uBcl==3){ r.y-=uBr.w*k*1.1*smoothstep(0.,1.,s)*smoothstep(uBr.z-H*.35,uBr.z+H*.12,p.y); }
  else if(uBcl==4){ r.y-=uBr.w*k*.6*exp(-max(uBr.z-p.y,0.)*.09); }
  else r.y-=uBr.w*k*.3; }
 return r; }
`;
const MEDV = "";
/* skin section: a swollen layer thickens and lifts everything above it as one block, so neighbouring layers, vessels, nerves and hairs stay in contact.
   Interfaces are height = c + g·exp(-x²/2a² - z²/46) in scene coordinates (same surfaces as build_scenes_neuro.py skin_layers). */
const LAYER = (() => { const o = -0.78, i = { yb: [-2.0 + o, 2.05, 2.5], yf: [0.35 + o, 0.75, 3.0], fa: [0.48 + o, 0.75, 3.0], yt: [2.10 + o, 0.42, 3.4], yd: [3.42 + o, 0.30, 3.6], ys: [3.78 + o, 0.30, 3.6] }; return { muscle: [i.yb, i.yf, 1.05], fascia: [i.yf, i.fa, 0.13], fat: [i.fa, i.yt, 1.4], dermis: [i.yt, i.yd, 1.2], epidermis: [i.yd, i.ys, 0.36] }; })();
function layerLift(S) { const A = new Float32Array(16), B = new Float32Array(16); let n = 0; for (const id in LAYER) { const w = S.st[id]?.swell || 0; if (w < 0.004 || n > 3) continue; const [b, t, h] = LAYER[id]; A.set([w * (0.08 + 0.26 * h), ...b], n * 4); B.set([...t, 0], n * 4); n++; } return { uSwA: A, uSwB: B }; }
const MSHARE = `uniform vec2 uDs; uniform vec3 uDmy; uniform vec2 uDgn;
float dmPatch(float u,float ul){ if(uDmy.x<=0.) return 0.; float a=smoothstep(uDmy.z,uDmy.z*.7,abs(u-uDmy.y)); return uDmy.x*a*(uDmy.z>.5?smoothstep(.40,.50,vnoise(vec3(ul*.75,3.,1.))):1.); }
float dsBand(vec2 d){ return uDs.y<=0.?0.:uDs.y*smoothstep(.40,.60,d.x)*smoothstep(uDs.x+.01,uDs.x-.02,d.y); }
`;
const MEDVF = MFIELD + MSHARE + `uniform vec4 uDsA,uDsB; uniform vec3 uMdT; uniform float uHon,uVall,uBead,uGlass; uniform int uVn,uMN; uniform vec4 uVe[4],uVa[4],uVk[4],uPaleK,uOrg,uMP[6],uMC[6],uVc; uniform vec3 uAnc,uVx; uniform float uMB[6]; uniform float uVo,uSte,uVs,uMo,uMoOn,uLoOn; uniform vec4 uLoA[5],uLoB[5],uLoS[5]; out float vLoH; uniform vec4 uSwA[4],uSwB[4];
vec3 medCol(int k,vec3 c){ return k==18?vec3(.200,.030,.022): k==19?vec3(.36,.145,.135): k==20?vec3(.56,.42,.35): k==21?vec3(.72,.60,.48): k==22?vec3(.27,.050,.030): k==23?vec3(.62,.34,.27): k==24?vec3(.50,.52,.55): k==25?vec3(.74,.78,.76): k==26?vec3(.68,.46,.30): k==27?vec3(.68,.42,.30): k==28?vec3(.70,.36,.30): k==29?vec3(.74,.66,.56): k==30?vec3(.54,.36,.31): k==15?vec3(.66,.41,.30): c; }
vec3 medical(vec3 p,vec3 nn,float u){ float ul=u*uLen; vGl=uGlass; vPale=dot(aD,uPaleK); vDs=vec2(dot(aD,uDsA),dot(aD,uDsB)); vVl=0.;
 if(uVall!=0.) p+=nn*aR*uVall*(uBead>0.?.72+.38*sin(ul*uBead*2.4):1.);
 for(int i=0;i<4;i++){ if(i>=uVn) break; vec3 d=vP-uVe[i].xyz; float z=dot(d,uVa[i].xyz)/uVe[i].w,l=length(d); float w=exp(-z*z*1.4)*smoothstep(uVe[i].w*2.2+uVa[i].w*2.4,uVe[i].w*1.7+uVa[i].w*1.7,l); float bd=uVk[i].z>0.?.75+.35*sin(dot(d,uVa[i].xyz)*uVk[i].z*6.283):1.; p+=nn*(uVk[i].x>0.?uVa[i].w:min(aR,uVa[i].w*1.6))*uVk[i].x*w*bd; vGl=max(vGl,uVk[i].y*smoothstep(.10,.42,w)); }
 float dm=dmPatch(u,ul); if(dm>0.) p-=nn*aR*.42*dm; if(uDgn.x>0.) p-=nn*aR*uDgn.x*smoothstep(uDgn.y-.01,uDgn.y+.03,u)*(.16+.55*smoothstep(.38,.62,vnoise(vec3(ul*1.9,1.,1.)))); p+=nn*aR*.38*dsBand(vDs);
 if(uOrg.w>0.) p=mix(p,uCen+(p-uCen)*.97,uOrg.w*3.)-nn*uOrg.w*(1.-smoothstep(.75,.95,dot(nn,uMdT))); if(uOrg.y!=0.) p+=nn*uOrg.y; if(uOrg.x>0.) p=uAnc+(p-uAnc)*(1.-uOrg.x)+nn*uOrg.x*(vnoise(vP*2.2)-.5)*.8;
 if(uOrg.z>0.){ vec3 q=uAnc+(p-uAnc)*vec3(.40,.50,.46)+nn*(vnoise(vP*1.4)-.5)*.9; p=mix(p,q,uOrg.z); }
 for(int i=0;i<6;i++){ if(i>=uMN) break; if(uMB[i]!=0.) p+=nn*uMB[i]*(.6+.8*vnoise(vP*2.5))*smoothstep(1.,.45,length(vP-uMP[i].xyz)/uMP[i].w); }
 if(uMoOn>.5){ p+=(aX-.5)*uMo+nn*uSte*(.05+.13*vnoise(vP*4.)); }
 else if(uVc.w>0.){ vec3 d=vP-uVc.xyz; float a=dot(d,uVx),R=uVc.w; vec3 rr=d-uVx*a; float l=length(rr); vec3 ro=rr/(l+1e-3);
  if(uVs>.5){ float f=smoothstep(-.7*R,.6*R,a)*smoothstep(R*1.15,R*.75,l); p+=ro*max(R*.92-l,0.)*.72*uVo*f+uVx*R*.18*uVo*f; }
  else { float sh=1.-uVo,f=smoothstep(-.1*R,.7*R,a)*smoothstep(2.6*R,1.1*R,a); p+=ro*(.16*R*uVo-.30*l*sh)*f-uVx*.34*R*sh*f; }
  p+=nn*uSte*(.04+.12*vnoise(vP*4.))*smoothstep(2.*R,1.*R,abs(a)); vVl=0.; }
 vLoH=0.; if(uLoOn>.5){ int i=int(aX.x*255.+.5)-1; if(i>=0&&i<5){ vec3 an=uLoA[i].xyz,ce=uLoB[i].xyz; float sh=uLoS[i].x,co=uLoB[i].w; if(sh>0.){ vec3 cc=an+(ce-an)*(1.-sh); p=an+(p-an)*(1.-sh); p=mix(p,cc+(p-cc)*.84,smoothstep(0.,.08,sh)*smoothstep(1.5,5.,length(p-an))); } if(co>0.){ vec3 sq=vec3(.40,.50,.46),cc=an+(ce-an)*sq; vec3 q=cc+(an+(p-an)*sq-cc)*.80; p=mix(p,q,co); } float ds=length(vP-an); vLoH=uLoA[i].w>0.?step(mix(16.,2.6,uLoA[i].w),ds):0.; } }
 for(int i=0;i<4;i++) if(uSwA[i].x>0.){ float gz=exp(-p.z*p.z/46.),b=uSwA[i].y+uSwA[i].z*exp(-p.x*p.x/(2.*uSwA[i].w*uSwA[i].w))*gz,t=uSwB[i].x+uSwB[i].y*exp(-p.x*p.x/(2.*uSwB[i].z*uSwB[i].z))*gz; p.y+=uSwA[i].x*clamp((vP.y-b)/(t-b),0.,1.); }
 return field(p,uHon,uTime); }
`;
const MEDD = MSHARE + `in float vLoH; in float vGl,vPale,vVl; in vec2 vDs; uniform int uMN; uniform vec4 uMP[6],uMC[6],uHole,uTint,uWv,uStain,uCr,uFire; uniform vec3 uMQ[6],uHoleA,uMdR,uMdT,uMdU; uniform vec2 uLvl; uniform vec3 uLvC; uniform float uRev,uCrOn,uCrD,uWvK,uWvOn,uStainK,uSolid,uSte,uAir,uAtrF,uSkin; uniform vec4 uOrg;
vec3 wd(vec3 p){ return vec3(h31(p),h31(p+17.3),h31(p+41.7)); }
vec2 worley(vec3 x){ vec3 i=floor(x),f=fract(x); vec2 m=vec2(9.); for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){ vec3 g=vec3(a,b,c); vec3 r=g+wd(i+g)*.9-f; float d=dot(r,r); if(d<m.x){ m.y=m.x; m.x=d; } else if(d<m.y) m.y=d; } return sqrt(m); }
vec3 nz3(vec3 p){ return vec3(vnoise(p),vnoise(p+9.),vnoise(p+17.))-.5; }
void medDiscard(bool back){ if(vU>uRev||vLoH>.5) discard; if(uLvl.x>.5){ if(dot(vP,uMdU)>uLvl.y+uLvC.y*pow(abs(dot(vP,uMdR)-uLvC.x)/uLvC.z,2.)+(vnoise(vP*.6)-.5)*.12) discard; }
 if(uCrOn>.5&&uCrD>0.){ vec3 d=vP-uCr.xyz; float y=dot(d,uMdU); vec3 e=d-uMdU*y; float l=length(e)/uCr.w; l+=(vnoise(e*1.7+3.)-.5)*.18; if(l<1.&&y>-uCrD*sqrt(1.-l*l)) discard; }
 if(uHole.w>0.){ vec3 d=vP-uHole.xyz; float hs=length(uHoleA); vec3 hA=uHoleA/hs; float a=dot(d,hA); float l=length(vec2(a*.5,length(d-hA*a)*1.3))/uHole.w+(vnoise(vP*6./max(uHole.w,.15))-.5)*(hs>1.5?.16:.7); if(hs>2.5) l=abs(a)<(hs-3.)*10.?length((d-hA*a)-uMdT*max(0.,dot(d-hA*a,uMdT)))*1.3/uHole.w+(vnoise(vP*3.)-.5)*.05:2.; if(l<1.) discard; } }
`;
const MEDF = MEDD + `uniform float uFat; void medMat(int k,bool back,float ul,float ns,float fib,inout vec3 n,inout vec3 c,inout float rough,inout float spec,inout float sss,inout float metal){
 if(uTint.a>.5) c=uTint.rgb;
 if(k==18){ vec3 D=normalize(vec3(.62,-.66,.42)); vec3 q=vP-D*dot(vP,D)*.86; float f=vnoise(q*6.)*.5+vnoise(q*14.)*.5; c*=.52+.95*f; n=normalize(n+nz3(q*9.)*.13); if(!back&&uFat>.5){ float fat=smoothstep(.56,.78,fbm(vP*1.5+3.)*.75+vnoise(vP*6.)*.12+(1.-vAO)*.55); c=mix(c,vec3(.50,.32,.12)*(.72+.5*vnoise(vP*6.)),fat*.72); float vs=smoothstep(.022,.006,abs(vnoise(vP*1.15+5.)-.5))*smoothstep(.42,.55,vnoise(vP*.8+2.)); c=mix(c,vec3(.16,.012,.03),vs*.6); } else c*=.62; rough=.25; spec=.055; sss=.4; }
 else if(k==19){ vec2 w=worley(vP*1.05); float e=smoothstep(.0,.085,w.y-w.x); float al=vnoise(vP*11.); c*=.80+.26*al+.14*vnoise(vP*1.3); c=mix(vec3(.36,.15,.16),c,.50+.50*e); c*=1.-.30*smoothstep(.62,.76,vnoise(vP*4.3+7.)); n=normalize(n+nz3(vP*10.)*.32+nz3(vP*2.4)*.16); if(back) c*=.55; rough=.36; spec=.045; sss=.75; }
 else if(k==20){ float rg=sin(ul*13.5); c=mix(vec3(.50,.20,.17),c,smoothstep(-.35,.25,rg)); c*=.85+.25*vnoise(vP*6.); n=normalize(n+nz3(vP*5.)*.08); if(back) c=vec3(.42,.13,.11)*(.8+.3*vnoise(vP*5.)); rough=.28; spec=.05; sss=.5; }
 else if(k==21){ c*=.72+.42*fib; c=mix(c,vec3(.74,.64,.46)*(.55+.75*vnoise(vP*13.)),uSte*smoothstep(.30,.62,vnoise(vP*4.5)+uSte*.12)); n=normalize(n+nz3(vP*9.)*.9*uSte); rough=mix(.26,.75,uSte); spec=.05; sss=.8; }
 else if(k==22){ c*=.80+.22*vnoise(vP*3.6)+.18*vnoise(vP*15.); if(uTint.g>.3){ vec2 w=worley(vP*2.2); c*=.62+.5*smoothstep(0.,.16,w.y-w.x); n=normalize(n+nz3(vP*4.)*.6); rough=.34; } else { n=normalize(n+nz3(vP*1.6)*.10); rough=.15; } spec=.06; sss=.25; if(back) c*=.6; }
 else if(k==23){ float fo=vnoise(vec3(ul*1.6,vQ*ns*1.3)); c*=.76+.36*fo; float vs=smoothstep(.028,.006,abs(vnoise(vP*1.5+2.)-.5)); c=mix(c,vec3(.44,.04,.05),vs*.55); n=normalize(n+nz3(vP*2.6)*.22); rough=.18; spec=.06; sss=.55; if(back) c*=.6; }
 else if(k==24){ vec3 q=vP; c*=.90+.20*vnoise(vec3(q.x*38.,q.y*2.5,q.z*38.)); n=normalize(n+nz3(vec3(q.x*30.,q.y*3.,q.z*30.))*.045); metal=1.; }
 else if(k==25){ c*=.95+.08*vnoise(vP*5.); rough=.22; spec=.05; sss=.5; }
 else if(k==26){ vec2 w=worley(vP*1.9); c*=.66+.44*smoothstep(0.,.20,w.y-w.x); n=normalize(n+nz3(vP*3.6)*.55); rough=.32; spec=.045; sss=.5; }
 else if(k==27||k==15){ vec2 w=worley(vP*5.); c*=.86+.10*smoothstep(0.,.1,w.y-w.x)+.10*vnoise(vP*2.); n=normalize(n+nz3(vP*13.)*.12); rough=.46; spec=.035; sss=.6; if(back) c*=vec3(.8,.5,.45); }
 else if(k==28){ vec3 q=vP; float a=vnoise(vec3(q.x*2.+sin(q.y*5.)*.4,q.y*11.,q.z*2.)),b=vnoise(vec3(q.x*11.,q.y*3.+sin(q.x*4.)*.5,q.z*3.)); c*=.66+.36*a+.30*b; rough=.38; sss=.5; }
 else { float a=vnoise(vP*2.); c*=.84+.22*a; if(k==29) c*=.92+.14*vnoise(vec3(vP.x*1.5,vP.y*8.,vP.z*1.5)); n=normalize(n+nz3(vP*7.)*.05); rough=.28; sss=.5; c*=mix(vec3(.42,.22,.21),vec3(1.),vAO); if(back) c*=.75; } }
uniform float uLoosF,uPulm; void medPath(int k,float ul,float ns,float fib,bool back,inout vec3 n,inout vec3 c,inout float rough,inout float spec,inout float sss,inout vec3 em,inout float al){
 if(uLoosF>0.){ float rm=smoothstep(.80,.55,abs(dot(normalize(vN),uView))); c=mix(c,vec3(.012,.010,.012),rm*clamp(uLoosF*2.,0.,1.)); spec*=1.-rm; } if(uSolid>.5){ al=1.; em+=c*(k==20?.34:.10); } if((k==6||k==7)&&uTint.a>.5) c=uTint.rgb*(.8+.4*fib); if(k==6||k==7){ c=mix(c,(uPulm>.5?vec3(.50,.47,.46):vec3(.30,.27,.33))*(.8+.3*fib),clamp(vPale,0.,1.)*.92); if(back) c=vec3(.20,.035,.030)*(.75+.5*fib); }
 float db=dsBand(vDs); if(db>0.) c=mix(c,vec3(.10,.008,.03)*(.7+.6*vnoise(vP*5.)),db*.92);
 float dm=dmPatch(vU,ul); if(dm>0.){ c=mix(c,mix(vec3(.46,.30,.27),vec3(.62,.16,.10),.35*vnoise(vP*6.))*(.6+.6*fib),clamp(dm,0.,1.)*.92); rough=mix(rough,.6,dm); }
 if(uDgn.x>0.&&k==5){ float g=uDgn.x*smoothstep(uDgn.y-.01,uDgn.y+.03,vU); c=mix(c,vec3(.27,.21,.17)*(.55+.8*vnoise(vP*5.)),clamp(g,0.,1.)*.85); rough=mix(rough,.7,g); }
 if(uFire.x>0.){ float x=uFire.y*.55-vU; float cut=uFire.w>0.?mix(1.,.10,clamp(uFire.w,0.,1.)*smoothstep(uFire.z-.02,uFire.z+.05,vU)):1.; for(int i=0;i<2;i++){ float w=fract(x*1.5+float(i)*.5); float f=exp(-pow((w-.06)*(w<.06?70.:15.),2.)); em+=vec3(.95,.62,.16)*f*uFire.x*cut*.95; } }
 if(uOrg.z>0.){ c=mix(c,vec3(.20,.045,.07)*(.6+.7*vnoise(vP*3.)),uOrg.z*.82); rough=mix(rough,.6,uOrg.z*.6); }
 if(uAtrF>0.){ c=mix(c,c*mix(vec3(.30,.22,.24),vec3(1.02,.98,.90),smoothstep(.45,.95,vAO)),uAtrF); }
 if(uLvl.x>.5){ float h=uLvl.y+uLvC.y*pow(abs(dot(vP,uMdR)-uLvC.x)/uLvC.z,2.)-dot(vP,uMdU); float e=smoothstep(.55,.0,h); c=mix(c,c*1.9+.05,e*.8); em+=c*e*.18; }
 if(uAir>.5){ float a=pow(1.-abs(dot(n,uView)),2.); c=mix(vec3(.018,.035,.055),vec3(.16,.26,.34),a); em+=vec3(.05,.10,.14)*a*.35; }
 for(int i=0;i<6;i++){ if(i>=uMN) break; vec4 P=uMP[i],K=uMC[i]; int T=int(K.x+.5); vec3 dv=vP-P.xyz; float l=length(dv),sc=clamp(P.w,.35,3.); float ed=(vnoise(vP*2.1/sc+3.)-.5)*.55+(vnoise(vP*6.5)-.5)*.14; float d=l/P.w+ed*step(P.w,500.); float g=smoothstep(1.04,.80,d)*K.y;
  if(T==1){ float m=fbm(vP*2.4); vec3 q=mix(vec3(.40,.25,.19),vec3(.10,.040,.062),K.z*(.65+.35*smoothstep(.35,.6,m)))*(.65+.7*m); c=mix(c,q,g*.93); c=mix(c,vec3(.40,.015,.02),smoothstep(.22,.0,abs(d-1.))*K.y*.6); rough=mix(rough,.42,g); }
  else if(T==2){ float co=smoothstep(.62+.18*K.z,.45+.18*K.z,d)*K.y; c=mix(c,vec3(.44,.11,.17)*(.75+.5*vnoise(vP*4.)),g*.85); c=mix(c,vec3(.27,.24,.225)*(.72+.4*vnoise(vP*3.)),co*.95); c*=1.-.35*smoothstep(.10,.0,abs(d-1.))*K.y; rough=mix(rough,.55,co); }
  else if(T==3){ float m=fbm(vP*2.8); vec2 w=worley(vP*1.05); vec3 q=mix(vec3(.075,.012,.015),vec3(.15,.055,.048),smoothstep(.36,.62,m)); q*=.72+.36*smoothstep(0.,.10,w.y-w.x); c=mix(c,q,g*.95); n=normalize(n+nz3(vP*5.)*.25*g); rough=mix(rough,.52,g); sss=mix(sss,.1,g); }
  else if(T==4){ if(K.z>.5){ vec2 w=worley(vP*2.3); float wl=1.-smoothstep(.05,.22,w.y-w.x); vec3 q=mix(vec3(.05,.014,.018),vec3(.44,.34,.29),wl); q*=.8+.35*vnoise(vP*7.); c=mix(c,q,g*.92); n=normalize(n+(wd(floor(vP*2.3))-.5)*.35*g); rough=mix(rough,.6,g); sss*=1.-.6*g; } else { float f=vnoise(vec3(vP.x*3.,vP.y*9.+vP.x*4.,vP.z*3.)); c=mix(c,vec3(.46,.36,.29)*(.62+.6*f),g*.90); rough=mix(rough,.5,g); } }
  else if(T==5){ if(K.z>.5&&K.z<1.5){ if(uMQ[i].z>.5) g*=mix(.12,1.,smoothstep(uMQ[i].y,uMQ[i].x,dot(vP,uMdU))); vec2 w=worley(vP*4.2); float b=smoothstep(.34,.20,w.x); c=mix(c,vec3(.50,.24,.24),g*.75); c=mix(c,vec3(.82,.70,.68),b*g*.8); n=normalize(n+(vec3(vnoise(vP*9.),vnoise(vP*9.+9.),vnoise(vP*9.+17.))-.5)*.7*g); rough=mix(rough,.10,g); spec=mix(spec,.09,g); } else { c=mix(c,K.z>1.5?vec3(.72,.60,.56):c*1.15+vec3(.05,.045,.05),g*.55); c=mix(c,vec3(.72,.58,.54),g*(1.-vAO)*.6); rough=mix(rough,.10,g); spec=mix(spec,.08,g); } }
  else if(T==6){ float g2=smoothstep(1.05,.55,d)*K.y; c=mix(c,vec3(.50,.17,.14)*(.7+.6*vnoise(vP*5.)),g2*.75); float vs=smoothstep(.05,.012,abs(vnoise(vP*2.6/sc+1.)-.5)); c=mix(c,vec3(.42,.01,.02),vs*g*.8); }
  else if(T==7){ c=mix(c,vec3(.11,.005,.007)*(.7+.7*vnoise(vP*4.)),g*.95); rough=mix(rough,.18,g); }
  else if(T==8){ float g3=P.w>500.?K.y:smoothstep(1.35,.2,l/P.w)*K.y; float bt=.75+.25*sin(uTime*4.); c=mix(c,vec3(.95,.42,.10),g3*.55); em+=vec3(.85,.30,.05)*g3*.22*bt; }
  else if(T==9){ float A=K.z; float m=fbm(vP*3.); vec3 q=vec3(.72,.12,.08); if(A>.30){ vec2 w=worley(vP*1.4); float bl=smoothstep(.55,.35,w.x); q=mix(vec3(.66,.10,.08),vec3(.84,.50,.30),bl); rough=mix(rough,.10,g*bl); } if(A>.72){ q=mix(vec3(.70,.58,.44),vec3(.055,.030,.022),smoothstep(.44,.56,m)); rough=mix(rough,.75,g); } c=mix(c,q*(.75+.5*m),g*.94); c=mix(c,vec3(.68,.10,.07),smoothstep(.35,.0,abs(d-1.05))*K.y*.75); }
  else if(T==10){ c=mix(c,vec3(.55,.07,.06),smoothstep(1.55,1.,d)*K.y*.65*step(.9,d)); if(K.z>0.){ float A=K.z; float m=fbm(vP*4.); vec3 q=mix(vec3(.44,.035,.03),vec3(.66,.52,.18),smoothstep(.46,.62,m)); if(A>.75) q=mix(q,vec3(.05,.03,.025),smoothstep(.55,.65,vnoise(vP*2.+4.))); c=mix(c,q*(.6+.6*m),g); c*=1.-.65*smoothstep(.16,.0,abs(d-.93))*K.y; n=normalize(n+nz3(vP*6.)*.5*g+normalize(dv+1e-4)*(-.8)*smoothstep(.55,.92,d)*g); rough=mix(rough,.18,g); } }
  else if(T==11){ vec3 ab=uMQ[i]-P.xyz; float L=length(ab)+1e-3,h=clamp(dot(dv,ab)/(L*L),0.,1.); vec3 rs=dv-ab*h; if(K.z>.5) rs-=uMdT*dot(rs,uMdT)+uMdT*step(dot(n,uMdT),0.)*99.; float s=length(rs)+(vnoise(vP*5.)-.5)*.05; float wd2=P.w*(.25+.75*sin(3.1416*clamp(h*.94+.03,0.,1.))); if(K.w<0.){ float q=smoothstep(wd2*.55,wd2*.2,s)*K.y; c=mix(c,vec3(.74,.40,.36),q); float st2=smoothstep(.06,.03,abs(fract(h*L*1.4)-.5)*.7)*smoothstep(wd2*1.7,wd2*1.4,s); c=mix(c,vec3(.55,.25,.22),st2*.5*K.y); } else { float q=smoothstep(wd2,wd2*.75,s); c=mix(c,vec3(.72,.52,.20)*(.7+.5*vnoise(vP*8.)),q*K.y); c=mix(c,vec3(.24,.010,.010)*(.7+.6*vnoise(vP*6.)),smoothstep(wd2*.72,wd2*.45,s)*K.y); c=mix(c,vec3(.66,.12,.08),smoothstep(wd2*2.,wd2,s)*(1.-q)*.55*K.y); rough=mix(rough,.18,q); } }
  else if(T==12){ vec2 e=vec2(dot(vP,uMdR),abs(dot(n,uMdU))>.6?dot(vP,uMdT):dot(vP,uMdU))/P.w; vec2 q=e*vec2(7.,3.4); q.x+=.5*step(1.,mod(q.y,2.)); vec2 f=abs(fract(q)-.5); float ho=smoothstep(.30,.24,f.x*1.1+f.y*.75); vec3 gr=mix(vec3(.78,.50,.40),vec3(.50,.03,.03),ho); float gg=smoothstep(1.02,.98,l/P.w)*K.y; c=mix(c,gr*(.8+.35*vnoise(vP*7.)),gg); c=mix(c,vec3(.30,.05,.05),smoothstep(.06,.0,abs(l/P.w-1.))*K.y); }
  else if(T==13){ float f=vnoise(vec3(vP.x*2.,vP.y*6.,vP.z*6.)); c=mix(c,vec3(.80,.46,.40)*(.82+.3*f),g*.85); rough=mix(rough,.24,g); }
  else if(T==17){ c=mix(c,vec3(.13,.035,.055)*(.75+.5*vnoise(vP*3.)),K.y*clamp(P.w>500.?.85:g,0.,1.)); rough=mix(rough,.4,K.y); }
  else if(T==16){ float w=smoothstep(1.,.45,d+(vnoise(vP*1.6)-.5)*.55); float s=clamp(w*(.55+1.5*(1.-vAO)+.5*(vnoise(vP*3.2)-.5)),0.,1.)*K.y; c=mix(c,vec3(.075,.004,.006)*(.8+.5*vnoise(vP*5.)),s*.93); rough=mix(rough,.16,s); sss*=1.-.7*s; }
  else if(T==14){ float w=smoothstep(1.12,.45,l/P.w+(vnoise(vP*2.2/sc)-.5)*.75+(vnoise(vP*7.)-.5)*.12)*K.y; vec3 q=mix(vec3(.15,.085,.10),vec3(.25,.135,.13),vnoise(vP*3.5)); c=mix(c,q,w*.92); rough=mix(rough,.5,w); }
 }
 if(uWvK>0.&&uWvOn>.5){ float l=length(vP-uWv.xyz)+(vnoise(vP*.9)-.5)*.9,x=l-uWv.w; float f=exp(-x*x*1.6),tr=smoothstep(0.,-1.,x)*smoothstep(-6.5,-1.2,x); c=mix(c,vec3(.24,.30,.50)*(.7+.5*vAO),tr*uWvK*.72); c=mix(c,vec3(1.,.72,.22),f*uWvK*.85); em+=vec3(.9,.52,.10)*f*uWvK*.22; }
 if(uStainK>0.){ float l=length(vP-uStain.xyz)/max(uStain.w,.05)+(vnoise(vP*1.8)-.5)*.6; c=mix(c,vec3(.13,.005,.006),smoothstep(1.,.45,l)*uStainK*.85); } }
`;
const IVS = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 b0; layout(location=3) in vec3 b1; layout(location=4) in vec3 b2; layout(location=5) in vec3 iO; layout(location=6) in vec4 iC; layout(location=7) in vec4 iK; uniform mat4 uVP; uniform float uTime; out vec3 vW,vN,vL; out vec4 vC; flat out vec4 vK; ${NOISE}${MFIELD}
void main(){ vec3 p=aP,n=aN; int k=int(iK.x+.5); vC=iC; vK=iK; if(k<3||k==6||k==9||k==12){ vec3 s=iO*3.7; float e=.12; float a=vnoise(aP*2.3+s); vec3 g=vec3(vnoise(aP*2.3+s+vec3(e,0,0)),vnoise(aP*2.3+s+vec3(0,e,0)),vnoise(aP*2.3+s+vec3(0,0,e)))-a; p*=1.+iK.y*(a-.5); n=normalize(aN-g/e*iK.y*.8); }
 if(k==3){ float r=length(aP.xz); p.y*=.20+.42*r*r; n=normalize(vec3(aP.x*-.6*(1.-r)+aP.x*r*r,aP.y*1.4,aP.z*-.6*(1.-r)+aP.z*r*r)); } if(k==5) p.xz*=mix(1.,.22,smoothstep(-1.,1.,-aP.y))*(1.+.12*sin(uTime*17.+aP.y*6.));
 mat3 B=mat3(b0,b1,b2); vL=p; vec3 c=field(iO,iK.w,uTime)-iO; vW=B*p+iO+c; vec3 l2=vec3(dot(b0,b0),dot(b1,b1),dot(b2,b2)); vN=normalize(B*(n/max(l2,vec3(1e-8)))); gl_Position=uVP*vec4(vW,1.); }`;
const IFS = `in vec3 vW,vN,vL; in vec4 vC; flat in vec4 vK; out vec4 o; uniform vec3 uView,uKey,uKeyC,uSky,uGnd; uniform float uTime,uXr; uniform float uStr2[5]; uniform vec3 uMdU; ${NOISE}${TONEMAP}
void main(){ int k=int(vK.x+.5); vec3 n=normalize(vN); float f0=dot(n,uView); vec3 c=vC.rgb; float a=vC.a,g=60.,s=.5,met=0.; vec3 em=vec3(0.);
 if(k==10){ if(f0>0.||vL.y>.0) discard; n=-n; float y=dot(vW,uMdU)+(vnoise(vW*2.5)-.5)*.14; float m=fbm(vW*3.5); c=vec3(.66,.26,.20); if(y<uStr2[0]) c=vec3(.56,.10,.08); if(y<uStr2[1]) c=vec3(.80,.52,.15); if(y<uStr2[2]) c=vec3(.66,.58,.48); if(y<uStr2[3]) c=vec3(.30,.03,.025); if(y<uStr2[4]+.10) c=vec3(.70,.60,.42); c=mix(c,vec3(.42,.02,.02),.38*smoothstep(.40,.60,m)); c=mix(c,vec3(.62,.52,.20),.55*smoothstep(.52,.64,vnoise(vW*2.1+4.))); c=mix(c,vec3(.55,.10,.09),vC.g); c*=.65+.6*m; g=90.; s=.6; a=1.; }
 else if(f0<0.) n=-n;
 if(k==0){ c*=.65+.8*fbm(vL*3.+vC.r*9.); g=80.; s=.38; }
 else if(k==1){ float m=vnoise(vW*9.); c*=.75+.5*m; c=mix(c,vec3(.94,.88,.66),smoothstep(.62,.72,vnoise(vL*4.+3.))*.8); g=40.; s=.35; }
 else if(k==2){ c*=.75+.5*vnoise(vL*2.5); a*=.72+.28*(1.-abs(f0)); g=140.; s=1.; }
 else if(k==14){ if(f0>0.) discard; n=-n; float h=vC.r,m=fbm(vW*2.2+3.),m2=vnoise(vW*5.); c=mix(vec3(.66,.53,.30),vec3(.40,.13,.09),smoothstep(.42,.62,m)); c=mix(c,vec3(.82,.74,.52),.6*smoothstep(.55,.75,m2)); c=mix(c,vec3(.74,.64,.56),h*.85); c=mix(c,vec3(.70,.60,.42),.45); c*=mix(.08,1.15,pow(smoothstep(.97,.30,-f0),1.5)); g=50.; s=.18; a=1.; n=normalize(n+(m2-.5)*.4); }
 else if(k==15){ if(f0>0.||abs(vL.y)>.99) discard; n=-n; float m=fbm(vW*3.); c=mix(vec3(.34,.055,.045),vec3(.62,.30,.25),.55*m+.55*smoothstep(.86,.99,abs(vL.y))); g=50.; s=.3; a=1.; }
 else if(k==4){ float an=atan(vL.z,vL.x)*8./6.28318,y=vL.y*(1.1)+vK.y*2.2; float q=min(abs(fract(an+y)-.5),abs(fract(an-y)-.5)); if(q>.13) discard; met=1.; n=normalize(n+vec3(q*1.5)); }
 else if(k==5){ float an=atan(vL.z,vL.x); float st=vnoise(vec3(cos(an)*3.,vL.y*3.2-uTime*9.,sin(an)*3.)); float e=smoothstep(1.,.35,vL.y)*smoothstep(-1.,-.75,vL.y); a*=e*(.25+.75*smoothstep(.35,.65,st))*(.35+.65*abs(f0)); c=mix(vec3(.34,.006,.010),vec3(.85,.09,.04),st); em=c*.10; }
 else if(k==6){ c*=.65+.65*vnoise(vL*3.4+vC.g*7.); c=mix(c,vec3(.42,.02,.03),smoothstep(.06,.015,abs(vnoise(vL*2.2+5.)-.5))*.75); g=60.; s=.45; }
 else if(k==7){ c*=.72+.4*step(.5,fract(atan(vL.z,vL.x)*9.)); s=.1; }
 else if(k==9){ a*=smoothstep(.0,.55,abs(f0))*(.65+.6*vnoise(vL*2.5)); g=70.; s=.4; }
 else if(k==11) met=1.;
 else if(k==13){ c*=.8+.4*vnoise(vL*3.); g=110.; s=.9; } else if(k==12){ c*=.6+.8*vnoise(vL*4.); g=50.; s=.4; }
 vec3 h=normalize(uKey+uView); float sp=pow(max(dot(n,h),0.),g)*s; vec3 L=max(dot(n,uKey)*.75+.25,0.)*uKeyC+mix(uGnd,uSky,n.y*.5+.5);
 vec3 col=c*L+sp+em*2.; if(met>0.){ vec3 r=reflect(-uView,n); col=c*(.22+.95*smoothstep(-.2,.8,r.y)+1.6*smoothstep(.7,.98,dot(r,uKey))); }
 float rim=pow(1.-abs(f0),3.); if(k!=10) col+=vec3(.20,.24,.28)*rim*.35*(k==5?0.:1.); a=clamp(a,0.,1.); if(uXr>0.) a*=uXr; if(a<.01) discard; o=vec4(toSRGB(col)*a,a); }`;

/* -------------------------------------------------------------- shaders */
const VS = `
layout(location=0) in vec3 aP; layout(location=1) in float aU; layout(location=2) in vec3 aN; layout(location=3) in float aK; layout(location=4) in vec2 aQ; layout(location=5) in float aAO; layout(location=8) in vec3 aX; uniform vec4 uWH,uWU,uWA;
#ifdef MED
layout(location=6) in vec4 aD; layout(location=7) in float aR; out float vGl,vPale,vVl; out vec2 vDs;
${MEDV}
#endif
uniform mat4 uVP,uT0,uT1,uTF; uniform float uSc; uniform vec3 uCL[24]; uniform float uLen,uR; uniform vec4 uCut; uniform vec4 uShape; uniform vec2 uMd; uniform vec4 uPinch; uniform vec3 uBul; uniform vec4 uHer; uniform float uSq; uniform vec3 uUp; uniform vec3 uCen; uniform float uTime; uniform float uFragSide; uniform float uSpasm; uniform vec4 uScat;
out vec3 vW,vN,vP; out float vU,vAO; out vec2 vQ; flat out int vK; out vec3 vC; out float vG;
${NOISE}
#ifdef MED
${MEDVF}
#endif
vec3 cl(float u){float x=clamp(u,0.,1.)*23.;int i=int(min(x,22.));return mix(uCL[i],uCL[i+1],x-float(i));}
void main(){ vec3 p=aP*uSc,n=aN; vP=p; vU=aU; vQ=aQ/500.; vK=int(aK+.5); vAO=aAO;
 float u=aU; vec3 c=cl(u); vec3 r=p-c; float rs=1.;
 // uShape: x stretch, y contract, z atrophy(+)/thicken(-), w swell
 float mid=sin(3.1416*(uMd.x+uMd.y*u)); rs*=1.-.38*uShape.x*mid; rs*=1.+.42*uShape.y*mid; rs*=1.-.55*uShape.z*mid; 
 if(uSpasm>0.) rs*=1.+.05*uSpasm*sin(uTime*34.+u*9.);
 rs*=1.-uPinch.x*exp(-pow((u-uPinch.y)*uLen/max(uR*1.6,.2),2.)); rs*=1.+uBul.x*exp(-pow((u-uBul.y)*uLen/max(uR*1.4,.3),2.));
 float u2=u; if(uCut.x>0.&&uCut.z>2.5){ float g=uCut.w*.5/uLen*uCut.x; float s=uCut.y; if(u<s) u2=u*(1.-g/max(s,.05)); else u2=1.-(1.-u)*(1.-g/max(1.-s,.05)); float e=exp(-abs(u-s)*uLen/max(uR*1.3,.25)); rs*=1.+.22*e*uCut.x; r+=normalize(r+1e-4)*0.; c=cl(u2); c.y-=e*.10*uR*uCut.x; }
 if(uShape.y>0.) c=mix(c,cl(.5+(u2-.5)*(1.-.12*uShape.y)),1.);
 p=c+r*rs; p+=n*uShape.w*(.10+.10*uR)*(1.+.25*sin(p.x*5.+p.y*4.));
 if(uSq>0.){ float h=dot(p-uCen,uUp); p-=uUp*h*uSq; vec3 o=p-uCen; o-=uUp*dot(o,uUp); p+=o*uSq*.22; }
 vG=0.; if(uHer.w>0.){ vec3 o=vP-uCen; o-=uUp*dot(o,uUp); float a=dot(normalize(o+1e-4),uHer.xyz); float k=smoothstep(.72,1.,a)*smoothstep(.35,1.,length(o)/max(uR,.1)); p+=uHer.xyz*k*uHer.w*.75; vG=k; }
 if(uScat.w>0.){ p=(p-uCen)*vec3(.7,.8,.42)+uScat.xyz; }
 #ifdef MED
 p=medical(p,normalize(aN+1e-5),u);
 #endif
 if(uWH.w>0.){ float a=(aX.x-.25)*uWH.w,cs=cos(a),sn=sin(a); vec3 d=p-uWH.xyz; float h=dot(d,uWU.xyz),f=dot(d,uWA.xyz); p+=uWU.xyz*(h*cs-f*sn-h-uWU.w*aX.y)+uWA.xyz*(h*sn+f*cs-f+uWA.w*aX.z); float nh=dot(n,uWU.xyz),nf=dot(n,uWA.xyz); n+=uWU.xyz*(nh*cs-nf*sn-nh)+uWA.xyz*(nh*sn+nf*cs-nf); }
 float m=smoothstep(.04,.96,u); if(uCut.x>0.&&uCut.z>2.5) m=mix(m,step(uCut.y,u),uCut.x); mat4 T0=uT0,T1=uT1; vec3 a0=(T0*vec4(p,1.)).xyz,a1=(T1*vec4(p,1.)).xyz; vec3 w=mix(a0,a1,m); n=mix(mat3(T0)*n,mat3(T1)*n,m);
 if(uFragSide<0.){ w=mat3(T0)*(uTF*vec4(p,1.)).xyz+T0[3].xyz; n=mat3(T0)*(mat3(uTF)*n); }
 vW=w; vN=n;
 int k=vK; vC= k==0?vec3(.56,.44,.29): k==1?vec3(.44,.54,.58): k==2?vec3(.62,.50,.35): k==3?vec3(.66,.58,.45): k==4?vec3(.27,.030,.022): k==5?vec3(.82,.60,.16): k==6?vec3(.56,.030,.022): k==7?vec3(.085,.11,.32): k==8?vec3(.56,.48,.36): k==9?vec3(.50,.62,.72): k==10?vec3(.80,.52,.15): k==11?vec3(.62,.50,.44): k==12?vec3(.52,.55,.52): k==13?vec3(.55,.42,.22): k==14?vec3(.66,.45,.40): k==15?vec3(.6,.4,.3): k==16?vec3(.42,.58,.64): vec3(.9,.9,.85);
 #ifdef MED
 vC=medCol(k,vC);
 #endif
 gl_Position=uVP*vec4(w,1.); if(k==2||k==3||k==5||k==6||k==7) gl_Position.z-=.0016; if(k==1) gl_Position.z-=.0012; }`;
const FRAC = `
uniform vec4 uF0; uniform vec3 uFn; uniform vec3 uFax; uniform vec3 uFs; uniform float uFr; uniform float uFragSide;
int frid(vec3 p,out float e){ vec3 d=p-uF0.xyz; float h=dot(d,uFax)/uFr,a=atan(dot(d,cross(uFax,uFs)),dot(d,uFs)),n=(vnoise(p*1.7/uFr)-.5)*.7+(vnoise(p*6./uFr)-.5)*.14,t=-1.9-.95*sin(a+.5)+n,b=1.9+1.05*sin(a+2.4)+n; if(h<t){ e=(t-h)*uFr; return 1; } if(h>b){ e=(h-b)*uFr; return 2; }
 float w=mod(a+h*.42+n*.7+1.75,6.2832); e=min(min(h-t,b-h),min(min(w,6.2832-w),min(abs(w-2.15),abs(w-4.05))))*uFr; return w<2.15?3:w<4.05?4:5; }
bool fragOut(vec3 p){ float e; return frid(p,e)!=(uFragSide>0.?1:1+int(-uFragSide+.5)); }
float fsdf(vec3 p){ int m=int(uF0.w+.5); vec3 d=p-uF0.xyz; float j=(vnoise(p*3.4)-.5)*.34*min(uFr,1.2)+(vnoise(p*9.)-.5)*.10*min(uFr,1.2);
 if(m==4) return length(d)-uFr+j; if(m==2){ float h=dot(d,uFax),a=atan(dot(d,cross(uFax,uFs)),dot(d,uFs)); return -(h-1.3*uFr*sin(a))+j*.5; }
 if(m==3) j*=2.2; return -dot(d,uFn)+j; }
`;
const FS = `
in vec3 vW,vN,vP; in float vU,vAO; in vec2 vQ; flat in int vK; in vec3 vC; in float vG; out vec4 o;
uniform vec3 uView,uKey,uKeyC,uSky,uGnd,uRim,uRimDir; uniform float uTime,uLen,uR,uOp; uniform vec4 uCut; uniform vec4 uSpot[6]; uniform vec4 uSpotC[6]; uniform int uNS; uniform float uGlow,uInfl,uDeg,uIrr,uOcc,uShear,uPress; uniform vec4 uCrack; uniform vec4 uLes; uniform float uLesD; uniform vec4 uCT; uniform float uCTp; uniform float uFrK; uniform vec3 uFluid; uniform float uFluidK; uniform float uStr; uniform vec3 uUp; uniform vec3 uCen; uniform vec4 uCutP; uniform vec4 uWin[9]; uniform float uWinR,uWinOn; uniform vec4 uWH,uWU,uWA,uWC,uCleft;
${NOISE}${TONEMAP}${SHADOW}${FRAC}
#ifdef MED
${MEDF}
#endif
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
void main(){
 vec3 n=normalize(vN),v=uView; bool back=dot(n,v)<0.; float hole=0.; int k=vK; vec3 c=vC; float rough=.5,spec=.045,sss=0.,al=uOp; vec3 em=vec3(0);
 float ul=vU*uLen, ns=1./clamp(uR,.12,2.);
 #ifdef MED
 medDiscard(back); float metal=0.;
 #endif
 // fibres run along the tissue; q is the position across them
 vec3 fq=vec3(vQ*ns*5.5,ul*.35); float fib=vnoise(fq*1.0)*.55+vnoise(vec3(vQ*ns*13.,ul*.6))*.45;
 bool fibrous=k==2||k==3||k==4||k==5||k==11;
 float we=0.; if(uWinOn>.5&&uWinR>0.){ float m=9.; for(int i=0;i<9;i++){ vec3 d=vW-uWin[i].xyz; float z=dot(d,uView); float l=length(d-uView*z)/uWinR; if(z>-.1) m=min(m,l); } if(uWinOn>1.5){ if(m>=1.||back) discard; al*=.05+.55*pow(1.-max(dot(n,v),0.),2.4); } else if(m<1.) discard; if(uWinOn<1.5) we=1.-smoothstep(1.,1.07,m); }
 if(uCleft.w>0.&&vP.z<uCleft.z+.75){ float e=uCleft.w+(vnoise(vP*3.)-.5)*.18-abs(vP.x-uCleft.x); if(e>0.) discard; we=max(we,1.-smoothstep(.0,.07,-e)); }
 // ---- tears open between fibres
 if(uCut.x>0.){ float uLat=uCutP.w>0.?smoothstep(uCutP.w,uCutP.w*.45,length(vP-uCutP.xyz)):1.; float d=(vU-uCut.y)*uLen; float fr=(vnoise(vec3(vQ*ns*8.,3.))-.5)+(vnoise(vec3(vQ*ns*20.,7.))-.5)*.7; float amp=uCut.z>2.5? clamp(uR*.9,.2,1.) : clamp(uR*.8,.18,1.4); float w= uCut.z>2.5? .08 : (uCut.z>1.5? max(uR*.55,.14)*(uCutP.w>0.?1.5:smoothstep(-.15,.45,vQ.x*ns*.6+.25)) : max(uR*.22,.05)*step(.60,vnoise(vec3(vQ*ns*7.,1.)))); w*=uLat; bool hit=uCut.z>2.5? abs(d)<(.09+amp*.75*(.35+fr))*uCut.x : abs(d+fr*amp*uCut.x)<w*uCut.x; if(hit){ if(uCut.z>2.5||!back) discard; hole=1.; } float near=exp(-abs(d)/clamp(uR*1.1,.25,1.6))*uCut.x*uLat; c=mix(c,vec3(.33,.02,.015),near*.55*step(.35,fib)); }
 // ---- fracture surfaces
 float fe=0.; if(uFrK>0.){ int m=int(uF0.w+.5); float s; if(m==9){ if(uFragSide!=0.&&fragOut(vP)) discard; frid(vP,s); } else { s=fsdf(vP); if(uFragSide!=0.&&s*uFragSide<0.) discard; } float lim= m==5? smoothstep(uFr*1.5,uFr*.4,length(vP-uF0.xyz)):1.; if(m==6) lim=0.; fe=(1.-smoothstep(.0,.055+.03*uFr,abs(s)))*uFrK*lim; if(m==3){ vec3 g=vP*1.5/max(uFr,.5); float cr=abs(vnoise(g*1.7)-.5); fe=max(fe,(1.-smoothstep(.0,.03,cr))*smoothstep(uFr*1.5,uFr*.5,length(vP-uF0.xyz))*uFrK); } if(m==6){ float q=abs(dot(vP-uF0.xyz,uFax)+(vnoise(vP*4.)-.5)*.4); fe=(1.-smoothstep(.02,.12,q))*uFrK*.9; } }
 if(uCrack.w>0.){ vec3 d=vP-uCrack.xyz; float l=length(d); float s=abs(dot(d,uFax)+(vnoise(vP*6.)-.5)*.22); fe=max(fe,(1.-smoothstep(.012,.05,s))*smoothstep(uR*.95,uR*.5,l)*uCrack.w); }
 #ifdef MED
 if(k>17&&k<31||k==15){ if(back) n=-n; medMat(k,back,ul,ns,fib,n,c,rough,spec,sss,metal); }
 else
 #endif
 if(k==31){ if(back) n=-n; vec3 q=vP*vec3(10.,4.2,12.5); q.xz+=(vnoise(vP*3.)-.5)*1.4; float tr=abs(vnoise(q)-.5)*2., t2=abs(vnoise(vP*vec3(7.,15.,7.)+5.)-.5)*2.; float bone=max(smoothstep(.40,.12,tr),.8*smoothstep(.26,.06,t2)); c=mix(vec3(.40,.20,.10)*(.75+.5*vnoise(vP*5.)),vec3(.66,.54,.37),bone); n=normalize(n+(vec3(vnoise(q),vnoise(q+9.),vnoise(q+17.))-.5)*.5); rough=.5;
  if(uWC.x+uWC.y>0.){ vec3 d=vP-uWH.xyz; float f=dot(d,uWA.xyz)/uWC.w,h=1.+dot(d,uWU.xyz)/uWC.z; float ln=.63+.09*sin(f*9.)+(vnoise(vP*3.1)-.5)*.22-.10*(1.-f); float in1=smoothstep(.30,.52,f+(vnoise(vP*2.)-.5)*.15); float e=abs(h-ln)*uWC.z; float bd=smoothstep(.30,.05,abs(h-ln-.09)*uWC.z)*in1; c=mix(c,vec3(.80,.70,.54)*(.75+.4*vnoise(vP*12.)),bd*(.55*uWC.x+.8*uWC.y)); float sp2=smoothstep(.20,.60,f)*smoothstep(.62,.05,e); c=mix(c,vec3(.40,.03,.02)*(.6+.7*vnoise(vP*7.)),sp2*.55*uWC.x*(1.-.6*bd)); float ck=smoothstep(.075,.03,e)*in1; ck=max(ck,smoothstep(.045,.015,abs(f-.60-.12*sin(h*8.)-(vnoise(vP*5.)-.5)*.12)*uWC.w)*smoothstep(ln-.05,ln+.05,h)); c=mix(c,vec3(.05,.004,.004),ck*uWC.x); } }
 else if(k==32){ if(back) n=-n; vec3 d=vP-uCen; float z=abs(d.z+d.y*.18)/1.6,y=d.y/.5; float co=smoothstep(.66,.44,length(vec2(z,y*.42))+(vnoise(vP*4.)-.5)*.1); float la=sin(z*30.+y*y*3.2*(z-.3))*.5+.5; c=mix(vec3(.56,.50,.38)*(.72+.34*la),vec3(.60,.62,.56)*(.85+.25*vnoise(vP*5.)),co); rough=mix(.4,.18,co); sss=.5; }
 else if(back){ n=-n; if(k==0||k==16){ float ca=vnoise(vP*11.)*.6+vnoise(vP*23.)*.4; c=mix(vec3(.34,.13,.08),vec3(.62,.43,.27),smoothstep(.36,.60,ca)); rough=.45; } else if(k==4){ c=vec3(.30,.03,.022)*(.6+.8*fib); } else if(fibrous) c*=.55+.5*fib; else c*=.7; }
 else if(k==0){ float a=fbm(vP*1.3),b=vnoise(vP*9.); c*=.80+.30*a+.10*b; c=mix(c,vec3(.55,.30,.20),smoothstep(.55,.8,fbm(vP*.8+4.))*.28); rough=.56-.1*a; n=normalize(n+(vec3(vnoise(vP*6.),vnoise(vP*6.+9.),vnoise(vP*6.+17.))-.5)*.05); c*=mix(vec3(.62,.44,.34),vec3(1.),vAO);
  if(uWC.x+uWC.y>0.){ vec3 d=vP-uWH.xyz; float f=dot(d,uWA.xyz)/uWC.w,h=1.+dot(d,uWU.xyz)/uWC.z,ln=.63+(vnoise(vP*3.1)-.5)*.22; float e=abs(h-ln)*uWC.z,g=smoothstep(.45,.75,f)*step(f,1.4); c=mix(c,vec3(.42,.03,.02),smoothstep(.55,.08,e)*g*.5*uWC.x); c=mix(c,vec3(.05,.004,.004),smoothstep(.07,.03,e)*g*uWC.x); } }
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
 #ifdef MED
 medPath(k,ul,ns,fib,back,n,c,rough,spec,sss,em,al);
 #endif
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
 float rim=pow(1.-nv,2.6)*(k==13?0.:1.);
 #ifdef MED
 if(k==18||k==22||k==23) rim*=.4;
 #endif
 col+=uRim*rim*max(dot(n,uRimDir)*.6+.4,0.)*.55*mix(.4,1.,ao);
 #ifdef MED
 if(metal>0.){ vec3 rr=reflect(-v,n); float ev=smoothstep(-.15,.75,rr.y)*.75+.16+.9*smoothstep(.80,.98,dot(rr,normalize(L+vec3(.1,.5,0))))+.35*smoothstep(.12,.0,abs(rr.y-.12)); col=mix(col,c*ev*mix(.5,1.,ao)*mix(.6,1.,sh)*vec3(1.30,1.34,1.40)+uRim*rim*.35,metal); }
 #endif
 col+=em*3.; if(uIrr>0.&&k==5){ float w=fract(uTime*.75-vU*1.7); float f=exp(-pow((w-.5)*7.,2.)); col+=vec3(1.,.72,.12)*f*uIrr*1.5*(.6+.4*sin(uTime*23.)); }
 if(uGlow>0.) col+=vec3(.05,.62,.74)*(.015+.62*pow(1.-nv,3.4))*uGlow*(k==14?.25:1.);
 if(k==9){ rough=.12; spec=.06; } if(k==9) al*=.30+.70*pow(1.-nv,1.4); if(k==11||k==12) al*=.55+.45*pow(1.-nv,1.5); if(k==13) al*=smoothstep(.0,.75,nv)*(.7+.5*fbm(vP*1.1+vec3(uTime*.1)));
 #ifdef MED
 al*=mix(1.,.16+.84*pow(1.-nv,1.7),clamp(vGl,0.,1.));
 #endif
 al=min(al,1.); if(hole>.5) col=vec3(.085,.007,.005)*(.5+fib);
 o=vec4(toSRGB(col*1.06)*al,al); }`;
const FSD = `in vec3 vW,vN,vP; in float vU,vAO; in vec2 vQ; flat in int vK; in vec3 vC; in float vG; uniform float uFrK;
${NOISE}${FRAC}
#ifdef MED
${MEDD}
#endif
void main(){
#ifdef MED
 medDiscard(false);
#endif
 if(uFrK>0.&&uFragSide!=0.&&(uF0.w>8.5?fragOut(vP):fsdf(vP)*uFragSide<0.)) discard; }`;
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
  let right = V.add(V.mul(W.right, c), V.mul(W.toward, -s)), toward = V.add(V.mul(W.toward, c), V.mul(W.right, s)), up = W.up;
  const ty = S.sp.cam.yaw, tp = S.sp.cam.pitch; if (ty || tp) { const A = rotM([0, 1, 0], ty || 0); [right, up, toward] = [right, up, toward].map((v) => mv(A, v)); if (tp) { const B = rotM(right, tp); up = mv(B, up); toward = mv(B, toward); } } // camera action with yaw (about the body's long axis) and pitch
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
    const q = s.q, c = s.cut, f = s.frac, rd = rideOn(sc, S, s);
    const nar = clamp(1 - (q.w - 2.5) / 2);   // sheets and cages must not shrink towards their middle
    const gap = c ? (c.g > 2.5 ? clamp(0.12 * q.L, 0.35, 2.2) * (c.av !== undefined ? 1.2 : 1) : 0) : 0;
    if (s.m) { const mu = medUniforms(sc, S, s, t); mu.uSolid = P.solid ? 1 : 0; P.set(mu); P.set((S.lift ??= sc.H.id === "skin-layers" ? layerLift(S) : { uSwA: new Float32Array(16), uSwB: new Float32Array(16) })); }
    P.set({ uT0: mat(s.T0), uT1: mat(s.T1), uTF: mat((side < -1 ? f.Tm[-side - 2] : f?.T) || ID), uSc: sc.H.scale, uCL: rd ? rd.CL : q.CL, uMd: rd ? rd.md : [0, 1], uLen: q.L, uR: q.w, uCut: c ? [c.k, c.s, c.g, gap] : [0, 0, 0, 0], uCutP: c?.P || [0, 0, 0, 0], uShape: [(s.str + (rd?.s.str || 0)) * nar, (s.con + (rd?.s.con || 0)) * nar, (s.atr + (rd?.s.atr || 0) - (s.thick + (rd?.s.thick || 0)) * 0.9) * nar, sc.H.id === "skin-layers" ? 0 : s.swell + (s.press || 0) * 0.5], uPinch: [s.pinch, s.ps, 0, 0], uBul: s.bul ? [s.bul.k, s.bul.s, 0] : [0, 0, 0], uHer: s.her ? [...s.her.d, s.her.k] : [0, 0, 0, 0], uSq: s.squash || 0, uUp: sc.W.up && q.t === "disc" ? [0, 1, 0] : [0, 1, 0], uCen: q.c, uFragSide: side, uSpasm: s.spasm, uScat: s.scat ? [...s.scat.to, s.scat.k] : [0, 0, 0, 0],
      uWinOn: S.win && S.win.q !== q ? (P.glass ? 2 : 1) : 0, uFrK: f ? f.k : 0, uF0: f ? [...f.p, f.m] : [0, 0, 0, 0], uFn: f ? f.n : [0, 1, 0], uFax: f ? f.ax : s.crack && sc.H.id === "hip-anterior" && q.id === "femur" ? NECK : s.crack ? V.norm(V.sub(q.at(proj(q, s.crack.p) + 0.05), q.at(proj(q, s.crack.p) - 0.05))) : [0, 1, 0], uCleft: s.cleft ? [...s.cleft.p, s.cleft.r] : [0, 0, 0, 0], uFs: f ? f.side : [1, 0, 0], uFr: f ? f.r : 1, ...wedgeU(sc, S.sp.wedge), uWC: sc.wg?.id === q.id && S.sp.wedge ? [s.wcr || 0, s.whl || 0, sc.wg.H, sc.wg.D] : [0, 0, 1, 1] });
    if (depth) return;
    const sp = new Float32Array(24), sc2 = new Float32Array(24); const ls = s.spots.slice(-6); ls.forEach((x, i) => { sp.set([...x.p, x.r], i * 4); sc2.set([...x.c, x.a], i * 4); });
    P.set({ uSpot: sp, uSpotC: sc2, uNS: ls.length, uGlow: s.glow * (0.75 + 0.25 * Math.sin(t * 2.4)) + s.pulse * (0.45 + 0.45 * Math.sin(t * 4)), uInfl: q.id === "meninges" ? s.infl * 1.45 : s.infl, uDeg: s.deg, uIrr: s.irr, uOcc: s.occ, uShear: s.shear, uPress: s.press, uCrack: s.crack ? [...s.crack.p, s.crack.k] : [0, 0, 0, 0], uLes: s.lesion ? [...s.lesion.p, s.lesion.k] : [0, 0, 0, 0], uLesD: s.lesion ? { partial: 0, full: 1, osteochondral: 2 }[s.lesion.d] ?? 0 : 0, uCT: s.ctear ? [...s.ctear.p, s.ctear.k] : [0, 0, 0, 0], uCTp: s.ctear && s.ctear.pat === "radial" ? 1 : 0, uFluid: s.fluid ? s.fluid.c : [0, 0, 0], uFluidK: s.fluid ? s.fluid.k : 0, uStr: s.str, uOp: q.id === "meninges" ? s.op * (1 + 3 * s.infl) : s.op });
  };
  if (S.sp.md.on) medBind(sc, S);
  const elems = (q) => gl.drawElements(gl.TRIANGLES, q.n, sc.m.itype, q.s * sc.m.isize);
  const pass = (P, s, depth) => { if (s.frac?.T) { for (const side of s.frac.Tm ? [1, -1, -2, -3, -4] : [1, -1]) { set(P, s, side, depth); elems(s.q); } } else { set(P, s, 0, depth); elems(s.q); } };
  const MD = S.sp.md.on;
  shadowPass(() => { const P = MD ? program("cu-depth-m", "#define MED\n" + VS, "#define MED\n" + FSD).use() : program("cu-depth", VS, FSD).use(); P.set({ uVP: lightM, uTime: t }); if (MD) P.set(S.sp.md.u); gl.bindVertexArray(sc.m.vao); for (const s of all) if (s.op > 0.85 && s.q.t !== "space") pass(P, s, true); });
  beginFrame(w, h); bindShadow(0);
  const bg = program("cu-bg", BVS, BFS).use(); bg.set({ uTime: t }); gl.depthMask(false); gl.bindVertexArray(QUAD.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true);
  const P = MD ? program("cu-m", "#define MED\n" + VS, "#define MED\n" + FS).use() : program("cu", VS, FS).use(); P.set({ uVP: vp, ...E }); if (MD) P.set(S.sp.md.u); gl.bindVertexArray(sc.m.vao);
  const soft = (s) => s.op < 0.985 || s.m?.anyGlass || ["membrane"].includes(s.q.t) || s.q.t === "space" || (s.q.t === "bursa") || (s.q.t === "capsule");
  for (const s of all) if (!soft(s)) pass(P, s, false);
  if (MD) { gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT); P.solid = true; for (const s of all) if (s.m.anyGlass && s.op > 0.3) pass(P, s, false); P.solid = false; gl.cullFace(gl.BACK); gl.disable(gl.CULL_FACE); }   // far wall of a vessel or airway seen through its glass near wall
  // extras: nucleus of a herniating disc, entrapment rings
  const drawX = (m, B3, O, C, A, rough) => { const X = program("cu-x", XVS, XFS).use(); X.set({ uVP: vp, ...E, uB: new Float32Array(B3), uO: O, uC: C, uA: A, uRough: rough }); gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.count, m.itype, 0); };
  for (const s of all) if (s.her && s.her.f > 0) {   // annular fissure track, then nuclear material tracking out along it
    const q = s.q, k = s.her.k, d = s.her.d, ax = sc.H.id === "lumbar-axial", lift = ax ? V.mul(sc.W.toward, 0.42) : [0, 0, 0], rim = ax ? (Math.abs(d[0]) < 0.3 ? sc.A.central : d[0] > 0 ? sc.A.posterolateralLeft : sc.A.posterolateralRight) : V.add(q.c, V.mul(d, q.w));
    const e = V.norm(V.sub(rim, q.c)), l = V.len(V.sub(rim, q.c)), sd = V.norm(V.cross(sc.W.toward, e)), nm = V.cross(e, sd), f = Math.max(s.her.f, k), C0 = [0.80, 0.42, 0.26];
    const tl = l * 0.42 * f; drawX(ICO, [...V.mul(e, tl), ...V.mul(nm, 0.16), ...V.mul(sd, 0.10 + 0.22 * k)], ap(s.T0, V.add(V.add(q.c, lift), V.mul(e, l * 0.62))), k > 0.05 ? C0 : [0.34, 0.10, 0.07], 1, 0.25);
    if (k > 0.05) { const a = q.w * (0.10 + 0.17 * k), o = V.add(V.add(rim, lift), V.mul(e, (k - 0.55) * (ax ? 0.75 : q.w * 0.35))); drawX(ICO, [...V.mul(e, a * 1.25), ...V.mul(nm, a * 0.9), ...V.mul(sd, a * 1.35)], ap(s.T0, o), C0, 1, 0.42); }
  }
  if (MD) medInst(S, { uVP: vp, ...E }, false);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  for (const x of S.sp.extra) if (x.k === "ring") { const y = x.ax, u = V.norm(V.cross(Math.abs(y[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], y)), z = V.cross(u, y), r = x.r * lerp(1.5, 0.78, x.a); drawX(RING, [...V.mul(u, r), ...V.mul(y, r), ...V.mul(z, r)], x.p, [0.70, 0.58, 0.44], x.a, 0.15); }
  for (const x of S.sp.extra) if (x.k === "sac") { const g = ease(x.a), o = V.add(x.p, [0, -0.15, 0.15 - 0.62 * g]), r = 0.35 + 0.65 * g, e = [0.98 * r, 1.35 * r * (0.7 + 0.3 * x.A), 0.95 * r]; drawX(ICO, [0.30 * g, 0, 0, 0, e[1] * 0.62, 0, 0, 0, 0.10], V.add(o, [0, 0.12, -0.18 * g]), [0.50, 0.24, 0.17], Math.min(1, x.a * 2), 0.25); for (let i = 0; i < 6; i++) { const u = i - 2.5, y = V.norm([u * 0.10, 1, 0]), z = [0, 0, 1], w = V.cross(y, z); drawX(ICO, [...V.mul(w, 0.028), ...V.mul(y, e[1] * (0.50 - 0.04 * Math.abs(u))), ...V.mul(z, 0.028)], V.add(o, [u * 0.19 * g, -0.42 * g, -0.10 * g]), [0.52, 0.34, 0.08], Math.min(1, x.a * 2), 0.1); } drawX(ICO, [e[0], 0, 0, 0, e[1], 0, 0, 0, e[2]], o, [0.66, 0.40, 0.40], 0.46 * Math.min(1, x.a * 1.6), 0.04);}
  // translucent tissue: depth pre-pass per structure so inner faces do not show through, back → front
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); P.use(); gl.bindVertexArray(sc.m.vao);
  if (S.win) { P.glass = true; gl.depthMask(false); for (const s of all) if (!soft(s) && s.q !== S.win.q && ["bone", "cartilage"].includes(s.q.t)) pass(P, s, false); P.glass = false; gl.depthMask(true); }   // the cut-away part stays as a faint glass outline
  const zf = (s) => (S.sp.cam.yaw ? Math.max(...s.q.smp.map(([p]) => V.dot(p, cam.toward))) : (s.q.zf ??= Math.max(...s.q.smp.map(([p]) => V.dot(p, sc.W.toward))))), order = all.filter((x) => soft(x) && !(x.q.t === "space" && !(x.q.g > 0))), firm = (s) => s.op > 0.55;
  // nearly solid tissue first (own depth pre-pass), then faint tissue back → front without writing depth, so a ghost never blanks what lies behind it
  for (const s of order.filter(firm).sort((a, b) => zf(a) - zf(b))) { gl.colorMask(false, false, false, false); pass(P, s, false); gl.colorMask(true, true, true, true); gl.depthMask(false); gl.depthFunc(gl.EQUAL); pass(P, s, false); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); }
  gl.enable(gl.CULL_FACE); gl.depthMask(false); for (const s of order.filter((s) => !firm(s)).sort((a, b) => zf(a) - zf(b))) pass(P, s, false); gl.depthMask(true); gl.disable(gl.CULL_FACE);
  gl.enable(gl.CULL_FACE); gl.depthMask(false); for (const s of all) if (s.q.t === "space" && !(s.q.g > 0)) pass(P, s, false);
  gl.disable(gl.CULL_FACE); if (MD) { medInst(S, { uVP: vp, ...E }, true); gl.depthFunc(gl.GREATER); gl.depthMask(false); medInst(S, { uVP: vp, ...E }, false, 0.8); gl.depthFunc(gl.LEQUAL); }
  gl.depthMask(true); gl.disable(gl.BLEND); gl.bindVertexArray(null);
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
  const wp = (p) => wedgePt(sc, S.sp.wedge, p), tr = (q, p, at) => { p = wp(p); if (S.sp.expose?.at.includes(at)) return ap(S.sp.expose.G, p); const s = q && S.st[q.id]; return s ? ap(s.T1 === s.T0 ? s.T0 : { R: s.T0.R, t: V.lerp(s.T0.t, s.T1.t, 0.5) }, p) : p; };
  for (const { a, age, p } of S.sp.arrows) {
    if (!a.pt) continue; const hold = a.hold ?? 4, op = p * (age > hold ? 1 - clamp((age - hold) / 0.6) : 1); if (op < 0.02) continue;
    const d3 = dir3(sc, a.dir ?? "down"), x = V.dot(d3, cam.right), y = -V.dot(d3, cam.up), l = Math.hypot(x, y), at = pos(wp(a.pt)), k = { s: 0.7, m: 1, l: 1.35 }[a.size] || 1; let lx, ly, anc = "middle";
    if (l < 0.42) { F.oopMarker(root, at[0], at[1], 11 * k, V.dot(d3, cam.toward) > 0, op); lx = at[0] + 18; ly = at[1] + 5; anc = "start"; }
    else { const u = [x / l, y / l], wob = rm ? 0 : 3 * Math.sin(t * 4), tip = [at[0] - u[0] * (8 - wob), at[1] - u[1] * (8 - wob)], tl = [tip[0] - u[0] * 66 * k, tip[1] - u[1] * 66 * k], d = F.arrowD(tl, tip, 11 * k); el("path", { d, fill: "#000", opacity: 0.45 * op, transform: "translate(1.5 2.5)" }, root); el("path", { d, fill: C("fx-force"), stroke: mix("fx-force", "stage-bg", 60), "stroke-width": 0.8, opacity: op, "stroke-linejoin": "round" }, root); anc = Math.abs(u[0]) < 0.4 ? "middle" : u[0] > 0 ? "end" : "start"; lx = tl[0] - u[0] * 8; ly = tl[1] + (Math.abs(u[1]) > 0.7 ? (u[1] > 0 ? -5 : 15) : 5); }
    if (a.label) { const lines = F.wrapLabel(a.label, 24), w = Math.max(...lines.map((s) => tw(s, 13.5))), h = lines.length * 16; const bx = clamp(anc === "end" ? lx - w : anc === "middle" ? lx - w / 2 : lx, 6, 794 - w), by = clamp(anc === "middle" && ly < at[1] ? ly - h : ly - 13, 44, 380 - h); let yy = by; for (let n = 0; n < 6; n++) { const o = fixed.find((f) => bx < f.box.x + f.box.w + 6 && bx + w + 6 > f.box.x && yy < f.box.y + f.box.h + 4 && yy + h + 4 > f.box.y); if (!o) break; yy = o.box.y + o.box.h + 6 + h < 380 ? o.box.y + o.box.h + 6 : o.box.y - h - 6; }
      fixed.push({ box: { x: bx, y: yy, w, h }, lines, fs: 13.5, op, col: "fx-force" }); }
  }
  for (const { a, age } of S.sp.impacts) { const u = age / 1; if (u >= 1 || !a.pt) continue; const p = pos(wp(a.pt)); F.cloud(root, p[0], p[1], 46 * (1 - u * 0.4), 46 * (1 - u * 0.4), "stage-ink", 0.7 * (1 - u) * (1 - u)); el("circle", { cx: p[0], cy: p[1], r: 10 + 70 * F.easeOut(u), fill: "none", stroke: C("fx-force"), "stroke-width": 3 * (1 - u) + 0.4, "stroke-opacity": 1 - u }, root); }
  for (const { a, age } of S.sp.pains) { if (!a.pt) continue; const fade = a.hold ? 1 - clamp((age - a.hold) / 0.5) : 1, p = pos(wp(painAt(sc, S, a.pt))), g = F.easeOut(age / 0.5) * fade, k = rm ? 1 : 1 + 0.14 * Math.sin(t * 6); if (g < 0.02) continue; F.cloud(root, p[0], p[1], 40 * k * g, 40 * k * g, "fx-pain", 0.75 * g); el("circle", { cx: p[0], cy: p[1], r: 5 * k, fill: C("fx-pain"), opacity: 0.95 * g }, root); }
  const items = []; for (const L of P.labels) { if (L.t0 > t || !L.p) continue; const op = clamp((t - L.t0) / 0.35) * (t >= L.t1 ? 1 - clamp((t - L.t1) / 0.4) : 1); if (op < 0.02) continue; const p = pos(tr(L.q, L.p, L.at)); if (!inView(p)) continue; items.push({ pt: [clamp(p[0], 8, 792), clamp(p[1], 8, 380)], lines: F.wrapLabel(L.text, 26), fs: 14.5, op, target: L.key, key: L.key + L.t0 }); }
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
