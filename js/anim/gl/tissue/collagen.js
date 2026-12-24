/** Ligament, tendon, tendinopathy, fascia and meniscus: packed collagen fibres with their cells, vessels and matrix. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, fibroblast, vessel, clot, rbc } from "./kit.js";

/* fibres run left–right, hexagonally packed in depth */
function pack(seed, { rows = 11, layers = 5, dy = 0.92, dz = 1.0, r = 0.40, y0 = 0, z0 = 0.4 } = {}) {
  const R = rnd(seed), out = []; for (let l = 0; l < layers; l++) for (let i = 0; i < rows; i++) out.push({ y: y0 + (i - (rows - 1) / 2) * dy + (l % 2 ? dy / 2 : 0) + (R() - 0.5) * 0.16, z: z0 - l * dz + (R() - 0.5) * 0.25, r: r * (0.86 + R() * 0.28), l, i, s: R(), u: R(), v: R(), w: R() }); return out;
}
/* one fibre between x0 and x1 (either end may be torn and frayed) */
function fibre(L, f, x0, x1, s, { col, frayA, frayB, crimp = 1, dy0 = 0, dy1 = 0, blood = 0, waves = 0.62, amp = 0.13, r = f.r }) {
  const len = x1 - x0; if (len < 0.2) return; const w = (len * waves), ph = x0 * waves * 6.283 + f.s * 0.7, c = [...shade(col, 0.88 + f.u * 0.22), blood], a = [x0, f.y + dy0, f.z], b = [x1, f.y + dy1, f.z];
  L.tube(a, b, frayA ? r * 0.62 : r, { r1: frayB ? r * 0.62 : r, amp: amp * crimp, waves: w, ph, k: T.collagen, col: c, x: blood, seed: f.s * 9, capA: 0, capB: 0 });
  for (const [on, p, d] of [[frayA, a, -1], [frayB, b, 1]]) if (on) { const R = rnd(1 + Math.round(f.s * 1e4)); for (let i = 0; i < 9; i++) { const an = i / 9 * 6.28 + R(), rr = r * (0.18 + 0.36 * (i % 3) / 2), q = V.add(p, [-d * 0.35, Math.cos(an) * rr, Math.sin(an) * rr]), l = (0.55 + R() * 0.9) * on; L.tube(q, V.add(q, [d * l, Math.cos(an) * l * 0.42 - 0.12 * l + (R() - 0.5) * 0.3, Math.sin(an) * l * 0.35 + 0.1]), r * 0.24, { r1: r * 0.07, bend: [0, (R() - 0.5) * 0.4, (R() - 0.5) * 0.3], k: T.collagen, col: [...shade(col, 1.02)], x: blood, seed: R() * 9, amp: 0.03, waves: 2 }); } }
}
function tenocytes(L, F, n, o = {}) { // flattened between the fibres
  make(o.seed || 41, n, (R, i) => { const f = F[R() < 0.7 ? 1 + Math.floor(R() * 9) : 11 + Math.floor(R() * 11)], x = (i / n * 15.4 - 7.4) + R(); if (o.skip?.(x)) return; const p = [x, f.y + 0.46, f.z + 0.26]; fibroblast(L, p, 0.17 * (o.r ?? 1), [1, 0.03 * (R() - 0.5), 0], { asp: 5.5, seed: R(), op: 1 }); if (i === (o.mark ?? 5)) L.mark("cell", p); });
}

