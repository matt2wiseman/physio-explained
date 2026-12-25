/** Pain nerve endings in muscle and fascia, and the relay neurone they report to (tension-type headache, myofascial pain). The muscle is never damaged in this view. */
import { T, C, V, P, lerp, L3, make, grow, vessel } from "./kit.js";
import { N, neurone, neuropil, pulse } from "./neurokit.js";
import { at, dir, duct } from "./path.js";
const FIB = [0.88, 0.68, 0.26], HOT = [1, 0.28, 0.08], MED = [0.20, 0.82, 0.92], RELAY = [-2.0, 3.0, 0.5];
const FR = [[-0.35, 0.35], [-2.05, 0.5], [-3.75, 0.35], [-1.15, -1.1], [-2.9, -1.1], [-4.6, -1.0], [0.45, -1.2]];
const TRUNK = [[-1.35, 2.75, 0.8], [-0.7, 2.6, 0.95], [0.2, 1.9, 1.15], [1.2, 0.95, 1.25], [2.6, 0.5, 1.3]]; // relay → muscle
// free endings run in the grooves between fibres
const TW = [[[1.2, 0.95, 1.25], [0.2, 0.2, 1.42], [-1.4, -0.35, 1.45], [-3.3, -1.0, 1.35], [-5.4, -1.2, 1.2]], [[2.6, 0.5, 1.3], [2.5, -0.5, 1.5], [1.4, -1.25, 1.35], [-0.4, -1.75, 1.5], [-2.0, -2.7, 1.3]], [[2.6, 0.5, 1.3], [3.8, 0.1, 1.42], [5.2, -0.7, 1.45], [6.6, -1.2, 1.2]], [[2.5, -0.5, 1.5], [3.6, -1.5, 1.45], [4.4, -2.4, 1.45], [5.8, -2.95, 1.2]]];
const scene = {
  rest: { med: 0, hot: 0, cen: 0, dil: 0 },
  ends: { healthy: {}, "nociceptor-activation": { med: 1, hot: 0.7, dil: 0.4 }, sensitisation: { med: 0.75, hot: 0.9, cen: 1, dil: 0.4 }, recovery: { med: 0.05, hot: 0.05, cen: 0.05 } },
  cam: { yaw: 0.20, pitch: 0.14, zoom: 0.99 }, env: (s) => ({ fog: L3([0.030, 0.016, 0.024], [0.050, 0.014, 0.018], 0.6 * s.hot), tint: [0.55, 0.15, 0.2, 0.25], fogA: 7 }),
  build(s, x, L) {
    /* the nervous system above, the fascia, and the muscle below */
    neuropil(L, 23, 46, { col: [0.30, 0.24, 0.42], dim: (p) => (p[1] > 1.6 ? 1 : 0.25), depth: 2 });
    for (let i = 0; i < 24; i++) { const y = 1.62 - (i % 4) * 0.20, z = 0.75 - Math.floor(i / 4) * 0.5; L.tube([-13, y, z], [13, y, z], 0.13, { k: T.collagen, col: [0.68, 0.54, 0.46], amp: 0.06, waves: 9, ph: i * 1.3, seed: i, capA: 0, capB: 0 }); } L.mark("fascia", [5.6, 1.45, 0.95]);
    FR.forEach(([y, z], i) => { L.tube([-13, y, z], [13, y, z], 0.84, { k: T.muscle, col: P.muscle, x: 3.4, seed: i, capA: 0, capB: 0 }); if (z > 0) { L.tube([-13, y, z], [13, y, z], 0.90, { k: T.membrane, col: [0.72, 0.52, 0.34], op: 0.12, seed: i, capA: 0, capB: 0 }); make(60 + i, 6, (R, j) => { const a = 0.5 + R() * 1.7; L.cell(C.fat, [-8 + j * 3 + R() * 1.4, y + Math.cos(a) * 0.79, z + Math.sin(a) * 0.79], 0.12, { d: [1, 0, 0], asp: 2.5, col: [0.20, 0.08, 0.32], nuc: 0, seed: R() }); }); } }); L.mark("fibre", [-5.2, -2.2, 1.35]);
    vessel(L, [-13, -2.95, 1.25], [13, -2.85, 1.25], lerp(0.17, 0.23, s.dil), { t: x.t, seed: 5, rc: 0.13, bend: [0, 0.1, 0] });
    /* relay neurone, drawn larger than life */
    const cc = L3(N.soma, [1, 0.55, 0.22], 0.55 * s.cen), o = neurone(L, RELAY, 0.55, { seed: 12, up: [-0.3, 1, 0], col: cc, gl: 0.5 * s.cen, spn: 0.4 + 0.5 * s.cen, basal: 0.95, apical: 0.9, n: 6, axon: [-10.5, 3.0, -0.2], axb: [0, 0.35, 0] }); L.mark("relay", V.add(RELAY, [0, 0, 0.55]));
    { const m = s.cen > 0.3 ? 4 : 1; for (let j = 0; j < m; j++) pulse(L, o.axon, x.still ? (j + 0.6) / (m + 0.4) : (x.t * (0.28 + 0.35 * s.cen) + j / m) % 1.15, { r: 0.17, col: s.cen > 0.5 ? [1, 0.55, 0.15] : N.spark }); if (s.cen > 0.3) o.chains.forEach((c, j) => { if (j % 2 === 0) pulse(L, c, x.still ? 0.5 : 1 - ((x.t * 0.8 + j * 0.31) % 1.3), { r: 0.08 }); }); }
    /* nerve from the muscle to the relay, with free endings between the fibres */
    const fc = L3(FIB, HOT, 0.7 * s.hot), run = [...TRUNK].reverse(); for (let i = 0; i < 4; i++) { const a = i * 1.57; duct(L, TRUNK.map((q) => V.add(q, [0, Math.cos(a) * 0.09, Math.sin(a) * 0.09])), 0.085, { k: T.axon, col: fc, n: 14, seed: i }); } duct(L, TRUNK, 0.23, { k: T.membrane, col: [0.62, 0.62, 0.70], op: 0.16, n: 12 }); L.mark("nerve", at(TRUNK, 0.35)); L.cell(C.fat, TRUNK[0], 0.20, { col: fc, nuc: 0, gl: 0.4 * s.hot }); L.mark("syn", TRUNK[0]);
    TW.forEach((p, i) => {
      duct(L, p, (u) => lerp(0.085, 0.045, u), { k: T.axon, col: fc, n: 16, seed: i, cap: 1 });
      for (let j = 3; j < 17; j++) { const u = j / 16, q = at(p, u); L.cell(C.fat, V.add(q, [0, 0, 0.02]), 0.085 * (1 + 0.45 * s.hot), { d: dir(p, u), asp: 1.3, col: fc, nuc: 0, gl: 0.6 * s.hot }); if (i === 0 && j === 12) L.mark("end", V.add(q, [0, 0, 0.12])); if (i === 2 && j === 11) L.mark("end2", V.add(q, [0, 0, 0.12])); }
      for (const [u, a] of [[0.45, 1.1], [0.7, -1.2], [0.88, 1.0]]) { const q = at(p, u), d = dir(p, u); L.tube(q, V.add(q, [d[0] * 0.5, d[1] * 0.4 + 0.42 * Math.sin(a), 0.02]), 0.04, { r1: 0.02, k: T.axon, col: fc, bend: [0.1, 0.05, 0.1], seed: i + u }); }
      const m = s.hot > 0.3 ? 3 : i === 2 ? 1 : 0; for (let j = 0; j < m; j++) { const u = x.still ? 1 - (j + 0.4) / m : 1 - ((x.t * (0.3 + 0.35 * s.hot) + j / m + i * 0.23) % 1); L.cell(C.round, V.add(at(p, u), [0, 0, 0.05]), 0.15, { col: s.hot > 0.7 ? [1, 0.55, 0.15] : N.spark, nuc: 0, gl: 2.2 }); }
      /* chemical messengers in the tissue fluid around the endings */
      if (s.med > 0.02) make(i + 400, 44, (R, j) => { const G = grow(s.med, j, 44), a = R() * 6.28, u = (R() + x.t * 0.12) % 1, q = 0.12 + 0.55 * R(), b = at(p, 0.25 + 0.75 * R()), e = V.add(b, [Math.cos(a + u) * q, Math.sin(a + u) * q * 0.7, 0.16 + 0.2 * R()]); if (G > 0.03) L.cell(C.round, e, 0.065 * G * (0.6 + 0.4 * Math.sin(u * 6.28)), { col: MED, nuc: 0, gl: 1.2 }); if (i === 2 && j === 7) L.mark("med", e); });
    });
    const k = s.hot > 0.3 ? 5 : 1; for (let j = 0; j < k; j++) L.cell(C.round, V.add(at(run, x.still ? (j + 0.5) / k : (x.t * (0.22 + 0.2 * s.hot) + j / k) % 1), [0, 0, 0.16]), 0.17, { col: s.hot > 0.7 ? [1, 0.55, 0.15] : N.spark, nuc: 0, gl: 2.2 });
    return L;
  },
  labels: {
    healthy: [["Pain relay neurone\n(drawn larger than life)", "relay", "tl", 0, 0.9], ["Muscle fibres", "fibre", "bl", 0, 0.9], ["Fascia", "fascia", "tr", 0, 0.48], ["Nerve endings\nbetween the fibres", "end2", "br", 0.5]],
    "nociceptor-activation": [["Chemical signals build up", "med", "br", 0.1], ["Endings fire more easily", "end", "bl", 0.35], ["No damage to the muscle", null, "tr", 0.6]],
    sensitisation: [["Relay neurone becomes\noverexcitable", "relay", "tl", 0.1], ["Ordinary input now\nfelt as pain", "nerve", "tr", 0.42]],
    recovery: [["Endings settle", "end", "bl", 0.12], ["Relay fires less", "relay", "tl", 0.42]]
  }
};
export default { "muscle-nociceptor": scene };
