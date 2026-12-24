/** Shared parts for the microscopic scenes: seeded random numbers, colours (linear rgb) and common groups of cells. */
import { T, C } from "../cells3d.js";
import { V } from "../core.js";
export { T, C, V };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (x, a, b) => clamp((x - a) / (b - a)), sm = (x) => x * x * (3 - 2 * x);
export const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export function rnd(seed) { let a = seed * 2654435761 >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const make = (seed, n, f) => { const r = rnd(seed); return Array.from({ length: n }, (_, i) => f(r, i)); };
/** k-th item of n appears as amount a rises 0→1 */
export const grow = (a, i, n, soft = 0.25) => sm(clamp((a * (1 + soft) - i / n) / soft));
export const P = {
  col1: [0.66, 0.50, 0.36], col1b: [0.70, 0.56, 0.43], col3: [0.50, 0.46, 0.60], scar: [0.66, 0.50, 0.42], vessel: [0.50, 0.07, 0.06], vein: [0.16, 0.09, 0.30], rbc: [0.62, 0.035, 0.03], fibrin: [0.78, 0.62, 0.36],
  platelet: [0.80, 0.62, 0.30], neutro: [0.62, 0.50, 0.80], macro: [0.75, 0.36, 0.13], fibro: [0.16, 0.50, 0.50], msc: [0.28, 0.58, 0.28], myo: [0.72, 0.24, 0.40], clast: [0.62, 0.17, 0.34], blast: [0.22, 0.34, 0.72], fluid: [0.55, 0.66, 0.42], syn: [0.45, 0.72, 0.85],
  muscle: [0.58, 0.13, 0.10], nerve: [0.86, 0.70, 0.34], fat: [0.85, 0.62, 0.22], pg: [0.24, 0.50, 0.72], nuc: [0.10, 0.05, 0.24], nucD: [0.08, 0.16, 0.32]
};
export const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
export const neutrophil = (L, p, r, o = {}) => L.cell(C.round, p, r, { col: P.neutro, nuc: 0.5, x: 1, nc: [0.16, 0.05, 0.36], ...o });
export const macrophage = (L, p, r, o = {}) => L.cell(C.macrophage, p, r, { col: P.macro, nuc: 0.42, nc: [0.22, 0.04, 0.16], ...o });
export const fibroblast = (L, p, r, d, o = {}) => L.cell(C.spindle, p, r, { d, asp: 5, col: P.fibro, nuc: 0.62, nc: P.nucD, ...o });
export const rbc = (L, p, r, r2, o = {}) => L.cell(C.rbc, p, r, { d: [r2() - 0.5, r2() - 0.5, r2() * 0.8 + 0.1], col: P.rbc, nuc: 0, ...o });
/** open vessel seen through its wall, with red cells moving along it. path a→b, flow 0–1 */
export function vessel(L, a, b, r, o = {}) {
  const f = o.flow ?? 1, R = rnd(o.seed || 7), n = Math.round(V.len(V.sub(b, a)) / (r * 0.62) * (o.fill ?? 0.75)), bend = o.bend || [0, 0, 0], t = o.t || 0;
  L.tube(a, b, r, { k: T.vessel, col: o.col || P.vessel, bend, seed: o.seed || 7, op: o.op ?? 0.62, capA: 0, capB: 0, r1: o.r1 });
  for (let i = 0; i < n; i++) { const j = R(), u = (((i + j * 0.7) / n + t * 0.045 * f) % 1), q = V.add(L3(a, b, u), V.mul(bend, 4 * u * (1 - u))), an = R() * 6.28, rr = R() * r * 0.42; L.cell(C.rbc, V.add(q, [0, Math.cos(an) * rr, Math.sin(an) * rr]), Math.min(r * 0.62, o.rc || 0.2), { d: [R() - 0.5, R(), R() + 0.4], col: P.rbc, nuc: 0 }); }
  const m = Math.max(1, Math.round(V.len(V.sub(b, a)) / 2.2)); for (let i = 0; i < m; i++) { const u = (i + 0.4) / m, q = V.add(L3(a, b, u), V.mul(bend, 4 * u * (1 - u))); L.cell(C.spindle, V.add(q, [0, -r * 0.1, r * 0.97]), r * 0.30, { d: V.sub(b, a), asp: 3, col: shade(o.col || P.vessel, 1.3), nuc: 0.7, nc: [0.12, 0.02, 0.12] }); }
}
/** clot: fibrin mesh + platelets + trapped red cells inside an ellipsoid; amounts 0–1 */
export function clot(L, seed, c, h, { rbcs = 0, fibrin = 0, plate = 0, n = 150, src = null, r = 0.2, fade = 1 }) {
  const pts = make(seed, n, (R) => { let q; do q = [R() * 2 - 1, R() * 2 - 1, R() * 2 - 1]; while (q[0] ** 2 + q[1] ** 2 + q[2] ** 2 > 1); return { q: [c[0] + q[0] * h[0], c[1] + q[1] * h[1], c[2] + q[2] * h[2]], s: 0.8 + R() * 0.4, d: [R() - 0.5, R() - 0.5, R() * 0.8 + 0.1], u: R() }; });
  const ord = src ? pts.map((p, i) => [V.len(V.sub(p.q, src)), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : pts.map((_, i) => i);
  ord.forEach((j, i) => { const p = pts[j], g = grow(rbcs, i, n, 0.35); if (g > 0.02) L.cell(C.rbc, src ? L3(src, p.q, 0.15 + 0.85 * g) : p.q, r * p.s * Math.min(1, g * 3) * fade, { d: p.d, col: P.rbc, nuc: 0 }); });
  const nf = Math.round(n * 0.55); for (let i = 0; i < nf; i++) { const g = grow(fibrin, i, nf) * fade; if (g < 0.03) continue; const a = pts[(i * 7) % n].q, b = pts[(i * 13 + 5) % n].q, m = L3(a, b, 0.5), d = V.sub(b, a), l = Math.min(1, 2.2 / Math.max(0.1, V.len(d))); L.tube(V.add(m, V.mul(d, -0.5 * l * g)), V.add(m, V.mul(d, 0.5 * l * g)), 0.028, { k: T.fibrin, col: P.fibrin, wob: 0.35, seed: i * 0.37 }); }
  const np = Math.round(n * 0.32); make(seed + 9, np, (R, i) => { const g = grow(plate, i, np) * fade, p = pts[(i * 11 + 3) % n].q; if (g > 0.03) L.cell(C.platelet, V.add(p, [0.1, 0.12, 0.16]), r * 0.62 * g, { d: [R(), R(), R()], col: P.platelet, nuc: 0, x: g, seed: R() }); });
  return pts;
}