/* -------------------------------------------------- acute tear: ligament + tendon */
const REST = { load: 0, crimp: 1, tear: 0, gap: 0, vt: 0, blood: 0, clot: 0, plate: 0, oedema: 0, neut: 0, mac: 0, fib: 0, scar: 0, order: 0, typeI: 0, sprout: 0, syn: 0, cap: 0, round: 0, stay: 0 };
const TORN = { crimp: 0.9, tear: 1, gap: 1, vt: 1 };
const acute = (cfg) => {
  const F = pack(cfg.seed, cfg.pack), tears = F.map((f) => ({ x: (f.u - 0.5) * 2.6, t: 0.12 + 0.7 * f.v, g: 0.75 + f.w * 0.7 }));
  const VY = 3.05, VS = [0.15, VY - 0.2, 1.25];
  const SC = make(cfg.seed + 5, 120, (R) => ({ x: (R() - 0.5) * 4.6, y: (R() - 0.5) * 7.6, z: 1.0 - R() * 3.6, a: R() * 3.14, b: (R() - 0.5) * 1.4, s: R(), l: 0.9 + R() * 1.0 }));
  const scatter = (seed, n, w = 5.2, z = 1.5) => make(seed, n, (R) => ({ p: [(R() - 0.5) * w, (R() - 0.5) * 6.6 - 0.2, z - R() * 1.9], s: 0.85 + R() * 0.3, q: R(), h: R() }));
  const NE = scatter(21, 26, 6), MA = scatter(22, 11, 5.4, 1.7), FB = scatter(23, 16, 4.6, 1.8);
  return {
    rest: REST,
    ends: {
      healthy: {}, loaded: { load: 0.75, crimp: 0.1 }, overload: { load: 1, crimp: 0, tear: 0.42, gap: 0.35 }, failure: (v) => ({ ...TORN, vt: 1, blood: 0.12, stay: v === "intra-articular" ? 0 : cfg.stay }),
      haemorrhage: (v) => (v ? { ...TORN, blood: 0.55, clot: 0.12, plate: 0.15, syn: 1 } : { ...TORN, blood: 1, clot: 1, plate: 1, stay: cfg.stay }),
      inflammation: (v) => (v ? { ...TORN, blood: 0.22, syn: 1, neut: 0.7, mac: 0.7 } : { ...TORN, blood: 0.4, clot: 0.75, plate: 0.2, neut: 1, mac: 1, oedema: 1, stay: cfg.stay }),
      proliferation: (v) => (v ? { ...TORN, syn: 1, cap: 1, fib: 0.25, mac: 0.2, blood: 0 } : { ...TORN, vt: 0.3, blood: 0.02, clot: 0.1, mac: 0.3, fib: 1, scar: 1, sprout: 1, oedema: 0.3, stay: cfg.stay }),
      remodelling: (v) => (v ? { ...TORN, gap: 1.5, syn: 1, cap: 1, round: 1 } : { ...TORN, vt: 0, fib: 0.45, scar: 1, order: 1, typeI: 0.8, sprout: 0.15, load: 0.35, stay: cfg.stay })
    },
    cam: (s) => ({ yaw: 0.30, pitch: 0.17, zoom: 1.02 + 0.05 * s.blood, pan: [0, 0, 0] }),
    env: (s) => ({ fog: [0.030, 0.018, 0.022], tint: [0.5, 0.25, 0.2, 0.25], fogA: 7.5 }),
    build(s, x, L) {
      const pulse = x.still ? 1 : 0.86 + 0.14 * Math.sin(x.t * 1.3), ld = s.load * pulse, col = cfg.col, cr = s.crimp * (1 - 0.75 * ld);
      const st = ld * 0.5; let mk = 0;
      F.forEach((f, i) => { const T0 = tears[i], stays = f.v > 1 - s.stay; const k = stays ? 0 : clamp((s.tear - T0.t) / 0.16); const spread = 1 + 0.05 * s.oedema; const g = { ...f, y: f.y * spread };
        if (k <= 0) { fibre(L, g, -13, 13, s, { col, crimp: cr, amp: cfg.amp, waves: cfg.waves, r: f.r * (1 - 0.10 * ld) }); if (!mk && f.l === 0 && f.i === 3) mk = 1; return; }
        const h = (0.18 + (0.55 + 1.05 * s.gap) * T0.g * sm(k)) * (1 - 0.12 * s.order), xb = T0.x * (1 - 0.35 * s.gap), curl = (0.4 + s.gap) * (f.s - 0.5) * 0.9, fr = s.round > 0.02 ? 0.55 - 0.45 * s.round : sm(k) * (1 - 0.55 * s.order);
        fibre(L, g, -13, xb - h, s, { col, crimp: cr + (0.25 + 0.45 * f.u) * k * (1 - s.order), amp: cfg.amp, waves: cfg.waves, frayB: fr, dy1: curl, blood: 0.55 * s.blood * k }); fibre(L, g, xb + h, 13, s, { col, crimp: cr + (0.25 + 0.45 * f.u) * k * (1 - s.order), amp: cfg.amp, waves: cfg.waves, frayA: fr, dy0: -curl, blood: 0.55 * s.blood * k });
        if (f.l === 0 && f.i === 2) L.mark("stump", [xb + h + 0.2, g.y - curl, f.z + 0.3]); if (s.cap > 0.02 && f.l < 3) for (const d of [-1, 1]) { const q = [xb + d * (h + 0.45 * (1 - 0.4 * s.round)), g.y - d * curl, f.z + 0.16]; L.cell(C.clot, q, 0.66 * s.cap, { d: [d * 0.25, 1, 0], asp: 1.25, col: [0.62, 0.30, 0.27], nuc: 0, seed: f.s * 3 + d }); L.cell(C.spindle, V.add(q, [-d * 0.1, 0.1, 0.52 * s.cap]), 0.15 * s.cap, { d: [0.1, 1, 0], asp: 3, col: [0.80, 0.46, 0.42], nuc: 0.7, nc: [0.2, 0.04, 0.16], seed: f.u }); } });
      L.mark("fibre", [5.6, F[3].y, F[3].z + 0.4]); L.mark("break", [tears[4].x * 0.7, F[4].y, 0.7]); L.mark("gap", [0, -1.1, 0.8]);
      tenocytes(L, F, 26, { seed: cfg.seed + 2, skip: (q) => s.gap > 0.05 && Math.abs(q) < 1.1 + 1.6 * s.gap, mark: 5 });
      // capillary, torn across the injury
      if (s.vt < 0.02) vessel(L, [-13, VY + 0.1, 1.2], [13, VY - 0.1, 1.2], 0.27, { t: x.t, seed: 5, bend: [0, 0.18, 0], fill: 0.6, wob: 0.15 });
      else { const h = 0.2 + 0.9 * s.vt * (1 - 0.0 * s.order); vessel(L, [-13, VY, 1.2], [-h, VY - 0.25 * s.vt, 1.25], 0.27, { t: x.t, seed: 5, flow: 0.5, fill: 0.6 }); vessel(L, [h, VY - 0.2 * s.vt, 1.25], [13, VY, 1.2], 0.27, { t: x.t, seed: 6, flow: 0.4, fill: 0.6 }); }
      L.mark("vessel", s.vt > 0.05 ? [-0.3 - 0.8 * s.vt, VY - 0.2, 1.4] : [1.2, VY + 0.2, 1.4]);
      if (s.blood > 0.01 || s.clot > 0.01) { const wide = s.syn > 0.1; const pts = clot(L, 31, [0, -0.1, 0.55], [wide ? 4.6 : 2.5, 3.7, 1.7], { rbcs: s.blood * (wide ? 0.55 : 1), fibrin: s.clot, plate: s.plate, n: 210, src: VS }); L.mark("rbc", pts[8].q); L.mark("clot", V.add(pts[11].q, [0.1, 0.12, 0.2])); }
      if (s.syn > 0.02) make(61, 46, (R) => L.cell(C.fat, [(R() - 0.5) * 9, (R() - 0.5) * 8, 1.6 - R() * 3], 0.10 + R() * 0.22, { col: P.syn, op: 0.35 * s.syn, nuc: 0 }));
      if (s.oedema > 0.02) make(62, 34, (R, i) => { const p = [(R() - 0.5) * 13, (R() - 0.5) * 8, 1.7 - R() * 1.6]; L.cell(C.fat, p, (0.10 + R() * 0.24) * s.oedema, { col: P.fluid, op: 0.42, nuc: 0 }); if (i === 3) L.mark("oedema", p); });
      NE.forEach((c, i) => { const g = grow(s.neut, i, NE.length) * (1 - 0.55 * seg(s.mac, 0.5, 1) * (i % 2)); if (g < 0.02) return; const p = L3([c.p[0] < 0 ? -2 - c.q : 2 + c.q, VY - 0.3, 1.4], c.p, sm(g)); p[1] += 0.06 * Math.sin(x.t * 0.8 + i); neutrophil(L, p, 0.30 * c.s * (0.4 + 0.6 * g), { seed: c.q }); if (i === 2) L.mark("neut", p); });
      MA.forEach((c, i) => { const g = grow(s.mac, i, MA.length); if (g < 0.02) return; const p = V.add(c.p, [0.12 * Math.sin(x.t * 0.35 + i), 0.1 * Math.cos(x.t * 0.3 + i * 2), 0]); macrophage(L, p, 0.56 * c.s * g, { seed: c.q }); if (i === 1) L.mark("mac", p); });
      SC.forEach((c, i) => { const g = grow(s.scar, i, SC.length); if (g < 0.02) return; const o = sm(s.order), a = lerp(c.a, (c.a - 1.57) * 0.05, o), b = c.b * (1 - 0.95 * o), l = c.l * lerp(1, 2.5, o) * g, ff = F[(i * 7) % (F.length * 0.7 | 0)], cen = L3([c.x, c.y, c.z], [c.x * 0.35, ff.y + (c.s - 0.5) * 0.5, ff.z + (c.b * 0.2)], o), d = [Math.cos(a) * l, Math.sin(a) * l, b * 0.7]; L.tube(V.sub(cen, d), V.add(cen, d), lerp(0.055, 0.17, s.typeI), { k: T.collagen, col: L3(P.col3, P.scar, s.typeI), wob: lerp(0.45, 0.12, o), amp: 0.05, waves: l * 1.6, seed: c.s * 9 }); if (i === 14) L.mark("scar", cen); });
      FB.forEach((c, i) => { const g = grow(s.fib, i, FB.length); if (g < 0.02) return; const a = lerp(c.h * 3.1, (c.h - 0.5) * 0.15, s.order); fibroblast(L, c.p, 0.24 * c.s * g, [Math.cos(a), Math.sin(a), 0.2 * (1 - s.order)], { asp: 4.6, seed: c.q }); if (i === 1) L.mark("fib", c.p); });
      if (s.sprout > 0.02) for (let i = 0; i < 4; i++) { const x0 = [-1.9, -0.7, 0.8, 2.0][i], h = (4.6 + i % 2) * s.sprout, z = 1.55 - (i % 2) * 0.5; vessel(L, [x0, VY, 1.2], [x0 + 0.5 * (i - 1.5), VY - h, z], 0.15, { t: x.t, seed: 11 + i, bend: [0.5 * (i % 2 ? 1 : -1), 0, 0.1], rc: 0.11, wob: 0.35 }); if (i === 1) L.mark("sprout", [x0 - 0.5, VY - h * 0.55, z + 0.1]); }
      return L;
    },
    labels: {
      healthy: [[cfg.cellLabel, "cell", "bl", 0], ["Capillary (sparse blood supply)", "vessel", "tr", 0], [cfg.fibreLabel, "fibre", "br", 0]],
      loaded: [["Tensile load", null, "tm", 0.03, 1.2, { color: "fx-force" }], ["Crimp flattens (toe region)", "fibre", "br", 0.05, 0.45], ["Fibres straight: elastic\n(linear) region", "fibre", "br", 0.53]],
      overload: [["Excess load", null, "tm", 0, 1.2, { color: "fx-injury" }], ["Fibrils slide and fail", "break", "br", 0.2], ["Intact fibres take more load", null, "tl", 0.45]],
      failure: (v) => [[v || !cfg.stay ? "Complete rupture: fibre ends\nrecoil into frayed 'mop ends'" : "Fibres rupture: ends recoil\ninto frayed 'mop ends'", "stump", "br", 0.1], ["Torn capillary", "vessel", "tr", 0.4]],
      haemorrhage: (v) => (v ? [["Torn capillary bleeds", "vessel", "tr", 0.05], ["Synovial fluid dilutes the clot:\nno stable scaffold forms", "clot", "br", 0.35]] : [["Torn capillary bleeds", "vessel", "tr", 0.05], ["Red blood cells", "rbc", "bl", 0.2], ["Platelets and fibrin form a clot", "clot", "br", 0.45]]),
      inflammation: [["Neutrophils arrive first", "neut", "bl", 0.12], ["Oedema (leaky vessels)", null, "tr", 0.25, 1.2, { color: "anat-fluid" }], ["Macrophages clear debris\nand release growth factors", "mac", "br", 0.5]],
      proliferation: (v) => (v ? [["Gap stays filled with synovial fluid", "gap", "tr", 0.1], ["Synovial layer caps each stump:\nno bridging tissue forms", "stump", "br", 0.4]] : [["Fibroblasts multiply", "fib", "bl", 0.1], ["Disorganised type III collagen", "scar", "br", 0.35], ["New capillaries sprout", "sprout", "tr", 0.55]]),
      remodelling: (v) => (v ? [["Stumps retract and round off:\nno functional bridge", "stump", "br", 0.15], ["Stability must come from\nmuscle or a graft", null, "bl", 0.5]] : [["Graded loading", null, "tm", 0.05, 1.2, { color: "fx-heal" }], ["Type III → type I collagen,\nrealigning along the line of load", "scar", "br", 0.2], ["Scar stays weaker than native\nfor months", null, "bl", 0.55]])
    },
    hud(g, s, x, h) {
      const heal = x.stage === "remodelling" && !x.v, on = ["loaded", "overload"].includes(x.stage) || heal; if (!on) return;
      const o = clamp(x.p / 0.1), l = (24 + 34 * s.load), c = h.col(heal ? "fx-heal" : x.stage === "overload" ? "fx-injury" : "fx-force"); h.arrow(g, 300, 77, 300 - l, 77, { color: c, opacity: o }); h.arrow(g, 500, 77, 500 + l, 77, { color: c, opacity: o });
    }
  };
};
const ligament = acute({ seed: 3, col: P.col1b, amp: 0.13, waves: 0.62, stay: 0.12, cellLabel: "Fibroblast", fibreLabel: "Type I collagen bundles\n(crimped, aligned)", pack: { r: 0.40, dy: 0.95 } });
const tendon = acute({ seed: 8, col: [0.68, 0.58, 0.47], amp: 0.10, waves: 0.46, stay: 0, cellLabel: "Tenocytes in rows", fibreLabel: "Type I collagen fascicles\n(parallel, crimped)", pack: { r: 0.46, dy: 1.0, dz: 1.05 } });

