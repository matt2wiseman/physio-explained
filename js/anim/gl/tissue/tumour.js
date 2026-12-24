/** Tumour growth in glandular lining tissue: one altered cell, a crowd, its own blood supply, invasion through the basement membrane, treatment and recovery. */
import { T, C, V, P, clamp, lerp, sm, L3, rnd, make, grow, shade, macrophage, fibroblast } from "./kit.js";
import { pipe, nearest } from "./path.js";
const ZF = 0.7, BM = (X, z = 0) => -0.35 + 0.22 * Math.sin(X * 0.55 + 0.6) + 0.16 * Math.sin(z * 1.1 + X * 0.3), HT = 1.35, gs = (q) => Math.exp(-q * q);
const EP = [0.66, 0.42, 0.46], BAD = [0.44, 0.20, 0.52], NB = [0.10, 0.02, 0.22], CX = 0.3;
const MASS = (() => { // packed clump, sorted outwards from the first altered cell
  const R = rnd(17), o = []; let t = 0; while (o.length < 150 && t++ < 9000) { const a = R() * 6.28, q = Math.sqrt(R()), z = ZF + 0.55 - R() * 3.2, p = [CX + Math.cos(a) * q * 3.5, 1.0 + Math.sin(a) * q * 2.05, z]; if (p[1] < BM(p[0], z) + 0.35) continue; const r = 0.36 + 0.20 * R(); if (o.some((c) => V.len(V.sub(c.p, p)) < (c.r + r) * 0.80)) continue; o.push({ p, r, s: R(), h: R(), d: [R() - 0.5, R() - 0.5, R() - 0.5], asp: 1 + 0.4 * R() }); }
  return o.sort((a, b) => V.len(V.sub(a.p, [CX, 0.3, ZF])) - V.len(V.sub(b.p, [CX, 0.3, ZF])));
})();
const INV = make(23, 40, (R, i) => ({ x: CX + (R() - 0.5) * (1.6 + (i / 40) * 5.5), d: 0.2 + (i / 40) * 2.7 + R() * 0.5, z: ZF + 0.35 - R() * 1.1, r: 0.32 + 0.14 * R(), s: R(), a: R() }));
const VS = [[-3.4, -3.0, -1.6, 0.3], [-1.7, -3.1, -0.4, 1.1], [0.6, -3.0, 0.9, 1.5], [2.4, -3.1, 1.9, 0.9], [4.2, -3.0, 2.8, 0.2]];
const tumour = {
  rest: { mut: 0, pro: 0, ang: 0, inv: 0, kill: 0, rec: 0, imm: 0 },
  ends: { healthy: {}, mutation: { mut: 1 }, proliferation: { mut: 1, pro: 0.62 }, angiogenesis: { mut: 1, pro: 1, ang: 1 }, invasion: { mut: 1, pro: 1, ang: 1, inv: 1 }, treatment: { mut: 1, pro: 0.72, ang: 0.45, inv: 0.6, kill: 1, imm: 1 }, recovery: { mut: 0, pro: 0, ang: 0.05, inv: 0, kill: 1, rec: 1, imm: 0.12 } },
  cam: { yaw: 0.24, pitch: 0.24, zoom: 1.0 }, env: { fog: [0.032, 0.018, 0.030], tint: [0.5, 0.2, 0.42, 0.25], fogA: 8 },
  build(s, x, L) {
    const crowd = (X, z) => gs(Math.hypot(X - CX, (z - ZF) * 0.75) / 3.3) * sm(clamp(s.pro * 1.8)), N = Math.round(s.pro * MASS.length), hole = (X, z = ZF) => s.inv * sm(clamp(1.35 - Math.hypot(X - CX, (z - ZF) * 0.6) / 1.9));
    // stroma behind, basement membrane as a thin continuous sheet
    L.sheet(70, 10, (u, v) => { const X = -10.5 + 21 * u; return [X, lerp(BM(X, ZF) - 0.12, -5.4, v), ZF - 0.55 + 0.12 * Math.sin(X * 1.3 + v * 5)]; }, { k: 3, col: L3([0.46, 0.24, 0.24], [0.44, 0.28, 0.26], s.rec), us: 15, vs: 6, seed: 3 });
    L.sheet(90, 14, (u, v) => { const X = -10.5 + 21 * u, z = ZF + 0.1 - 5.5 * v; return [X, BM(X, z) - 0.28 * hole(X, z), z]; }, { k: 0, col: [0.80, 0.62, 0.30], us: 26, vs: 7, hole: s.inv > 0.02 ? (u, v) => hole(-10.5 + 21 * u, ZF - 5.5 * v) * 1.05 : 0, seed: 1 });
    for (let i = 0; i < 40; i++) { const a = -10 + i * 0.5, b = a + 0.52, h = hole((a + b) / 2); if (h > 0.42) continue; L.tube([a, BM(a, ZF) - 0.02, ZF + 0.12], [b, BM(b, ZF) - 0.02, ZF + 0.12], 0.075, { k: T.membrane, col: [0.86, 0.66, 0.30], capA: 0, capB: 0, seed: i }); } L.mark("bm", [-5.2, BM(-5.2, ZF), ZF + 0.2]); L.mark("breach", [CX - 1.55, BM(CX - 1.5, ZF) - 0.02, ZF + 0.2]);
    // orderly columnar cells, one layer; pushed aside or replaced under the mass
    for (let z = 0; z < 6; z++) for (let i = 0; i < 30; i++) { const R = rnd(i * 31 + z * 7 + 1), j = R(), Z = ZF - 0.12 - z * 0.78, X = -9.9 + i * 0.68 + (z % 2) * 0.34, c = crowd(X, Z), first = z === 0 && i === 15, gone = first ? 0 : clamp(c * 1.5 - 0.25); if (gone > 0.85) continue; const h = HT * (0.94 + 0.12 * j) * (1 - 0.3 * c), y0 = BM(X, Z), m = first ? s.mut : 0; if (first && s.pro > 0.15) continue; const lean = clamp(c * 1.2) * Math.sign(X - CX) * 0.35, p = [X + lean * 0.5, y0 + 0.08 + h * 0.5, Z]; L.cell(C.cuboid, p, 0.345 * (1 - gone * 0.6) * (1 + 0.16 * m), { d: [lean, 1, 0], asp: h / 0.69 * (1 - 0.12 * m), col: L3(shade(EP, 0.9 + 0.2 * j), BAD, m), nuc: 0, seed: j });
      if (z < 2) { L.cell(C.round, [p[0] - lean * 0.3, y0 + 0.42 + 0.06 * j + 0.25 * m, Z + 0.19], 0.205 * (1 + 0.5 * m) * (1 - gone * 0.6), { d: [0, 1, 0], asp: 1, col: L3([0.24, 0.10, 0.38], [0.16, 0.02, 0.26], m), nuc: 0, seed: j }); if (z === 0 && m < 0.1) for (let k = 0; k < 4; k++) L.tube([p[0] - 0.24 + k * 0.16, y0 + h + 0.02, Z + 0.05], [p[0] - 0.24 + k * 0.16, y0 + h + 0.20, Z + 0.05], 0.028, { k: T.membrane, col: [0.80, 0.56, 0.56] }); } else L.cell(C.round, [p[0], y0 + h * 0.98, Z], 0.14, { col: [0.24, 0.10, 0.38], nuc: 0, op: 1 });
      if (z === 0 && i === 9) { L.mark("epi", [p[0], p[1] + 0.35, Z + 0.3]); L.mark("epi2", [p[0] + 1.4, p[1] + 0.35, Z + 0.3]); } if (first) L.mark("mut", [p[0], p[1] + 0.2, Z + 0.4]); }
    if (s.mut > 0.05 && s.pro < 0.15) { const m = s.mut * (1 - s.pro * 6); make(5, 14, (R, i) => { const a = i / 14 * 6.28 + x.t * 0.3; L.cell(C.round, [CX + 0.0 + Math.cos(a) * 0.62, BM(CX) + 0.78 + Math.sin(a) * 0.95, ZF + 0.35], 0.045 * m, { col: [0.98, 0.50, 0.90], nuc: 0, gl: 1 }); }); }
    // the mass: uneven cells with large dark nuclei; some dividing, some dying under treatment
    const bad = (p, r, q, i, out) => { const k = clamp((s.kill * 1.5 - q.h) / 0.5) * (s.rec > 0.5 ? 1 : 1), rr = r * (1 - 0.28 * k); if (rr < 0.05) return; if (k > 0.55) { L.cell(C.clot, p, rr, { d: q.d || [1, 0, 0], col: L3([0.46, 0.24, 0.40], [0.40, 0.26, 0.22], q.s), nuc: 0, seed: q.s }); const R = rnd(i + 900); for (let e = 0; e < 5; e++) { const a = R() * 6.28, w = rr * (0.9 + 0.6 * R()); L.cell(C.round, V.add(p, [Math.cos(a) * w, Math.sin(a) * w, 0.2 + 0.2 * R()]), 0.09 + 0.07 * R(), { col: [0.52, 0.28, 0.46], nuc: 0.55, nc: NB, seed: R() }); } if (out) nearest(L, "dying", V.add(p, [0, 0, rr]), [-1.6, 1.4]); return; }
      const div = i % 9 === 4 && s.kill < 0.3; if (div) { const w = rr * 0.52; for (const e of [-1, 1]) L.cell(C.round, V.add(p, [e * w, e * 0.05, 0.05]), rr * 0.74, { col: shade(BAD, 1.15), nuc: 0.5, nc: [0.05, 0, 0.12], seed: q.s + e }); if (out) nearest(L, "mito", V.add(p, [0, 0, rr * 0.8]), [2.0, 1.7]); return; }
      L.cell(C.round, p, rr, { d: q.d || [1, 0.3, 0], asp: q.asp || 1, col: shade(L3(BAD, [0.56, 0.24, 0.42], q.s), 0.85 + 0.3 * q.h), nuc: 0.58 + 0.14 * q.h, nc: NB, seed: q.s }); if (out) nearest(L, "mass", V.add(p, [0, 0, rr]), [-1.0, 1.9]); };
    MASS.forEach((q, i) => { const g = grow(s.pro, i, MASS.length, 0.18); if (g < 0.03) return; bad(L3([CX, 0.4, ZF], q.p, 0.35 + 0.65 * g), q.r * g, q, i, q.p[2] > ZF - 0.3); });
    INV.forEach((q, i) => { const g = grow(s.inv, i, INV.length, 0.3); if (g < 0.03) return; const y = BM(q.x) - lerp(-0.3, q.d, g), p = [lerp(CX, q.x, g), y, q.z]; if (q.d > 1.4 && i % 2 && s.kill < 0.4) { L.cell(C.star, p, q.r * 1.15 * g, { d: [0.4, -1, 0], asp: 1.6, col: shade(BAD, 1.1), nuc: 0.42, nc: NB, x: 0.5, seed: q.s }); } else bad(p, q.r * g, { h: q.a, s: q.s }, i, false); nearest(L, "inv", V.add(p, [0, 0, q.r]), [1.6, -2.0]); });
    // connective tissue
    make(7, 80, (R, i) => { const X = -9.6 + 19.2 * R(), y = lerp(-1.0, -4.6, R()), a = (R() - 0.5) * 0.9, l = 0.8 + 0.8 * R(); if (s.inv > 0.3 && Math.hypot(X - CX, (y + 1.5) * 0.9) < 2.2 * s.inv && s.rec < 0.5) return; L.tube([X - Math.cos(a) * l, y - Math.sin(a) * l, ZF - 0.35], [X + Math.cos(a) * l, y + Math.sin(a) * l, ZF - 0.25], 0.085 + 0.04 * R(), { k: T.collagen, col: [0.62, 0.40, 0.34], wob: 0.45, seed: R() * 9 }); }); make(8, 11, (R, i) => { const p = [-8.6 + i * 1.75, -1.3 - R() * 2.2, ZF - 0.05]; fibroblast(L, p, 0.17, [1, (R() - 0.5), 0], { seed: R() }); if (i === 1) L.mark("stroma", p); });
    pipe(L, [[-11, -3.05, 0.55], [-7, -3.3, 0.6], [-3, -2.95, 0.6], [1, -3.2, 0.6], [5, -2.95, 0.6], [11, -3.2, 0.55]], 0.40, { t: x.t, flow: 1, fill: 3, rc: 0.24, seed: 9, n: 20 }); L.mark("ves", [-6.2, -3.2, 1.0]);
    // angiogenesis: leaky, crooked sprouts drawn up into the mass
    if (s.ang > 0.02) VS.forEach(([a, b, c, d], i) => { const g = clamp(s.ang * 1.6 - i * 0.12); if (g < 0.05) return; const w = 0.35 * (i % 2 ? 1 : -1), pts = [[a, b, 0.7], [lerp(a, c, 0.3) + w, lerp(b, d, 0.3), 1.0], [lerp(a, c, 0.6) - w, lerp(b, d, 0.55), 1.35], [c + w * 0.6, lerp(b, d, 0.82), 1.6], [c - w * 0.4, d, 1.55], [c + w * 1.7, d + 0.35, 1.35]]; pipe(L, pts, (u) => 0.15 + 0.045 * Math.sin(u * 19 + i), { t: x.t, flow: 0.8, seed: 20 + i, rc: 0.11, to: g, cap: 1, n: 20, fill: 2.6, op: 0.7 }); if (i === 3) L.mark("sprout", pts[2]); });
    if (s.ang > 0.1 && s.kill < 0.3) make(9, 40, (R, i) => { const u = (R() + x.t * 0.08) % 1; L.cell(C.round, [CX + (R() - 0.5) * 5, lerp(-0.2, -2.8, u), ZF + 0.35 + R() * 0.4], 0.055 * s.ang, { col: [0.40, 0.92, 0.66], nuc: 0, gl: 0.9 }); if (i === 7) L.mark("vegf", [CX - 2.6, -1.6, ZF + 0.5]); });
    // immune cells attack and clear
    make(10, 20, (R, i) => { const g = grow(s.imm, i, 20), a = R() * 6.28, p = [CX + Math.cos(a) * (2.0 + 1.5 * R()), 0.7 + Math.sin(a) * (1.3 + R()), ZF + 1.05]; if (g < 0.03) return; if (i % 4 === 0) { macrophage(L, p, 0.44 * g, { seed: R() }); nearest(L, "mac", p, [2.6, 0]); } else { L.cell(C.round, p, 0.26 * g, { col: [0.36, 0.56, 0.86], nuc: 0.74, nc: [0.06, 0.08, 0.34], seed: R() }); nearest(L, "tcell", p, [2.6, 1.4]); } });
    if (s.rec > 0.02) make(11, 40, (R, i) => { const g = grow(s.rec, i, 40), X = CX + (R() - 0.5) * 5, y = -0.9 - R() * 1.7, l = 0.6 + 0.4 * R(); if (g > 0.03) { L.tube([X - l * g, y, ZF - 0.05], [X + l * g, y + 0.1 * (R() - 0.5), ZF], 0.10, { k: T.collagen, col: P.scar, seed: R() * 9, wob: 0.15 }); nearest(L, "scar", [X, y, ZF + 0.1], [2, -1.6]); } });
    return L;
  },
  labels: {
    healthy: [["Epithelial cells, one tidy layer", "epi", "tl", 0], ["Basement membrane", "bm", "bl", 0], ["Blood vessel", "ves", "br", 0]],
    mutation: [["One cell with altered DNA", "mut", "tr", 0.1], ["Normal neighbours", "epi", "tl", 0.4]],
    proliferation: [["Uncontrolled cell division", "mito", "tr", 0.1], ["Crowded, uneven cells", "mass", "tl", 0.4]],
    angiogenesis: [["Growth signals (VEGF)", "vegf", "bl", 0.1], ["New vessels feed the tumour", "sprout", "br", 0.35]],
    invasion: [["Basement membrane breached", "breach", "bl", 0.1], ["Cells spread into deeper tissue", "inv", "br", 0.35]],
    treatment: [["Tumour cells die (apoptosis)", "dying", "tl", 0.1], ["T cells attack", "tcell", "tr", 0.35], ["Macrophages clear debris", "mac", "br", 0.55]],
    recovery: [["Ordered lining returns", "epi2", "tl", 0.15], ["Some scarring remains", "scar", "br", 0.45]]
  }
};
export default { tumour };
