/** Myelin of the brain and spinal cord: one oligodendrocyte wraps several axons; immune attack, stripping, conduction block, thin repair, axon loss, rerouting. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, macrophage, vessel } from "./kit.js";
import { N, astrocyte, microglia, neuropil, pulse, growthCone, at } from "./neurokit.js";
const LES = 0.5, SEG = 3.1, GAP = 0.34, OL = [0.24, 0.46, 0.78], TC = [0.16, 0.40, 0.82], CRE = [0.80, 0.67, 0.40], AB = [1, 0.42, 0.62];
// axons: y, z, front?, offset of the nodes, bend
const AX = [[1.55, 0.25, 1, 0.55, 0.25], [0.0, 0.35, 1, 1.25, -0.12], [-1.55, 0.2, 1, 0.75, 0.15], [-3.0, 0.3, 1, 1.45, 0.1], [0.85, -1.5, 0, 0.2, -0.2], [-0.8, -1.6, 0, 1.9, 0.2], [-2.35, -1.5, 0, 1.1, -0.15], [-3.9, -1.4, 0, 0.3, 0.1]].map(([y, z, f, off, b], i) => ({ y, z, f, off, i, s: { a: [-13, y, z], b: [13, y, z], bend: [0, b * 2.2, 0] } }));
const on = (a, X) => at(a.s, (X + 13) / 26), OLS = [[0.35, 0.78, 0.75], [-5.4, -0.80, 0.75], [5.9, -0.78, 0.7]];
const piece = (L, a, x0, x1, r, o) => { const p = on(a, x0), q = on(a, x1), m = on(a, (x0 + x1) / 2); L.tube(p, q, r, { ...o, bend: V.sub(m, L3(p, q, 0.5)) }); };
const scene = {
  rest: { att: 0, dem: 0, mac: 0, remy: 0, cut: 0, pla: 0, ab: 0 },
  ends: { healthy: {}, "immune-attack": { att: 1, ab: 1, dem: 0.16, mac: 0.2 }, demyelination: { att: 1, ab: 0.6, dem: 1, mac: 1 }, "conduction-block": { att: 0.45, dem: 1, mac: 0.35 }, remyelination: { att: 0.1, dem: 1, remy: 1 }, "axon-loss": { att: 0.35, dem: 1, mac: 0.45, cut: 1 }, plasticity: { dem: 1, remy: 0.75, cut: 1, pla: 1 } },
  span: { plasticity: 0.95, remyelination: 0.9 },
  cam: { yaw: 0.24, pitch: 0.15, zoom: 0.98 }, env: (s) => ({ fog: L3([0.022, 0.022, 0.042], [0.040, 0.016, 0.028], 0.7 * s.att), tint: [0.3, 0.3, 0.6, 0.3], fogA: 6.5 }),
  build(s, x, L) {
    neuropil(L, 8, 110, { col: [0.24, 0.26, 0.42], depth: 2.5, dim: () => 0.8 });
    vessel(L, [-13, 3.45, -0.1], [13, 3.35, -0.1], 0.74, { t: x.t, seed: 6, fill: 1.0, rc: 0.24, col: L3(P.vessel, P.vein, 0.45) }); L.mark("ves", [-5.6, 3.4, 0.6]);
    AX.forEach((a) => {
      const cut = a.i === 1 || a.i === 2 || a.i === 5 ? s.cut : 0, c0 = LES - 0.35 - 0.75 * cut, col = L3(N.axon, [0.55, 0.30, 0.20], 0.0), o = { k: T.axon, col, seed: a.i };
      if (cut < 0.02) piece(L, a, -13, 13, 0.17, o); else { piece(L, a, -13, c0, 0.17, o); const e = on(a, c0); L.cell(C.fat, e, 0.17 + 0.20 * cut, { d: [1, 0, 0], asp: 1.35, col: [0.88, 0.40, 0.22], nuc: 0, seed: a.i * 0.3 }); if (a.i === 1) L.mark("bulb", V.add(e, [0, 0, 0.3])); for (let j = 0; j < 13; j++) { const X = LES + 0.5 + j * 0.62, g = 0.42 * (1 - 0.55 * cut); piece(L, a, X, X + g, 0.17 * (1 - 0.25 * cut), { ...o, col: L3(col, [0.40, 0.25, 0.22], cut * 0.7) }); if (a.i === 2 && j === 4) L.mark("frag", on(a, X + 0.2)); } }
      for (let q = -4; q < 5; q++) {
        const x0 = q * SEG + a.off, x1 = x0 + SEG - GAP, m = (x0 + x1) / 2; if (x1 < -9.8 || x0 > 9.8) continue; const near = Math.exp(-(((m - LES) / 2.7) ** 4)), dead = cut * (m > LES ? 1 : 0), strip = clamp(Math.max(s.dem * near * 1.12, dead * 0.9)), p = on(a, m);
        if (strip < 0.97) piece(L, a, x0, x1, 0.43, { k: T.myelin, col: L3(CRE, [0.62, 0.44, 0.34], 0.5 * strip), x: strip, seed: a.i * 1.7 + q });
        if (q === 0 && a.i === 0) L.mark("strip", V.add(on(a, LES + 0.15), [0, 0.1, 0.17]));
        if (a.i === 2 && q === -2) L.mark("my", V.add(p, [0, 0, 0.42])); if (a.i === 3 && q === -1) L.mark("node", V.add(on(a, x0 - GAP / 2), [0, 0, 0.18]));
        /* thin, short new sheaths */
        if (s.remy > 0.02 && near > 0.4 && dead < 0.1) for (let j = 0; j < 2; j++) { const w = (SEG - GAP) / 2, g = sm(clamp(s.remy * 1.5 - 0.2 * j - 0.05 * a.i)), c = x0 + w * (j + 0.5); if (g > 0.04) { piece(L, a, c - w * 0.43 * g, c + w * 0.43 * g, 0.262, { k: T.myelin, col: [0.62, 0.72, 0.72], x: 0, seed: q + j }); if (a.i === 0 && j === 1) L.mark("thin", V.add(on(a, c), [0, 0.1, 0.25])); } }
      }
      /* impulses leap from node to node, and stop where the sheath is gone */
      if (a.f) for (let n = 0; n < 2; n++) { const u = x.still ? [-7.2, 5.4][n] + a.i * 0.5 : ((x.t * 3 + a.i * 5.1 + n * 11) % 22) - 11, blk = s.dem > 0.5 && s.remy < 0.5, lim = LES - 1.9, nx = Math.round((u - a.off + GAP / 2) / SEG) * SEG + a.off - GAP / 2; if (blk || cut > 0.4) { if (n) continue; const w = x.still ? 0.8 : (x.t * 0.7 + a.i * 0.31) % 1, X = lerp(-9, lim, Math.min(1, w * 1.6)), fade = 1 - seg(w, 0.72, 1); const e = on(a, X); L.cell(C.round, V.add(e, [0, 0, 0.05]), 0.31 * Math.sqrt(fade), { col: w > 0.62 ? [1, 0.30, 0.12] : N.spark, nuc: 0, gl: 2.2 }); if (a.i === 0) L.mark("stop", V.add(on(a, lim), [0, 0.1, 0.25])); } else { const g = x.still ? 1 : 1 - Math.abs(u - nx) / (SEG * 0.42); if (g > 0) L.cell(C.round, on(a, nx), 0.33 * Math.sqrt(g), { col: N.spark, nuc: 0, gl: 2.4 }); } }
    }); if (!L.m.stop) L.mark("stop", on(AX[0], -1.4));
    /* oligodendrocytes: each arm ends in the sheath of a different axon */
    OLS.forEach((c0, i) => { const hit = i === 0 ? clamp(s.dem * 1.2 - 0.2) : 0, back = i === 0 ? s.remy : 0, k = Math.max(1 - hit, clamp(back * 1.35)), col = L3(L3(OL, [0.34, 0.24, 0.26], hit), [0.22, 0.62, 0.56], clamp(back * 1.6)); if (k < 0.05) return; const c = V.add(c0, [0, 0.05 * Math.sin(x.t * 0.5 + i), 0]), r = 0.44 * (0.55 + 0.45 * k); L.cell(C.round, c, r, { col, nuc: 0.62, nc: [0.06, 0.08, 0.36], seed: i * 0.3 + 0.1 }); if (i === 2) L.mark("ol", V.add(c, [0, 0, 0.4])); if (i === 0) L.mark("ol0", V.add(c, [0, 0, 0.4]));
      AX.forEach((a) => { if (Math.abs(a.y - c[1]) > 2.6) return; for (const e of a.f ? [-1, 1] : [i % 2 ? 1 : -1]) { const X = c[0] + e * (0.75 + 0.35 * Math.abs(a.y - c[1])) + 0.1 * a.i, t = V.add(on(a, X), [0, Math.sign(c[1] - a.y) * 0.30, a.f ? 0.26 : 0.2]), q = L3(c, t, k); L.tube(c, q, 0.13 * (0.5 + 0.5 * k), { r1: 0.07, k: T.membrane, col, bend: [e * 0.25, 0.1, 0.18], seed: a.i }); if (k > 0.9) L.cell(C.fat, q, 0.17, { d: [1, 0, 0], asp: 2.3, col: L3(col, CRE, 0.35), nuc: 0, seed: e }); } }); });
    astrocyte(L, [-2.9, 2.45, 0.4], 0.27, { seed: 4, act: 0.4 * s.att + 0.5 * s.cut, feet: [[-3.2, 2.85, 0.5]] }); astrocyte(L, [6.6, 2.35, 0.3], 0.26, { seed: 7, act: 0.3 * s.att, feet: [[6.9, 2.75, 0.4]] }); if (s.cut > 0.05 || s.pla > 0.05) astrocyte(L, [2.3, -2.3, 0.7], 0.27 * Math.max(s.cut, s.pla), { seed: 9, act: 0.8 });
    /* T cells: roll along the wall, squeeze through, spread over the lesion */
    make(61, 20, (R, i) => { const g = grow(s.att, i, 20, 0.5), roll = i < 6, X0 = lerp(-4, 5, R()), h = [X0, 3.2 + 0.3 * (R() - 0.5), 0.35], e = roll ? [X0, [3.25, 2.95, 2.62][i % 3], 0.62] : [LES + (R() - 0.5) * 6.4, lerp(2.0, -3.3, R()), 0.85 + 0.35 * R()], p = L3(h, e, sm(g)); if (g < 0.03) return; const thru = Math.abs(p[1] - 2.75) < 0.3; L.cell(C.round, V.add(p, [0.10 * Math.sin(x.t * 0.7 + i), 0.05 * Math.cos(x.t + i), 0]), 0.27 * Math.min(1, g * 3), { d: [0.2, 1, 0], asp: thru ? 1.4 : 1, col: TC, nuc: 0.74, nc: [0.05, 0.05, 0.30], seed: R() }); if (i === 2) L.mark("cross", p); if (i === 9) L.mark("tc", V.add(p, [0, 0, 0.2])); });
    /* antibodies: Y shapes settling on the sheaths */
    make(62, 46, (R, i) => { const g = grow(s.ab, i, 46), a = AX[i % 4], X = LES + (R() - 0.5) * 5, th = (R() - 0.3) * 1.8, d = [0.2 * (R() - 0.5), Math.sin(th), Math.cos(th)], q = V.add(on(a, X), V.mul(d, 0.42 + (1 - g) * 1.4)); if (g < 0.03) return; const j = V.add(q, V.mul(d, 0.13)), sd = [0.10, 0.02, 0]; L.tube(j, V.add(j, V.mul(d, 0.12)), 0.026, { k: T.filament, col: AB }); for (const e of [-1, 1]) L.tube(j, V.add(q, V.mul(sd, e)), 0.026, { k: T.filament, col: AB }); if (i === 4) L.mark("ab", j); });
    /* macrophages peel and swallow myelin */
    make(63, 9, (R, i) => { const g = grow(s.mac, i, 9), a = AX[[0, 2, 1, 3, 0, 2, 1, 3, 2][i]], X = LES + [-0.9, -1.0 + 2.6 * s.cut, 1.3, 0.5, 2.1, 1.9, -0.4 + 2.6 * s.cut, -2.0, 0.6][i], p = V.add(on(a, X), [0.06 * Math.sin(x.t * 0.5 + i), 0.38, 0.55]); if (g < 0.03) return; macrophage(L, p, 0.50 * g, { seed: R() }); for (let j = 0; j < 4; j++) L.cell(C.fat, V.add(p, [Math.cos(j * 1.7 + i) * 0.3 * g, Math.sin(j * 1.7 + i) * 0.26 * g, 0.36 * g]), 0.085 * g, { col: CRE, nuc: 0, seed: j }); if (i === 4) L.mark("mac", V.add(p, [0, 0, 0.3])); });
    make(64, 80, (R, i) => { const g = grow(Math.min(1, s.mac * 1.1) * s.dem, i, 80), a = AX[i % 4], th = R() * 6.28, h = 0.3 + 0.5 * R(); if (g > 0.03) L.cell(C.clot, V.add(on(a, LES + (R() - 0.5) * 5.4), [0, Math.cos(th) * h, Math.abs(Math.sin(th)) * h]), (0.05 + 0.09 * R()) * g, { d: [R(), R(), 0], asp: 1.6, col: CRE, nuc: 0, seed: R() }); });
    /* sodium channels spread along bare axon; collaterals carry the signal round the lesion */
    if (s.pla > 0.02) {
      const paths = [[on(AX[0], -3.0), on(AX[1], 4.6), [0, 0.9, 1.3], 0], [on(AX[3], -2.6), on(AX[2], 4.9), [0, -1.1, 1.3], 1]]; for (const [a, b, bd, i] of paths) { const g = clamp(s.pla * 1.2 - 0.1 * i), sg = { a, b, bend: bd }; let q = a; for (let j = 1; j <= 16; j++) { const u = j / 16; if (u > g) break; const e = at(sg, u); L.tube(q, e, 0.115, { k: T.axon, col: N.fresh, seed: i, capA: 0, capB: 0 }); q = e; } L.cell(C.fat, a, 0.22, { asp: 1.4, col: N.fresh, nuc: 0 }); if (g < 0.98) growthCone(L, q, 0.30, V.sub(b, a)); else { for (let j = 0; j < 4; j++) L.cell(C.round, V.add(b, [0.16 * Math.cos(j * 1.6), 0.14 * Math.sin(j * 1.6), 0.18]), 0.11, { col: N.fresh, nuc: 0, gl: 0.4 }); piece(L, AX[i ? 2 : 1], b[0], 13, 0.18, { k: T.axon, col: N.fresh }); pulse(L, [sg], x.still ? 0.6 : (x.t * 0.45 + i * 0.5) % 1.2, { r: 0.21, gap: 0.24 }); } if (i === 0) L.mark("coll", at(sg, 0.45)); }
    }
    if (s.dem > 0.5 && s.remy > 0.3 || s.pla > 0.1) for (let j = 0; j < 14; j++) for (const a of [AX[0], AX[3]]) { const g = Math.max(s.remy, s.pla), th = j * 2.4; L.cell(C.round, V.add(on(a, LES - 2.4 + j * 0.37), [0, Math.cos(th) * 0.17, 0.17]), 0.045 * g, { col: [0.55, 0.85, 0.35], nuc: 0, gl: 0.8 }); }
    microglia(L, [-7.6, 0.85, 0.7], 0.26, 0.3 * s.att, { seed: 5 }); microglia(L, [3.9, -2.25, 0.6], 0.25, 0.75 * s.att, { seed: 8 });
    return L;
  },
  labels: {
    healthy: [["Oligodendrocyte", "ol", "br", 0, 0.48], ["Myelin", "my", "bl", 0, 0.48], ["Impulse leaps between gaps", "node", "br", 0.54], ["Small vein", "ves", "tl", 0.54]],
    "immune-attack": [["T cells cross the vessel wall", "cross", "tr", 0.1], ["Antibodies bind myelin", "ab", "br", 0.45]],
    demyelination: [["Macrophages strip myelin", "mac", "tr", 0.12], ["Bare axon", "strip", "tl", 0.45]],
    "conduction-block": [["Impulse stops", "stop", "tl", 0.1, 1.2, { color: "fx-force" }], ["Myelin lost", "strip", "tr", 0.4]],
    remyelination: [["New oligodendrocyte", "ol0", "br", 0.1], ["Thinner, shorter myelin", "thin", "tr", 0.45]],
    "axon-loss": [["Axon cut through", "bulb", "tl", 0.1], ["Far end breaks up", "frag", "br", 0.4]],
    plasticity: [["New branch bypasses\nthe damage", "coll", "tr", 0.15]]
  }
};
export default { "cns-myelin": scene };
