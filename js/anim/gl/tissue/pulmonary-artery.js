/** Variant "pulmonary" of the artery cell view: a small lung artery among air sacs. Its wall thickens (muscle, then the lining) and the channel narrows, so less blood gets through. No atheroma. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, make, grow } from "./kit.js";
import { band, elastica } from "./vessels.js";
const CY = 0.30, ZC = 0.7, OUT = 2.30, X0 = -11, X1 = 11, PI = Math.PI, ux = (u) => lerp(X0, X1, u);
export default { pulmonary: {
  rest: { med: 0, neo: 0, flow: 1 },
  ends: { healthy: {}, "wall-thickening": { med: 1, neo: 0.12, flow: 0.8 }, narrowed: { med: 1, neo: 1, flow: 0.42 } },
  cam: () => ({ yaw: 0.17, pitch: 0.13, zoom: 1 }), env: { fog: [0.026, 0.014, 0.022], tint: [0.5, 0.2, 0.3, 0.22], fogA: 7 },
  build(s, x, L) {
    const t = x.still ? 2 : x.t, pulse = x.still ? 0 : 0.03 * Math.pow(Math.max(0, Math.sin(t * 4.2)), 3), RO = OUT + 0.10 * s.med + pulse;
    const med = 0.26 + 0.72 * s.med, neo = (X) => 0.07 + s.neo * (0.46 + 0.07 * Math.sin(X * 0.9) + 0.04 * Math.sin(X * 2.1 + 1)), rl = (X) => RO - med - neo(X), adv = 0.26 + 0.16 * s.med;
    const ic = L3([0.80, 0.52, 0.44], [0.80, 0.60, 0.50], s.neo), mc = [0.66, 0.19, 0.18], ac = [0.72, 0.56, 0.46];
    // lining of the back wall, coming closer as the wall thickens
    L.sheet(80, 20, (u, v) => { const X = ux(u), f = v * PI, r = rl(X); return [X, CY + Math.cos(f) * r, ZC - Math.sin(f) * r]; }, { k: 1, us: 24, vs: 10, seed: 2, col: () => L3([0.78, 0.33, 0.32], [0.70, 0.36, 0.32], s.neo) });
    for (const e of [1, -1]) {
      const w = (f) => (X) => CY + e * f(X), a = w(rl), b = w(() => RO - med), c = w(() => RO), d = w((X) => RO + adv + 0.04 * Math.sin(X * 1.5 + e));
      band(L, ZC + 0.01, a, b, { k: 3, col: ic, vs: 0.4 + 2.2 * s.neo, seed: 7 + e, bulge: 0.04 + 0.05 * s.neo }, 100); band(L, ZC, b, c, { k: 2, col: mc, vs: 2 + 5 * s.med, seed: 3 + e, bulge: 0.07 }); band(L, ZC, c, d, { k: 3, col: ac, vs: 2.4, seed: 5 + e, bulge: 0.08 });
      elastica(L, b, ZC + 0.07, [0.88, 0.66, 0.54], 0.034); elastica(L, c, ZC + 0.07, [0.80, 0.60, 0.48], 0.026);
      // ring-shaped muscle cells are cut across: more of them, and larger, as the wall thickens
      make(70 + e, 96, (r, i) => { const row = i % 4, g = row === 0 ? 1 : grow(s.med, i, 96, 0.5), X = -9.8 + (Math.floor(i / 4) + 0.5 * (row % 2)) * 0.83 + 0.1 * r(), y = CY + e * (RO - med * (0.16 + 0.225 * (row === 0 ? 1.5 : row === 1 ? 0.4 : row === 2 ? 2.4 : 3.2))), rr = 0.115 + 0.055 * s.med; if (g > 0.05) L.cell(C.round, [X, y, ZC + 0.10], rr * g, { col: [0.80, 0.30, 0.27], nuc: 0.45, nc: [0.26, 0.05, 0.20], seed: r() }); });
      // scar-like cells and fibres that build up under the lining
      if (s.neo > 0.05) make(72 + e, 54, (r, i) => { const g = grow(s.neo, i, 54, 0.5), X = -9.6 + r() * 19.2, h = 0.15 + 0.7 * r(), y = lerp(a(X), b(X), h), sd = r(); if (g < 0.05) return; if (i % 3) L.tube([X - 0.45 * g, y, ZC + 0.09], [X + 0.45 * g, y + 0.05, ZC + 0.09], 0.032, { k: T.collagen, col: [0.88, 0.74, 0.62], seed: sd, bend: [0, 0.06, 0] }); else L.cell(C.spindle, [X, y, ZC + 0.11], 0.12 * g, { d: [1, 0.1 * (sd - 0.5), 0], asp: 2.6, col: [0.74, 0.32, 0.36], nuc: 0.7, nc: [0.24, 0.05, 0.20], seed: sd }); });
      for (let i = 0; i < 36; i++) { const X = -10 + i * 0.57; L.cell(C.spindle, [X, a(X) - e * 0.03, ZC + 0.05], 0.12, { d: [1, 0, 0], asp: 2.4, col: [0.86, 0.42, 0.40], nuc: 0.7, nc: [0.24, 0.05, 0.20], seed: i * 0.1 }); }
      // air sacs next to the artery: open bubbles with thin pink walls
      band(L, ZC - 1.1, d, () => CY + e * 7, { k: 0, col: [0.20, 0.075, 0.085], vs: 3 });
      for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const X = -10 + i * 2.35 + j * 1.15, Y = CY + e * (RO + adv + 0.98 + j * 1.75 + 0.10 * Math.sin(i * 2.3 + j)), rr = 1.02 + 0.10 * Math.sin(i * 1.7 + j * 2 + e), br = 1 + (x.still ? 0 : 0.02 * Math.sin(t * 1.3)), N = 14, pt = (k) => { const q = k / N * 2 * PI, w2 = rr * br * (1 + 0.06 * Math.sin(3 * q + i)); return [X + Math.cos(q) * w2, Y + Math.sin(q) * w2 * 0.92, ZC - 0.05]; };
        L.sheet(18, 8, (u, v) => { const q = u * 2 * PI, f = v * PI / 2, w2 = rr * br * (1 + 0.06 * Math.sin(3 * q + i)); return [X + Math.cos(q) * w2 * Math.cos(f), Y + Math.sin(q) * w2 * 0.92 * Math.cos(f), ZC - 0.05 - Math.sin(f) * 0.95]; }, { k: 1, us: 5, vs: 3, seed: i + j * 9, col: () => [0.60, 0.32, 0.33] });
        for (let k = 0; k < N; k++) L.tube(pt(k), pt(k + 1), 0.085, { k: T.membrane, col: [0.88, 0.55, 0.52], seed: k, capA: 0, capB: 0 }); if (e > 0 && i === 3 && j === 0) L.mark("sac", [X, Y, ZC - 0.3]); }
    }
    // red cells: a full stream at first, then a thin file squeezing through
    make(74, 150, (r, i) => { const h = r(), sp = 1.5 * (0.5 + 1.8 * h * (1 - h)) * (0.45 + 0.55 * s.flow), X = -9.6 + ((r() * 19.2 + t * sp) % 19.2), z = lerp(-0.7, 1.0, r()), g = clamp((s.flow * 1.05 - i / 150) * 9), q = rl(X) - 0.24; if (g > 0.05) L.cell(C.rbc, [X, CY + (2 * h - 1) * q, z * Math.min(1, q)], 0.21 * g, { d: [Math.sin(t * 0.9 + i), Math.cos(t * 0.7 + i * 2), 0.7], col: P.rbc, nuc: 0 }); });
    L.mark("lumen", [2.2, CY, 0.8]); L.mark("med", [4.4, CY + RO - med * 0.5, ZC + 0.1]); L.mark("medB", [-3.6, CY - RO + med * 0.5, ZC + 0.1]); L.mark("neo", [-1.2, CY - RO + med + neo(-1.2) * 0.5, ZC + 0.1]); L.mark("line", [-5.6, CY - rl(-5.6), ZC + 0.05]);
    return L;
  },
  labels: {
    healthy: [["Thin muscular wall", "med", "tr", 0, 0.9], ["Wide channel", "lumen", "br", 0.2, 0.9], ["Air sac", "sac", "tl", 0.4, 0.9]],
    "wall-thickening": [["Muscle layer thickens", "med", "tr", 0.12], ["Channel gets smaller", "lumen", "br", 0.45]],
    narrowed: [["Lining thickens too", "neo", "bl", 0.12], ["Less blood gets through", "lumen", "br", 0.38], ["Thick muscle layer", "med", "tr", 0.55]]
  }
} };