/* ------------------------------------------------------------- tendinopathy */
const TF = pack(17, { rows: 11, layers: 5, dy: 0.94, r: 0.41 }), Z = [1.2, -0.3, 0.2], zone = (p, h) => ((p[0] - Z[0]) / 3.4) ** 2 + ((p[1] - Z[1]) / 2.4) ** 2 + ((p[2] - Z[2]) / 2.6) ** 2 < h * h;
const TC_ = make(71, 64, (R, i) => { const f = TF[R() < 0.75 ? 1 + Math.floor(R() * 9) : 11 + Math.floor(R() * 11)]; return { p: [(R() - 0.5) * 14.5, f.y + 0.48, f.z + 0.32], s: R(), e: i >= 26 }; }), PGS = make(72, 230, (R) => ({ p: [(R() - 0.5) * 15, (R() - 0.5) * 8.6, 1.35 - R() * 2.6], s: R(), d: [R() - 0.5, R() - 0.5, R() - 0.5] }));
const NV = [[[-7.5, 3.9, 1.2], [-0.6, 0.6, 1.45]], [[-0.6, 0.6, 1.45], [2.6, -2.2, 1.5]], [[-3.4, 2.1, 1.3], [-4.6, -2.0, 1.4]], [[-0.6, 0.6, 1.45], [4.6, 2.2, 1.4]], [[2.6, -2.2, 1.5], [6.8, -1.2, 1.3]], [[-4.6, -2.0, 1.4], [-1.2, -3.6, 1.3]]];
const continuum = {
  rest: { swell: 0, pg: 0.06, round: 0, extra: 0, dis: 0, hole: 0, vess: 0, crimp: 1, bar: 0.05, load: 0 },
  ends: { healthy: {}, reactive: { swell: 1, pg: 1, round: 1, extra: 1, crimp: 0.6, bar: 0.22 }, disrepair: { swell: 1, pg: 1, round: 1, extra: 1, dis: 0.6, vess: 0.7, crimp: 0.45, bar: 0.55 }, degenerative: { swell: 0.85, pg: 0.75, round: 1, extra: 0.9, dis: 0.8, hole: 1, vess: 1, crimp: 0.4, bar: 0.88 }, "load-adaptation": { swell: 0.25, pg: 0.25, round: 0.2, extra: 0.2, dis: 0.15, hole: 0.8, vess: 0.45, crimp: 0.75, bar: 0.86, load: 1 } },
  span: { "load-adaptation": 0.9 },
  cam: { yaw: 0.30, pitch: 0.17 }, env: { fog: [0.026, 0.020, 0.028], tint: [0.3, 0.3, 0.5, 0.25], fogA: 7.5 },
  build(s, x, L) {
    const sw = 1 + 0.15 * s.swell; TF.forEach((f, i) => { const y = f.y * sw, d = s.dis, inz = s.hole > 0.02 && Math.abs(f.y - Z[1]) < 2.1 && f.l < 3; const g = { ...f, y, z: f.z + 0.05 }; const r = f.r * (1 - 0.18 * s.swell + 0.18 * (s.load * (inz ? 0 : 1))); const a = (f.s - 0.5) * 1.5 * d, b = (f.w - 0.5) * 1.5 * d;
      const hw = Math.sqrt(Math.max(0, 1 - ((f.y - Z[1]) / 2.3) ** 2)) * 3.0 * s.hole; const brk = d * f.v > 0.42 || (inz && hw > 0.4);
      if (!brk) fibre(L, g, -13, 13, s, { col: P.col1b, crimp: s.crimp + 0.8 * d, dy0: a, dy1: b, amp: 0.12, waves: 0.55, r });
      else { const xb = inz && hw > 0.4 ? Z[0] : (f.u - 0.5) * 9, h = inz && hw > 0.4 ? hw * (0.8 + 0.3 * f.u) : 0.12 + 0.5 * d; fibre(L, g, -13, xb - h, s, { col: P.col1b, crimp: s.crimp + d, dy1: b, amp: 0.12, waves: 0.55, frayB: 0.8, r }); fibre(L, g, xb + h, 13, s, { col: P.col1b, crimp: s.crimp + d, dy0: a, amp: 0.12, waves: 0.55, frayA: 0.8, r }); if (f.l === 0 && !inz) L.mark("sep", [xb + h, y, f.z + 0.35]); } });
    L.mark("fibre", [5.4, TF[3].y * sw, 0.85]); L.m.sep ||= L.m.fibre;
    if (s.hole > 0.02) { make(74, 60, (R, i) => { const p = [Z[0] + (R() - 0.5) * 5 * s.hole, Z[1] + (R() - 0.5) * 3.6 * s.hole, 0.7 - R() * 2.4]; L.cell(C.clot, p, 0.10 + R() * 0.24, { col: [0.30, 0.36, 0.42], nuc: 0, seed: R(), op: 0.7 }); }); make(75, 26, (R) => { const p = [Z[0] + (R() - 0.5) * 4.6, Z[1] + (R() - 0.5) * 3.2, 0.6 - R() * 2], a = R() * 6.28; L.tube(p, V.add(p, [Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0.2]), 0.045 * s.hole, { k: T.collagen, col: [0.42, 0.36, 0.34], wob: 0.5, seed: R() * 9 }); }); L.mark("hole", [Z[0] + 1.0, Z[1] - 0.5, 0.5]); }
    TC_.forEach((c, i) => { const g = c.e ? grow(s.extra, i - 26, 38) : 1; if (g < 0.02) return; const p = [c.p[0], c.p[1] * sw, c.p[2]]; let dead = s.hole > 0.05 && zone(p, 0.95 * s.hole) ? s.hole : 0; const rd = s.round * (0.7 + 0.3 * c.s); if (dead > 0.9) return; const r = lerp(0.17, 0.36, rd) * g * (1 - 0.6 * dead); L.cell(rd > 0.55 ? C.round : C.spindle, p, r, { d: [1, 0, 0], asp: lerp(5.5, 1.5, rd), col: L3(P.fibro, [0.20, 0.46, 0.62], rd), nuc: lerp(0.62, 0.5, rd), nc: P.nucD, seed: c.s }); if (i === 12) L.mark("cell", p); });
    PGS.forEach((c, i) => { const g = grow(s.pg, i, PGS.length); if (g < 0.02) return; const l = (0.28 + c.s * 0.3) * g, p = [c.p[0], c.p[1] * sw, c.p[2]]; L.tube(V.add(p, V.mul(c.d, -l)), V.add(p, V.mul(c.d, l)), 0.030, { k: T.fibrin, col: P.pg, wob: 0.3, seed: c.s * 7 }); if (i % 2 === 0) L.cell(C.fat, V.add(p, [0.1, 0.05, 0.05]), 0.16 * g * (0.6 + c.s), { col: [0.30, 0.62, 0.85], op: 0.35, nuc: 0 }); if (i === 9) L.mark("pg", p); });
    if (s.vess > 0.02) NV.forEach(([a, b], i) => { const g = grow(s.vess, i, NV.length, 0.5); if (g < 0.03) return; const e = L3(a, b, g), bd = [0.3 * (i % 2 ? 1 : -1), 0.5 * (i % 3 - 1), 0]; vessel(L, a, e, 0.17, { t: x.t, seed: 21 + i, bend: V.mul(bd, g), wob: 0.4, rc: 0.12, col: [0.58, 0.05, 0.05] }); L.tube(V.add(a, [0.05, 0.27, 0.05]), V.add(e, [0.05, 0.27, 0.05]), 0.05, { k: T.axon, col: P.nerve, bend: V.mul(bd, g), wob: 0.4, seed: 21 + i }); if (i === 0) L.mark("nv", V.add(L3(a, e, 0.75), [0, 0, 0.1])); });
    return L;
  },
  labels: {
    healthy: [["Sparse, elongated tenocytes", "cell", "tr", 0], ["Aligned, crimped type I collagen", "fibre", "br", 0]],
    reactive: [["Tenocytes round up and multiply", "cell", "tr", 0.1], ["Collagen still intact and aligned", "fibre", "br", 0.3, 0.6], ["Proteoglycans bind water:\nthe matrix swells", "pg", "br", 0.67]],
    disrepair: [["Neovessels (with nerves) grow in", "nv", "tr", 0.15], ["Matrix breaks down: collagen\nseparates and disorganises", "sep", "br", 0.4]],
    degenerative: [["Abundant neovessels", "nv", "tr", 0.05], ["Acellular areas: cell death, fragmented\nand disordered matrix", "hole", "br", 0.25], ["Little capacity to reverse", null, "tl", 0.6, 1.2, { color: "fx-injury" }]],
    "load-adaptation": (v, x) => [["Degenerative area persists", "hole", "tr", 0.15], ["Surrounding matrix realigns and thickens\n(\"treat the doughnut, not the hole\")", "fibre", "br", 0.35], [["Isometric", "Isotonic", "Energy storage"][Math.min(2, Math.floor(x.p * 3))], null, "tm", 0.03, 1.2, { color: "fx-force" }]]
  }
};

