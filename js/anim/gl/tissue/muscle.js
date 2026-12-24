/** Muscle: sarcomeres (≈1 µm) for load and overstretch, fibres (≈50 µm) for bleeding and repair; and the compartment in cross-section. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, fibroblast, vessel, clot } from "./kit.js";

const SARC = new Set(["healthy", "contracting", "eccentric-overstretch", "sarcomere-disruption"]);
const MYO = [[2.75, 0.3], [0, 0.5], [-2.75, 0.3], [1.4, -2.2], [-1.4, -2.2], [4.3, -2.2], [-4.2, -2.2]].map(([y, z], i) => ({ y, z, i, front: z > 0 }));
const POP = [{ 0: [1], 1: [-1], 2: [1] }, { 0: [1, -2], 1: [-1, 2], 2: [1, -2], 3: [0], 4: [1] }];
const TH = make(3, 13, (R, i) => (i === 0 ? [0, 0] : [Math.cos(i * 1.0472 + (i > 6 ? 0.52 : 0)) * (i > 6 ? 0.92 : 0.5), Math.sin(i * 1.0472 + (i > 6 ? 0.52 : 0)) * (i > 6 ? 0.92 : 0.5)])), TN = make(4, 18, (R, i) => { const r = i < 6 ? 0.28 : 0.74, a = i < 6 ? i * 1.047 + 0.5 : i * 0.5236 + 0.26; return [Math.cos(a) * r, Math.sin(a) * r]; });
function sarcomeres(s, x, L) {
  const n = 9; MYO.forEach((m) => {
    const len = (i) => { const d = i - 4; let l = lerp(3.0, 2.35, s.con); const p1 = POP[0][m.i]?.includes(d), p2 = POP[1][m.i]?.includes(d); const p = p1 ? s.pop : p2 ? clamp(s.pop * 1.6 - 0.7) : 0; return [l * (1 + 0.10 * s.str) + 2.1 * p, p]; };
    let tot = 0; const ls = Array.from({ length: n }, (_, i) => len(i)); ls.slice(0, 4).forEach((q) => (tot += q[0])); let X = -tot - ls[4][0] / 2; const R = rnd(50 + m.i), rad = 1.12;
    const zd = (xz, w) => { L.cell(C.disc, [xz, m.y, m.z], rad * 1.08, { d: [1, 0.16 * w * (R() - 0.5), 0.2 * w], col: [0.72, 0.52, 0.16], nuc: 0, seed: m.i }); };
    ls.forEach(([l, p], i) => { const x0 = X, x1 = X + l, mid = (x0 + x1) / 2, dis = s.dis * (p > 0.3 ? 1 : 0.12); X = x1; if (x1 < -10 || x0 > 10) return; zd(x0, s.dis); if (i === n - 1) zd(x1, s.dis);
      const q = R() * 6.28; TH.forEach(([a, b], j) => { const c = [mid + (R() - 0.5) * 0.9 * dis, m.y + a * rad * 0.9 + (R() - 0.5) * 0.9 * dis, m.z + b * rad * 0.9], d = [0.88, (R() - 0.5) * 0.9 * dis, 0]; L.tube(V.sub(c, d), V.add(c, d), 0.105, { k: T.filament, col: [0.62, 0.11, 0.16], seed: j }); if (m.front && b > -0.3) for (let h = 0; h < 6; h++) for (const e of [-1, 1]) { const an = h * 1.05 + j, u = 0.2 + h * 0.125; L.cell(C.round, V.add(c, [e * u + 0.05 * Math.sin(x.t * 3 + h) * s.con, Math.cos(an) * 0.15 + e * d[1] * u, Math.abs(Math.sin(an)) * 0.15]), 0.062, { col: [0.86, 0.26, 0.24], nuc: 0 }); } });
      TN.forEach(([a, b], j) => { for (const e of [0, 1]) { const zx = e ? x1 : x0, dir = e ? -1 : 1, ln = 1.18, of = (R() - 0.5) * 1.1 * dis, o2 = (R() - 0.5) * 0.7 * dis; L.tube([zx, m.y + a * rad, m.z + b * rad], [zx + dir * ln, m.y + a * rad + of, m.z + b * rad + o2], 0.048, { k: T.filament, col: [0.20, 0.52, 0.62], seed: j, wob: 0.6 * dis, capA: 0 }); } });
      if (m.i === 1 && i === 4) { L.mark("z", [x0, m.y - 0.9, m.z + 0.7]); L.mark("a", [mid, m.y - 0.6, m.z + 0.9]); L.mark("i", [x1 + 0.0 + 0.22, m.y + 0.55, m.z + 0.8]); L.mark("z0", [x0, m.y + 1.1, m.z + 0.5]); L.mark("z1", [x1, m.y + 1.1, m.z + 0.5]); }
      if (m.i === 1 && i === 5) L.mark("overlap", [x0 + 0.95, m.y, m.z + 1.1]); if (m.i === 0 && i === 5) L.mark("pop", [x0 + 0.95 + 0.4 * p, m.y, m.z + 0.8]); if (m.i === 1 && i === 3) L.mark("stream", [x0, m.y - 0.5, m.z + 0.9]); }); });
  make(12, 9, (R, i) => L.cell(C.fat, [-9 + i * 2.2 + R(), (i % 2 ? 1.38 : -1.38) + (R() - 0.5) * 0.2, 0.75], 0.27, { asp: 2.6, col: [0.60, 0.26, 0.10], nuc: 0, seed: R() })); // mitochondria
  for (const [y, i] of [[4.35, 0], [-4.35, 1]]) { const g = (0.9 * s.memb) * (i ? 0.8 : 1), c = i ? 2 : -1.4; for (const [a, b] of g > 0.02 ? [[-12, c - g], [c + g, 12]] : [[-12, 12]]) L.tube([a, y, 0.5], [b, y, 0.5], 0.30, { k: T.membrane, col: [0.66, 0.42, 0.36], seed: i, amp: 0.05, waves: 6 }); if (i === 0) L.mark("memb", [c + g, y - 0.1, 0.8]); }
  if (s.ca > 0.02) make(13, 90, (R, i) => { const g = grow(s.ca, i, 90, 0.5); if (g < 0.02) return; const src = i % 3 ? [-1.4, 4.4, 1.2] : [2, -4.4, 1.2], to = [(R() - 0.5) * 15, (R() - 0.5) * 7, 1.6 + R() * 0.5], p = L3(src, to, sm(g)); L.cell(C.round, V.add(p, [0.1 * Math.sin(x.t + i), 0.1 * Math.cos(x.t * 1.2 + i), 0]), 0.10, { col: [0.95, 0.62, 0.12], nuc: 0, gl: 0.9 }); if (i === 4) L.mark("ca", p); });
}
const FR = [[3.55, 0], [1.9, 0.3], [0.2, 0.45], [-1.5, 0.3], [-3.2, 0.1], [2.75, -1.6], [1.0, -1.5], [-0.7, -1.5], [-2.4, -1.5], [-4.3, -1.4], [4.6, -1.5]].map(([y, z], i) => ({ y, z, i, r: 0.80 + (i * 7 % 5) * 0.02, torn: z > -1 ? 1 : 0.75, u: (i * 37 % 11) / 11 }));
function fibres(s, x, L) {
  FR.forEach((f) => {
    const cx = (f.u - 0.5) * 0.9, h = s.tear * f.torn * (1.45 + 0.8 * f.u) * (1 - 0.0 * s.reg), dusk = L3(P.muscle, [0.40, 0.10, 0.12], 0), A = [cx - h, f.y, f.z], B = [cx + h, f.y, f.z];
    const o = { k: T.muscle, col: dusk, x: 3.4, seed: f.i }; const nec = s.debris * f.torn;
    if (h < 0.05) L.tube([-13, f.y, f.z], [13, f.y, f.z], f.r, o); else for (const d of [-1, 1]) { const e = d < 0 ? A : B; L.tube([d * 13, f.y, f.z], e, f.r, { ...o, r1: f.r * lerp(0.86, 0.72, s.reg), capA: 0 }); const R = rnd(f.i * 9 + d + 3); if (nec > 0.02) for (let i = 0; i < 13; i++) { const a = R() * 6.28, r = f.r * 0.75 * Math.sqrt(R()), q = V.add(e, [d * 0.2, Math.cos(a) * r, Math.sin(a) * r]); L.tube(q, V.add(q, [-d * (0.35 + R() * 0.7) * nec, (R() - 0.5) * 0.4, (R() - 0.5) * 0.3]), 0.10 * nec, { r1: 0.05, k: T.muscle, col: [0.50, 0.11, 0.09], x: 3.4, seed: R() }); } if (f.i === 2 && d < 0) L.mark("torn", [e[0] + 0.05, e[1] - 0.2, e[2] + 0.6]); if (f.i === 2 && d > 0) L.mark("end", [e[0] + 0.1, e[1] + 0.2, e[2] + 0.7]); }
    if (f.z > -1) { L.tube([-13, f.y, f.z], [13, f.y, f.z], f.r * 1.10, { k: T.membrane, col: [0.72, 0.52, 0.34], op: 0.16 + 0.10 * s.ghost, seed: f.i, capA: 0, capB: 0 }); if (f.i === 1) L.mark("ghost", [cx + 0.2, f.y + f.r * 0.8, f.z + 0.6]);
      make(60 + f.i, 7, (R, i) => { const q = -7.6 + i * 2.4 + R() * 1.2; if (Math.abs(q - cx) < h + 0.4) return; const a = 0.4 + R() * 1.9; L.cell(C.fat, [q, f.y + Math.cos(a) * f.r * 0.93, f.z + Math.sin(a) * f.r * 0.93], 0.13, { d: [1, 0, 0], asp: 2.5, col: [0.20, 0.08, 0.32], nuc: 0, seed: R() }); }); }
    // satellite cells: quiescent on the fibre, then dividing and moving into the gap along the lamina
    if (f.z > -1) make(80 + f.i, 9, (R, i) => { const act = grow(s.sat, i, 9, 0.6), side = i % 2 ? 1 : -1, base = cx + side * (h + 1.0 + (i >> 1) * 0.9); if (i > 1 && act < 0.02) return; const tgt = cx + side * h * (0.15 + 0.8 * R()), q = lerp(base, tgt, sm(act) * (i > 0 ? 1 : 0.3)), r = lerp(0.15, 0.27, act) * (1 - 0.8 * s.reg); if (r < 0.06) return; const p = [q, f.y + lerp(0.86, (R() - 0.5) * 0.9, act) * f.r, f.z + lerp(0.5, 0.75, act) * f.r]; L.cell(act > 0.5 ? C.spindle : C.spindle, p, r, { d: [1, 0.2 * (R() - 0.5), 0], asp: lerp(2.4, 2.9, act), col: P.msc, nuc: 0.66, nc: P.nucD, seed: R(), op: 1 }); if (f.i === 2 && i === 1) L.mark("sat", p); if (f.i === 2 && i === 4) L.mark("mig", p); if (f.i === 4 && i === 0) L.mark("quiet", p); });
    if (s.reg > 0.02 && h > 0.05) { const n = 4; for (let j = 0; j < n; j++) { const a = j / n * 6.28 + 0.5, oy = Math.cos(a) * f.r * 0.44 * (1 - 0.5 * s.fuse), oz = Math.sin(a) * f.r * 0.44 * (1 - 0.5 * s.fuse), g = sm(clamp(s.reg * 1.5 - j * 0.12)); const mid = s.scar > 0.02 ? 0.52 * s.scar : 0; for (const d of [-1, 1]) L.tube([cx + d * (h + 0.35), f.y + oy, f.z + oz], [cx + d * lerp(h, mid, g), f.y + oy, f.z + oz], f.r * lerp(0.34, 0.60, s.fuse), { k: T.muscle, col: [0.70, 0.24, 0.20], x: 3.4 * s.fuse + 0.001, seed: j + f.i, capA: 0 }); for (let i = 0; i < 5; i++) { const q = cx + (i - 2) * h * 0.42; if (Math.abs(q - cx) < mid || grow(s.reg, Math.abs(i - 2) < 1 ? 4 : i, 5) < 0.4) continue; L.cell(C.round, [q, f.y + oy, f.z + oz + f.r * lerp(0.34, 0.60, s.fuse) * 0.92], 0.13, { d: [1, 0, 0], col: [0.22, 0.08, 0.34], nuc: 0 }); if (f.i === 2 && j === 0 && i === 3) L.mark("nuc", [q, f.y + oy, f.z + oz + 0.5]); } } if (f.i === 2) L.mark("tube", [cx - h * 0.7, f.y, f.z + f.r * 0.8]); }
  });
  for (const [y, z, i] of [[2.75, 0.95, 0], [-2.35, 0.95, 1]]) { const h = 0.7 * s.vt; if (h < 0.03) vessel(L, [-13, y, z], [13, y, z], 0.19, { t: x.t, seed: 5 + i, bend: [0, 0.1, 0.1], rc: 0.14 }); else { vessel(L, [-13, y, z], [-h, y - 0.1, z], 0.19, { t: x.t, seed: 5 + i, flow: 0.5, rc: 0.14 }); vessel(L, [h, y - 0.1, z], [13, y, z], 0.19, { t: x.t, seed: 6 + i, flow: 0.4, rc: 0.14 }); } if (i === 0) L.mark("cap", [0.4, y, z + 0.1]); }
  if (s.blood > 0.01) { const p = clot(L, 91, [0, 0.1, 0.5], [2.6, 4.2, 1.6], { rbcs: s.blood, fibrin: s.clot, plate: s.clot, n: 250, src: [0, 2.7, 1.2], r: 0.19 }); L.mark("blood", p[21].q); }
  make(92, 18, (R, i) => { const g = grow(s.neut, i, 18), p = [(R() - 0.5) * 4.6, (R() - 0.5) * 7, 1.35 + R() * 0.4]; if (g > 0.02) { neutrophil(L, p, 0.28 * g, { seed: R() }); if (i === 5) L.mark("neut", p); } });
  make(93, 11, (R, i) => { const g = grow(s.mac, i, 11), p = [(i % 2 ? 1 : -1) * (0.7 + R() * 1.4), (i / 10 - 0.5) * 7.4, 1.35 + R() * 0.3]; if (g > 0.02) { macrophage(L, V.add(p, [0.1 * Math.sin(x.t * 0.4 + i), 0, 0]), 0.55 * g, { seed: R() }); if (i === 6) L.mark("mac", p); } });
  if (s.spr > 0.02) for (let i = 0; i < 3; i++) { const x0 = [-1.6, 0.4, 1.8][i]; vessel(L, [x0, 2.75, 1.0], [x0 + 0.3, 2.75 - 4.8 * s.spr, 1.45], 0.13, { t: x.t, seed: 15 + i, bend: [0.5 * (i - 1), 0, 0], rc: 0.1 }); if (i === 1) L.mark("sprout", [x0 + 0.2, 1.2, 1.3]); }
  make(94, 120, (R, i) => { const g = grow(s.scar, i, 120), p = [(R() - 0.5) * 1.5, (R() - 0.5) * 9.4, 1.2 - R() * 2.6], a = (R() - 0.5) * 2.4 + 1.57, l = 0.5 + R() * 0.5; if (g > 0.02) L.tube(V.sub(p, [Math.cos(a) * l * g, Math.sin(a) * l * g, 0]), V.add(p, [Math.cos(a) * l * g, Math.sin(a) * l * g, 0.1]), 0.085, { k: T.collagen, col: P.scar, wob: 0.4, seed: R() * 9 }); if (i === 7) L.mark("scar", [0.1, -0.9, 1.2]); });
  make(95, 6, (R, i) => { const g = grow(s.scar, i, 6), p = [(R() - 0.5) * 1.1, (R() - 0.5) * 7, 1.4]; if (g > 0.02) fibroblast(L, p, 0.2 * g, [0.3, 1, 0], { seed: R() }); });
}
const TORN = { con: 0, str: 1, pop: 1, dis: 1, memb: 1, ca: 1, tear: 1, vt: 1 };
const muscle = {
  scene: (st) => (SARC.has(st) ? "sarcomere" : "fibre"),
  rest: { con: 0.12, str: 0, pop: 0, dis: 0, memb: 0, ca: 0, tear: 0, vt: 0, debris: 0, blood: 0, clot: 0, neut: 0, mac: 0, ghost: 0, sat: 0, reg: 0, fuse: 0, spr: 0, scar: 0 },
  ends: { healthy: {}, contracting: { con: 1 }, "eccentric-overstretch": { con: 0, str: 1, pop: 1 }, "sarcomere-disruption": { con: 0, str: 1, pop: 1, dis: 1, memb: 1, ca: 1 }, haematoma: { ...TORN, debris: 1, blood: 1, clot: 0.9 }, inflammation: { ...TORN, debris: 0.25, blood: 0.28, clot: 0.25, neut: 0.8, mac: 1, ghost: 1 }, "satellite-activation": { ...TORN, debris: 0, blood: 0.02, mac: 0.3, ghost: 1, sat: 1 }, regeneration: { ...TORN, vt: 0, sat: 1, reg: 1, fuse: 0.55, spr: 1, ghost: 1, mac: 0.1 }, scar: { ...TORN, vt: 0, sat: 1, reg: 1, fuse: 1, spr: 0.25, scar: 1, ghost: 0.4 } },
  cam: (s, x) => (SARC.has(x.stage) ? { yaw: 0.34, pitch: 0.16, zoom: 1.0 } : { yaw: 0.28, pitch: 0.17 }),
  env: (s, x) => (SARC.has(x.stage) ? { fog: [0.020, 0.018, 0.034], tint: [0.4, 0.15, 0.3, 0.25], fogA: 6.5 } : { fog: [0.034, 0.012, 0.014], tint: [0.6, 0.1, 0.1, 0.25], fogA: 6.5 }),
  build(s, x, L) { if (SARC.has(x.stage)) sarcomeres(s, x, L); else fibres(s, x, L); return L; },
  labels: {
    healthy: [["Z-line", "z", "bl", 0], ["A band: myosin (thick)", "a", "bm", 0], ["I band: actin (thin)", "i", "br", 0]],
    contracting: [["Myosin heads pull actin toward the M-line", "a", "tm", 0.05], ["Overlap increases", "overlap", "bl", 0.3], ["I band and H zone narrow;\nA band length unchanged", "i", "br", 0.45]],
    "eccentric-overstretch": [["Active lengthening (eccentric load)", null, "tm", 0.03, 1.2, { color: "fx-force" }], ["Neighbours still overlap", "overlap", "bl", 0.6], ["Weakest sarcomeres 'pop':\nno actin–myosin overlap", "pop", "br", 0.3]],
    "sarcomere-disruption": [["Sarcolemma tears", "memb", "tl", 0.1], ["Z-line streaming and\nfilament disarray", "stream", "br", 0.3], ["Ca²⁺ floods in → proteolysis", "ca", "tr", 0.5, 1.2, { color: "fx-force" }]],
    haematoma: [["Torn myofibres", "torn", "bl", 0.08], ["Torn capillaries → haematoma\nfills the gap", "blood", "br", 0.3]],
    inflammation: [["Neutrophils, then macrophages", "neut", "bl", 0.1], ["Necrotic fibre ends are\nphagocytosed", "mac", "br", 0.35], ["Basal lamina 'ghost' persists", "ghost", "tr", 0.6]],
    "satellite-activation": [["Quiescent satellite cell", "quiet", "tr", 0.05, 0.5], ["Satellite cells activate and divide", "sat", "bl", 0.2], ["Myoblasts migrate along\nthe basal lamina scaffold", "mig", "br", 0.5]],
    regeneration: [["Myoblasts fuse into myotubes", "tube", "bl", 0.12], ["Central nuclei mark\nregenerating fibres", "nuc", "br", 0.4], ["New capillaries", "sprout", "tr", 0.6]],
    scar: [["Collagen scar at the injury site:\na weak link for re-injury", "scar", "br", 0.15], ["Regenerated fibres anchor to the scar", "tube", "bl", 0.45]]
  },
  hud(g, s, x, h) {
    if (!SARC.has(x.stage)) return; const q = clamp(x.p / 0.1);
    if (x.stage === "healthy" && h.L.m.z0) { const a = h.P("z0"), b = h.P("z1"), y = 118; h.arrow(g, (a[0] + b[0]) / 2, y, a[0], y, { width: 2.5, head: 8, opacity: 1 }); h.arrow(g, (a[0] + b[0]) / 2, y, b[0], y, { width: 2.5, head: 8 }); h.tag(g, (a[0] + b[0]) / 2, 100, "Sarcomere (Z-line to Z-line)", { anchor: "middle", size: 14 }); }
    if (x.stage === "contracting") { const d = 30 * s.con; h.arrow(g, 60, 225, 70 + d, 225, { opacity: q }); h.arrow(g, 740, 225, 730 - d, 225, { opacity: q }); }
    if (x.stage === "eccentric-overstretch") { const d = 20 + 28 * s.pop; h.arrow(g, 250, 77, 250 - d, 77, { opacity: q }); h.arrow(g, 550, 77, 550 + d, 77, { opacity: q }); }
  }
};

/* ------------------------------------------------------------- compartment */
const CXY = [-2.55, 0], EX = 4.3, EY = 3.45, HEX = (() => { const o = [], R = rnd(5); for (let j = -4; j <= 4; j++) for (let i = -5; i <= 5; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * 1.12, y = j * 0.98; if ((x / 3.75) ** 2 + (y / 2.9) ** 2 > 1) continue; o.push({ x: x + (R() - 0.5) * 0.12, y: y + (R() - 0.5) * 0.12, s: R(), z: R() }); } return o; })();
const SKIP = [[2.55, 1.2], [-2.7, 1.0], [0.2, -2.3]];
const compartment = {
  rest: { sw: 0, fl: 0, ven: 0, isc: 0, nec: 0, open: 0, perf: 1 },
  ends: { healthy: {}, swelling: { sw: 0.65, fl: 0.7, perf: 0.85 }, "pressure-rise": { sw: 1, fl: 1, perf: 0.55 }, "venous-occlusion": { sw: 1, fl: 1, ven: 1, perf: 0.32 }, ischaemia: { sw: 1, fl: 1, ven: 1, isc: 1, perf: 0.08 }, necrosis: { sw: 1, fl: 0.9, ven: 1, isc: 1, nec: 1, perf: 0.03 }, decompression: { sw: 0.75, fl: 0.4, ven: 0.05, isc: 0.12, nec: 1, open: 1, perf: 0.95 } },
  cam: { yaw: 0.17, pitch: 0.13, zoom: 0.98 }, env: { fog: [0.034, 0.018, 0.014], tint: [0.6, 0.4, 0.15, 0.25], fogA: 7 },
  build(s, x, L) {
    const [cx, cy] = CXY, z1 = 0.7, z0 = -5.5; const bulge = (px, py) => s.open * 0.95 * Math.max(0, py / EY + 0.15) * Math.exp(-((px / 2.4) ** 2));
    HEX.forEach((f, i) => { if (SKIP.some(([a, b]) => Math.hypot(f.x - a, f.y - b) < 0.72)) return; const nk = s.nec * (f.s > 0.45 ? 1 : 0), pale = lerp(0, 1, s.isc), base = L3(L3(P.muscle, [0.36, 0.13, 0.20], pale), [0.36, 0.30, 0.25], nk * 0.85), r = 0.47 * (1 + 0.20 * s.sw) * (0.95 + 0.1 * f.s), y = cy + f.y + bulge(f.x, f.y), zz = z1 - f.z * 0.25; L.tube([cx + f.x, y, z0], [cx + f.x, y, zz], r, { k: T.muscle, col: base, x: 0.001, seed: i, capA: 0, capB: 0 }); 
      const R = rnd(200 + i); L.cell(C.disc, [cx + f.x, y, zz], r * 0.985, { d: [0, 0, 1], col: shade(base, 1.5), nuc: 0, seed: f.s });
      const a = R() * 6.28; L.cell(C.fat, [cx + f.x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, zz + 0.02], 0.10, { d: [-Math.sin(a), Math.cos(a), 0], asp: 2, col: [0.18, 0.07, 0.30], nuc: 0, op: nk > 0.6 ? 0.01 : 1 });
      if (i === 20) L.mark("fib", [cx + f.x, y, zz]); if (nk > 0.3 && f.x > 0.6 && f.y < 0) L.mark("nec", [cx + f.x, y, zz]);
      if (i % 2 === 0) { const px = cx + f.x + 0.56, py = y + 0.33, cr = lerp(0.125, 0.06, 1 - s.perf); L.tube([px, py, z0], [px, py, z1 + 0.05], cr, { k: T.vessel, col: L3(P.vessel, P.vein, Math.max(s.ven * 0.8, s.isc)), seed: i, x: s.perf }); if (i === 30) L.mark("cap", [px, py, z1 + 0.1]); } });
    const tubeZ = (px, py, r, col, k) => L.tube([cx + px, cy + py + bulge(px, py), z0], [cx + px, cy + py + bulge(px, py), z1 + 0.15], r, { k, col, seed: px });
    const [a, v, n] = SKIP; tubeZ(a[0], a[1], 0.42, [0.62, 0.10, 0.08], T.vessel); L.cell(C.round, [cx + a[0], cy + a[1] + bulge(a[0], a[1]), z1 + 0.45], 0.27, { col: [0.28, 0.02, 0.02], nuc: 0 }); L.mark("art", [cx + a[0] + 0.2, cy + a[1], z1 + 0.6]);
    const vr = lerp(0.46, 0.15, s.ven); tubeZ(v[0], v[1], vr, P.vein, T.vessel); if (s.ven > 0.1) for (const e of [-1, 1]) tubeZ(v[0] + e * 0.2 * s.ven, v[1], vr * 0.85, P.vein, T.vessel); L.mark("vein", [cx + v[0], cy + v[1], z1 + 0.5]);
    for (let i = 0; i < 7; i++) { const q = i ? [Math.cos(i * 1.047) * 0.25, Math.sin(i * 1.047) * 0.25] : [0, 0]; tubeZ(n[0] + q[0], n[1] + q[1], 0.145, L3(P.nerve, [0.44, 0.36, 0.34], s.isc * 0.8), T.axon); } L.mark("nerve", [cx + n[0] + 0.2, cy + n[1], z1 + 0.3]);
    // inelastic fascia: rings of collagen, slit open by the fasciotomy
    const N = 44; for (let q = 0; q < 6; q++) for (let i = 0; i < N; i++) { const t0 = i / N * 6.283, t1 = (i + 1.25) / N * 6.283, mid = (t0 + t1) / 2, op = s.open * 0.62, off = Math.abs(((mid - 1.5708 + 9.4248) % 6.283) - 3.1416); if (off < op) continue; const flare = s.open * 0.9 * Math.exp(-(((off - op) / 0.35) ** 2)), e = (t) => [cx + Math.cos(t) * (EX + 0.06 * (q % 2) + flare * 0.6), cy + Math.sin(t) * (EY + 0.06 * (q % 2) + flare * 0.5), z1 - q * 0.42]; L.tube(e(t0), e(t1), 0.25, { k: T.collagen, col: P.col1b, seed: q, capA: 0, capB: 0 }); }
    L.mark("fascia", [cx + EX, cy - 0.6, z1]); L.mark("fascia2", [cx + EX * 0.86, cy - EY * 0.5, z1]); L.mark("cut", [cx + 2.2, cy + EY * 1.02, z1]);
    make(210, 60, (R, i) => { const a = R() * 6.28, q = Math.sqrt(R()), g = grow(s.fl, i, 60); if (g > 0.02) L.cell(C.fat, [cx + Math.cos(a) * q * 3.8, cy + Math.sin(a) * q * 3.0, z1 + 0.3], (0.10 + R() * 0.2) * g, { col: P.fluid, op: 0.4, nuc: 0 }); });
    make(211, 40, (R) => { const a = R() * 6.28, d = 1.16 + R() * 0.5; if (s.open > 0.3 && Math.abs(a - 1.57) < 0.8) return; L.cell(C.fat, [cx + Math.cos(a) * EX * d, cy + Math.sin(a) * EY * d, 0.2 - R() * 2.5], 0.42 + R() * 0.3, { col: P.fat, nuc: 0.3, nc: [0.3, 0.12, 0.05], seed: R() }); });
    return L;
  },
  labels: (() => { const a = [560, 306, "start"], b = [560, 340, "start"], c = [560, 374, "start"]; return {
    healthy: [["Deep fascia (inelastic)", "fascia", a, 0, 0.48], ["Muscle fibres", "fib", b, 0, 0.48], ["Capillaries", "cap", c, 0, 0.48], ["Artery", "art", a, 0.54], ["Vein (thin-walled)", "vein", b, 0.54], ["Nerve", "nerve", c, 0.54]],
    swelling: [["Fibres swell; fluid\nleaks into the tissue", "fib", a, 0.15]], "pressure-rise": [["Fascia cannot stretch,\nso pressure climbs", "fascia2", a, 0.15]],
    "venous-occlusion": [["Thin-walled veins\ncollapse first", "vein", a, 0.15], ["Capillaries congest", "cap", [560, 362, "start"], 0.5]], ischaemia: [["Capillary flow fails:\nfibres ischaemic", "fib", a, 0.15], ["Nerve ischaemia\n(paraesthesia)", "nerve", [560, 362, "start"], 0.5]],
    necrosis: [["Muscle necrosis\n(irreversible)", "nec", a, 0.2]], decompression: [["Fasciotomy releases\nthe fascia", "cut", a, 0.1], ["Perfusion returns;\nnecrotic fibres don't", "nec", [560, 362, "start"], 0.5]] }; })()
};
export default { muscle, compartment };
