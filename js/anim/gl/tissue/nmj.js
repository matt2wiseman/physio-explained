/** Nerve–muscle junction: motor terminal over a folded end-plate on a striated fibre. Antibody block, weak release, lost nerve, thin fibre, new sprout, treatment.
 *  Variants (phase.variant): "antibody" keeps receptors blocked while transmission falls; "botulinum" keeps the terminal in place while the fibre thins. */
import { T, C, V, P, clamp, lerp, sm, L3, rnd, make, grow, shade, macrophage } from "./kit.js";
import { N, growthCone } from "./neurokit.js";
import { at, dir, duct, pipe } from "./path.js";
const ACH = [0.45, 0.95, 0.22], AB = [1, 0.30, 0.62], MUS = [0.60, 0.15, 0.13], TER = [0.80, 0.62, 0.34], SCH = [0.22, 0.48, 0.60], TOP = -1.2;
const BX = [[-2.75, 0.62, 1.12], [0.15, 0.72, 1.25], [3.0, 0.62, 1.08]], AXN = [[-9.5, 4.9, 0.2], [-6.5, 4.0, 0.3], [-3.2, 3.6, 0.4], [-0.4, 2.8, 0.4]];
const TW = [[AXN[3], [-1.6, 2.4, 0.4], [-2.6, 1.9, 0.4], [BX[0][0], 1.35, 0.3]], [AXN[3], [-0.1, 2.4, 0.4], [0.1, 2.0, 0.4], [BX[1][0], 1.6, 0.3]], [AXN[3], [1.1, 2.6, 0.4], [2.5, 2.1, 0.4], [BX[2][0], 1.35, 0.3]]];
const NB = [[10.5, 4.6, -0.2], [7.6, 3.7, 0], [5.9, 2.2, -0.8], [5.7, 0.2, -1.7]], SPR = [[7.0, 3.25, -0.1], [5.2, 3.35, 0.4], [3.6, 2.9, 0.5], [1.4, 2.5, 0.4]];
const A = (v) => v === "antibody", B = (v) => v === "botulinum";
const scene = {
  rest: { ab: 0, rel: 1, rec: 1, den: 0, atr: 0, re: 0, trt: 0 },
  ends: { healthy: {}, "antibody-block": { ab: 1, rec: 0.75 }, "reduced-transmission": (v) => (A(v) ? { ab: 0.9, rel: 0.8, rec: 0.5 } : { rel: B(v) ? 0.03 : 0.16, rec: 0.9 }), denervation: { rel: 0, den: 1, rec: 0.7 }, "fibre-atrophy": (v) => ({ rel: 0, den: B(v) ? 0 : 1, atr: 1, rec: 0.5 }), reinnervation: (v) => ({ rel: 1, den: B(v) ? 0 : 1, re: 1, atr: 0.22, rec: 0.95 }), treatment: { ab: 0.12, rel: 1.3, rec: 0.95, trt: 1 } },
  span: { reinnervation: 0.92 },
  cam: { yaw: 0.20, pitch: 0.17, zoom: 1, pan: [0, 0.05, 0] }, env: (s) => ({ fog: L3([0.030, 0.018, 0.026], [0.022, 0.020, 0.030], s.den), tint: [0.55, 0.22, 0.25, 0.3], fogA: 7 }),
  build(s, x, L) {
    const work = clamp(s.rel) * clamp(1.1 - s.ab) * clamp(s.rec * 1.1), R = lerp(2.25, 1.15, s.atr), cy = TOP - R + 0.05, act = x.still ? 0.6 : Math.max(0, Math.sin(x.t * 2.2)) ** 2, mc = L3(MUS, [0.46, 0.24, 0.22], 0.8 * s.atr);
    /* fibres: the treated one in front, neighbours behind */
    L.tube([-13, cy, 0], [13, cy, 0], R, { k: T.muscle, col: mc, x: 1.5 + 0.28 * act * work, seed: 2, capA: 0, capB: 0 }); for (const [y, z, r, i] of [[-3.0, -4.4, 1.9, 1], [1.3, -5.2, 1.7, 2], [4.6, -4.6, 1.5, 3], [-5.2, 1.3 , 1.2, 4]]) L.tube([-14, y, z], [14, y, z], r, { k: T.muscle, col: shade(MUS, 0.42), x: 1.5, seed: i, capA: 0, capB: 0 }); L.mark("fib", [-5.4, cy + R * 0.45, R * 0.9]); L.mark("thin", [-4.6, cy + R * 0.3, R * 0.95]); L.mark("fib2", [5.0, cy + R * 0.4, R * 0.92]);
    make(5, 9, (Q, i) => { const X = -8 + i * 2.05, a = 0.25 + 0.75 * Q(); L.cell(C.fat, [X, cy + Math.sin(a) * R, Math.cos(a) * R * 1.0], 0.23, { asp: 2.0, col: [0.26, 0.14, 0.42], nuc: 0, seed: Q() }); });
    if (s.atr > 0.05) for (let i = 0; i < 12; i++) L.tube([-13, cy + R + 0.12 + 0.1 * (i % 4) + 0.3 * s.atr, -0.3 - i * 0.22], [13, cy + R + 0.1 * (i % 3), -0.3 - i * 0.2], 0.09 * s.atr, { k: T.collagen, col: P.scar, amp: 0.09, waves: 7, ph: i, seed: i });
    for (let i = 0; i < 16; i++) L.tube([-12, 3.6 - i * 0.28, -2.3 - (i % 4) * 0.4], [12, 4.4 - i * 0.33, -2.3 - (i % 3) * 0.4], 0.06, { k: T.collagen, col: [0.50, 0.36, 0.38], amp: 0.16, waves: 5, ph: i * 1.7, seed: i }); pipe(L, [[-11, -0.1, -1.9], [-6, 0.5, -1.7], [-4.6, 1.6, -2.0], [2, 1.9, -2.2], [11, 1.3, -2.0]], 0.27, { t: x.t, seed: 6, k: T.vessel, rc: 0.18 });
    /* end-plate: folds with receptors on every crest */
    const nf = 25, flat = clamp(0.55 * s.atr + (1 - s.rec) * 0.4); for (let i = 0; i < nf; i++) { const X = -4.05 + i * 0.35, e = Math.sqrt(Math.max(0, 1 - ((X - 0.15) / 4.7) ** 2)), h = 0.62 * e * (1 - flat * 0.6); for (let z = 0; z < 4; z++) { const Z = 0.85 - z * 0.52, y0 = TOP - 0.35 - (Z > 0.6 ? 0.12 : 0), tp = [X, y0 + 0.35 + h, Z]; L.tube([X, y0 - 0.2, Z], tp, 0.145, { k: T.membrane, col: shade(mc, 1.25 - 0.1 * z), seed: i + z, bend: [0.05 * Math.sin(i * 2 + z), 0, 0] }); if (z > 2) continue;
      for (const q of [-0.075, 0.075]) { const j = i * 6 + z * 2 + (q > 0 ? 1 : 0), H = (j * 0.618) % 1, g = clamp((s.rec - H * 0.96) * 8 + 0.2); if (g < 0.05) continue; const p = [X + q, tp[1] + 0.14, Z + 0.05], bound = H < 0.85 * s.ab, open = !bound && ((j * 0.37) % 1) < 0.8 * clamp(s.rel) * (s.den > 0.5 && s.re < 0.6 ? 0 : 1), c = bound ? [0.30, 0.32, 0.40] : open ? [0.30, 0.80, 0.95] : [0.22, 0.46, 0.62]; for (const w of [-0.032, 0.032]) L.cell(C.cuboid, [p[0] + w, p[1], p[2]], 0.05, { d: [0, 1, 0], asp: 2.4, col: c, nuc: 0, gl: open ? 0.7 : 0 }); if (i === 14 && z === 0 && q > 0) L.mark("rec", p); if (open) L.cell(C.round, [p[0], p[1] + 0.15, p[2] + 0.02], 0.05, { col: ACH, nuc: 0, gl: 1.6 });
        if (bound) { const b = [p[0], p[1] + 0.12, p[2] + 0.08], u = V.norm([Math.sin(j * 3) * 0.6, 1, 0.5]), v = V.norm(V.cross(u, [0, 0.4, 1])), k = V.add(b, V.mul(u, 0.15)); L.tube(k, V.add(k, V.mul(u, 0.17)), 0.036, { k: T.filament, col: AB }); for (const w of [-1, 1]) L.tube(k, V.add(b, V.mul(v, 0.12 * w)), 0.036, { k: T.filament, col: AB }); if (i === 9 && z === 0 && q < 0) L.mark("ab", k); } } } }
    L.mark("fold", [-3.0, TOP + 0.1, 1.0]); L.mark("bare", [0.2, TOP + 0.5, 1.0]);
    /* free antibodies: arriving, or being washed away by treatment */
    make(8, 26, (Q, i) => { const g = grow(Math.max(s.ab * 0.9, 0.7 * s.trt * (x.p < 1 ? 1 - x.p * 0.7 : 0)), i, 26); if (g < 0.03) return; const a = Q() * 6.28, p = [(Q() - 0.5) * 11, lerp(-0.4, 3.4, Q()) + 0.1 * Math.sin(x.t + i), 1.35 + 0.4 * Q()], u = [Math.cos(a), Math.sin(a), 0], v = [-u[1], u[0], 0], k = V.add(p, V.mul(u, 0.14)); L.tube(k, V.add(k, V.mul(u, 0.17)), 0.036, { k: T.filament, col: AB }); for (const w of [-1, 1]) L.tube(k, V.add(p, V.mul(v, 0.12 * w)), 0.036, { k: T.filament, col: AB }); if (i === 5) L.mark("free", p); });
    /* the motor axon and its myelin */
    const axis = (path, col, to, seed) => { duct(L, path, 0.19, { k: T.axon, col, n: 12, to, cap: 1, seed }); };
    const gone = clamp(s.den * 1.15); if (gone < 0.9) { axis(AXN, N.axon, 1, 1); for (let j = 0; j < 3; j++) { const f = 0.02 + j * 0.30, m = [0, 0.09, 0.18, 0.27].map((k) => at(AXN, f + k)); duct(L, m, 0.38, { k: T.myelin, col: L3(N.myelin, [0.55, 0.40, 0.30], gone), x: gone * 0.9, n: 3, seed: j }); } L.mark("ax", at(AXN, 0.62)); } else { for (let j = 0; j < 19; j++) { const p = at(AXN, 0.03 + j * 0.052), h = (j * 0.618) % 1; L.cell(C.fat, V.add(p, [0, 0.14 * (h - 0.5), 0]), 0.15 + 0.15 * h, { d: [1, -0.25, 0], asp: 1.4, col: j % 2 ? N.myelin : [0.55, 0.32, 0.20], nuc: 0, seed: h }); } L.mark("ax", at(AXN, 0.6)); if (s.re < 0.5) for (const u of [0.33, 0.78]) macrophage(L, V.add(at(AXN, u), [0, 0.15, 0.4]), 0.42 * (1 - 2 * s.re), { seed: u }); }
    /* terminal boutons, or the new ones the sprout makes */
    const old = 1 - clamp(s.den * 1.2), neu = s.den > 0.5 ? sm(clamp(s.re * 2.2 - 1.05)) : 0, hub = SPR[3];
    if (old > 0.05) TW.forEach((p, i) => duct(L, p, 0.16 * old, { k: T.axon, col: N.axon, n: 6, seed: i, cap: 1 }));
    BX.forEach(([X, Y, r0], i) => {
      const fresh = neu > 0.02, r = r0 * (fresh ? 0.88 * sm(clamp(neu * 1.5 - i * 0.15)) : old * (1 - 0.0 * s.atr)), dn = 0.72 * r, c = [X, TOP + 0.42 + dn + 0.28 + (r0 - r) * 0.1, 0.25]; if (r < 0.06) { if (i === 1) make(40, 26, (Q) => L.cell(C.clot, [X + (Q() - 0.5) * 6, 0.4 + (Q() - 0.5) * 1.8, 0.2 + Q()], 0.05 + 0.10 * Q(), { asp: 1.4, col: [0.48, 0.34, 0.26], nuc: 0, seed: Q() })); return; }
      if (fresh) duct(L, [hub, V.add(L3(hub, [X, c[1] + r * 0.6, 0.3], 0.5), [0, 0.25, 0.1]), [X, c[1] + r * 0.5, 0.3]], 0.14, { k: T.axon, col: N.fresh, to: clamp(neu * 2), n: 6, cap: 1 });
      L.cell(C.fat, c, r * 0.74, { d: [1, 0, 0], asp: 1.55, col: fresh ? N.fresh : TER, op: 0.42, nuc: 0, seed: i }); const w = r * 1.12;
      for (const [a, b] of [[-0.4, 0.35], [0.45, 0.3], [0.0, 0.15]]) L.cell(C.fat, [X + a * w, c[1] + b * r, 0.25], 0.17 * r, { d: [1, 0.3 * a, 0], asp: 2.1, col: [0.72, 0.28, 0.07], nuc: 0, seed: a });
      const stuck = clamp(1 - s.rel); make(i + 50, 44, (Q, j) => { const a = Q() * 6.28, q = Math.sqrt(Q()) * 0.85, dock = j < 11, xx = (j - 5) * 0.165; const p = dock ? [X + xx * r, c[1] - r * 0.70 * Math.sqrt(1 - (xx / 1.35) ** 2) + 0.12, 0.6 - 0.2 * (j % 2)] : [X + Math.cos(a) * q * w * 0.95, c[1] - 0.08 * r + Math.sin(a) * q * r * 0.55, 0.15 + 0.55 * Q()]; L.cell(C.fat, V.add(p, [0.02 * Math.sin(x.t * 1.5 + j), 0.02 * Math.cos(x.t * 1.2 + j), 0]), 0.108 * (0.8 + 0.2 * r), { col: ACH, nuc: 0, gl: 0.55, seed: Q() }); if (i === 2 && j === 14) L.mark("ves", p); if (dock && stuck > 0.6 && j % 2 && s.den < 0.5) L.cell(C.disc, [p[0], p[1] - 0.17, 0.75], 0.10 * stuck, { d: [0, 1, 0], col: [0.80, 0.16, 0.16], nuc: 0 }); });
      if (i === 1) { L.mark("term", [X + 0.2, c[1] + r * 0.4, 0.95]); L.mark("cl", [X + 0.5, c[1] - r * 0.74 - 0.12, 0.8]); L.mark("new", [X, c[1], 0.95]); }
      /* packets cross the cleft */
      const y0 = c[1] - r * 0.76, y1 = TOP + 0.52, amt = s.rel * (fresh ? neu : old), n = 70; make(i + 60, n, (Q, j) => { const g = grow(amt / 1.3, j, n), u = (Q() + x.t * (0.35 + 0.2 * Q())) % 1; if (g > 0.03) L.cell(C.round, [X + (Q() - 0.5) * 2.1 * r * (0.7 + 0.4 * u), lerp(y0 + 0.05, y1, u), 0.3 + 0.75 * Q()], 0.058 * g, { col: ACH, nuc: 0, gl: 1.9 }); });
      if (old > 0.3 || fresh) { const k = fresh ? 0.8 : old; for (const [dx, asp] of [[0, 2.7]]) L.cell(C.spindle, [X + dx, c[1] + r * 0.80, 0.15], 0.27 * k, { d: [1, 0.03, 0], asp: asp * r, col: SCH, nuc: 0.66, nc: P.nucD, seed: i * 0.3 }); if (i === 0) L.mark("sch", [X - 0.3, c[1] + r * 0.82, 0.4]); }
    }); if (!L.m.term) { L.mark("term", [0.2, 0.6, 0.6]); L.mark("cl", [0.2, TOP + 0.6, 0.8]); L.mark("ves", [2.6, 0.7, 0.6]); L.mark("new", [0.2, 0.6, 0.6]); }
    /* neighbour nerve, whose sprout finds the empty end-plate */
    axis(NB, N.axon, 1, 4); for (let j = 0; j < 2; j++) duct(L, [0, 0.09, 0.17, 0.25].map((k) => at(NB, 0.02 + j * 0.29 + k)), 0.34, { k: T.myelin, col: N.myelin, n: 3, seed: j + 5 }); for (const d of [-0.5, 0, 0.5]) L.cell(C.fat, [5.7 + d, 0.05, -1.7], 0.32, { asp: 1.2, col: TER, nuc: 0 });
    if (s.re > 0.01 && s.den > 0.5) { const g = clamp(s.re * 1.9); duct(L, SPR, 0.14, { k: T.axon, col: N.fresh, to: g, n: 12, cap: 1 }); if (g < 0.97) growthCone(L, at(SPR, g), 0.42, dir(SPR, g)); L.mark("spr", at(SPR, 0.45)); if (s.re > 0.8) duct(L, [0.1, 0.25, 0.4, 0.55].map((u) => at(SPR, u)), 0.24, { k: T.myelin, col: [0.66, 0.72, 0.70], n: 4, seed: 8 }); } else L.mark("spr", s.re > 0 ? [0.2, 1.7, 0.6] : at(SPR, 0.45));
    if (s.re > 0.01 && s.den <= 0.5) for (const [e, y] of [[-1, 1.8], [1, 1.9]]) { const p = [[0.1, 2.2, 0.5], [e * 1.6, 2.75, 0.7], [e * 3.6, 2.2, 0.7], [e * 4.6, 0.5, 0.6]]; duct(L, p, 0.11, { k: T.axon, col: N.fresh, to: clamp(s.re * 1.3), n: 9, cap: 1 }); L.cell(C.fat, p[3], 0.42 * clamp(s.re * 3 - 2), { asp: 1.2, col: N.fresh, nuc: 0 }); if (e > 0) L.mark("spr", at(p, 0.5)); }
    /* nerve impulse in, muscle impulse out */
    const run = (p, u, r) => { for (let j = 0; j < 3; j++) if (u - j * 0.025 > 0 && u < 1) L.cell(C.round, at(p, u - j * 0.025), r * (1 - 0.2 * j), { col: N.spark, nuc: 0, gl: 2.3 }); }; const cy1 = x.still ? 0.62 : (x.t * 0.55) % 1.5; if (old > 0.6) run(AXN, cy1, 0.30); if (neu > 0.9) run(SPR, cy1, 0.24); run(NB, x.still ? 0.4 : (x.t * 0.5 + 0.6) % 1.6, 0.27);
    const w0 = x.still ? 0.42 : clamp(((x.t * 0.55 + 0.75) % 1.5) / 1.3); if (work > 0.08 && w0 < 1 && (old > 0.6 || neu > 0.9)) for (const e of [-1, 1]) for (let j = 0; j < 15; j++) { const X = 0.15 + e * (4.3 + w0 * 5.5 * (0.35 + 0.65 * work)), a = 0.05 + j * 0.10; L.cell(C.round, [X - e * 0.05 * Math.abs(j - 7), cy + Math.sin(a) * (R + 0.02), Math.cos(a) * (R + 0.02)], 0.17 * Math.min(1, work * 1.3) * (1 - 0.5 * w0), { col: [1, 0.62, 0.20], nuc: 0, gl: 2 }); }
    return L;
  },
  labels: {
    healthy: [["Motor nerve terminal", "term", "tr", 0, 0.48], ["Folded end-plate", "fold", "bl", 0, 0.48], ["Muscle fibre", "fib2", "br", 0, 0.48], ["Acetylcholine", "ves", "tr", 0.54], ["Receptors", "rec", "br", 0.54]],
    "antibody-block": [["Antibodies arrive", "free", "tr", 0.08], ["Receptors blocked", "ab", "bl", 0.4]],
    "reduced-transmission": (v) => (A(v) ? [["Too few receptors respond", "rec", "br", 0.12], ["Weak contraction", "fib", "bl", 0.45]] : [["Little acetylcholine released", "cl", "tr", 0.12], ["Weak contraction", "fib", "bl", 0.45]]),
    denervation: [["Nerve breaks down", "ax", "tr", 0.1], ["End-plate without a nerve", "bare", "br", 0.45]],
    "fibre-atrophy": [["Fibre thins", "thin", "bl", 0.12], ["No signal reaches it", "bare", "tr", 0.45]],
    reinnervation: [["New sprout", "spr", "tr", 0.08], ["Junction works again", "new", "bl", 0.6]],
    treatment: [["Acetylcholine stays longer", "cl", "tr", 0.12], ["Receptors free to respond", "rec", "br", 0.45]]
  }
};
export default { "neuromuscular-junction": scene };