/* ------------------------------------------------------------------ fascia */
const FF = pack(29, { rows: 6, layers: 5, dy: 0.80, r: 0.36, y0: 0.1 });
const FE = make(81, 26, (R) => ({ p: [-3.6 + R() * 10, (R() - 0.5) * 3.8, 1.25 - R() * 1.2], s: R() }));
const fascia = {
  rest: { load: 0.2, micro: 0, myx: 0, vess: 0, thick: 0, dis: 0, infl: 0, spur: 0, al: 1 },
  ends: { healthy: {}, microtears: { load: 1, micro: 1, infl: 0.2 }, degeneration: { micro: 0.9, myx: 1, vess: 0.9, dis: 0.8, infl: 0.25, load: 0.5 }, thickening: { micro: 0.6, myx: 0.8, vess: 0.7, dis: 0.7, thick: 1, spur: 1, load: 0.4 }, remodelling: { micro: 0.05, myx: 0.12, vess: 0.15, dis: 0.08, thick: 0.2, spur: 1, load: 0.7 } },
  cam: { yaw: 0.26, pitch: 0.18 }, env: { fog: [0.034, 0.022, 0.018], tint: [0.6, 0.42, 0.18, 0.3], fogA: 8 },
  build(s, x, L) {
    const gen = x.v === "generic", th = 1 + 0.42 * s.thick; const bx = -4.9;
    L.block(4, { c: [bx - 3.2, 0, -1.6], h: [3.0, 5.4, 2.6], yt: 9, yb: -9, A: [0.34, 0, 0, 0] });
    L.mark("bone", [-6.6, -2.2, 1]); L.mark("enth", [bx + 0.25, 1.3, 0.8]);
    if (!gen && s.spur > 0.02) for (let i = 0; i < 5; i++) L.cell(C.fat, [bx - 0.3 + i * 0.42 * s.spur, 2.45 * th + 0.05 - i * 0.03, 0.4 - (i % 2) * 0.4], (0.62 - i * 0.09) * s.spur, { asp: 1.2, col: [0.70, 0.57, 0.39], nuc: 0, seed: i * 0.3 }); L.mark("spur", [bx + 1.1, 2.5 * th, 0.6]);
    FF.forEach((f, i) => { const near = 1, y = f.y * th, g = { ...f, y }; const torn = s.micro > f.v * 1.35 + 0.08, xb = bx + 1.2 + f.u * 3.2, h = 0.14 + 0.5 * f.w * s.micro, dd = (f.s - 0.5) * 1.1 * s.dis, r = f.r * (1 + 0.12 * s.thick);
      if (!torn) fibre(L, g, bx - 0.4, 13, s, { col: P.col1, crimp: 1 - 0.6 * s.load + s.dis, amp: 0.10, waves: 0.55, r, dy1: 0 }); else { fibre(L, g, bx - 0.4, xb - h, s, { col: P.col1, crimp: 1 + s.dis, amp: 0.1, waves: 0.6, frayB: 0.8, dy1: dd, r }); fibre(L, g, xb + h, 13, s, { col: P.col1, crimp: 1 - 0.5 * s.load + s.dis, amp: 0.1, waves: 0.55, frayA: 0.8, dy0: -dd, r }); if (f.l === 0) L.mark("tear", [xb, y, 0.8]); } });
    L.m.tear ||= [bx + 2.5, 0, 0.8]; L.mark("fibre", [4.6, FF[1].y * th, 0.8]); L.mark("edge", [1.8, -2.1 * th, 0.8]);
    make(82, 12, (R, i) => L.cell(C.chondrocyte, [bx + 0.1 + (i % 3) * 0.55, (R() - 0.5) * 4.2 * th, 0.95 - R() * 0.4], 0.24, { asp: 1.2, col: [0.52, 0.66, 0.74], nc: P.nuc, seed: R() })); // fibrocartilage at the attachment
    make(83, 9, (R) => fibroblast(L, [R() * 9.5 - 2, (R() - 0.5) * 3.8 * th, 1.05], 0.15, [1, 0, 0], { seed: R() }));
    for (let i = 0; i < 14; i++) L.tube([-4.6, 3.55 * th + 0.1 + (i % 5) * 0.62, 0.9 - Math.floor(i / 5) * 0.9], [13, 3.75 * th + 0.3 + (i % 5) * 0.72, 0.7 - Math.floor(i / 5) * 0.9], 0.36, { k: T.muscle, col: P.muscle, x: 4.5, seed: i * 0.7 });
    make(84, 58, (R, i) => { const u = i % 2, x0 = -4 + R() * 13; if (!u) return; L.cell(C.fat, [x0, u ? -3.2 * th - R() * 2 : 3.4 * th + 0.4 + R() * 1.8, 0.8 - R() * 3], 0.55 + R() * 0.35, { col: u ? P.fat : [0.55, 0.13, 0.10], asp: u ? 1 : 3.2, nuc: 0.3, nc: [0.3, 0.12, 0.05], seed: R() }); }); L.mark("fat", [3.4, -3.6 * th, 1]); L.mark("mus", [3.4, 3.7 * th, 1]);
    FE.forEach((c, i) => { const g = grow(s.myx, i, FE.length); if (g < 0.02) return; const p = [Math.min(c.p[0], 3.5), c.p[1] * th, c.p[2]]; L.cell(C.fat, p, (0.28 + c.s * 0.3) * g, { col: [0.34, 0.52, 0.72], op: 0.62, asp: 1.5, nuc: 0, seed: c.s }); if (i === 2) L.mark("myx", p); });
    if (s.vess > 0.02) for (let i = 0; i < 4; i++) { const g = grow(s.vess, i, 4, 0.5), a = [[-3.4, 3.4 * th, 1.1], [0.6, 3.4 * th, 1.1], [-2, -3 * th, 1.2], [2.6, -3 * th, 1.1]][i], b = V.add(a, [0.9, (i < 2 ? -3 : 2.4) * g, 0.3]); if (g > 0.03) { vessel(L, a, b, 0.15, { t: x.t, seed: 31 + i, wob: 0.45, rc: 0.11, bend: [0.4, 0, 0] }); if (i === 1) L.mark("nv", L3(a, b, 0.7)); } }
    make(85, 6, (R, i) => macrophage(L, [-3 + R() * 6, (R() - 0.5) * 3.4, 1.45], 0.34 * grow(s.infl * 2.4, i, 6), { seed: R() }));
    return L;
  },
  labels: {
    healthy: (v) => [[v === "generic" ? "Bone" : "Calcaneus", "bone", "bl", 0], ["Fibrocartilaginous enthesis", "enth", "tl", 0], ["Aligned type I collagen,\nsparse fibroblasts", "fibre", "br", 0], [v === "generic" ? "Muscle" : "Muscle (flexor digitorum brevis)", "mus", "tr", 0], ...(v === "generic" ? [] : [["Heel fat pad", "fat", [720, 356, "end"], 0]])],
    microtears: (v) => [["Repeated tensile load", null, "tr", 0.03, 1.2, { color: "fx-force" }], [v === "generic" ? "Microtears near the attachment" : "Microtears near the calcaneal origin", "tear", "br", 0.3]],
    degeneration: (v) => [["Myxoid change and disorganised collagen;\nneovessels; few inflammatory cells", "myx", "br", 0.12], [v === "generic" ? "Degeneration rather than inflammation" : "Fasciosis: degeneration, not \"-itis\"", null, "tr", 0.45, 1.2, { color: "fx-inflame" }]],
    thickening: (v) => [[v === "generic" ? "Fascia thickens near its attachment" : "Fascia thickens near its origin\n(seen on ultrasound)", "edge", "br", 0.12], ...(v === "generic" ? [] : [["Calcaneal spur may form (often incidental)", "spur", "tr", 0.5]])],
    remodelling: [["Graded loading", null, "tr", 0.03, 1.2, { color: "fx-heal" }], ["Collagen realigns; myxoid areas and\nvessels regress; thickness normalises", "fibre", "br", 0.25]]
  }
};
/* ---------------------------------------------------------------- meniscus */
const MF = pack(37, { rows: 11, layers: 4, dy: 0.72, dz: 0.8, r: 0.34, y0: -0.35 });
const meniscus = {
  rest: { load: 0, lt: 0, rt: 0, heal: 0, ext: 0, cells: 0, scar: 0 },
  ends: { healthy: {}, loaded: { load: 1 }, tear: { load: 0.4, lt: 1, rt: 1 }, "red-zone-healing": { lt: 0.55, rt: 1, cells: 1, heal: 1, scar: 0.75 }, "white-zone-no-healing": { lt: 0.12, rt: 1, ext: 1, heal: 1, scar: 1 } },
  cam: { yaw: 0.24, pitch: 0.20, zoom: 0.98 }, env: { fog: [0.018, 0.024, 0.034], tint: [0.25, 0.45, 0.6, 0.25], fogA: 7 },
  build(s, x, L) {
    const RX = 3.1, up = 0.28 * s.load, rl = 2.9 * s.rt + 0.9 * s.ext;
    MF.forEach((f) => { const y = f.y + up * (0.5 + f.i / 20), red = f.i >= 7 ? (f.i - 6) / 4 : 0, col = L3([0.60, 0.58, 0.54], [0.74, 0.34, 0.28], red * 0.75), cr = 1 - 0.9 * s.load, top = -4.0 + rl;
      if (f.y < top && rl > 0.1) { const h = (0.10 + 0.55 * clamp((top - f.y) / 2.4)) * (0.6 + 0.6 * s.ext) * s.rt; fibre(L, { ...f, y }, -13, RX - h, s, { col, crimp: cr, amp: 0.08, waves: 0.5, frayB: 0.5 }); fibre(L, { ...f, y }, RX + h, 13, s, { col, crimp: cr, amp: 0.08, waves: 0.5, frayA: 0.5 }); if (f.l === 0 && f.i === 1) L.mark("rt", [RX + h * 0.3, y, 0.6]); if (f.l === 0 && f.i === 3) L.mark("rtTop", [RX, y, 0.6]); return; }
      const b = f.i === 8 ? 1 : f.i === 7 ? -1 : 0, o = b * 0.62 * s.lt * (f.l < 3 ? 1 : 0.3); if (o) { const xa = -5.6, xb = 1.4; L.tube([-13, y, f.z], [xa, y, f.z], f.r, { k: T.collagen, col, amp: 0.08 * cr, waves: 4, seed: f.s, capA: 0, capB: 0 }); L.tube([xa, y, f.z], [xb, y, f.z], f.r, { k: T.collagen, col, bend: [0, o, 0], amp: 0.05, waves: 3, seed: f.s, capA: 0, capB: 0 }); L.tube([xb, y, f.z], [13, y, f.z], f.r, { k: T.collagen, col, amp: 0.08 * cr, waves: 6, seed: f.s, capA: 0, capB: 0 }); } else fibre(L, { ...f, y }, -13, 13, s, { col, crimp: cr, amp: 0.08, waves: 0.5 }); });
    const yl = (MF[7].y + MF[8].y) / 2 + up; L.mark("lt", [-2.1, yl, 0.6]); L.mark("fibre", [5.6, MF[2].y + up, 0.8]);
    for (let i = 0; i < 9; i++) { const X = -7.8 + i * 1.95; if (Math.abs(X - RX) < 0.7) continue; L.tube([X, 3.7, 0.95], [X + 0.3, -3.9, 0.9], 0.075, { k: T.collagen, col: [0.52, 0.50, 0.46], wob: 0.3, seed: i }); if (i === 6) L.mark("tie", [X + 0.15, 0.4, 1.0]); }
    make(91, 24, (R, i) => { const f = MF[Math.floor(R() * 11)], p = [-7.6 + R() * 15.2, f.y + 0.36 + up, 0.86]; L.cell(f.i > 6 ? C.spindle : C.chondrocyte, p, f.i > 6 ? 0.15 : 0.19, { d: [1, 0, 0], asp: f.i > 6 ? 4 : 1.2, col: f.i > 6 ? P.fibro : [0.50, 0.64, 0.72], nc: P.nuc, nuc: 0.6, seed: R() }); });
    vessel(L, [-13, 3.95, 0.9], [13, 3.95, 0.9], 0.24, { t: x.t, seed: 5, rc: 0.16 }); L.mark("ves", [1.6, 3.95, 1.1]); for (let i = 0; i < 6; i++) { const X = -7 + i * 2.6 + 0.2, g = 1.35 + (i < 4 ? 0.75 * s.cells : 0); vessel(L, [X, 3.9, 0.95], [X + 0.45, 3.9 - g, 1.1], 0.12, { t: x.t, seed: 9 + i, bend: [0.25, 0, 0], rc: 0.09 }); }
    if (s.cells > 0.02) { clot(L, 92, [-2.1, yl, 0.45], [2.9, 0.30 * (1 - 0.5 * s.scar) + 0.12, 0.6], { rbcs: s.cells * (1 - 0.8 * s.scar), fibrin: s.cells, plate: s.cells, n: 110, r: 0.13 }); make(93, 7, (R, i) => macrophage(L, [-4.6 + i * 0.85, yl + (R() - 0.5) * 0.3, 1.2], 0.27 * s.cells, { seed: R() })); } make(94, 60, (R, i) => { const g = grow(s.scar, i, 60), p = [-5.0 + R() * 6, yl + (R() - 0.5) * 0.45, 0.9 - R() * 0.7], a = (R() - 0.5) * 1.3; if (g > 0.02) L.tube(V.sub(p, [0.45 * g, a * 0.3, 0]), V.add(p, [0.45 * g, a * 0.3, 0]), 0.065, { k: T.collagen, col: P.scar, wob: 0.3, seed: R() * 9 }); }); make(95, 6, (R, i) => fibroblast(L, [-4.6 + i * 1.0, yl + 0.1 * (R() - 0.5), 1.1], 0.17 * grow(s.scar, i, 6), [1, 0.2, 0], { seed: R() }));
    make(96, 22, (R) => L.cell(C.fat, [-8 + R() * 16, -4.3 - R() * 0.7, 0.8], 0.07 + R() * 0.16, { col: P.syn, op: 0.4, nuc: 0 })); return L;
  },
  labels: {
    healthy: [["Perimeniscal capillaries (periphery)", "ves", "tr", 0], ["Radial tie fibres", "tie", "bl", 0], ["Circumferential collagen bundles", "fibre", "br", 0]],
    loaded: [["Axial load is converted into hoop\ntension in circumferential fibres", "fibre", "br", 0.1], ["Pushed outward", null, "tm", 0.4, 1.2, { color: "fx-force" }]],
    tear: [["Longitudinal tear (red zone)", "lt", "tl", 0.12], ["Radial tear (white zone) cuts the\nhoop fibres: load-bearing is lost", "rt", "br", 0.35]],
    "red-zone-healing": [["Vessels deliver clot, cells and\ngrowth factors → fibrovascular scar", "lt", "bl", 0.12], ["Inner tear: no vessels reach it", "rt", "br", 0.45]],
    "white-zone-no-healing": [["Red-zone tear healed (scar)", "lt", "bl", 0.1, 1.2, { color: "fx-heal" }], ["No blood supply → no clot, no repair\ncells; the tear persists or extends", "rt", "br", 0.35]]
  },
  hud(g, s, x, h) { if (x.stage !== "loaded") return; const l = 26 + 34 * s.load, o = clamp(x.p / 0.1); h.arrow(g, 240, 225, 240 - l, 225, { opacity: o }); h.arrow(g, 560, 225, 560 + l, 225, { opacity: o }); h.arrow(g, 400, 150, 400, 150 - l * 0.7, { opacity: clamp((x.p - 0.35) * 6) }); }
};
export default { meniscus, ligament, tendon, "tendon-continuum": continuum, fascia };
