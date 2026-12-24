/** Neurodegeneration, worded for any abnormal protein: clumps between cells, tangles inside them, lost synapses, lost neurones, a sparse network, and the reserve left. */
import { T, C, V, P, clamp, lerp, sm, L3, rnd, make, grow, shade, vessel } from "./kit.js";
import { N, neurone, tree, astrocyte, microglia, neuropil, pulse, at, perp } from "./neurokit.js";
const PRO = [0.72, 0.40, 0.14], TAN = [0.85, 0.16, 0.36];
// position, radius, seed, up, when it dies (0 never, 1 with neurone loss, 2 with network failure), axon weight
const NE = [[[-5.0, 1.7, 0.2], 0.50, 4, [-0.2, 1, 0], 0], [[-1.5, 2.2, -0.3], 0.44, 9, [0.1, 1, 0], 2], [[2.3, 1.6, 0.3], 0.50, 5, [0.1, 1, 0], 1], [[5.9, 2.2, -0.1], 0.46, 12, [0.2, 1, 0], 0], [[-3.2, -1.9, 0.4], 0.50, 21, [-0.1, -1, 0], 0], [[0.7, -1.6, 0.1], 0.48, 14, [0.1, -1, 0], 0], [[4.3, -1.8, 0.4], 0.48, 17, [0.1, -1, 0], 1], [[-6.9, -2.3, -0.2], 0.44, 8, [-0.2, -1, 0], 1], [[7.3, -1.6, -0.3], 0.42, 25, [0.2, -1, 0], 2],
  [[-3.4, 3.9, -2.3], 0.38, 31, [0, 1, 0], 1], [[3.9, 4.2, -2.4], 0.38, 33, [0, 1, 0], 0], [[-0.8, -4.3, -2.3], 0.38, 35, [0, -1, 0], 2], [[-0.4, 0.4, -2.4], 0.36, 37, [0.3, 1, 0], 1], [[6.3, -4.2, -2.3], 0.36, 39, [0, -1, 0], 1]];
