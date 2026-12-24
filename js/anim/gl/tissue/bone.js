/** Bone (fracture, stress injury), articular cartilage and the growth plate: ray-marched solids with cells placed on the cut face. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, fibroblast, vessel, clot } from "./kit.js";
const ZF = 0.6, YT = 2.35, YB = -1.35, fr = (x) => x - Math.floor(x), h11 = (n) => fr(Math.sin(n) * 43758.5453);
const canal = (gx, gy) => [(gx + 0.5 + (h11(gx * 7 + gy * 13) - 0.5) * 0.62) * 1.75, (gy + 0.5 + (h11(gx * 3 + gy * 29) - 0.5) * 0.62) * 1.75];
const clast = (L, p, r, d, o = {}) => L.cell(C.osteoclast, p, r, { d, asp: 1.7, col: P.clast, nuc: 0.4, nc: [0.16, 0.03, 0.22], ...o });
const blast = (L, p, r, d, o = {}) => L.cell(C.cuboid, p, r, { d, asp: 1.05, col: P.blast, nuc: 0.5, nc: [0.05, 0.05, 0.22], ...o });
const msc = (L, p, r, o = {}) => L.cell(C.star, p, r, { d: [1, 0, 0], asp: 1.3, col: P.msc, nuc: 0.34, nc: P.nucD, x: 0.7, ...o });
function boneBlock(L, o) { L.block(1, { c: [0, -1.0, ZF - 1.7], h: [10.5, 5.2, 1.7], yt: YT, yb: YB, ...o }); }
function periosteum(L, s, x) { // fibrous sleeve with its own vessels; torn and lifted by the clot
  const g = s.pt * 1.1, lift = s.lift * 0.75; for (let i = 0; i < 16; i++) { const z = ZF - 0.1 - (i % 8) * 0.42, y = YT + 0.16 + (i > 7 ? 0.24 : 0); for (const d of g > 0.03 ? [-1, 1] : [0]) { if (!d) { L.tube([-13, y, z], [13, y, z], 0.15, { k: T.collagen, col: [0.62, 0.42, 0.36], amp: 0.03, waves: 9, seed: i }); continue; } const e = d * (g * (0.8 + 0.4 * h11(i + 3))); L.tube([d * 13, y, z], [e, y + lift + 0.18 * s.pt * h11(i), z], 0.15, { r1: 0.05, k: T.collagen, col: [0.62, 0.42, 0.36], bend: [0, -lift * 0.55, 0], seed: i, capA: 0 }); } }
  for (const d of [-1, 1]) if (g > 0.03) vessel(L, [d * 13, YT + 0.62, ZF], [d * (g + 0.25), YT + 0.62 + lift, ZF], 0.16, { t: x.t, seed: 5 + d, flow: 0.5, bend: [0, -lift * 0.5, 0], rc: 0.12 }); if (g <= 0.03) vessel(L, [-13, YT + 0.62, ZF], [13, YT + 0.62, ZF], 0.16, { t: x.t, seed: 5, rc: 0.12, bend: [0, 0.05, 0] });
  L.mark("peri", [-3.2, YT + 0.35, ZF + 0.1]); L.mark("tornP", [-(g + 0.35), YT + 0.5 + lift, ZF + 0.1]);
}
const marrow = (L, seed, n, skip) => make(seed, n, (R) => { const p = [(R() - 0.5) * 17, YB - 0.7 - R() * 3, ZF - 0.55 - R() * 0.9]; if (skip?.(p)) return; L.cell(R() < 0.6 ? C.fat : C.round, p, R() < 0.6 ? 0.36 : 0.20, { col: R() < 0.6 ? P.fat : [0.52, 0.12, 0.16], nuc: 0.4, nc: [0.25, 0.06, 0.12], seed: R() }); });
const FX = { crack: 1, w: 0.62, pt: 1 };
const fracture = {
  rest: { crack: 0, w: 0, pt: 0, lift: 0, blood: 0, clot: 0, neut: 0, mac: 0, msc: 0, cal: 0, oss: 0, por: 0, spr: 0, blast: 0, bmu: 0 },
  ends: { healthy: {}, fracture: { ...FX, blood: 0.10 }, haematoma: { ...FX, lift: 1, blood: 1, clot: 1 }, inflammation: { ...FX, lift: 1, blood: 0.32, clot: 0.6, neut: 1, mac: 1, msc: 0.8 }, "soft-callus": { ...FX, lift: 0.9, cal: 1, msc: 0.4, spr: 1, blast: 0.35 }, "hard-callus": { ...FX, w: 0.5, lift: 0.9, pt: 0.5, cal: 1, oss: 1, por: 1, spr: 0.8, blast: 1 }, remodelling: { ...FX, w: 0.16, lift: 0.1, pt: 0, cal: 0.22, oss: 1, por: 0.25, blast: 0.3, bmu: 1 } },
  cam: { yaw: 0.26, pitch: 0.20, zoom: 0.98 }, env: { fog: [0.030, 0.020, 0.020], tint: [0.5, 0.3, 0.15, 0.25], fogA: 7 },
  build(s, x, L) {
    const w = s.w * sm(s.crack), q = s.bmu, cx = lerp(-2.4, 1.8, q), cy = canal(0, 0)[1]; const cav = s.bmu > 0.02 ? [[cx, cy, ZF, 0.62], [cx - 0.75, cy, ZF, 0.58], [cx - 1.6, cy, ZF, 0.46], [cx - 2.5, cy, ZF, 0.33]] : [];
    boneBlock(L, { A: [0, w, 1, 0], B: [s.cal * 1.35, 2.6, s.oss, s.por], cav });
    L.mark("line", [0.1, -0.6, ZF]); const c = canal(2, -1); L.mark("osteon", [c[0], c[1], ZF]); L.mark("ocyte", [c[0] - 5.2 + 0.0, 0.9, ZF]); L.mark("marrow", [3.6, -2.6, ZF]); L.mark("dead", [-1.0, 0.35, ZF]);
    periosteum(L, s, x); marrow(L, 11, 46, (p) => Math.abs(p[0]) < 1.2 * s.w * 2 && s.w > 0.1);
    if (s.blood > 0.01 || s.clot > 0.01) { clot(L, 31, [0, 0.4, ZF - 0.35], [0.55 + 0.35 * s.w, 3.6, 0.8], { rbcs: s.blood, fibrin: s.clot, plate: s.clot, n: 150, src: [0, YT, ZF], r: 0.17 }); const p = clot(L, 33, [0, YT + 0.45, ZF - 0.3], [2.6, 0.75, 1.0], { rbcs: s.blood, fibrin: s.clot, plate: s.clot, n: 150, src: [0, YT + 0.3, ZF], r: 0.17 }); L.mark("clot", p[12].q); }
    const spots = (seed, n) => make(seed, n, (R, i) => (i % 2 ? [(R() - 0.5) * 3.4, YT + 0.35 + R() * 0.9, ZF + 0.35] : [(R() - 0.5) * 0.9, YB + R() * 3.6, ZF + 0.25]));
    spots(41, 18).forEach((p, i) => { const g = grow(s.neut, i, 18); if (g > 0.02) neutrophil(L, p, 0.25 * g, { seed: i * 0.13 }); }); spots(42, 10).forEach((p, i) => { const g = grow(s.mac, i, 10); if (g > 0.02) { macrophage(L, p, 0.46 * g, { seed: i * 0.17 }); if (i === 3) L.mark("mac", p); } });
    make(43, 14, (R, i) => { const g = grow(s.msc, i, 14); if (g < 0.02) return; const from = i % 2 ? [3 + R() * 3, YT + 0.6, ZF + 0.3] : [2 + R() * 3, YB - 1.3, ZF + 0.1], to = i % 2 ? [0.8 + R() * 1.6, YT + 0.5 + R() * 0.6, ZF + 0.4] : [0.4 + R() * 1.2, YB - 0.4 + R(), ZF + 0.3], p = L3(from, to, sm(g)); msc(L, p, 0.34 * Math.min(1, g * 2), { seed: R() }); if (i === 2) L.mark("msc", p); });
    if (s.cal > 0.05) { const top = (X) => YT + s.cal * 1.35 * Math.exp(-((X / 2.6) ** 2)); make(44, 34, (R, i) => { const X = (R() - 0.5) * 4.6, k = i % 3 === 0, p = k ? [(R() - 0.5) * 0.7, YB + R() * 3.4, ZF + 0.02] : [X, lerp(YT, top(X), 0.2 + R() * 0.6), ZF + 0.02]; const g = grow(s.cal, i, 34) * (1 - grow(s.oss, 33 - i, 34)); if (g > 0.05) L.cell(C.chondrocyte, p, 0.20 * g, { col: [0.58, 0.68, 0.74], nc: P.nuc, seed: R() }); });
      make(45, 26, (R, i) => { const X = (i / 25 - 0.5) * 7.4, g = grow(s.blast, i, 26) * clamp(s.cal * 3); if (g > 0.03) { const p = [X, top(X) + 0.10, ZF - 0.1 - R() * 0.5]; blast(L, p, 0.17 * g, [1, 0, 0], { seed: R() }); if (i === 6) L.mark("pnew", p); } }); L.mark("callus", [0.35, YT + 0.62 * s.cal, ZF + 0.05]); L.mark("woven", [-1.2, YT + 0.5 * s.cal, ZF + 0.05]); L.mark("shape", [0.6, YT + 0.2, ZF + 0.1]); }
    if (s.spr > 0.02) for (let i = 0; i < 4; i++) { const x0 = [-2.6, -1.2, 1.1, 2.4][i]; vessel(L, [x0, YT + 1.9, ZF + 0.35], [x0 * 0.45, YT + 1.9 - 2.4 * s.spr, ZF + 0.18], 0.12, { t: x.t, seed: 20 + i, bend: [0.3, 0, 0.05], rc: 0.09 }); }
    if (q > 0.02) { for (let i = 0; i < 4; i++) { const a = (i - 1.5) * 0.62; clast(L, [cx + 0.52 * Math.cos(a) / 0.62 * 0.9, cy + 0.56 * Math.sin(a), ZF - 0.15 + 0.1 * (i % 2)], 0.27, [Math.sin(a), Math.cos(a), 0], { seed: i * 0.2 }); } for (let i = 0; i < 12; i++) for (const d of [-1, 1]) { const u = i / 11; blast(L, [cx - 0.4 - u * 2.6, cy + d * lerp(0.46, 0.22, u), ZF - 0.12], 0.13, [1, 0, 0], { seed: i * 0.1 }); } vessel(L, [cx - 3.4, cy, ZF - 0.3], [cx - 0.1, cy, ZF - 0.2], 0.09, { t: x.t, seed: 9, rc: 0.07 }); L.mark("cone", [cx + 0.75, cy - 0.1, ZF + 0.1]); }
    return L;
  },
  labels: {
    healthy: [["Periosteum", "peri", "tl", 0], ["Osteon: Haversian canal and vessel", "osteon", "tr", 0], ["Osteocytes in their lacunae", "ocyte", "bl", 0], ["Marrow cavity and trabecular bone", "marrow", "br", 0]],
    fracture: [["Fracture line through cortex\nand marrow", "line", "br", 0.15], ["Periosteum and vessels tear", "tornP", "tl", 0.45]],
    haematoma: [["Fracture haematoma (clot) fills\nthe gap and lifts the periosteum", "clot", "tr", 0.12], ["Osteocytes die at the bone ends\n(empty lacunae)", "dead", "bl", 0.5]],
    inflammation: [["Neutrophils, then macrophages\nclear the clot and signal repair", "mac", "tr", 0.12], ["Mesenchymal stem cells recruited\nfrom periosteum and marrow", "msc", "br", 0.45]],
    "soft-callus": [["Cartilage and fibrous tissue\n(soft callus) bridge the gap", "callus", "tr", 0.15], ["Periosteal new bone", "pnew", "bl", 0.5]],
    "hard-callus": [["Woven bone replaces cartilage\n(endochondral ossification)", "callus", "tr", 0.12], ["Disorganised woven bone\nunites the fragments", "woven", "bl", 0.5]],
    remodelling: [["Callus resorbs; shape restored", "shape", "tr", 0.1], ["Cutting cone: osteoclasts resorb,\nosteoblasts lay lamellar bone", "cone", "br", 0.35]]
  }
};
const RM = [[-3.4, 0.9], [1.6, 0.1], [4.5, 1.1], [-0.9, -0.4], [2.9, 1.6]];
const stress = {
  rest: { load: 0, mic: 0, res: 0, form: 0.25, por: 0, oed: 0, moed: 0, line: 0, cal: 0, pain: 0 },
  ends: { healthy: {}, loading: { load: 1 }, microdamage: { load: 1, mic: 1 }, "resorption-exceeds-formation": { mic: 1, res: 1, load: 0.6 }, "stress-reaction": { mic: 1, res: 1, oed: 1, moed: 1 }, "stress-fracture": { mic: 1, res: 1, oed: 1, moed: 1, line: 1, load: 0.6, pain: 1 }, healing: { mic: 0.12, res: 0.12, form: 1, oed: 0.1, moed: 0.1, line: 0.04, cal: 1 } },
  cam: { yaw: 0.24, pitch: 0.19, zoom: 1.0 }, env: { fog: [0.030, 0.020, 0.020], tint: [0.5, 0.3, 0.15, 0.25], fogA: 7 },
  build(s, x, L) {
    const cav = RM.map(([a, b], i) => [a, b, ZF, i === 0 ? 0.42 + 0.28 * s.res : 0.72 * grow(s.res, i - 1, 4, 0.6)]);
    boneBlock(L, { A: [0.35, 0.10 * s.line, 0.9 * s.line, 0], B: [0.42 * s.cal, 2.4, 1, 0.5], D: [s.mic, 0, 0, 0], G: [0.35, YT - 0.6, 2.6, s.pain * 0.8], cav });
    periosteum(L, { pt: 0, lift: 0 }, x); marrow(L, 11, 46); L.mark("osteon", [canal(-4, 0)[0], canal(-4, 0)[1], ZF]); L.mark("micro", [2.35, 0.95, ZF]); L.mark("ocyte", [-1.6, 0.75, ZF]); L.mark("cort", [3.4, 0.4, ZF]);
    cav.forEach((c, i) => { if (c[3] < 0.1) return; const r = c[3], nC = i ? 2 : 2, nB = i ? 2 : 5; for (let j = 0; j < nC; j++) { const a = 0.35 + j * 0.9 + i, k = i ? 1 : 1 - 0.0; clast(L, [c[0] + Math.cos(a) * r * 1.15, c[1] + Math.sin(a) * r * 0.78, ZF - 0.05], 0.28 * Math.min(1, r * 1.8) * (1 - 0.85 * (s.form > 0.5 ? s.form : 0)), [-Math.sin(a), Math.cos(a), 0], { seed: j + i }); } const n = Math.round(lerp(nB, 9, s.form)); for (let j = 0; j < n; j++) { const a = 2.6 + j * 0.42 + i; blast(L, [c[0] + Math.cos(a) * r * 1.3, c[1] + Math.sin(a) * r * 0.8, ZF - 0.05], 0.15 * Math.min(1, r * 2.2), [-Math.sin(a), Math.cos(a), 0], { seed: j }); } if (i === 0) L.mark("bmu", [c[0] + 0.1, c[1] - 0.2, ZF + 0.1]); if (i === 1) L.mark("res", [c[0] + 0.5, c[1] + 0.3, ZF + 0.1]); });
    make(51, 34, (R, i) => { const p = [(R() - 0.5) * 8, YT + 0.75 + R() * 0.8, ZF + 0.1 - R()], g = grow(s.oed, i, 34); if (g > 0.02) { L.cell(C.fat, p, (0.14 + R() * 0.24) * g, { col: P.fluid, op: 0.45, nuc: 0 }); if (i === 4) L.mark("poed", p); } });
    make(52, 46, (R, i) => { const p = [(R() - 0.5) * 11, YB - 0.4 - R() * 2.6, ZF + 0.05 - R() * 0.6], g = grow(s.moed, i, 46); if (g > 0.02) { L.cell(C.fat, p, (0.16 + R() * 0.3) * g, { col: [0.40, 0.62, 0.80], op: 0.45, nuc: 0 }); if (i === 4) L.mark("moed", p); } });
    if (s.cal > 0.05) make(53, 18, (R, i) => { const X = 0.35 + (i / 17 - 0.5) * 4.6; blast(L, [X, YT + 0.42 * s.cal * Math.exp(-(((X - 0.35) / 2.4) ** 2)) + 0.12, ZF], 0.16 * s.cal, [1, 0, 0], { seed: R() }); }); L.mark("new", [0.8, YT + 0.2, ZF + 0.1]); L.mark("line", [0.35, 0.9, ZF]); return L;
  },
  labels: {
    healthy: [["Periosteum", "peri", "tl", 0], ["Cortical bone (osteons)", "osteon", "bl", 0], ["Balanced remodelling unit:\nosteoclast resorbs, osteoblasts refill", "bmu", "br", 0]],
    loading: [["Repeated bending load", null, "tm", 0.03, 1.2, { color: "fx-force" }], ["Strain concentrates in the cortex;\nbone adapts if loads are tolerable", "cort", "br", 0.25]],
    microdamage: [["Linear microcracks accumulate", "micro", "tr", 0.12], ["Osteocytes near cracks die →\nsignal targeted remodelling", "ocyte", "bl", 0.5]],
    "resorption-exceeds-formation": [["Osteoclasts excavate damaged bone faster\nthan osteoblasts refill it → porosity", "res", "br", 0.15]],
    "stress-reaction": [["Periosteal oedema", "poed", "tl", 0.1], ["Bone-marrow oedema (seen on MRI):\nno fracture line yet", "moed", "br", 0.4]],
    "stress-fracture": [["Focal bone pain under load", null, "tl", 0.05, 1.2, { color: "fx-pain" }], ["Microcracks coalesce into a\ncortical stress fracture line", "line", "br", 0.25]],
    healing: [["Formation catches up: cavities refill,\nperiosteal new bone bridges the line", "new", "tr", 0.12], ["Then a graded return to load", null, "bl", 0.6, 1.2, { color: "fx-heal" }]]
  },
  hud(g, s, x, h) { if (!["loading", "microdamage", "stress-fracture"].includes(x.stage)) return; const w = x.still ? 1 : 0.6 + 0.4 * Math.sin(x.t * 1.6), o = clamp(x.p / 0.1), l = 26 + 26 * w; h.arrow(g, 120, 40 + 45, 120, 85 + l, { opacity: o }); h.arrow(g, 680, 85, 680, 85 + l, { opacity: o }); h.arrow(g, 400, 432, 400, 432 - l, { opacity: o }); }
};

/* --------------------------------------------------------------- cartilage */
const CT = 2.0, CB = -1.9, CHO = make(61, 92, (R, i) => { const x = -8.4 + 16.8 * R(); if (i < 30) return { x, y: CT - 0.18 - R() * 0.5, a: 2.3, r: 0.17, d: [1, 0, 0], s: R(), z: 0 }; if (i < 56) return { x, y: CT - 0.95 - R() * 1.15, a: 1.1, r: 0.23, d: [R() - 0.5, R() - 0.5, 0], s: R(), z: 1 }; const c = Math.floor((i - 56) / 4), k = (i - 56) % 4; return { x: -7.9 + c * 1.95 + 0.4 * h11(c), y: CB + 0.72 + k * 0.42, a: 0.72, r: 0.235, d: [0, 1, 0], s: R(), z: 2 }; });
const cartilage = {
  rest: { imp: 0, crat: 0, fib: 0, crk: 0, fill: 0, scl: 0, tide: 0, bl: 0, dead: 0, stain: 0, clus: 0, thin: 0, msc: 0 },
  ends: { healthy: {}, impact: { imp: 1, crk: 0.5 }, "chondrocyte-death": { crk: 0.7, dead: 1, fib: 0.15 }, "matrix-loss": { crk: 0.6, dead: 1, crat: 1, fib: 0.5, stain: 0.6 }, "fibrocartilage-fill": { crk: 0.3, dead: 0.8, crat: 1.0, fib: 0.35, fill: 1, bl: 1, msc: 1, stain: 0.3 }, degeneration: { crk: 1, dead: 0.5, crat: 0.35, fib: 1, stain: 1, scl: 1, tide: 1, clus: 1, thin: 1 } },
  cam: { yaw: 0.24, pitch: 0.22, zoom: 1.0 }, env: { fog: [0.018, 0.026, 0.036], tint: [0.2, 0.45, 0.6, 0.25], fogA: 7.5 },
  build(s, x, L) {
    const top = CT - 0.55 * s.thin, wave = x.stage === "impact" ? Math.sin(Math.min(1, x.p / 0.62) * Math.PI) : 0, dent = 0.75 * (x.still && x.stage === "impact" ? 0.8 : wave), dp = s.crat * lerp(2.6, 4.1, s.bl);
    L.block(2, { c: [0, -1.0, ZF - 1.7], h: [10.5, 3.45, 1.7], yt: top, yb: CB, A: [0, dp, 1.65, 0], B: [0.55 * s.fib, s.crk, 0, 0], D: [s.fill > 0.02 ? s.fill * 0.93 : 0, s.scl, s.bl * 0.5, s.tide], E: [dent, s.stain, 0, 0] });
    const oy = top + 0.35 + (1 - (x.stage === "impact" ? Math.min(1, x.p / 0.18) : 0)) * 1.0 - dent; L.cell(C.fat, [0, oy + 11.6, ZF - 2.2], 11.6, { col: [0.50, 0.62, 0.70], nuc: 0 }); L.mark("opp", [2.6, Math.min(4.2, oy + 0.9), 1]);
    make(62, 26, (R, i) => { const k = (R() * 0.9 + x.t * 0.02) % 1, X = (R() - 0.5) * 15, out = x.stage === "impact" ? (X < 0 ? -1 : 1) * wave * 1.5 : 0; L.cell(C.fat, [X + out, top + 0.25 + k * 0.5 + (X * X) * 0.012, ZF + 0.2], 0.07 + R() * 0.12, { col: P.syn, op: 0.45, nuc: 0 }); }); L.mark("syn", [-3.9, top + 0.5, ZF]); L.mark("squeeze", [-3.1, top + 0.35, ZF]);
    CHO.forEach((c, i) => { const y = c.z === 0 ? c.y - (CT - top) : c.y, d = Math.abs(c.x); if (y > top - dp * Math.exp(-((d / 1.65) ** 4)) - 0.12 - 0.35 * s.fib * c.s) return; const yy = y - dent * Math.exp(-((c.x / 2.2) ** 2)) * seg(y, CB, top); const dead = clamp(s.dead * 1.4 * Math.exp(-((d / 3.0) ** 2)) * (c.z === 2 ? 0.5 : 1.15) + 0.3 * s.dead * (c.s - 0.6)); const cl = s.clus > 0.05 && c.z === 1 && c.s > 0.45; const p = [c.x, yy, ZF - 0.02]; L.cell(C.chondrocyte, p, c.r, { d: c.d, asp: c.a, col: [0.62, 0.72, 0.78], nc: [0.12, 0.06, 0.28], x: dead, seed: c.s }); if (cl) for (let k = 0; k < 4; k++) L.cell(C.chondrocyte, V.add(p, [Math.cos(k * 1.57 + c.s) * 0.33, Math.sin(k * 1.57 + c.s) * 0.33, 0]), 0.19 * s.clus, { col: [0.62, 0.72, 0.78], nc: [0.12, 0.06, 0.28], seed: k }); if (cl && d > 2) L.mark("clus", p); if (c.z === 0 && c.x > 3) L.mark("sup", p); if (c.z === 2 && c.x < -3) L.mark("deep", p); if (dead > 0.75 && c.z === 1) L.mark("dead", p); });
    L.mark("fiss", [0.05, top - 0.75 - dent, ZF]); L.mark("tide", [4.4, CB + 0.42, ZF]); L.mark("tide2", [-4.6, CB + 0.7, ZF]); L.mark("crater", [-0.7, top - dp * 0.75, ZF - 0.4]); L.mark("matrix", [2.2, top - 0.8, ZF]); L.mark("scl", [3.8, CB - 0.8, ZF]); L.mark("cleft", [-1.75, top - 0.6, ZF]); L.mark("fillm", [0.5, top - dp + dp * 0.93 * s.fill * 0.6, ZF]);
    if (s.bl > 0.02) make(63, 40, (R, i) => { const g = grow(s.bl, i, 40), k = (R() + x.t * 0.02) % 1; if (g < 0.02) return; const p = [(R() - 0.5) * (0.6 + 1.2 * k), CB - 1.6 + k * 2.2, ZF - 0.05 + R() * 0.15]; if (i % 4 === 0) msc(L, p, 0.25 * g * s.msc, { seed: R() }); else L.cell(C.rbc, p, 0.15 * g * (1 - 0.6 * s.fill), { d: [R() - 0.5, R(), R()], col: P.rbc, nuc: 0 }); if (i === 8) L.mark("entry", p); });
    if (s.fill > 0.05) make(64, 60, (R, i) => { const g = grow(s.fill, i, 60); if (g < 0.02) return; const p = [(R() - 0.5) * 2.7, top - dp + 0.3 + (i / 60) * dp * 0.86, ZF + 0.04 - R() * 0.2], a = (R() - 0.5) * 1.6; L.tube(V.sub(p, [Math.cos(a) * 0.6 * g, Math.sin(a) * 0.4 * g, 0]), V.add(p, [Math.cos(a) * 0.6 * g, Math.sin(a) * 0.4 * g, 0]), 0.065, { k: T.collagen, col: P.scar, wob: 0.3, seed: R() * 9 }); if (i % 9 === 0) fibroblast(L, V.add(p, [0, 0, 0.12]), 0.14 * g, [Math.cos(a), Math.sin(a), 0], { asp: 3.5, seed: R() }); });
    marrow(L, 12, 30, (p) => p[1] > CB - 1.6 || (Math.abs(p[0]) < 1)); return L;
  },
  labels: {
    healthy: [["Synovial fluid", "syn", "tl", 0], ["Superficial zone: flattened cells", "sup", "tr", 0], ["Deep zone: cell columns", "deep", "bl", 0], ["Tidemark → subchondral bone", "tide", "br", 0]],
    impact: [["Impact load", null, "tm", 0.02, 1.2, { color: "fx-force" }], ["Pressurised fluid is squeezed out", "squeeze", "bl", 0.12], ["Surface fissures at peak load", "fiss", "br", 0.4]],
    "chondrocyte-death": [["Chondrocytes die near the impact\n(apoptosis and necrosis)", "dead", "br", 0.1], ["No blood supply: cells can't\nbe replaced from outside", null, "bl", 0.45]],
    "matrix-loss": [["Proteoglycans lost → matrix softens,\ncollagen network breaks down", "matrix", "br", 0.1], ["Defect deepens toward bone", "crater", "bl", 0.45]],
    "fibrocartilage-fill": [["Marrow cells enter through\nthe breached subchondral bone", "entry", "bl", 0.1], ["Fibrocartilage (type I collagen):\nweaker than hyaline cartilage", "fillm", "br", 0.45]],
    degeneration: [["Fibrillation and clefts", "cleft", "tl", 0.1], ["Chondrocyte clusters", "clus", "tr", 0.3], ["Tidemark duplicates", "tide2", "bl", 0.5], ["Subchondral sclerosis", "scl", "br", 0.65]]
  },
  hud(g, s, x, h) { if (x.stage === "impact") h.arrow(g, 400, 100, 400, 122 + 14 * Math.sin(Math.min(1, x.p / 0.62) * 3.1416), { width: 7, head: 17, opacity: clamp(x.p / 0.1) }); }
};

