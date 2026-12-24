/** Trigeminovascular system in migraine: a dural artery with its sheath of trigeminal pain fibres and mast cells, above the cortex where spreading depression travels. */
import { T, C, V, P, clamp, lerp, sm, L3, rnd, make, grow, shade } from "./kit.js";
import { N, neurone, tree, astrocyte, pulse } from "./neurokit.js";
import { at, dir, duct } from "./path.js";
const CG = [0.10, 0.85, 0.62], FIB = [0.86, 0.66, 0.26], HOT = [1, 0.26, 0.08], MAST = [0.60, 0.22, 0.56], CT = -1.55;
const VES = [[-10.5, 1.55, -0.3], [-6.5, 1.95, -0.1], [-2.5, 1.45, 0], [2.0, 1.75, 0], [6.0, 1.35, -0.1], [10.5, 1.75, -0.3]];
const TRUNK = [[-10.5, 3.9, 0.5], [-7.0, 3.55, 0.8], [-3.5, 3.75, 0.9], [0.5, 3.45, 0.9], [4.5, 3.75, 0.8], [10.5, 3.3, 0.5]];
const TW = [[0.14, 0.17, 1], [0.26, 0.30, -1], [0.37, 0.43, 1], [0.49, 0.55, -1], [0.60, 0.67, 1], [0.72, 0.80, -1]]; // leaves trunk at, meets vessel at, runs left or right
const scene = {
  rest: { csd: 0, wv: 0, cg: 0, dil: 0, hot: 0, mast: 0, leak: 0, calm: 1 },
  ends: { healthy: {}, "spreading-depression": { csd: 1, wv: 1 }, "cgrp-release": { csd: 0.25, wv: 1, cg: 1, dil: 0.25, hot: 0.45, mast: 0.7 }, "vessel-dilatation": { cg: 0.8, wv: 1, dil: 1, hot: 0.6, mast: 1, leak: 1 }, sensitisation: { cg: 0.7, wv: 1, dil: 0.85, hot: 1, mast: 0.8, leak: 0.6 }, recovery: { wv: 1, cg: 0.04, dil: 0.06 } },
  span: { "spreading-depression": 0.98 },
  cam: { yaw: 0.17, pitch: 0.15, zoom: 1 }, env: (s) => ({ fog: L3([0.026, 0.020, 0.036], [0.050, 0.016, 0.022], 0.6 * s.hot), tint: [0.45, 0.22, 0.4, 0.3], fogA: 7 }),
  build(s, x, L) {
    const beat = x.still ? 0 : Math.max(0, Math.sin(x.t * 4.4)) ** 3, R0 = 0.56 + 0.36 * s.dil + 0.05 * beat * (0.4 + s.dil), r = (u) => R0 * (1 + 0.05 * Math.sin(u * 17)), RV = R0 * 1.0;
    /* dura above: crossing collagen sheets; loose tissue behind the vessel */
    for (let i = 0; i < 34; i++) { const y = 4.9 - (i % 4) * 0.17, z = 1.0 - Math.floor(i / 4) * 0.46; L.tube([-13, y + 0.1 * Math.sin(i), z], [13, y - 0.1 * Math.sin(i), z], 0.19, { k: T.collagen, col: [0.62, 0.46, 0.42], amp: 0.06, waves: 9, ph: i * 1.3, seed: i, capA: 0, capB: 0 }); }
    for (let i = 0; i < 26; i++) { const h = rnd(i + 3), X = -11 + i * 0.88 + h(), y = 3.9 * h() - 0.1; L.tube([X, y, -1.3 - h() * 1.6], [X + 2.5 + 2 * h(), y + (h() - 0.5) * 2.4, -1.5 - h()], 0.075, { k: T.collagen, col: [0.52, 0.38, 0.40], amp: 0.08, waves: 3, ph: i, seed: i }); }
    /* pia and cortex */
    for (let i = 0; i < 30; i++) for (let z = 0; z < 4; z++) L.cell(C.fat, [-10.4 + i * 0.72 + (z % 2) * 0.36, CT + 0.08 * Math.sin(i * 0.9 + z), 0.95 - z * 0.75], 0.42, { d: [1, 0, 0], asp: 1.25, col: [0.52, 0.30, 0.38], nuc: 0.5, nc: [0.18, 0.06, 0.22], seed: (i * 7 + z) * 0.13 }); L.mark("pia", [-4.6, CT + 0.25, 1.2]);
    const front = x.stage === "spreading-depression" ? lerp(8.8, -7.6, s.wv) : -20, wf = (X) => (s.csd < 0.01 ? 0 : x.stage === "spreading-depression" ? Math.exp(-(((X - front) / 1.25) ** 2)) * Math.min(1, s.csd * 6) : 0), after = (X) => clamp((X - front) / 1.6) * (x.stage === "spreading-depression" ? 0.85 : 0.75 * s.csd);
    for (let i = 0; i < 9; i++) { const X = -7.6 + i * 1.95 + 0.3 * Math.sin(i * 2), Y = -2.95 - 0.35 * (i % 2), Z = 0.35 - 0.5 * (i % 3), w = wf(X), a = after(X) * (1 - w), col = L3(L3(N.soma, [0.34, 0.35, 0.44], a), [1, 0.72, 0.18], w), o = neurone(L, [X, Y, Z], 0.40, { seed: i * 3 + 2, up: [0.05 * Math.sin(i), 1, 0], col, gl: 1.4 * w, spn: 0.6, basal: 0.85, apical: 0.72, n: 5, size: 1 + 0.12 * w, axon: [X + 0.2, -6, Z] }); o.chains.forEach((c, j) => { const h = (j * 0.381 + i * 0.23) % 1; if (w > 0.15 ? h < 0.75 : h < 0.25 * (1 - a) * (1 - 0.8 * a)) pulse(L, c, x.still ? 0.3 + 0.5 * h : 1 - ((x.t * (w > 0.15 ? 1.4 : 0.4) + h * 7) % 1.4), { r: w > 0.15 ? 0.12 : 0.08 }); }); if (i === 3) L.mark("cx", [X, Y, Z + 0.4]); }
    if (s.csd > 0.02 && x.stage === "spreading-depression") { make(31, 90, (R) => { const X = front + (R() - 0.5) * 2.4, w = wf(X); L.cell(C.round, [X, lerp(-1.95, -4.4, R()) + 0.1 * Math.sin(x.t * 2 + X * 5), 0.9 + 0.3 * R()], 0.075 * w, { col: R() < 0.5 ? N.glu : [1, 0.55, 0.12], nuc: 0, gl: 2 }); }); L.mark("wave", [clamp(front, -5.8, 6.5), -2.6, 1.0]); L.mark("quiet", [clamp(front + 5, -2, 7), -3.1, 0.8]); }
    for (const [X, i] of [[-6.4, 1], [1.4, 2], [6.6, 3]]) astrocyte(L, [X, -3.9, 0.85], 0.22, { seed: i + 3, col: L3(N.astro, [0.9, 0.8, 0.3], 0.5 * wf(X)) });
    for (const [X, b] of [[-3.4, 0.3], [4.3, -0.2]]) { L.tube([X, CT + 0.15, 0.6], [X + b, -6, 0.3], 0.17, { k: T.vessel, col: P.vessel, op: 0.7, bend: [0.2, 0, 0] }); for (let j = 0; j < 12; j++) L.cell(C.rbc, [X + b * j / 12 + 0.2 * 4 * (j / 12) * (1 - j / 12), CT - 0.1 - ((j + x.t * 0.5) % 12) * 0.36, 0.55], 0.13, { d: [0.4, 1, 0.3], col: P.rbc, nuc: 0 }); }
    /* artery: red cells, wall, ring muscle, a side branch */
    const Q = rnd(17), nr = Math.round(72 * (1 + 0.8 * s.dil)); for (let i = 0; i < nr; i++) { const u = ((i + 0.8 * Q()) / nr + x.t * 0.022 * (1 + 0.5 * s.dil) + 0.006 * beat) % 1, a = Q() * 6.28, q = Math.sqrt(Q()) * RV * 0.62; L.cell(C.rbc, V.add(at(VES, u), [0, Math.cos(a) * q, Math.sin(a) * q]), 0.235, { d: [Q() - 0.5, Q() - 0.5, Q() + 0.1], col: P.rbc, nuc: 0 }); }
    duct(L, VES, r, { k: T.vessel, col: L3(P.vessel, [0.62, 0.10, 0.08], s.dil), op: 0.55, n: 18, seed: 3 });
    const gap = 0.34; for (let i = 0; i < 60; i++) { const u = (i + 0.5) / 60, p = at(VES, u); if (Math.abs(p[0]) > 9.5) continue; const d = dir(VES, u), n = V.norm([-d[1], d[0], 0]), rr = r(u) * 1.05, w = 0.10 * (1 - 0.35 * s.dil); for (const [a0, a1] of [[-1.25, -0.42], [-0.42, 0.42], [0.42, 1.25]]) { const f = (a) => V.add(p, V.add(V.mul(n, Math.sin(a) * rr), [0, 0, Math.cos(a) * rr])), A = f(a0), B = f(a1), M = f((a0 + a1) / 2); if (i % 2 && a0 > -1 && a0 < 0) continue; L.tube(A, B, w * 0.62, { k: T.membrane, col: [0.62, 0.20, 0.22], bend: V.sub(M, V.mul(V.add(A, B), 0.5)), op: 0.75, seed: i }); } }
    L.mark("art", V.add(at(VES, 0.77), [0, -0.05, RV])); L.mark("wall", V.add(at(VES, 0.66), [0, -RV * 0.7, RV * 0.6]));
    /* trigeminal fibres: trunk, twigs, beaded endings lying on the wall */
    const fc = L3(FIB, HOT, 0.75 * s.hot), g0 = 0.5 * s.hot; for (let i = 0; i < 6; i++) { const a = i * 1.05; const p = TRUNK.map((q) => V.add(q, [0, Math.cos(a) * 0.15, Math.sin(a) * 0.15])); duct(L, p, 0.095, { k: T.axon, col: fc, n: 14, seed: i }); } duct(L, TRUNK, 0.33, { k: T.membrane, col: [0.62, 0.62, 0.70], op: 0.16, n: 12 }); L.mark("tri", V.add(at(TRUNK, 0.28), [0, 0, 0.3]));
    const surf = (u, a) => { const p = at(VES, u), d = dir(VES, u), n = V.norm([-d[1], d[0], 0]), rr = r(u) + 0.10; return V.add(p, V.add(V.mul(n, Math.sin(a) * rr), [0, 0, Math.cos(a) * rr])); };
    TW.forEach(([t, v, e], i) => {
      const A = at(TRUNK, t), B = surf(v, 1.05), mid = V.add(L3(A, B, 0.5), [0.35 * e, 0.1, 0.45]), stem = [A, mid, B]; duct(L, stem, 0.085, { k: T.axon, col: fc, n: 6 });
      const ends = []; for (const [du, a0, a1] of [[0.055, 0.9, 0.15], [0.075, 0.95, -0.55], [-0.05, 0.9, 0.35], [0.03, 0.6, -0.9]]) { const pts = [0, 0.33, 0.66, 1].map((k) => surf(v + du * k * e, lerp(1.05, lerp(a0, a1, k), Math.min(1, k * 2)) + 0.12 * Math.sin(k * 9 + i))); duct(L, pts, 0.052, { k: T.axon, col: fc, n: 6, cap: 1 }); for (let j = 1; j < 9; j++) { const p = at(pts, j / 8), big = 0.088 * (1 + 0.45 * s.hot + 0.25 * s.cg); L.cell(C.fat, p, big, { d: dir(pts, j / 8), asp: 1.25, col: L3(fc, CG, 0.55 * s.cg * (j % 2)), nuc: 0, gl: g0 }); } ends.push(pts); }
      if (i === 2) L.mark("end", V.add(at(ends[1], 0.8), [0, 0, 0.1])); if (i === 3) L.mark("end2", V.add(at(ends[0], 0.7), [0, 0, 0.1]));
      /* CGRP packets burst from the beads, spread and land on the wall */
      if (s.cg > 0.02) make(i + 400, 46, (R, j) => { const G = grow(s.cg, j, 46), pts = ends[j % 4], o = at(pts, 0.2 + 0.8 * R()), a = R() * 6.28, u = (R() + x.t * 0.20) % 1, q = 0.12 + 0.85 * u, f = Math.sin(Math.min(1, u * 1.15) * 3.14); if (G < 0.05) return; const p = V.add(o, [Math.cos(a) * q, Math.sin(a) * q * 0.75, 0.18 + 0.4 * u]); L.cell(C.round, p, 0.072 * G * (0.35 + 0.65 * f), { col: CG, nuc: 0, gl: 1.9 }); if (i === 2 && j === 5) L.mark("cg", p); });
      /* pain signals run up the fibre to the trunk */
      const rate = 0.12 + 0.88 * s.hot, m = s.hot > 0.3 ? 1 + Math.round(3 * s.hot) : i === 1 ? 1 : 0; for (let j = 0; j < m; j++) { const u = x.still ? (j + 0.5) / m : (x.t * (0.35 + 0.6 * rate) + j / m + i * 0.21) % 1; L.cell(C.round, at([...stem].reverse(), u), 0.15 + 0.05 * s.hot, { col: s.hot > 0.7 ? [1, 0.55, 0.15] : N.spark, nuc: 0, gl: 2.3 }); }
    });
    if (s.hot > 0.3) for (let j = 0; j < 7; j++) L.cell(C.round, V.add(at(TRUNK, x.still ? (j + 0.5) / 7 : (j / 7 - x.t * 0.12 + 9) % 1), [0, 0, 0.2]), 0.22 * s.hot, { col: [1, 0.55, 0.15], nuc: 0, gl: 2.2 });
    /* mast cells: packed with granules, which burst out */
    [[-6.6, 0.45, 0.75, 0.46], [-0.3, 0.25, 0.95, 0.50], [4.0, 0.15, 0.85, 0.48], [7.2, 2.7, 0.3, 0.42], [-3.9, 2.75, 0.2, 0.42]].forEach(([X, Y, Z, rr], i) => { const p = [X, Y - 0.25 * s.dil * (Y < 1 ? 1 : 0), Z]; L.cell(C.fat, p, rr * 0.9, { d: [1, 0.2, 0], asp: 1.25, col: MAST, nuc: 0, op: 0.55 }); L.cell(C.round, p, rr * 0.45, { col: [0.25, 0.10, 0.42], nuc: 0.5 }); make(i + 500, 44, (R, j) => { const a = R() * 6.28, q = 0.3 + 0.62 * Math.sqrt(R()), G = grow(s.mast * 0.7, j, 44), u = x.still ? R() : (R() + x.t * 0.12) % 1, o = q + G * (0.3 + 1.3 * u); L.cell(C.round, V.add(p, [Math.cos(a) * o * rr * 1.15, Math.sin(a) * o * rr * 0.9, rr * 0.55 * Math.sqrt(Math.max(0, 1 - q * q)) + 0.12]), 0.085 * rr * 2 * (1 - 0.45 * G * u), { col: [0.86, 0.36, 0.72], nuc: 0, gl: 0.7 * G }); }); if (i === 1) L.mark("mast", V.add(p, [0, 0, 0.5])); });
    /* plasma leaks through the stretched wall */
    make(77, 46, (R, i) => { const g = grow(s.leak, i, 46), u = (R() + x.t * 0.06) % 1, a = R() < 0.6 ? -1 : 1, v = 0.12 + 0.76 * R(), p = V.add(at(VES, v), [0.2 * Math.sin(i), a * (RV * 0.95 + u * 0.95), 0.55]); if (g > 0.03) L.cell(C.fat, p, (0.09 + 0.12 * R()) * g * Math.sin(3.14 * Math.max(0.15, u)), { col: [0.88, 0.70, 0.36], op: 0.62, nuc: 0 }); }); L.mark("leak", [3.1, 0.12, 0.7]);
    return L;
  },
  labels: {
    healthy: [["Trigeminal nerve", "tri", "tl", 0, 0.48], ["Artery in the dura", "art", "tr", 0, 0.48], ["Brain cortex", "cx", "bl", 0, 0.48], ["Nerve endings\non the vessel", "end", "tl", 0.54], ["Mast cell", "mast", "br", 0.54]],
    "spreading-depression": [["Wave of nerve activity", "wave", "bl", 0.12], ["Quiet cortex behind it", "quiet", "br", 0.5]],
    "cgrp-release": [["Endings release CGRP", "cg", "tl", 0.1], ["Mast cell reacts", "mast", "br", 0.45]],
    "vessel-dilatation": [["Vessel widens", "art", "tr", 0.1], ["Fluid leaks out", "leak", "br", 0.45]],
    sensitisation: [["Endings fire easily", "end", "br", 0.1], ["Pain signals to the brainstem", "tri", "tl", 0.42]],
    recovery: [["Endings settle", "end", "tl", 0.12], ["Vessel back to normal width", "art", "tr", 0.4], ["Cortex active again", "cx", "bl", 0.6]]
  }
};
export default { trigeminovascular: scene };
