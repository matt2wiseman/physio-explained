/** Variant "dissection" of the artery cell view: the lining tears, blood tracks between the layers of the media, the true channel narrows, clot forms at the tear and a piece breaks away. No atheroma. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, make, grow } from "./kit.js";
import { band, elastica, thrombus } from "./vessels.js";
const CY = 0.62, ZC = 0.7, R = 1.78, MED = 0.80, ADV = 0.55, X0 = -11, X1 = 11, RX = -2.6, PI = Math.PI, ux = (u) => lerp(X0, X1, u);
const bulge = (X) => sm(seg(X, RX - 1.9, RX + 1.7)) * (1 - sm(seg(X, 2.6, 6.8)));
const DARK = [0.30, 0.016, 0.024];
export default { dissection: {
  rest: { tear: 0, hem: 0, thr: 0, emb: 0, flow: 1 },
  ends: { healthy: {}, "wall-tear": { tear: 1, hem: 0.20 }, "wall-haematoma": { tear: 1, hem: 1, flow: 0.75 }, thrombosis: { tear: 1, hem: 1, thr: 1, flow: 0.55 }, embolism: { tear: 1, hem: 1, thr: 1, emb: 1, flow: 0.55 } },
  span: { embolism: 0.95 },
  cam: () => ({ yaw: 0.17, pitch: 0.13, zoom: 1 }), env: { fog: [0.030, 0.014, 0.018], tint: [0.55, 0.2, 0.2, 0.22], fogA: 7 },
  build(s, x, L) {
    const t = x.still ? 2 : x.t, H = (X) => 1.75 * s.hem * bulge(X), wp = (f) => Math.exp(-(((PI - f) / 1.05) ** 2)), pulse = x.still ? 0 : 0.03 * s.flow * Math.pow(Math.max(0, Math.sin(t * 4.2)), 3), RR = R + pulse, gap = 0.52 * s.tear;
    const open = (X) => s.tear * seg(Math.abs(X - RX), gap + 0.12, gap - 0.04), lam = () => CY - RR, bot = (X) => lam() + 0.10 + H(X), top = CY + RR - 0.10, und = (X) => lam() - 0.26 + H(X), deep = () => lam() - 0.30;
    const ic = [0.80, 0.52, 0.44], mc = [0.62, 0.20, 0.18], ac = [0.72, 0.56, 0.44], cut = (u) => 1.25 * open(ux(u));
    // lining of the back wall: bulges with the blood behind it, dusky where blood lies in the wall, open at the tear
    L.sheet(96, 20, (u, v) => { const X = ux(u), f = v * PI, r = RR - 0.10 - H(X) * wp(f); return [X, CY + Math.cos(f) * r, ZC - Math.sin(f) * r]; }, { k: 1, us: 24, vs: 10, seed: 2, col: (u, v) => L3([0.78, 0.33, 0.30], [0.42, 0.08, 0.12], clamp(H(ux(u)) * wp(v * PI) * 0.8)), hole: (u, v) => cut(u) * seg(v, 0.66, 0.86) });
    // upper cut face: the three healthy layers
    const u0 = () => top, u1 = () => CY + RR, u2 = () => CY + RR + MED, u3 = (X) => CY + RR + MED + ADV + 0.05 * Math.sin(X * 1.7);
    band(L, ZC, u0, u1, { k: 0, col: ic, vs: 0.4 }); band(L, ZC, u1, u2, { k: 2, col: mc, vs: 6, seed: 3, bulge: 0.08 }); band(L, ZC, u2, u3, { k: 3, col: ac, vs: 3, seed: 5, bulge: 0.10 }); band(L, ZC - 0.15, u3, () => CY + 6.5, { k: 0, col: [0.52, 0.30, 0.24], vs: 3 });
    // lower cut face: lining and inner media lift off as a flap; blood fills the split; outer media and coat stay put
    const mb = () => lam() - MED, ab = (X) => lam() - MED - ADV + 0.04 * Math.sin(X * 1.3), mid = (X) => lam() + H(X);
    if (s.hem > 0.02) band(L, ZC - 0.03, deep, und, { k: 0, col: DARK, vs: 2 }, 100);
    band(L, ZC, mb, deep, { k: 2, col: mc, vs: 4, seed: 4, bulge: 0.06 }); band(L, ZC, ab, mb, { k: 3, col: ac, vs: 3, seed: 6, bulge: 0.10 }); band(L, ZC - 0.12, () => -5.5, ab, { k: 0, col: [0.60, 0.36, 0.26], vs: 3 });
    band(L, ZC + 0.02, und, mid, { k: 2, col: mc, vs: 2.4, seed: 9, hole: cut, bulge: 0.05 }, 130); band(L, ZC + 0.03, mid, bot, { k: 0, col: ic, vs: 0.4, hole: cut }, 130);
    elastica(L, u1, ZC + 0.05, [0.86, 0.62, 0.52]); elastica(L, u2, ZC + 0.08, [0.80, 0.60, 0.46], 0.028); elastica(L, mb, ZC + 0.08, [0.80, 0.60, 0.46], 0.028);
    // smooth lining cells on both edges; torn ends curl up beside the gap
    for (const e of [1, -1]) for (let i = 0; i < 38; i++) { const X = -10 + i * 0.54; if (e < 0 && open(X) > 0.4) continue; const sl = e > 0 ? 0 : (bot(X + 0.1) - bot(X - 0.1)) / 0.2; L.cell(C.spindle, [X, e > 0 ? top - 0.03 : bot(X) + 0.03, ZC + 0.05], 0.13, { d: [1, sl, 0], asp: 2.4, col: [0.86, 0.42, 0.38], nuc: 0.7, nc: [0.24, 0.05, 0.20], seed: i * 0.1 }); }
    if (s.tear > 0.05) for (const e of [1, -1]) { const X = RX + e * (gap + 0.10), a = [X, mid(X) - 0.06, ZC + 0.05]; L.tube(a, V.add(a, [-e * 0.34 * s.tear, 0.34 * s.tear, 0.05]), 0.15, { r1: 0.05, k: T.collagen, col: [0.80, 0.42, 0.36], seed: e, bend: [e * 0.08, 0.06, 0] }); for (let j = 0; j < 3; j++) L.tube([X, und(X) + 0.08 + j * 0.10, ZC + 0.06], [X - e * (0.20 + 0.07 * j) * s.tear, und(X) + 0.02 + j * 0.14, ZC + 0.12], 0.03, { k: T.collagen, col: [0.90, 0.72, 0.62], seed: j }); }
    // fat and connective tissue outside the artery
    make(61, 34, (r, i) => { const e = i % 2 ? 1 : -1, X = -10 + r() * 20, d = r(); L.cell(C.fat, [X, e > 0 ? CY + RR + MED + ADV + 0.5 + d * 1.3 : ab(X) - 0.45 - d * 1.7, ZC + 0.05 - 0.3 * d], 0.34 + 0.16 * r(), { col: P.fat, nuc: 0.3, nc: [0.3, 0.12, 0.05], seed: d }); });
    // blood in the split, packed and dark, and the stream that enters through the tear
    if (s.hem > 0.03) make(62, 210, (r, i) => { const X = RX - 1.6 + r() * 9.2, a = deep() + 0.10, b = und(X) - 0.10, h = r(), sd = r(); if (b - a < 0.08) return; const g = clamp((b - a) * 2.4) * grow(s.hem, i % 60, 60, 0.6); if (g > 0.05) L.cell(C.rbc, [X + 0.05 * Math.sin(t * 0.7 + i), lerp(a, b, h), ZC + 0.08 + 0.14 * sd], 0.19 * g, { d: [sd - 0.5, r() - 0.5, 0.5], col: L3([0.44, 0.03, 0.04], [0.60, 0.05, 0.05], sd), nuc: 0 }); });
    if (s.tear > 0.2) make(63, 26, (r, i) => { const u = (r() + t * 0.16) % 1, k = r() - 0.5, A = [RX - 2.0, bot(RX - 2.0) + 0.55 + k * 0.5, ZC + 0.15], B = [RX + k * gap, bot(RX) - 0.05, ZC + 0.22], D = [RX + 1.5, lerp(deep(), und(RX + 1.5), 0.5) + k * 0.2, ZC + 0.18], p = u < 0.5 ? L3(A, B, u * 2) : L3(B, D, u * 2 - 1), g = s.tear * Math.sin(u * PI) * (1 - 0.85 * s.thr); if (g > 0.05) L.cell(C.rbc, p, 0.20 * g, { d: [0.6, 0.6, 0.6], col: P.rbc, nuc: 0 }); });
    // flow in the true channel, squeezed above the flap
    make(64, 120, (r, i) => { const h = r(), sp = 1.5 * (0.55 + 1.6 * h * (1 - h)), X = -9.5 + ((r() * 19 + t * sp) % 19), z = lerp(-0.7, 1.0, r()), g = clamp(s.flow * 1.3 - (i / 120) * 0.35), y = lerp(bot(X) + 0.26, top - 0.24, h); if (g > 0.04) L.cell(C.rbc, [X, y, z], Math.min(0.215, (top - bot(X)) * 0.12) * g, { d: [Math.sin(t * 0.9 + i), Math.cos(t * 0.7 + i * 2), 0.7], col: P.rbc, nuc: 0 }); });
    // clot on the torn lining; one piece breaks off and is carried downstream
    make(65, 30, (r, i) => { const g = grow(s.thr, i, 30, 0.5), X = RX + (r() + r() - 1) * 1.5, sd = r(); if (g > 0.04) L.cell(C.platelet, [X, bot(X) + 0.08 + 0.2 * r(), ZC + 0.16 + 0.2 * r()], 0.13 * g, { d: [sd, 1, r()], x: 0.9, col: P.platelet, nuc: 0, seed: sd }); });
    const yb = bot(RX); thrombus(L, [[RX, yb + 0.12, 0.42, 0.52], [RX + 0.75, bot(RX + 0.75) + 0.20, 0.28, 0.46], [RX - 0.72, bot(RX - 0.72) + 0.24, 0.30, 0.44], [RX + 0.15, yb + 0.68, 0.10, 0.46]], s.thr, { seed: 5, red: 0.8, plate: 0.22 });
    const e = sm(s.emb), ex = lerp(RX + 0.75, 5.2, e), ey = lerp(yb + 0.95, CY + 0.35, sm(clamp(e * 2.5))); if (s.emb > 0.01) thrombus(L, [[ex, ey, 0.45, 0.46], [ex + 0.46, ey + 0.10, 0.35, 0.34]], clamp(s.emb * 6), { seed: 8, red: 0.8, plate: 0.2 });
    const XH = 1.3; L.mark("lining", [-6.2, bot(-6.2), ZC]); L.mark("med", [4.6, CY + RR + 0.45, ZC]); L.mark("adv", [-5.1, CY + RR + MED + 0.3, ZC]); L.mark("lumen", [2.2, CY + 0.4, 0.4]); L.mark("tear", [RX + 0.1, mid(RX), ZC + 0.15]); L.mark("hem", [XH, lerp(deep(), und(XH), 0.45), ZC + 0.12]); L.mark("hem0", [RX + 0.9, lerp(deep(), und(RX + 0.9), 0.5), ZC + 0.12]); L.mark("flap", [3.4, bot(3.4) - 0.1, ZC + 0.05]); L.mark("true", [0.6, (bot(0.6) + top) / 2, 0.6]); L.mark("clot", [RX - 0.1, yb + 0.55, 0.8]); L.mark("emb", [ex, ey, 0.8]);
    return L;
  },
  labels: {
    healthy: [["Smooth inner lining", "lining", "bl", 0, 0.9], ["Muscular middle layer", "med", "tr", 0, 0.9], ["Blood flows freely", "lumen", "br", 0.25, 0.9]],
    "wall-tear": [["Tear in the lining", "tear", "tl", 0.10], ["Blood enters the wall", "hem0", "br", 0.40]],
    "wall-haematoma": [["Blood collects inside the wall", "hem", "br", 0.12], ["Channel narrows", "true", "tr", 0.42]],
    thrombosis: [["Clot forms at the tear", "clot", "tl", 0.15], ["Blood inside the wall", "hem", "br", 0.35]],
    embolism: [["Piece of clot breaks off", "emb", "tr", 0.12], ["Clot at the tear", "clot", "tl", 0.12]]
  }
} };
