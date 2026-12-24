/** Nerve-cell parts shared by the brain, meninges, synapse and inner-ear scenes: branching neurones, astrocytes, microglia, impulses, neuropil. */
import { T, C, V, P, clamp, lerp, sm, L3, rnd, make, shade, macrophage } from "./kit.js";
export const N = { soma: [0.52, 0.36, 0.66], pale: [0.50, 0.50, 0.58], dead: [0.30, 0.09, 0.07], nuc: [0.13, 0.05, 0.34], astro: [0.20, 0.50, 0.42], glia: [0.80, 0.42, 0.14], fresh: [0.95, 0.66, 0.24], myelin: [0.80, 0.66, 0.36], axon: [0.86, 0.50, 0.24], glu: [0.25, 0.85, 0.50], ca: [1, 0.10, 0.28], spark: [1, 0.85, 0.35], dopa: [0.10, 0.62, 0.95] };
const perp = (d, a) => { const u = V.norm(V.cross(Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], d)), w = V.cross(d, u); return V.add(V.mul(u, Math.cos(a)), V.mul(w, Math.sin(a))); };
export { perp };
/** point at share u of a segment { a, b, bend } */
export const at = (s, u) => V.add(L3(s.a, s.b, u), V.mul(s.bend || [0, 0, 0], 4 * u * (1 - u)));
/** glowing impulse at share u (0–1) along a chain of segments */
export function pulse(L, chain, u, o = {}) {
  if (!chain.length || u <= 0 || u >= 1) return null; const l = chain.map((s) => V.len(V.sub(s.b, s.a))), tot = l.reduce((a, b) => a + b, 0); let q = null;
  for (let j = 0; j < (o.tail ?? 3); j++) { let d = u * tot - j * (o.gap ?? 0.16), i = 0; if (d < 0) break; while (i < chain.length - 1 && d > l[i]) d -= l[i++]; const p = at(chain[i], clamp(d / l[i])); q ||= p; L.cell(C.round, p, (o.r ?? 0.12) * (1 - j * 0.24), { col: o.col || N.spark, nuc: 0, gl: o.gl ?? 2.2 }); }
  return q;
}
/** branching process. o: keep 0–1 (terminal branches go first), D depth, spn spines, bead, frag 0–1 broken into pieces, flat z squash, fan spread */
export function tree(L, p, dir, len, r, R, o, chain = [], d = 0) {
  const D = o.D ?? 2, k = sm(clamp((o.keep ?? 1) * (D + 1) - d)), dn = V.norm(dir), l = len * (0.8 + 0.4 * R()), bn = perp(dn, R() * 6.28), bm = (0.10 + 0.12 * R()) * l, e = V.add(p, V.mul(dn, l * k)), s = { a: p, b: e, bend: V.mul(bn, bm * k) }, r1 = r * (d === D ? 0.34 : 0.62), kid = [...chain, s], on = k > 0.04, sp = o.spn || 0, fr = o.frag || 0;
  if (on && fr < 0.02) L.tube(p, e, r, { r1, bend: s.bend, k: T.membrane, col: o.col, seed: R(), op: o.op ?? 1 }); else { const j = R(); if (on) for (let i = 0; i < 4; i++) { const g = 0.30 * fr, a = at(s, (i + g * 0.5) / 4), b = at(s, (i + 1 - g) / 4), f = V.mul([Math.sin(i * 5 + j * 9), Math.cos(i * 7 + j * 5) - 0.3, 0], 0.13 * fr); L.tube(V.add(a, f), V.add(b, V.mul(f, 0.5)), lerp(r, r1, i / 4) * (1 - 0.25 * fr), { r1: lerp(r, r1, (i + 1) / 4) * 0.8, k: T.membrane, col: o.col, seed: i }); } }
  if (on && sp > 0.02 && d > 0) { const n = Math.round(l / 0.15); for (let i = 0; i < n; i++) { const h = R(), a = R() * 6.28; if (h > sp) continue; const u = (i + 0.5) / n, q = at(s, u), v = perp(dn, a), rr = lerp(r, r1, u), z = V.add(q, V.mul(v, rr + 0.055)); L.cell(C.fat, z, 0.05, { d: v, asp: 1.7, col: o.spc || shade(o.col, 1.15), nuc: 0, seed: h }); } }
  if (on && o.bead > 0.02) for (let i = 1; i < 4; i++) L.cell(C.round, at(s, i / 4), lerp(r, r1, i / 4) * (1 + 1.1 * o.bead), { col: o.col, nuc: 0, seed: i * 0.2 });
  if (d >= D) { o.chains?.push(kid); return; }
  const nk = o.kids ?? 2, a0 = R() * 6.28; for (let i = 0; i < nk; i++) { const v = perp(dn, a0 + (i * 6.28) / nk + (R() - 0.5)), f = (o.fan ?? 0.55) * (0.7 + 0.6 * R()), q = V.add(dn, V.mul(v, f)); q[2] *= o.flat ?? 0.6; tree(L, e, q, len * (o.sh ?? 0.72), r1, R, { ...o, keep: on ? o.keep : 0 }, kid, d + 1); }
}
/** neurone with soma, basal dendrites, apical dendrite and axon. h: { keep, col, spn, bead, frag, size, gl, nuc, sop (see-through cell body) }. Returns { chains, axon } */
export function neurone(L, p, r, o = {}) {
  const R = rnd(o.seed || 1), col = o.col || N.soma, up = V.norm(o.up || [0, 1, 0]), n = o.n ?? 5, sz = o.size ?? 1, chains = [], t = { keep: o.keep ?? 1, D: o.D ?? 2, col, spn: o.spn, spc: o.spc, bead: o.bead, frag: o.frag, chains, flat: o.flat, fan: o.fan };
  if (o.sop < 0.98) L.cell(C.round, p, r * sz * 0.42, { col: [0.24, 0.12, 0.44], nuc: 0.4, nc: [0.05, 0.02, 0.16] });
  L.cell(o.frag > 0.5 ? C.clot : C.round, p, r * sz, { d: up, asp: 1, col, op: o.sop ?? 1, nuc: o.sop < 0.98 ? 0 : o.nuc ?? 0.52, nc: o.nc || N.nuc, seed: R(), gl: o.gl || 0 });
  const root = (d, k = 0.55) => V.add(p, V.mul(d, r * k * sz)), cone = (d, l, w) => L.tube(root(d, 0.2), V.add(p, V.mul(d, r * l)), r * w * sz, { r1: r * 0.26, k: T.membrane, col, seed: w });
  cone(up, 2.1, 0.78); tree(L, V.add(p, V.mul(up, r * 2.0)), up, (o.apical ?? 1.7), r * 0.27, R, { ...t, D: t.D });
  const side = perp(up, 0), z = V.cross(up, side), f = V.mul(up, 1); for (let i = 0; i < n; i++) { const a = (i + 0.5 * R()) / n * 6.28, d = V.norm(V.add(V.add(V.mul(side, Math.cos(a)), V.mul(z, Math.sin(a) * 0.7)), V.mul(f, -0.55 + 0.5 * R()))); cone(d, 1.35, 0.44); tree(L, V.add(p, V.mul(d, r * 1.25)), d, o.basal ?? 1.0, r * 0.24, R, t); }
  if (o.axon) { const a = V.add(p, V.mul(up, -r * 0.7)), s = { a, b: L3(a, o.axon, o.axk ?? 1), bend: o.axb || [0.2, 0, 0] }; if ((o.axk ?? 1) > 0.03) L.tube(s.a, s.b, r * 0.20, { r1: r * 0.15, bend: s.bend, k: T.axon, col: o.axc || N.axon, seed: 3, op: 1 }); return { chains, axon: [s] }; }
  return { chains, axon: [] };
}
/** star-shaped astrocyte; feet: points on a vessel its end-feet hold. act 0–1 swells it (reactive) */
export function astrocyte(L, p, r, o = {}) {
  const R = rnd(o.seed || 1), a1 = o.act || 0, col = o.col || N.astro, w = r * (0.34 + 0.22 * a1), l0 = r * (2.6 + 1.2 * a1); L.cell(C.round, p, r * (1 + 0.35 * a1), { col, nuc: 0.55, nc: P.nucD, seed: R() });
  for (let j = 0; j < 11; j++) { const a = j * 0.571 + R() * 0.4, d = V.norm([Math.cos(a), Math.sin(a), (R() - 0.5) * 1.1]), l = l0 * (0.75 + 0.5 * R()), e = V.add(p, V.mul(d, l)); L.tube(p, e, w, { r1: w * 0.25, k: T.membrane, col, bend: V.mul(perp(d, R() * 6.28), l * 0.12), seed: R() }); for (let q = 0; q < 3; q++) { const u = perp(d, R() * 6.28), e2 = V.add(e, V.mul(V.add(d, V.mul(u, 0.8)), l * 0.34)); L.tube(e, e2, w * 0.27, { r1: w * 0.09, k: T.membrane, col, seed: q }); } }
  for (const f of o.feet || []) { L.tube(p, f, w * 0.9, { r1: w * 0.8, k: T.membrane, col, bend: [0.1, 0.05, 0.1] }); for (let i = -1; i <= 1; i++) L.cell(C.fat, V.add(f, [i * r * 0.42, 0, 0.02]), r * 0.40, { d: [1, 0, 0], asp: 1.5, col, nuc: 0, seed: i }); }
}
/** microglia: fine and branched at rest, round and amoeboid when activated (act 0–1) */
export function microglia(L, p, r, act, o = {}) {
  const R = rnd(o.seed || 1), col = o.col || N.glia; if (act > 0.55) { macrophage(L, p, r * (0.6 + 0.9 * act), { col, seed: R() }); return; }
  const k = 1 - 0.7 * act; L.cell(C.fat, p, r * (0.62 + 0.5 * act), { d: [1, R() - 0.5, 0], asp: 1.5, col, nuc: 0, seed: R() }); L.cell(C.fat, V.add(p, [0, 0, r * 0.3]), r * 0.42, { d: [1, 0, 0], asp: 1.4, col: [0.20, 0.05, 0.14], nuc: 0 });
  for (let j = 0; j < 7; j++) { const a = j * 0.9 + R(), d = [Math.cos(a), Math.sin(a), (R() - 0.5) * 0.8]; tree(L, V.add(p, V.mul(d, r * 0.5)), d, r * 1.6 * k, r * (0.15 + 0.12 * act), R, { col, D: 1, fan: 0.8 }); }
}
/** faint background felt of thin processes and glial nuclei so that the space between cells is never empty */
export function neuropil(L, seed, n, o = {}) {
  const c = o.col || [0.34, 0.26, 0.42], w = o.w ?? 10, h = o.h ?? 5.6; make(seed, n, (R, i) => { const p = [(R() - 0.5) * 2 * w, (R() - 0.5) * 2 * h, -0.9 - R() * (o.depth ?? 3)], a = R() * 6.28, l = 1.2 + R() * 2.2, q = [Math.cos(a) * l, Math.sin(a) * l, (R() - 0.5) * 0.8], b = perp(V.norm(q), R() * 6.28), k = o.dim ? o.dim(p) : 1; L.tube(p, V.add(p, q), 0.025 + 0.045 * R(), { bend: V.mul(b, l * 0.16), k: T.membrane, col: shade(i % 4 === 0 ? [0.55, 0.36, 0.20] : c, (0.7 + 0.5 * R()) * k), seed: R() }); if (i % 9 === 0) L.cell(C.round, V.add(p, [0.5, 0.2, 0]), 0.16 + 0.10 * R(), { col: shade(i % 2 ? N.astro : c, k), nuc: 0.6, seed: R() }); });
}
/** tip that is growing */
export const growthCone = (L, p, r, d, o = {}) => L.cell(C.star, p, r, { d, asp: 1.4, x: 0.95, col: o.col || N.fresh, nuc: 0, seed: o.seed || 0.3, gl: 0.35 });