/* ------------------------------------------------------------ growth plate */
const G0 = { ab: 2.35, pr: 1.35, hy: -0.25, mt: -1.75 }, SP = -0.95;
const physis = {
  rest: { pull: 0.15, dam: 0, infl: 0, gap: 0, heal: 0, bleed: 0 },
  ends: { healthy: {}, traction: { pull: 0.9 }, microdamage: { pull: 0.8, dam: 1 }, inflammation: { pull: 0.35, dam: 1, infl: 1 }, separation: { pull: 1, dam: 1, infl: 0.35, gap: 1, bleed: 1 }, healing: { pull: 0.15, dam: 0, infl: 0, gap: 0.12, heal: 1, bleed: 0 } },
  cam: { yaw: 0.26, pitch: 0.14, zoom: 0.88, pan: [0, 0.35, 0] }, env: { fog: [0.024, 0.022, 0.034], tint: [0.3, 0.35, 0.55, 0.25], fogA: 7.5 },
  build(s, x, L) {
    const gap = s.gap * 0.95, up = gap + 0.10 * s.pull; L.block(3, { c: [0, 0, ZF - 1.7], h: [10.5, 4.9, 1.7], yt: 3.45, yb: -5, A: [SP, gap, 0, 0], B: [G0.ab, G0.pr, G0.hy, G0.mt], D: [s.dam, 0, 0, 0] });
    for (let i = 0; i < 34; i++) { const z = ZF - 0.15 - (i % 4) * 0.5, x0 = -5.6 + Math.floor(i / 4) * 0.72 + (i % 4) * 0.18; L.tube([x0, 3.35 + up, z], [x0 + 3.0, 7.6 + up, z], 0.27, { k: T.collagen, col: P.col1b, amp: 0.07 * (1 - s.pull * 0.8), waves: 3, seed: i, capA: 0, capB: 0 }); } L.mark("tendon", [-1.7, 4.3 + up, ZF]); L.mark("enth", [0.2, 3.5 + up, ZF]);
    make(71, 26, (R, i) => { const p = [(R() - 0.5) * 16, G0.pr + 0.2 + R() * 0.75 + gap, ZF]; L.cell(C.chondrocyte, p, 0.17, { col: [0.60, 0.70, 0.78], nc: P.nuc, seed: R() }); });
    for (let c = 0; c < 17; c++) { const X = -8.1 + c * 1.0 + 0.18 * (h11(c) - 0.5); for (let k = 0; k < 6; k++) { const y = G0.pr - 0.1 - k * 0.245 + gap; L.cell(C.chondrocyte, [X, y, ZF], 0.27, { d: [0, 1, 0], asp: 0.42, col: [0.56, 0.68, 0.78], nc: P.nuc, seed: c + k }); if (c === 3 && k === 2) L.mark("col", [X, y, ZF + 0.1]); } for (let k = 0; k < 4; k++) { const y0 = G0.hy - 0.22 - k * 0.42, y = y0 + (y0 > SP ? gap : 0), rr = 0.235 + 0.025 * k; L.cell(C.chondrocyte, [X + 0.05 * (h11(c * 3 + k) - 0.5), y, ZF], rr, { col: [0.72, 0.76, 0.80], nc: P.nuc, seed: c * 2 + k, x: k === 3 ? 0.5 : 0 }); if (c === 5 && k === 1) L.mark("hyp", [X, y, ZF + 0.1]); } }
    for (let c = 0; c < 9; c++) { const X = -7.4 + c * 1.95, b = G0.mt - 0.25; L.tube([X, -5.5, ZF - 0.25], [X, b, ZF - 0.12], 0.13, { k: T.vessel, col: P.vessel, seed: c, x: 1 }); blast(L, [X + 0.30, b - 0.45, ZF - 0.02], 0.15, [0, 1, 0], { seed: c }); blast(L, [X - 0.28, b - 0.95, ZF - 0.02], 0.15, [0, 1, 0], { seed: c + 0.4 }); if (c === 3) L.mark("bone", [X + 0.3, b - 0.5, ZF]); }
    L.mark("micro", [-2.9, G0.ab + 0.05 + gap, ZF]); L.mark("apo", [2.8, 2.9 + gap, ZF]); L.mark("split", [2.4, SP + gap / 2 + 0.05, ZF]);
    make(72, 26, (R, i) => { const g = grow(s.infl, i, 26), p = [-5.5 + R() * 8, G0.ab + (R() - 0.35) * 1.1 + gap, ZF + 0.32]; if (g < 0.02) return; if (i % 3 === 0) L.cell(C.fat, p, 0.3 * g, { col: P.fluid, op: 0.42, nuc: 0 }); else if (i % 3 === 1) neutrophil(L, p, 0.21 * g, { seed: R() }); else macrophage(L, p, 0.32 * g, { seed: R() }); if (i === 5) L.mark("infl", p); });
    if (s.bleed > 0.02 && gap > 0.05) clot(L, 73, [0, SP + gap / 2, ZF - 0.5], [8, gap * 0.45, 0.9], { rbcs: s.bleed * 0.8, fibrin: s.bleed * 0.5, n: 190, r: 0.15 });
    if (s.heal > 0.03) make(74, 50, (R, i) => { const g = grow(s.heal, i, 50) * (1 - 0.75 * seg(x.p, 0.75, 1)), p = [(R() - 0.5) * 16, SP + (R() - 0.5) * 0.5 + gap / 2, ZF + 0.1]; if (g < 0.05) return; if (i % 3 === 0) blast(L, p, 0.17 * g, [1, 0, 0], { seed: R() }); else L.cell(C.clot, p, 0.26 * g, { col: [0.66, 0.54, 0.40], nuc: 0, asp: 1.5, seed: R() }); if (i === 9) L.mark("call", p); }); L.m.call ||= [2, SP, ZF]; return L;
  },
  labels: {
    healthy: [["Tendon", "tendon", "tl", 0, 0.48], ["Columns of chondrocytes", "col", "bl", 0, 0.48], ["Enthesis (fibrocartilage)", "enth", "tr", 0.54], ["Bone laid down on\ncalcified cartilage", "bone", "br", 0.54]],
    traction: [["Repetitive tendon traction", null, "tr", 0.05, 1.2, { color: "fx-force" }], ["Physis loaded in tension", "hyp", "bl", 0.35]],
    microdamage: [["Microfractures at the\napophysis–cartilage junction", "micro", "tr", 0.2]],
    inflammation: [["Oedema and inflammatory cells", "infl", "tr", 0.15], ["Pain with loading", null, "bl", 0.5, 1.2, { color: "fx-pain" }]],
    separation: [["Fails through the hypertrophic\nzone (weakest layer)", "split", "br", 0.2], ["Apophysis pulled away", "apo", "tr", 0.45]],
    healing: [["Callus bridges the gap\nand reossifies", "call", "br", 0.1], ["Columns re-form", "col", "bl", 0.7]]
  },
  hud(g, s, x, h) { if (s.pull < 0.3) return; const a = h.P([-0.4, 4.0, ZF]), l = 14 + 26 * s.pull * (x.still ? 1 : 0.75 + 0.25 * Math.sin(x.t * 1.8)); h.arrow(g, a[0], 78, a[0] + l * 0.7, 78 - l, { opacity: clamp((s.pull - 0.3) * 3), color: x.stage === "separation" ? h.col("fx-injury") : undefined }); }
};
export default { "bone-fracture": fracture, "bone-stress": stress, cartilage, physis };
