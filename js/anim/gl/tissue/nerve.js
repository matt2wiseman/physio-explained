/** Peripheral nerve (compression, demyelination, axon loss and regrowth) and the injured brain axon. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, vessel } from "./kit.js";
import variants from "./nerve-variants.js";
const h2 = (i) => ((i * 37) % 11) / 11, LX = 0.7, IN = 2.7, AX = [[1.42, 0.55], [0, 0.75], [-1.42, 0.55], [0.75, -0.75], [-0.75, -0.75], [2.1, -0.95], [-2.1, -0.95], [1.4, -2.1], [0, -2.2], [-1.4, -2.1]].map(([y, z], i) => ({ y, z, i, front: i < 3, off: (i * 1.13) % IN }));
const nerve = {
  variants, // immune, inherited and root-contact disease: no squeeze from outside
  rest: { comp: 0, isch: 0, demy: 0, cut: 0, wall: 0, clear: 0, regen: 0, flow: 1, bungner: 0 },
  ends: { healthy: {}, compression: { comp: 1, flow: 0.7 }, ischaemia: { comp: 1, isch: 1, flow: 0.12 }, demyelination: { comp: 1, isch: 0.7, demy: 1, flow: 0.2 }, "axonal-injury": { comp: 0.85, isch: 0.6, demy: 1, cut: 1, flow: 0.25 }, "wallerian-degeneration": { demy: 1, cut: 1, wall: 1, clear: 0.9, bungner: 1, flow: 0.7 }, regeneration: { demy: 0.3, cut: 1, wall: 1, clear: 1, bungner: 1, regen: 1, flow: 1 } },
  span: { regeneration: 0.95, "wallerian-degeneration": 0.9 },
  cam: { yaw: 0.28, pitch: 0.17, zoom: 0.98 }, env: (s) => ({ fog: [0.022, 0.018, 0.032], tint: [0.45, 0.35, 0.15, 0.25], fogA: 7, pinch: [0.46 * s.comp, LX, 1.25, 0] }),
  build(s, x, L) {
    const dusk = (c) => L3(c, [0.42, 0.34, 0.44], 0.45 * s.isch), my = dusk([0.80, 0.66, 0.36]), axc = [0.86, 0.50, 0.24];
    for (let i = 0; i < 13; i++) for (const e of [-1, 1]) { const y = e * (2.95 + (i % 3) * 0.26), z = 0.3 - Math.floor(i / 3) * 0.75; L.tube([-13, y, z], [13, y, z], 0.17, { k: T.collagen, col: [0.60, 0.44, 0.38], amp: 0.07, waves: 11, ph: i, seed: i, capA: 0, capB: 0 }); }
    L.mark("peri", [4.9, 2.95, 0.5]); L.mark("epi", [-5.4, -3.3, 0.5]);
    if (s.comp > 0.01) for (const e of [-1, 1]) { const y = e * lerp(8.6, 5.55, s.comp); for (let i = 0; i < 3; i++) L.cell(C.clot, [LX + (i - 1) * 0.85, y + e * 0.25 * Math.abs(i - 1), 0.1 - 0.25 * (i % 2)], 1.42, { d: [0, 0, 1], asp: 1.5, col: [0.56, 0.36, 0.30], nuc: 0, seed: 0.21 + i * 0.3 }); for (let i = 0; i < 16; i++) { const a = (i / 15 - 0.5) * 2.2, yy = y - e * 1.36 * Math.cos(a), X = LX + Math.sin(a) * 1.55; L.tube([X, yy + 0.02, -2.2], [X + 0.1, yy + e * 0.28, 1.5], 0.10, { k: T.collagen, col: [0.68, 0.50, 0.42], bend: [0, -e * 0.12, 0], seed: i }); } } L.mark("press", [LX, 3.95, 1.8]);
    const isL = s.wall, gx = lerp(LX + 0.2, 7.2, s.regen);
    AX.forEach((a) => {
      const cutOn = s.cut * (a.i !== 1 && a.i !== 6 ? 1 : 1), h = 0.15 + 0.42 * cutOn, y = a.y, z = a.z, end = LX - h;
      if (s.wall < 0.02 && cutOn < 0.02) L.tube([-13, y, z], [13, y, z], 0.165, { k: T.axon, col: axc, seed: a.i }); else { L.tube([-13, y, z], [end, y, z], 0.165, { k: T.axon, col: axc, seed: a.i }); L.cell(C.round, [end, y, z], 0.165 + 0.10 * cutOn * (1 - s.regen), { col: axc, nuc: 0, seed: a.i });
        if (s.wall < 0.35) L.tube([LX + h, y, z], [13, y, z], 0.165 * (1 - s.wall), { k: T.axon, col: axc, seed: a.i }); }
      if (cutOn > 0.02) L.tube([-0.8 + LX, y, z], [s.wall > 0.02 ? 13 : LX + 1.3, y, z], 0.45, { k: T.membrane, col: [0.45, 0.62, 0.72], op: 0.20 * cutOn, seed: a.i, capA: 0, capB: 0 });
      for (let q = -5; q < 5; q++) { const x0 = q * IN + a.off, x1 = x0 + IN - 0.20, mid = (x0 + x1) / 2; if (x1 < -9.5 || x0 > 9.5) continue; const near = Math.exp(-(((mid - LX) / 1.7) ** 2)), distal = mid > LX + 0.1, strip = clamp(s.demy * near * 1.15);
        if (distal && s.wall > 0.02) { const R = rnd(a.i * 31 + q + 400), br = sm(clamp(s.wall * 2)); if (br < 0.98 && s.wall < 0.5) L.tube([x0, y, z], [x1, y, z], 0.40, { k: T.myelin, col: my, x: Math.max(strip, br), seed: a.i + q }); for (let j = 0; j < 6; j++) { const g = br * (1 - grow(s.clear, j, 6, 0.6)); if (g > 0.03) { L.cell(C.fat, [x0 + (j + 0.5 + (R() - 0.5) * 0.4) / 6 * IN, y + (R() - 0.5) * 0.2, z + (R() - 0.5) * 0.2], (0.20 + 0.12 * R()) * g, { d: [1, R() - 0.5, 0], asp: 1.35, col: my, nuc: 0, seed: R() }); if (a.i === 2 && q === 1 && j === 2) L.mark("ovoid", [x0 + 1.1, y, z + 0.3]); } } }
        else if (strip < 0.97) L.tube([x0, y, z], [x1, y, z], 0.40, { k: T.myelin, col: my, x: strip, seed: a.i + q });
        if (!(distal && s.wall > 0.3)) { const p = [mid, y + 0.18, z + 0.36]; L.cell(C.fat, p, 0.15, { d: [1, 0, 0], asp: 2.1, col: [0.40, 0.30, 0.62], nuc: 0, seed: q }); }
        if (a.i === 0 && q === 0) { L.mark("node", [x0 - 0.1, y + 0.1, z + 0.2]); } if (a.i === 0 && q === -2) L.mark("myelin", [mid + 0.6, y + 0.25, z + 0.35]); if (a.i === 1 && q === 1) L.mark("axon", [x1 + 0.1, y, z + 0.18]); }
      if (s.bungner > 0.02 && a.front) for (let j = 0; j < 7; j++) { const g = grow(s.bungner, j, 7, 0.5), X = LX + 1.0 + j * 1.12, p = [X, y - 0.05, z + 0.16]; L.cell(C.spindle, p, 0.20 * g, { d: [1, 0, 0], asp: 3.2, col: [0.34, 0.42, 0.74], nuc: 0.66, nc: P.nucD, seed: j * 0.17 }); if (a.i === 2 && j === 4) L.mark("bung", p); }
      if (s.regen > 0.01) { const e = Math.min(9, gx - a.i * 0.28); if (e > LX) { L.tube([LX - h - 0.1, y, z + 0.1], [e, y, z + 0.1], 0.115, { k: T.axon, col: [0.95, 0.62, 0.28], seed: a.i, wob: 0.12 }); if (e < 8.8) { L.cell(C.star, [e + 0.15, y, z + 0.12], 0.40 + 0.05 * Math.sin(x.t * 2 + a.i), { d: [1, 0, 0], asp: 1.4, x: 0.95, col: [0.95, 0.66, 0.30], nuc: 0, seed: a.i * 0.21, gl: 0.3 }); if (a.i === 0) L.mark("cone", [e + 0.2, y, z + 0.3]); } for (let j = 0; j < 8; j++) { const x0 = LX + 0.3 + j * 1.15; if (x0 + 1 < e - 1.3) { L.tube([x0, y, z + 0.1], [x0 + 1.0, y, z + 0.1], 0.215, { k: T.myelin, col: shade(my, 1.02), x: 0, seed: j }); if (a.i === 2 && j === 1) L.mark("newm", [x0 + 0.5, y, z + 0.32]); } } } }
      // saltatory conduction: the impulse lights up node after node; it stops where myelin or axon is lost
      const u = ((x.t * 2.6 + a.i * 4.3) % 22) - 10.5, block = (s.demy > 0.45 || s.cut > 0.3) && u > LX - 0.6; if (!x.still && !block && s.isch < 0.95) { const nx = Math.round((u - a.off) / IN) * IN + a.off - 0.1, g = 1 - Math.abs(u - nx) / (IN * 0.45); if (g > 0) L.cell(C.round, [nx, y, z], 0.30 * Math.sqrt(g), { col: [1, 0.85, 0.35], nuc: 0, gl: 2.2 }); }
      if (a.i === 0) { L.mark("demy", [LX + 0.1, y, z + 0.2]); L.mark("stump", [end, y, z + 0.2]); } if (a.i === 2) { L.mark("intact", [LX + 0.5, y, z + 0.18]); L.mark("tube", [LX + 0.05, y + 0.2, z + 0.4]); }
    });
    const vr = lerp(0.20, 0.10, s.isch); for (const [y, i] of [[2.35, 0], [-2.35, 1]]) { vessel(L, [-13, y, 1.0], [13, y, 1.0], i ? lerp(0.20, 0.30, s.isch) : vr, { t: x.t, seed: 5 + i, flow: s.flow, fill: i ? 0.8 + 0.6 * s.isch : 0.8 * (0.25 + 0.75 * s.flow), col: i ? P.vein : P.vessel, rc: 0.13 }); } L.mark("vasa", [2.9, 2.35, 1.2]); L.mark("vein", [-2.8, -2.35, 1.2]);
    make(91, 34, (R, i) => { const g = grow(s.isch * (1 - 0.3 * s.wall), i, 34), p = [LX + (R() - 0.5) * 8, (R() - 0.5) * 5, 1.2]; if (g > 0.02) { L.cell(C.fat, p, (0.10 + R() * 0.22) * g, { col: [0.45, 0.65, 0.85], op: 0.42, nuc: 0 }); if (i === 6) L.mark("oed", p); } });
    make(92, 9, (R, i) => { const g = grow(Math.min(1, s.wall * 2) * (1 - 0.8 * s.regen), i, 9), p = [LX + 0.8 + i * 0.85, AX[i % 3].y + 0.2, 1.35]; if (g > 0.02) { macrophage(L, V.add(p, [0.15 * Math.sin(x.t * 0.4 + i), 0, 0]), 0.46 * g, { seed: R() }); if (i === 4) L.mark("mac", p); } });
    return L;
  },
  labels: {
    healthy: [["Node of Ranvier", "node", "tl", 0, 0.48], ["Myelin sheath (Schwann cell)", "myelin", "bl", 0, 0.48], ["Axon", "axon", "br", 0, 0.48], ["Vasa nervorum", "vasa", "tr", 0.54], ["Epineurium", "epi", "bl", 0.54], ["Perineurium (fascicle)", "peri", "tl", 0.54]],
    compression: [["External compression", "press", "tr", 0.12], ["Flattened fascicle", "intact", "bl", 0.4]],
    ischaemia: [["Reduced blood flow", "vasa", "tr", 0.12], ["Venous congestion", "vein", "bl", 0.35], ["Intraneural oedema", "oed", "br", 0.55]],
    demyelination: [["Focal demyelination", "demy", "tr", 0.15], ["Conduction block (neurapraxia)", null, "bl", 0.4, 1.2, { color: "fx-force" }], ["Axon intact", "intact", "br", 0.6]],
    "axonal-injury": [["Axon divided (axonotmesis)", "stump", "tl", 0.2], ["Endoneurial tube intact", "tube", "br", 0.5]],
    "wallerian-degeneration": [["Myelin and axon break into ovoids", "ovoid", "br", 0.1, 0.55], ["Macrophages clear\nmyelin debris", "mac", "tr", 0.3], ["Schwann cells form bands of Büngner", "bung", "br", 0.62]],
    regeneration: [["Growth cone advancing along a Schwann tube", "cone", "tr", 0.08, 0.82], ["≈ 1 mm/day", null, "bl", 0.2, 1.2, { color: "fx-heal" }], ["New myelin: thinner, shorter internodes", "newm", "br", 0.45]]
  }
};

/* ------------------------------------------------------------------ brain */
const IO = { K: [0.10, 0.22, 0.62], Na: [1.0, 0.62, 0.12], Ca: [1.0, 0.09, 0.28], Glu: [0.22, 0.68, 0.48] }, AY = 0.55, MITO = [[-2.6, 0.75], [0.7, 0.35], [2.9, 0.85]], CH = [-3.3, -2.3, -1.3, -0.3, 0.7, 1.7, 2.7, 3.6];
const brain = {
  rest: { jolt: 0, str: 0, pore: 0, mt: 0, sw: 0, ion: 0, glu: 0, pump: 0.3, mk: 0, flow: 0.7 },
  ends: { healthy: {}, impact: { str: 0.3, jolt: 1, flow: 0.7 }, "axonal-stretch": { str: 1, pore: 1, mt: 1, sw: 0.35 }, "ionic-flux": { str: 0.25, pore: 1, mt: 1, sw: 0.7, ion: 1, glu: 1, pump: 0.6, mk: 0.3, flow: 0.6 }, "energy-crisis": { str: 0.2, pore: 0.6, mt: 1, sw: 0.8, ion: 1, glu: 0.4, pump: 1, mk: 1, flow: 0.25 }, recovery: { mt: 0.12, sw: 0, ion: 0, pump: 0.4, flow: 0.75 } },
  cam: (s, x) => { const q = x.stage === "impact" && !x.still ? Math.sin(x.p * 22) * Math.exp(-3.4 * x.p) : 0; return { yaw: 0.26 + 0.10 * q, pitch: 0.15 - 0.05 * q, zoom: 0.98, pan: [0.45 * q, 0.12 * q, 0] }; },
  env: (s) => ({ fog: [0.020, 0.016, 0.036], tint: [0.35, 0.25, 0.6, 0.3], fogA: 7, pinch: [0.52 * s.str, -0.1, 2.0, AY], pinchR: 2.6 }),
  build(s, x, L) {
    const mem = [0.62, 0.42, 0.66], ha = 0.86;
    L.cell(C.star, [-6.7, 0.2, 0], 2.35, { d: [1, 0.05, 0], asp: 1.1, x: 1, col: [0.56, 0.34, 0.60], nuc: 0.36, nc: [0.14, 0.05, 0.34], seed: 0.31 }); L.mark("neuron", [-6.4, -0.4, 1.2]);
    for (const [a, b, r] of [[[-7, 1, 0], [-9.5, 4.6, -0.5], 0.42], [[-7, -0.6, 0], [-9, -4.4, 0], 0.40], [[-6.4, 1.2, -0.4], [-5.6, 5.2, -1.2], 0.32], [[-6.6, -1, 0.2], [-5.2, -5.2, 0.4], 0.30]]) L.tube(a, b, r, { r1: 0.12, k: T.membrane, col: [0.56, 0.34, 0.60], wob: 0.5, seed: r * 9 });
    L.tube([-5.8, 0.45, 0], [5.3, AY, 0], ha, { k: T.membrane, col: mem, op: 0.40, seed: 2, capA: 0, capB: 0 }); if (s.sw > 0.02) for (const [X, r] of [[-1.7, 1.15], [2.0, 1.22]]) L.cell(C.fat, [X, AY, 0], ha + (r - ha) * s.sw, { col: mem, op: 0.34, nuc: 0, asp: 1.15 });
    L.mark("axon", [-3.6, AY + 0.55, 0.5]); L.mark("thin", [-0.1, AY + 0.42, 0.4]);
    for (let i = 0; i < 9; i++) { const a = i * 0.7, r = i ? 0.46 : 0, y = AY + Math.sin(a) * r, z = Math.cos(a) * r, X = -0.2 + (i % 5 - 2) * 0.55, g = 0.42 * s.mt; for (const [p, q] of g > 0.03 ? [[-5.4, X - g], [X + g, 4.7]] : [[-5.4, 4.7]]) L.tube([p, y, z], [q, y, z], 0.062, { k: T.filament, col: [0.24, 0.62, 0.42], bend: [0, 0.35 * s.mt * (i % 2 ? 1 : -1) * 0.5, 0], seed: i }); if (i === 1) L.mark("mt", [X + g, y, z + 0.1]); }
    MITO.forEach(([X, y], i) => { const sw = 1 + 0.35 * s.mk; L.cell(C.fat, [X, y, 0.45], 0.24 * sw, { d: [1, 0.1, 0], asp: 2.2, col: L3([0.70, 0.30, 0.08], [0.62, 0.08, 0.12], s.mk), nuc: 0, seed: i * 0.3, gl: 0.3 * s.mk }); if (i === 1) L.mark("mito", [X, y, 0.75]); });
    CH.forEach((X, i) => { for (const e of [-1, 1]) { const y = AY + e * ha * 0.97, pump = i % 2 === 0, c = pump ? [0.20, 0.40, 0.72] : [0.62, 0.22, 0.42], g = pump ? 1 + 0.12 * s.pump * Math.sin(x.t * 7 + i) : 1; for (const d of [-0.11, 0.11]) L.cell(C.cuboid, [X + d * (1 + (pump ? 0 : 0.6 * s.ion)), y, 0.18], 0.13 * g, { d: [0, 1, 0], asp: 1.9, col: c, nuc: 0, seed: i, gl: pump ? 0.5 * s.pump : 0 }); if (e > 0 && i === 2) L.mark("pump", [X, y + 0.2, 0.3]); if (e > 0 && i === 5) L.mark("chan", [X, y + 0.2, 0.3]); } });
    if (s.pore > 0.03) for (const [X, e] of [[-0.9, 1], [0.35, -1], [1.25, 1]]) { const p = [X, AY + e * ha * 0.80, 0.48]; L.cell(C.disc, p, 0.24 * s.pore, { d: [0, e * 0.6, 0.8], col: [0.02, 0.01, 0.03], nuc: 0 }); for (let j = 0; j < 8; j++) { const a = j / 8 * 6.28; L.cell(C.round, V.add(p, [Math.cos(a) * 0.27 * s.pore, Math.sin(a) * 0.20 * s.pore, 0.08]), 0.07, { col: [0.86, 0.50, 0.52], nuc: 0 }); } if (e < 0) L.mark("pore", p); }
    make(95, 96, (R, i) => { const type = i % 3 === 0 ? "K" : i % 3 === 1 ? "Na" : "Ca", X = CH[Math.floor(R() * CH.length)] + (R() - 0.5) * 0.8, e = R() < 0.5 ? -1 : 1, din = AY + (R() - 0.5) * 1.0, dout = AY + e * (1.45 + R() * 1.1), ph = (R() + x.t * 0.10) % 1, k = clamp(s.ion * 1.5 - R() * 0.5), out = type === "K", from = out ? din : dout, to = out ? dout : din, mv = s.ion > 0.05 && s.ion < 0.99 ? k : s.ion; const u = k > 0.02 ? clamp(mv * 1.2 - (s.ion > 0.9 ? 0.45 * ph : 0)) : 0; const p = [X + 0.15 * Math.sin(x.t * 1.1 + i), lerp(from, to, sm(u)) + 0.06 * Math.sin(x.t * 1.7 + i * 2), 0.95 + R() * 0.4]; L.cell(C.round, p, type === "K" ? 0.105 : type === "Na" ? 0.095 : 0.12, { col: IO[type], nuc: 0, gl: 0.9 }); if (type === "K" && dout > 1.8 && X < 0) L.mark("K", p); if (type !== "K" && X > 0.5 && e > 0) L.mark("Na", p); });
    // synapse
    L.cell(C.fat, [5.35, AY, 0], 1.12, { col: mem, op: 0.42, nuc: 0 }); L.cell(C.cuboid, [7.95, AY, 0], 1.30, { asp: 0.8, col: [0.50, 0.32, 0.62], nuc: 0, seed: 0.4 }); L.mark("syn", [6.52, AY + 0.4, 0.5]);
    make(96, 15, (R, i) => { const a = R() * 6.28, q = R() * 0.7, rel = grow(s.glu, i, 15), p = [5.35 + Math.cos(a) * q + rel * 0.35, AY + Math.sin(a) * q, 0.35 + R() * 0.3]; L.cell(C.fat, p, 0.15 * (1 - 0.5 * rel), { col: IO.Glu, nuc: 0 }); for (let j = 0; j < 4; j++) if (rel > 0.05) { const u = (R() + x.t * 0.25) % 1; L.cell(C.round, [6.4 + u * 0.35, AY + (R() - 0.5) * 1.6, 0.4 + R() * 0.4], 0.055, { col: IO.Glu, nuc: 0, gl: 1 }); } }); L.mark("glu", [6.5, AY - 0.5, 0.6]);
    const vr = lerp(0.24, 0.46, s.flow); vessel(L, [-13, -3.35, 0.6], [13, -3.25, 0.6], vr, { t: x.t * (0.4 + s.flow), seed: 5, fill: 0.35 + 0.6 * s.flow, bend: [0, 0.2, 0], rc: 0.2 }); L.mark("cap", [1.0, -3.0, 1.0]);
    for (const [X, z] of [[-3.8, 0.9], [2.6, 0.8]]) { const R9 = rnd(Math.round(X * 10) + 60), ac = [0.30, 0.50, 0.42], c0 = [X, -2.0, z - 0.8]; L.cell(C.round, c0, 0.40, { col: ac, nuc: 0.55, nc: P.nucD, seed: X * 0.1 }); for (let j = 0; j < 12; j++) { const a = j * 0.5236 + R9() * 0.3, l = 0.8 + R9() * 0.6, e = V.add(c0, [Math.cos(a) * l, Math.sin(a) * l * 0.75, (R9() - 0.5) * 1.2]); L.tube(c0, e, 0.12, { r1: 0.03, k: T.membrane, col: ac, wob: 0.35, seed: R9() * 9 }); for (const q of [-1, 1]) L.tube(e, V.add(e, [Math.cos(a + q * 0.5) * 0.35, Math.sin(a + q * 0.5) * 0.3, 0]), 0.035, { r1: 0.012, k: T.membrane, col: ac, seed: j }); } L.tube([X, -2.1, z - 0.7], [X + 0.4, -2.95, z - 0.2], 0.13, { k: T.membrane, col: [0.30, 0.50, 0.42], r1: 0.2 }); }
    return L;
  },
  labels: {
    healthy: [["Neuron", "neuron", "bl", 0, 0.48], ["Axon (microtubules)", "axon", "tl", 0, 0.48], ["Synapse", "syn", "br", 0, 0.48], ["Na⁺/K⁺ pumps and ion channels", "pump", "tl", 0.54], ["Capillary: cerebral blood flow", "cap", "br", 0.54]],
    impact: [["Rapid acceleration–deceleration", null, [300, 82, "middle"], 0.02, 1.2, { color: "fx-force" }]],
    "axonal-stretch": [["Axon stretched and thinned", "thin", "tl", 0.08], ["Membrane pores open", "pore", "bl", 0.35], ["Microtubules break", "mt", "br", 0.55]],
    "ionic-flux": [["K⁺ efflux", "K", [180, 118, "middle"], 0.12], ["Na⁺ and Ca²⁺ influx", "Na", [420, 118, "middle"], 0.3], ["Glutamate release", "glu", "br", 0.5]],
    "energy-crisis": [["Pumps burn ATP to\nrestore ion gradients", "pump", [230, 118, "middle"], 0.1], ["Mitochondria load\nwith Ca²⁺", "mito", "br", 0.35], ["Blood flow falls as demand rises", "cap", "bl", 0.6]],
    recovery: [["Ion gradients restored", "pump", "tl", 0.15], ["Blood flow and ATP recover", "cap", "bl", 0.45]]
  }
};
export default { nerve, brain };
