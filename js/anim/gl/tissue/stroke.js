/** Brain cortex in stroke: blocked arteriole or bleed, energy failure, glutamate flood, dead core inside a stressed penumbra, clearing, reperfusion, rewiring. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, rbc, vessel, clot } from "./kit.js";
import { N, neurone, astrocyte, microglia, neuropil, pulse, growthCone, tree, at } from "./neurokit.js";
const CO = [2.3, -0.1, 0], dist = (p) => Math.hypot((p[0] - CO[0]) / 2.9, (p[1] - CO[1]) / 2.5); // <1 core, 1–2 penumbra
// position, soma radius, seed, up
const NE = [[[2.1, -2.0, 0.3], 0.44, 4, [0.1, -1, 0]], [[3.3, 2.0, 0.0], 0.42, 9, [-0.1, 1, 0]], [[0.2, 2.1, -0.5], 0.38, 5, [0.1, 1, 0]], [[4.3, -1.5, -0.7], 0.36, 12, [0.2, -1, 0]],
  [[-1.9, -2.3, 0.3], 0.44, 21, [-0.15, -1, 0]], [[6.6, 2.3, 0.1], 0.42, 14, [0.2, 1, 0]], [[-2.7, 2.7, -0.3], 0.40, 17, [-0.1, 1, 0]], [[6.9, -2.2, 0.1], 0.40, 8, [0.2, -1, 0]],
  [[-5.8, -2.0, 0.2], 0.46, 25, [-0.1, -1, 0]], [[-6.1, 2.6, 0.1], 0.44, 31, [0, 1, 0]], [[-4.0, 4.3, -2.2], 0.36, 33, [0, 1, 0]], [[1.4, 4.3, -2.2], 0.34, 35, [0, 1, 0]], [[-3.6, -4.4, -2.4], 0.36, 37, [0, -1, 0]], [[4.8, -4.4, -2.4], 0.34, 39, [0, -1, 0]]];
const Y0 = 0.35, BR = [-0.6, 0.25, 0.4], KC = [-2.55, 0.33, 0.4], HB = [1.5, 0.1, 0.5];
const hz = (v) => v === "haemorrhage";
const scene = {
  rest: { occ: 0, hem: 0, fail: 0, glu: 0, core: 0, clr: 0, inf: 0, rep: 0, pla: 0, flow: 1 },
  ends: {
    healthy: {}, occlusion: { occ: 1, flow: 0 }, haemorrhage: { hem: 1, flow: 0.15 },
    "energy-failure": (v) => ({ fail: 1, flow: 0, ...(hz(v) ? { hem: 1 } : { occ: 1 }) }), excitotoxicity: (v) => ({ fail: 1, glu: 1, flow: 0, ...(hz(v) ? { hem: 1 } : { occ: 1 }) }),
    "infarct-core": (v) => ({ fail: 1, glu: 0.12, core: 1, flow: 0, ...(hz(v) ? { hem: 0.85 } : { occ: 1 }) }), inflammation: (v) => ({ fail: 1, core: 1, clr: 0.55, inf: 1, flow: hz(v) ? 0.5 : 0, ...(hz(v) ? { hem: 0.45 } : { occ: 1 }) }),
    reperfusion: (v) => ({ fail: 0.25, core: 1, clr: 0.4, inf: 0.35, rep: 1, flow: 1, occ: hz(v) ? 0 : 0.1 }), plasticity: { core: 1, clr: 1, inf: 0.1, rep: 1, pla: 1, flow: 1 }
  },
  span: { plasticity: 0.95 },
  cam: { yaw: 0.20, pitch: 0.12, zoom: 1 }, env: (s) => ({ fog: L3([0.030, 0.018, 0.044], [0.020, 0.019, 0.026], s.fail * 0.8), tint: [0.45, 0.25, 0.6, 0.3], fogA: 7.5 }),
  build(s, x, L) {
    neuropil(L, 5, 150, { dim: (p) => { const d = dist(p); return 1 - 0.55 * Math.max(s.fail, s.core) * clamp(1.9 - d); } });
    /* vessels */
    const fl = s.flow, dry = (1 - fl) * (1 - 0.6 * s.hem), vc = L3(P.vessel, [0.30, 0.16, 0.20], dry), rr = 0.52 * (1 - 0.18 * dry);
    vessel(L, [-10.5, 0.75, 0.4], BR, 0.56, { t: x.t, flow: fl, seed: 3, fill: 1.15, bend: [0, -0.25, 0], rc: 0.21 });
    vessel(L, BR, [10.5, 0.75, 0.2], rr, { r1: 0.36, t: x.t, flow: fl, seed: 4, fill: 1.1 * (0.10 + 0.90 * (1 - dry)), bend: [0, -0.35, 0], col: vc, rc: 0.20 });
    for (const [a, b, bd, i] of [[[-0.7, 0.2, 0.3], [0.3, -5.6, -0.4], [-0.5, 0, 0], 0], [[4.7, 0.35, 0.2], [5.5, 5.6, -0.4], [-0.3, 0, 0], 1], [[-4.6, 0.6, 0.3], [-4.2, 5.6, -0.4], [-0.35, 0, 0], 2], [[-4.9, 0.4, 0.3], [-4.4, -5.6, -0.3], [0.3, 0, 0], 3]]) { const f = i < 2 ? fl : 1, d = i < 2 ? dry : 0, n = 26; L.tube(a, b, 0.20 * (1 - 0.15 * d), { k: T.vessel, col: i < 2 ? vc : P.vessel, bend: bd, op: 0.60, seed: i, capA: 0, capB: 0 }); const Q = rnd(i + 70); for (let j = 0; j < n; j++) { const h = Q(), u = ((j + 0.5 * h) / n + x.t * 0.05 * f) % 1; if (h > 1.05 - 0.95 * d) continue; L.cell(C.rbc, at({ a, b, bend: bd }, u), 0.15, { d: [h - 0.5, 1, Q()], col: P.rbc, nuc: 0 }); } }
    L.mark("art", [-6.2, 0.95, 0.8]); L.mark("cap", at({ a: [-4.9, 0.4, 0.3], b: [-4.4, -5.6, -0.3], bend: [0.3, 0, 0] }, 0.45)); L.mark("dry", [3.6, 0.45, 0.5]); L.mark("flow", [3.6, 0.5, 0.6]);
    if (s.occ > 0.02) { const g = s.occ; clot(L, 41, [KC[0], KC[1], 0.45], [0.95 * (0.5 + 0.5 * g), 0.45, 0.42], { rbcs: g, fibrin: g, plate: g, n: 120, r: 0.17 }); L.cell(C.clot, [KC[0], KC[1], 0.4], 0.46 * Math.min(1, g * 1.4), { asp: 1.8, col: [0.30, 0.03, 0.04], nuc: 0, seed: 0.4 }); } L.mark("clot", [KC[0], KC[1] + 0.35, 0.8]);
    /* bleed: red cells pour from the torn wall and pack the tissue */
    if (s.hem > 0.01) { const n = 420, h = s.hem; make(77, n, (R, i) => { const a = R() * 6.28, q = Math.sqrt(R()), sp = [HB[0] + 0.7 + Math.cos(a) * q * 2.5, HB[1] - 0.35 + Math.sin(a) * q * 2.05 + 0.25 * Math.sin(a * 3), 0.5 + (R() - 0.35) * 1.5 * (1 - 0.5 * q)], g = grow(h, Math.round(q * n * 0.8 + R() * n * 0.2), n, 0.35), d = [R() - 0.5, R() - 0.5, R() * 0.8 + 0.1]; if (g > 0.02) L.cell(C.rbc, L3(HB, sp, 0.1 + 0.9 * g), 0.20 * Math.min(1, g * 3), { d, col: L3(P.rbc, [0.22, 0.05, 0.05], 0.75 * clamp(s.core * 0.7 + s.inf)), nuc: 0 }); }); L.cell(C.clot, [HB[0] + 0.7, HB[1] - 0.35, -0.1], 1.75 * Math.sqrt(h), { d: [1, 0, 0], asp: 1.2, col: [0.24, 0.018, 0.018], nuc: 0, seed: 0.3 }); for (let i = 0; i < 7; i++) { const a = i * 0.9; L.cell(C.spindle, [HB[0] - 0.2 + Math.cos(a) * 0.45, HB[1] + 0.55 + Math.sin(a) * 0.16, 1.0], 0.12, { d: [Math.cos(a), Math.sin(a), 0.4], asp: 2.5, col: shade(P.vessel, 1.5), nuc: 0 }); } } L.mark("bleed", [HB[0] + 1.0, HB[1] - 0.9, 1.6]); L.mark("tear", [HB[0] - 0.2, HB[1] + 0.55, 1.1]);
    /* neurones */
    NE.forEach(([p0, r, sd, up], i) => {
      const d = dist(p0), core = d < 1.05, pen = !core && d < 2.0, back = p0[2] < -1.5, f = s.fail * (core ? 1 : pen ? 0.62 : 0), dead = core ? s.core : 0, gone = core ? s.clr : 0, push = s.hem * clamp(1.6 - d) * 0.75, dv = V.norm(V.sub(p0, CO)), p = V.add(p0, V.mul([dv[0], dv[1], 0], push));
      if (gone > 0.92 || (gone > 0.4 && i % 2)) return;
      const glow = s.glu * (core ? 0.9 : pen ? 0.35 : 0), col = L3(L3(L3(N.soma, N.pale, f), N.dead, dead), N.ca, glow * 0.45), sw = 1 + 0.32 * f * (1 - dead) - 0.30 * dead - 0.3 * gone;
      const o = neurone(L, p, r, { seed: sd, up, col, size: sw, keep: 1 - 0.35 * dead - 0.5 * gone, frag: dead, bead: f * (1 - dead) * (core ? 1 : 0.5), spn: back ? 0 : 0.8 * (1 - 0.8 * f), nc: L3(N.nuc, [0.05, 0.01, 0.02], dead), nuc: 0.52 - 0.18 * dead, gl: 0.7 * glow, basal: 0.95, apical: 1.35, n: back ? 4 : 5, D: back ? 1 : 2 });
      if (i === 0) L.mark("core", V.add(p, [0, 0, 0.5])); if (i === 4) L.mark("pen", V.add(p, [0, 0, 0.5])); if (i === 8) L.mark("ne", V.add(p, [0, 0, 0.5])); if (i === 1) { L.mark("swell", V.add(p, [0, 0, 0.5])); }
      if (!back && !x.still && dead < 0.5) o.chains.forEach((c, j) => { if (j % 5 !== i % 5) return; const u = 1 - ((x.t * 0.42 + j * 0.29 + i * 0.37) % 1.6); if (f < 0.35 + 0.3 * (j % 2)) pulse(L, c, u, { r: 0.085 }); else if (s.glu > 0.2) pulse(L, c, 1 - ((x.t * 1.3 + j * 0.3) % 1.1), { r: 0.10, col: N.ca }); }); else if (x.still && !back && f < 0.2) o.chains.forEach((c, j) => { if (j % 7 === 0) pulse(L, c, 0.35 + 0.4 * ((j * 0.37) % 1), { r: 0.085 }); });
      /* new wiring from the survivors around the scar */
      if (s.pla > 0.01 && (pen || i === 8) && !back) { const R = rnd(sd + 200), to = V.norm(V.sub([CO[0], CO[1] + (p[1] > 0 ? 3.0 : -3.0), 0.5], p)); for (let j = 0; j < 4; j++) { const a = (j - 1.5) * 0.5, dir = [to[0] * Math.cos(a) - to[1] * Math.sin(a), to[0] * Math.sin(a) + to[1] * Math.cos(a), 0.25 * (R() - 0.3)]; tree(L, V.add(p, V.mul(dir, r * 0.9)), dir, 1.15, r * 0.22, R, { col: N.fresh, D: 2, keep: clamp(s.pla * 1.15), spn: 0.9, spc: [1, 0.80, 0.42] }); if (i === 4 && j === 1) L.mark("newd", V.add(p, V.mul(dir, 1.3))); } }
    });
    /* axon sprouts cross the gap */
    if (s.pla > 0.02) for (const [a, b, bd, i] of [[[-1.9, -2.1, 0.7], [6.7, -2.3, 0.7], [0, -1.35, 0], 0], [[6.6, 2.3, 0.6], [-2.5, 2.7, 0.4], [0, 1.0, 0], 1], [[-1.6, -2.0, 0.8], [6.4, 2.0, 0.6], [0.3, 0.5, 0.3], 2]]) { const g = clamp(s.pla * 1.25 - i * 0.1), pts = 14; let q = a; for (let j = 1; j <= pts; j++) { const u = j / pts; if (u > g) break; const e = at({ a, b, bend: bd }, u); L.tube(q, e, 0.075, { k: T.axon, col: N.fresh, seed: i, capA: 0, capB: 0 }); q = e; } if (g < 0.98) growthCone(L, q, 0.26, V.sub(b, a), { seed: i * 0.3 }); if (i === 0) L.mark("sprout", at({ a, b, bend: bd }, 0.55)); if (!x.still) pulse(L, [{ a, b, bend: bd }], ((x.t * 0.35 + i * 0.4) % 1.5) * (g > 0.97 ? 1 : 9), { r: 0.13 }); }
    /* glia */
    const ag = [[-3.3, -0.95, 0.5, 0.26, [[-3.1, 0.0, 0.75]]], [-7.6, -0.4, 0.4, 0.24, [[-7.3, 0.35, 0.8]]], [6.3, -0.4, 0.4, 0.25, [[6.0, 0.15, 0.6]]], [0.9, 1.3, 0.2, 0.24, [[0.8, 0.65, 0.7]]], [-1.3, 1.6, 0.4, 0.23, [[-1.6, 0.75, 0.8]]], [4.6, 1.6, 0.4, 0.22, []]]; ag.forEach(([X, Y, Z, r, feet], i) => { const inC = i === 3 && Math.max(s.core, s.hem) > 0.4; if (inC) return; astrocyte(L, [X, Y, Z], r * (1 + 0.25 * s.fail), { seed: i + 3, act: 0.8 * s.pla + 0.35 * s.inf, feet, col: L3(N.astro, [0.30, 0.40, 0.40], 0.6 * s.fail * (i > 1 ? 1 : 0.3)) }); }); L.mark("as", [-3.3, -0.95, 0.8]);
    if (s.pla > 0.05 || s.clr > 0.7) { const g = clamp(Math.max(s.pla, s.clr * 1.6 - 0.9)); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + 0.2; astrocyte(L, [CO[0] + Math.cos(a) * 1.75, CO[1] - 0.15 + Math.sin(a) * 1.35, 0.55 + 0.3 * Math.sin(i * 2)], 0.21 * g, { seed: i + 30, act: 0.9 }); if (i === 7) L.mark("scar", [CO[0] + Math.cos(a) * 1.75, CO[1] - 0.15 + Math.sin(a) * 1.35, 0.9]); } }
    make(51, 7, (R, i) => { const p = [[-7.6, 1.6], [-0.9, -1.5], [4.7, -3.0], [7.8, 1.2], [1.6, 3.4], [-3.4, 1.9], [6.0, -3.6]][i]; microglia(L, [p[0], p[1], 0.5 + R() * 0.3], 0.24, dist([p[0], p[1]]) < 2 ? Math.max(0.35 * s.core, s.inf) : 0.2 * s.inf, { seed: i + 2 }); if (i === 1) L.mark("mg", [p[0], p[1], 0.8]); });
    make(52, 15, (R, i) => { const g = grow(s.inf, i, 15), a = R() * 6.28, q = 0.35 + R() * 0.75, e = [CO[0] + Math.cos(a) * 2.5 * q, CO[1] + Math.sin(a) * 2.0 * q, 0.9 + 0.3 * R()], h = [lerp(-4, 5, R()), 0.35, 0.7]; if (g < 0.03) return; const p = V.add(L3(h, e, g), [0.08 * Math.sin(x.t * 0.7 + i), 0.05 * Math.cos(x.t * 0.6 + i * 2), 0]); if (i % 3 === 2) neutrophil(L, p, 0.24 * Math.min(1, g * 2), { seed: R() }); else { macrophage(L, p, 0.40 * Math.min(1, g * 2), { seed: R() }); } if (i === 4) L.mark("mac", p); });
    /* debris */
    make(53, 70, (R, i) => { const g = grow(s.core * (1 - s.clr * 0.9), i, 70), a = R() * 6.28, q = Math.sqrt(R()); if (g > 0.03) L.cell(i % 3 ? C.clot : C.fat, [CO[0] + Math.cos(a) * 2.6 * q, CO[1] + Math.sin(a) * 2.2 * q, R() * 1.1], (0.05 + 0.10 * R()) * g, { col: i % 3 ? [0.34, 0.16, 0.13] : [0.55, 0.46, 0.34], nuc: 0, seed: R(), asp: 1.4 }); });
    /* glutamate leaves terminals; calcium enters neurones */
    if (s.glu > 0.02) make(54, 210, (R, i) => { const n = NE[i % 4][0], a = R() * 6.28, el = R() * 2 - 1, u = (R() + x.t * 0.22) % 1, ca = i % 3 === 0, m = i % 10 >= 8 ? NE[4 + (i % 4)][0] : n, rad = ca ? lerp(1.5, 0.45, u) : lerp(0.4, 1.7, u), p = [m[0] + Math.cos(a) * rad, m[1] + Math.sin(a) * rad, m[2] + 0.45 + el * 0.5], g = grow(s.glu, i, 210) * Math.sin(u * 3.14); if (g > 0.05) L.cell(C.round, p, (ca ? 0.075 : 0.06) * (0.4 + 0.6 * g), { col: ca ? N.ca : N.glu, nuc: 0, gl: 1.8 }); if (i === 4) L.mark("glu", [n[0] - 1.0, n[1] - 0.5, 1]); }); L.mark("ca", [NE[1][0][0] + 0.4, NE[1][0][1] + 0.3, 0.6]);
    /* oxygen and glucose diffuse out of open vessels */
    make(55, 60, (R, i) => { const right = i % 2, X = right ? lerp(-0.5, 8, R()) : lerp(-8, -3.4, R()), u = (R() + x.t * 0.16) % 1, e = R() < 0.5 ? -1 : 1, g = (right ? fl * (1 - 0.8 * s.hem) : 1) * Math.sin(u * 3.14); if (g > 0.05) L.cell(C.round, [X, 0.4 + e * (0.6 + u * 1.5), 0.9], 0.048 * g, { col: [0.35, 0.75, 1], nuc: 0, gl: 1.5 }); if (i === 1) L.mark("o2", [X, 1.2, 0.9]); });
    /* territory shells */
    if (s.core > 0.05 && s.pla < 0.6) { const g = s.core * (1 - s.pla / 0.6); L.cell(C.fat, [CO[0] + 0.1, CO[1], -0.2], 2.45 * (0.7 + 0.3 * g), { asp: 1.16, col: [0.55, 0.16, 0.14], op: 0.20 * g, nuc: 0 }); L.cell(C.fat, [CO[0], CO[1], -0.5], 4.05 * (0.8 + 0.2 * g), { asp: 1.28, col: [0.85, 0.52, 0.16], op: 0.15 * g * (1 - 0.8 * s.rep), nuc: 0 }); }
    return L;
  },
  labels: {
    healthy: [["Neurone", "ne", "bl", 0, 0.48], ["Arteriole", "art", "tl", 0, 0.48], ["Astrocyte", "as", "br", 0, 0.48], ["Capillary", "cap", "bl", 0.54], ["Oxygen and glucose\nleave the blood", "flow", "tr", 0.54]],
    occlusion: [["Clot blocks the arteriole", "clot", "tl", 0.15], ["No blood flow beyond it", "dry", "br", 0.45]],
    haemorrhage: [["Vessel wall tears", "tear", "tl", 0.08], ["Blood presses on the tissue", "bleed", "br", 0.4]],
    "energy-failure": [["No oxygen or glucose", "dry", "tr", 0.1], ["Neurones stop firing and swell", "core", "br", 0.4]],
    excitotoxicity: [["Glutamate floods out", "glu", "br", 0.1], ["Calcium pours into neurones", "ca", "tr", 0.4]],
    "infarct-core": [["Core: neurones die", "core", "br", 0.1], ["Penumbra: stressed\nbut still alive", "pen", "bl", 0.42]],
    inflammation: [["Macrophages clear debris", "mac", "tr", 0.15], ["Microglia activate", "mg", "bl", 0.45]],
    reperfusion: [["Blood flow returns", "flow", "tr", 0.1], ["Penumbra recovers", "pen", "bl", 0.4], ["Core is lost", "core", "br", 0.62]],
    plasticity: [["New dendrites and spines", "newd", "bl", 0.12], ["Axon sprouts make\nnew connections", "sprout", "br", 0.4], ["Glial scar", "scar", "tr", 0.65]]
  }
};
export default { "brain-ischaemia": scene };