// links: from, to, bend, lost when (order in 0–1)
const LK = [[0, 1, 0.7, 0.55], [0, 4, 0.5, 2], [1, 2, 0.6, 0.15], [2, 3, 0.6, 0.35], [4, 5, -0.7, 2], [5, 6, -0.7, 0.45], [6, 8, -0.4, 0.2], [7, 4, -0.4, 0.3], [1, 5, 0.5, 0.65], [2, 6, 0.6, 0.1], [3, 8, 0.4, 0.5], [7, 0, 0.5, 0.25], [5, 2, -0.6, 0.4], [3, 6, 0.4, 0.7]], EXTRA = [[0, 5, 0.9], [4, 3, 1.1], [5, 3, -0.6], [0, 3, 1.2], [4, 0, -0.9], [5, 4, -1.1]];
const PL = [[-3.3, 0.55, 0.7, 0.78], [3.9, 0.15, 0.7, 0.92], [0.6, 0.75, 0.6, 0.62], [-6.8, -0.2, 0.3, 0.6], [6.9, 0.55, 0.2, 0.64], [-0.9, -3.3, 0.4, 0.6], [2.4, -3.6, 0.2, 0.55], [-1.6, 4.1, -1.2, 0.6]];
const scene = {
  rest: { pl: 0, tg: 0, syn: 0, loss: 0, net: 0, mg: 0, res: 0 },
  ends: { healthy: {}, "protein-build-up": { pl: 1, mg: 0.35 }, tangles: { pl: 1, tg: 1, mg: 0.4, syn: 0.12 }, "synapse-loss": { pl: 1, tg: 1, syn: 1, mg: 0.8 }, "neurone-loss": { pl: 1, tg: 1, syn: 1, loss: 1, mg: 1 }, "network-failure": { pl: 1, tg: 1, syn: 1, loss: 1, net: 1, mg: 0.5 }, reserve: { pl: 0.75, tg: 0.45, syn: 1, loss: 1, net: 1, mg: 0.2, res: 1 } },
  span: { reserve: 0.9 },
  cam: { yaw: 0.20, pitch: 0.11, zoom: 1 }, env: (s) => ({ fog: L3([0.026, 0.020, 0.050], [0.018, 0.018, 0.024], 0.8 * Math.max(0.6 * s.loss, s.net) * (1 - 0.8 * s.res)), tint: [0.4, 0.28, 0.65, 0.3], fogA: 7.5 }),
  build(s, x, L) {
    const thin = Math.max(0.3 * s.syn, 0.65 * s.loss, s.net) * (1 - 0.4 * s.res); neuropil(L, 15, Math.round(170 - 110 * thin), { dim: () => 1 - 0.35 * thin });
    const gone = (i) => { const w = NE[i][4]; return w === 1 ? s.loss : w === 2 ? s.net : 0; }, info = [];
    NE.forEach(([p, r, sd, up, w], i) => {
      const d = gone(i), back = p[2] < -1.5, t = clamp(s.tg * 1.3 - (i % 4) * 0.1), sick = clamp(0.5 * t + 0.5 * s.syn) * (w === 0 ? 0.6 : 1) * (1 - s.res * 0.8);
      if (d > 0.93) { if (!back) { make(sd + 90, 24, (R) => L.cell(C.clot, V.add(p, [(R() - 0.5) * 1.7, (R() - 0.5) * 1.5, R() * 0.5]), 0.04 + 0.09 * R(), { asp: 1.5, col: R() < 0.3 ? shade(TAN, 0.6) : [0.36, 0.30, 0.38], nuc: 0, seed: R() })); for (let j = 0; j < 11; j++) { const a = j * 0.571, q = V.add(p, [Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0.25]); L.tube(q, V.add(q, [Math.cos(a) * 0.32 + 0.1, Math.sin(a) * 0.32, 0.05]), 0.035, { k: T.fibrin, col: TAN, wob: 0.25, seed: j }); } } if (i === 2) L.mark("gone", V.add(p, [0, 0, 0.4])); if (i === 6) L.mark("gone2", V.add(p, [0, 0, 0.4])); return; }
      const col = L3(L3(N.soma, [0.46, 0.44, 0.50], sick), [0.40, 0.26, 0.26], d), sop = back ? 1 : 1 - 0.52 * clamp(t * 3), sz = 1 - 0.18 * sick - 0.45 * d;
      const o = neurone(L, p, r, { seed: sd, up, col, size: sz, sop, spn: back ? 0 : 0.85 * (1 - 0.92 * s.syn * (1 - s.res)), keep: 1 - 0.30 * s.syn * (1 - s.res) - 0.5 * d, frag: d, bead: 0.6 * sick * s.syn, basal: 1.0, apical: 1.3, n: back ? 4 : 6, D: back ? 1 : 2 }); info[i] = o; if (i === 4) L.mark("ne", V.add(p, [0, 0, 0.5]));
      if (i === 0) L.mark("sick", V.add(p, [0, 0, 0.5]));
      /* tangles: flame-shaped bundle of twisted filaments that fills the cell body and pushes into the dendrite */
      if (t > 0.02 && !back) { const R = rnd(sd + 7), u = V.norm(up), v = perp(u, 0); for (let j = 0; j < 15; j++) { const g = sm(clamp(t * 1.5 - j * 0.035)), a = (R() - 0.5) * 1.5, z = r * (0.25 + 0.55 * R()), c = V.add(p, [0, 0, z]), e = V.add(V.mul(u, r * (1.0 + 0.9 * R())), V.mul(v, a * r * 0.55)), b = V.add(V.mul(u, -r * (0.5 + 0.3 * R())), V.mul(v, a * r * 1.0)); L.tube(V.add(c, V.mul(b, g)), V.add(c, V.mul(e, g)), 0.036, { k: T.fibrin, col: L3(TAN, [1, 0.45, 0.35], R() * 0.5), amp: 0.035, waves: 4, ph: j, bend: V.mul(v, a * r * 0.7), seed: j }); } if (i === 5) L.mark("tan", V.add(p, [0, 0, r + 0.1])); }
      /* the cells that remain keep firing */
      if (!back && d < 0.1) { const f = 1 - 0.5 * s.syn * (1 - s.res) - 0.45 * s.net * (1 - s.res); o.chains.forEach((c, j) => { const h = (j * 0.381 + i * 0.17) % 1; if (h > 0.38 * f + 0.2 * s.res) return; const u = x.still ? 0.3 + 0.5 * h : 1 - ((x.t * 0.4 + h * 7) % 1.5); pulse(L, c, u, { r: 0.09 }); }); }
      /* reserve: richer dendrites */
      if (s.res > 0.01 && !back) { const R = rnd(sd + 50); for (let j = 0; j < 6; j++) { const a = j * 1.047 + 0.4, dir = [Math.cos(a), Math.sin(a), 0.4 * (R() - 0.2)]; tree(L, V.add(p, V.mul(dir, r * 0.85)), dir, 0.95, r * 0.20, R, { col: N.fresh, D: 2, keep: clamp(s.res * 1.2 - 0.03 * j), spn: 0.9, spc: [1, 0.82, 0.45] }); if (i === 5 && j === 4) L.mark("rich", V.add(p, V.mul(dir, 1.35))); } }
    });
    /* axons and synapses between cells */
    const link = (a, b, bd, k, fresh, id) => { if (k < 0.03) return; const A = NE[a][0], B = NE[b][0], d = V.norm(V.sub(B, A)), e = V.sub(B, V.mul(d, NE[b][1] * 1.35)), sg = { a: V.add(A, V.mul(d, NE[a][1] * 0.7)), b: V.add(e, [0, 0, 0.25]), bend: V.add(V.mul(perp(d, 1.57), bd * 0.5), [0, bd * 0.7, 0.35]) }, col = fresh ? N.fresh : N.axon; let q = sg.a; const n = 12; for (let j = 1; j <= n; j++) { const u = j / n; if (u > k + 0.01) break; const p = at(sg, u); if (!(k < 0.999 && !fresh && j % 3 === 0 && u > k - 0.3)) L.tube(q, p, 0.085, { k: T.axon, col, seed: a, capA: 0, capB: 0 }); q = p; }
      if (k > 0.95) { for (let j = 0; j < 3; j++) { const f = at(sg, 1 - 0.06 * j); L.cell(C.fat, V.add(f, [0.1 * (j - 1), 0.1 * (j % 2), 0.05]), 0.15, { d, asp: 1.2, col: fresh ? [1, 0.76, 0.34] : [0.95, 0.55, 0.25], nuc: 0, gl: 0.25 }); } if (x.still) { if (id % 2 === 0) pulse(L, [sg], 0.35 + 0.05 * id % 0.5, { r: 0.13 }); } else pulse(L, [sg], (x.t * (fresh ? 0.5 : 0.42) + id * 0.37) % 1.4, { r: 0.14 }); } else if (!fresh) L.cell(C.fat, q, 0.14, { d, asp: 1.2, col: [0.60, 0.36, 0.26], nuc: 0 }); return sg; };
    LK.forEach(([a, b, bd, o], i) => { const dead = Math.max(gone(a), gone(b)), k = Math.min(1 - clamp((s.syn - o * 0.8) / 0.2) * (o > 1 ? 0 : 1), 1 - dead), sg = link(a, b, bd, k > 0.99 ? 1 : 0.62 * k, 0, i); if (i === 4 && sg) L.mark("syn", at(sg, 0.98)); if (i === 2) L.mark("lost", V.add(L3(NE[a][0], NE[b][0], 0.42), [0, 0.35, 0.4])); });
    if (s.res > 0.02) EXTRA.forEach(([a, b, bd], i) => { const sg = link(a, b, bd, clamp(s.res * 1.3 - 0.05 * i), 1, i + 3); if (i === 1 && sg) L.mark("xl", at(sg, 0.55)); });
    /* clumps of abnormal protein between the cells: dense centre, radiating fibrils, small loose aggregates */
    PL.forEach(([X, Y, Z, r], i) => { const g = sm(clamp(s.pl * 1.35 - i * 0.045)); if (g < 0.03) return; const R = rnd(i + 200), c = [X, Y, Z]; L.cell(C.clot, c, r * 0.42 * g, { col: shade(PRO, 0.62), nuc: 0, seed: R() }); const n = Z < -1 ? 34 : 74; for (let j = 0; j < n; j++) { const u = R() * 2 - 1, a = R() * 6.28, q = Math.sqrt(1 - u * u), d = [Math.cos(a) * q, u, Math.sin(a) * q], l = r * (0.65 + 0.45 * R()) * sm(clamp(g * 1.4 - 0.4 * R())); if (l > 0.05) L.tube(V.add(c, V.mul(d, r * 0.2 * g)), V.add(c, V.mul(d, l)), 0.040, { r1: 0.018, k: T.fibrin, col: L3(PRO, [0.95, 0.70, 0.36], R() * 0.7), wob: 0.16, seed: j }); } if (i === 1) L.mark("pl", [X, Y, Z + r * 0.8]); });
    make(71, 120, (R, i) => { const g = grow(s.pl, i, 120), b = PL[i % 7], a = R() * 6.28, q = 0.7 + 1.5 * R(); if (g > 0.03) L.cell(C.clot, [b[0] + Math.cos(a) * q, b[1] + Math.sin(a) * q * 0.7, b[2] + (R() - 0.3) * 0.6], (0.035 + 0.05 * R()) * g, { col: PRO, nuc: 0, seed: R() }); });
    /* glia and a capillary */
    vessel(L, [-13, -4.35, -0.4], [13, -4.15, -0.4], 0.36, { t: x.t, seed: 9, fill: 0.8, rc: 0.19, bend: [0, 0.3, 0] }); astrocyte(L, [-4.9, -3.4, 0.2], 0.25, { seed: 3, act: 0.5 * s.mg, feet: [[-5.0, -3.8, 0.0]] }); astrocyte(L, [3.6, 3.3, 0.1], 0.25, { seed: 6, act: 0.5 * s.mg }); astrocyte(L, [-7.3, 3.3, 0], 0.24, { seed: 8, act: 0.4 * s.mg });
    [[-2.3, 0.0, 0.9, 0], [4.9, 0.85, 0.9, 1], [2.9, -0.65, 1.0, 1], [-0.2, 0.95, 0.9, 2], [-6.0, 0.45, 0.6, 3], [6.2, 0.0, 0.7, 4], [-1.5, -2.7, 0.7, 5]].forEach(([X, Y, Z, b], i) => { const far = 1 - clamp(s.mg * 1.4), p = V.add([X, Y, Z], [0.9 * far * (i % 2 ? 1 : -1), 0.35 * far, 0]); microglia(L, V.add(p, [0.04 * Math.sin(x.t * 0.6 + i), 0, 0]), 0.24, s.mg * (i % 3 === 1 ? 0.8 : 1), { seed: i + 11 }); if (i === 1) L.mark("mg", V.add(p, [0, 0, 0.3])); });
    return L;
  },
  labels: {
    healthy: [["Neurone", "ne", "bl", 0, 0.48], ["Synapse", "syn", "br", 0, 0.48], ["Dense, active network", null, "tr", 0.54]],
    "protein-build-up": [["Abnormal protein collects\nbetween cells", "pl", "br", 0.12], ["Microglia respond", "mg", "tr", 0.48]],
    tangles: [["Abnormal protein tangles\ninside neurones", "tan", "br", 0.12], ["Clump between cells", "pl", "tr", 0.5]],
    "synapse-loss": [["Synapses are lost", "lost", "tr", 0.1], ["Dendrites thin out", "ne", "bl", 0.42]],
    "neurone-loss": [["Neurones die", "gone", "tr", 0.12], ["Microglia clear debris", "mg", "br", 0.48]],
    "network-failure": [["Few links remain:\nsignals fail", "syn", "br", 0.12], ["Surviving neurone", "ne", "bl", 0.5]],
    reserve: [["Rich branches on\nremaining neurones", "rich", "br", 0.12], ["Other routes carry\nthe signal", "xl", "tr", 0.45]]
  }
};
export default { neurodegeneration: scene };
