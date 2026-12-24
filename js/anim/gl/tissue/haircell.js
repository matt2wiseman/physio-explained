/** Inner-ear balance organ (hair cells under a gel cupula) and the vestibular nerve with its Schwann cells. Small overlays compare firing and balance inputs. */
import { T, C, V, P, clamp, lerp, sm, L3, rnd, make, grow, shade, macrophage } from "./kit.js";
import { N } from "./neurokit.js";
import { at, dir, duct, pipe } from "./path.js";
const HC = [0.78, 0.42, 0.34], SUP = [0.30, 0.42, 0.62], ENDO = [0.45, 0.75, 0.95], TC = [0.16, 0.40, 0.82], TF = [0.86, 0.66, 0.30];

/* --- overlays --- */
const NS = "http://www.w3.org/2000/svg", mk = (g, n, a, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; g.appendChild(e); return e; };
function panel(g, h, x, w, H, title) { const o = clamp((x.p - 0.12) / 0.1), q = mk(g, "g", { opacity: (x.still ? 1 : o).toFixed(3), "font-family": "system-ui, sans-serif", transform: "translate(" + (782 - w) + ",62)" }); mk(q, "rect", { width: w, height: H, rx: 9, fill: h.col("stage-bg", 0.82), stroke: h.col("stage-ink", 0.25) }); mk(q, "text", { x: 12, y: 19, "font-size": 13, "font-weight": 650, fill: h.col("stage-ink") }, title); return q; }
/** spike trains of the two ears */
function sidesHud(g, s, x, h) {
  const q = panel(g, h, x, 250, 104, "Resting signal"); [["Healthy ear", 1, "fx-heal"], ["Affected ear", 1 - 0.75 * s.asy, "fx-force"]].forEach(([t, r, c], i) => { const y = 47 + i * 36; mk(q, "text", { x: 12, y: y + 4, "font-size": 13, fill: h.col("stage-ink") }, t); let d = "M100," + (y + 6), gap = 9 / Math.max(0.12, r), off = (x.t * 26) % gap; for (let X = 104 + off; X < 236; X += gap) d += "H" + X.toFixed(1) + "v-17l1.6,17"; mk(q, "path", { d: d + "H238", fill: "none", stroke: h.col(c), "stroke-width": 1.7, "stroke-linejoin": "round" }); });
}
/** what the brain leans on after the loss: true for one-sided and two-sided loss */
function inputsHud(g, s, x, h) {
  const q = panel(g, h, x, 250, 116, "Brain reweights its inputs"); [["Inner ear", 0.32, "fx-force"], ["Vision", lerp(0.5, 0.86, s.comp), "fx-heal"], ["Body sense", lerp(0.5, 0.92, s.comp), "fx-heal"]].forEach(([t, r, c], i) => { const y = 42 + i * 26; mk(q, "text", { x: 12, y: y + 4, "font-size": 13, fill: h.col("stage-ink") }, t); mk(q, "rect", { x: 96, y: y - 5, width: 140, height: 9, rx: 4.5, fill: h.col("stage-ink", 0.16) }); mk(q, "rect", { x: 96, y: y - 5, width: (140 * r).toFixed(1), height: 9, rx: 4.5, fill: h.col(c) }); });
}

/* ------------------------------------------------------------ hair cells */
const NX = 9, SP = 1.42, top = (X) => 0.18 - 0.030 * X * X, nrm = (X) => V.norm([0.06 * X, 1, 0]), HUB = [0.3, -5.4, 0.2];
const LOST = [0.9, 0.12, 0.62, 0.30, 0.95, 0.22, 0.70, 0.38, 0.8]; // order in which cells of a row disappear
const NV = (v) => v === "nerve"; // variant "nerve": the nerve is damaged and the hair cells survive (vestibular neuritis)
const hair = {
  rest: { inf: 0, pr: 0, loss: 0, asy: 0, comp: 0 },
  ends: { healthy: {}, inflammation: { inf: 1, asy: 0.7 }, "endolymph-pressure": { pr: 1, asy: 0.3 }, "hair-cell-loss": { loss: 0.5, asy: 0.8 }, asymmetry: (v) => ({ loss: NV(v) ? 0 : 0.5, asy: 1 }), compensation: (v) => ({ loss: NV(v) ? 0 : 0.5, asy: 0.85, comp: 1 }) },
  cam: { yaw: 0.20, pitch: 0.17, zoom: 1 }, env: (s) => ({ fog: L3([0.016, 0.026, 0.040], [0.050, 0.018, 0.022], 0.75 * s.inf), tint: [0.2, 0.45, 0.6, 0.3], fogA: 7 }),
  build(s, x, L) {
    const move = x.still ? 0.55 : Math.sin(x.t * 1.3), sway = 0.30 * move * (1 - 0.65 * s.pr), rate = 1 - 0.78 * s.asy;
    for (let z = 0; z < 4; z++) for (let i = 0; i < NX; i++) {
      const Z = 0.75 - z * 0.95, X = (i - (NX - 1) / 2) * SP + (z % 2) * SP * 0.5, H = (LOST[i] + z * 0.27) % 1, dead = sm(clamp((s.loss * 1.12 - H) * 7)), n = nrm(X), b0 = [X, top(X), Z], P0 = (h, q = 0) => V.add(b0, V.add(V.mul(n, h), [q, 0, 0])), sick = clamp(0.5 * s.inf + 0.8 * s.pr + 0.5 * s.asy * (dead < 0.1 ? 0.4 : 0));
      /* supporting cells fill the gaps and spread where a hair cell has gone */
      for (const q of [SP * 0.5]) { const w = 0.40 + 0.0 * dead; L.tube(P0(-1.95, q), P0(-0.10, q), 0.34, { r1: w * 0.82, k: T.membrane, col: shade(SUP, 1 - 0.12 * z), seed: i + z }); if (z < 2) L.cell(C.fat, V.add(P0(-1.55, q), [0, 0, 0.30]), 0.17, { d: n, asp: 1.3, col: [0.14, 0.12, 0.42], nuc: 0 }); }
      if (dead > 0.97) { L.tube(P0(-1.95), P0(-0.42), 0.36, { r1: 0.44, k: T.membrane, col: shade(L3(SUP, [0.44, 0.42, 0.50], 0.6), 1 - 0.12 * z), seed: i }); if (z < 2) make(i * 9 + z, 9, (Q) => L.cell(C.clot, P0(-0.1 + 1.3 * Q(), (Q() - 0.5) * 0.9), 0.05 + 0.08 * Q(), { asp: 1.4, col: shade(HC, 0.75), nuc: 0, seed: Q() })); if (z === 0 && i === 5) L.mark("gone", P0(0.0)); if (z === 0 && i === 1) L.mark("gone1", P0(0.0)); }
      else { const k = 1 - 0.6 * dead, col = L3(L3(HC, [0.62, 0.52, 0.52], 0.7 * sick), [0.38, 0.18, 0.16], dead), sw = 1 + 0.10 * s.pr; const flask = (i + z) % 2 === 0; // flask-shaped type I with a nerve cup, straight type II
        const A = P0(-1.45), M = P0(-0.62), E = P0(0.05); L.cell(C.round, A, (flask ? 0.50 : 0.40) * k * sw, { col, nuc: 0.62, nc: [0.22, 0.05, 0.20], seed: i * 0.13 }); L.tube(A, M, (flask ? 0.48 : 0.40) * k * sw, { r1: (flask ? 0.30 : 0.38) * k * sw, k: T.membrane, col, seed: i }); L.tube(M, E, (flask ? 0.30 : 0.38) * k * sw, { r1: 0.40 * k * sw, k: T.membrane, col, seed: i }); L.cell(C.disc, P0(0.09), 0.38 * k, { d: n, asp: 1, col: [0.92, 0.66, 0.52], nuc: 0 }); if (z < 2) L.cell(C.fat, V.add(A, [0, 0.03, 0.34 * k]), 0.24 * k, { d: n, asp: 1.15, col: [0.24, 0.07, 0.30], nuc: 0 });
        if (z === 0 && i === 3) L.mark("hc", P0(-0.9)); if (z === 0 && i === 5) L.mark("hc5", P0(-0.6)); if (z === 0 && i === 6) L.mark("sup", P0(-0.9, SP * 0.5));
        /* hair bundle: staircase of stereocilia and one tall kinocilium */
        const tilt = sway + 0.55 * s.pr * Math.sin(i * 2.3 + z) + 0.7 * dead * Math.sin(i * 5), hgt = 1 - 0.55 * dead - 0.12 * s.pr; for (let c = 0; c < (z < 3 ? 7 : 5); c++) for (const e of z < 2 ? [-0.11, 0.11] : [0]) { const q = -0.27 + c * 0.082, h = (0.42 + 0.135 * c) * hgt * (1 - 0.4 * dead * ((c * 7 + i) % 3)), sp = 0.10 * s.pr * (c - 3), r0 = V.add(P0(0.10, q), [0, 0, e]); L.tube(r0, V.add(V.add(r0, V.mul(n, h)), [(tilt + sp) * h, -Math.abs(tilt) * 0.12 * h, 0]), 0.034, { k: T.filament, col: L3([0.98, 0.80, 0.52], [0.60, 0.50, 0.46], Math.max(dead, 0.5 * s.pr)), seed: c, bend: [tilt * 0.08, 0, 0] }); }
        const kb = P0(0.10, 0.34), kt = V.add(V.add(kb, V.mul(n, 1.62 * hgt)), [tilt * 1.55, 0, 0]); L.tube(kb, kt, 0.045, { k: T.filament, col: [1, 0.90, 0.66], bend: [tilt * 0.12, 0, 0] }); L.cell(C.round, kt, 0.07, { col: [1, 0.90, 0.66], nuc: 0 }); if (z === 0 && i === 2) L.mark("bun", V.add(P0(0.75), [0.1, 0, 0.1])); if (z === 0 && i === 5) L.mark("bun5", V.add(P0(0.8), [0.1, 0, 0.1]));
      }
      /* nerve fibre to each cell */
      if (z < 3) { const f = 1 - 0.75 * dead, hot = s.inf, bx = P0(-1.88), path = [V.add(bx, [0, 0.10, 0.05]), V.add(bx, [HUB[0] * 0.04 - X * 0.03, -0.55, 0.05]), [X * 0.62, -3.6, 0.2 - z * 0.2], [HUB[0] + X * 0.13, HUB[1], 0.3 - z * 0.25]], col = L3(L3(TF, [0.95, 0.20, 0.10], 0.70 * hot), [0.44, 0.34, 0.34], dead); duct(L, path, (0.085 + 0.05 * hot) * f, { k: T.axon, col, n: 7, seed: i, from: 0.18 * dead, gl: 0 }); if (dead < 0.5) { for (let j = 0; j < 5; j++) { const a = -1.2 + j * 0.6; L.tube(P0(-1.95), V.add(P0(-1.50), [Math.sin(a) * 0.50, 0.05 + 0.25 * Math.abs(Math.sin(a)), Math.cos(a) * 0.36]), 0.06, { r1: 0.035, k: T.axon, col, bend: [Math.sin(a) * 0.16, -0.1, Math.cos(a) * 0.12], seed: j }); } }
        for (const [a, b] of [[0.52, 0.66], [0.70, 0.84]]) duct(L, [a, (a + b) / 2, b].map((u) => at(path, u)), 0.17 * f * (1 + 0.3 * hot), { k: T.myelin, col: L3(N.myelin, [0.85, 0.36, 0.26], 0.6 * hot), n: 2, x: 0.5 * dead, seed: i }); if (z === 0 && i === 6) L.mark("nf", V.add(at(path, 0.62), [0, 0, 0.15])); if (z === 0 && i === 2) L.mark("nf2", V.add(at(path, 0.62), [0, 0, 0.15]));
        const h = (i * 0.618 + z * 0.37) % 1; if (dead < 0.3 && z < 2) for (let j = 0; j < 2; j++) { const u = x.still ? (0.2 + 0.7 * h + j * 0.4) % 1 : (x.t * 0.75 + h + j * 0.5) % 1; if ((h + j * 0.5) % 1 < rate) L.cell(C.round, at(path, u), 0.155, { col: N.spark, nuc: 0, gl: 2.3 }); } }
    }
    /* basement membrane and tissue below */
    for (let i = 0; i < 5; i++) L.tube([-11, top(11) + 0.4, 0.4 - i * 0.7], [11, top(11) + 0.4, 0.4 - i * 0.7], 0.07, { k: T.collagen, col: [0.52, 0.40, 0.46], bend: [0, 3.15 / 1 * 0.93 - 1.72, 0], seed: i });
    for (let i = 0; i < 16; i++) L.tube([-12, -3.0 - (i % 6) * 0.42, -1.4 - (i % 4) * 0.4], [12, -3.3 - (i % 5) * 0.42, -1.2 - (i % 3) * 0.4], 0.07, { k: T.collagen, col: [0.42, 0.32, 0.40], amp: 0.14, waves: 6, ph: i * 1.9, seed: i }); pipe(L, [[-10.5, -3.4, 0.6], [-6, -3.75, 0.5], [-3.6, -4.6, 0.3], [-2.6, -5.8, 0.2]], 0.25 * (1 + 0.6 * s.inf), { t: x.t, seed: 4, k: T.vessel, rc: 0.17 }); pipe(L, [[10.5, -3.6, 0.6], [6.4, -3.9, 0.5], [4.2, -4.8, 0.3], [3.4, -5.9, 0.2]], 0.24 * (1 + 0.6 * s.inf), { t: x.t, seed: 5, k: T.vessel, rc: 0.17 });
    /* cupula gel, endolymph and the membrane that holds it */
    const cy = 1.55 + 0.05 * move; for (let i = 0; i < 7; i++) { const X = (i - 3) * 1.65; L.cell(C.fat, [X + 0.45 * sway * (1.4 - Math.abs(i - 3) * 0.2), top(X) + 1.15 + 0.35 * (1 - Math.abs(i - 3) / 3.5) - 0.18 * s.pr, -0.2], 0.95 * (1 - 0.03 * (i - 3) ** 2), { asp: 1.35, col: [0.50, 0.68, 0.46], op: 0.15, nuc: 0, seed: i }); } L.mark("cup", [-3.6 + 0.4 * sway, 1.35, 0.5]);
    const roof = (X) => 2.95 - 0.012 * X * X + s.pr * 1.05 * Math.exp(-((X / 4.6) ** 2)); for (let i = 0; i < 19; i++) for (let z = 0; z < 3; z++) { const X = -9.9 + i * 1.1 + (z % 2) * 0.5, st = 1 + 0.32 * s.pr * Math.exp(-((X / 4.6) ** 2)); L.cell(C.fat, [X, roof(X), 0.6 - z * 0.95], 0.15 / st, { d: [1, (roof(X + 0.2) - roof(X - 0.2)) / 0.4, 0], asp: 4.4 * st * st, col: L3([0.66, 0.42, 0.52], [0.90, 0.46, 0.42], 0.6 * s.pr), nuc: 0, seed: i }); if (z === 0 && i % 2 === 0) L.cell(C.fat, [X, roof(X) + 0.02, 0.72], 0.12, { asp: 1.9, col: [0.28, 0.12, 0.40], nuc: 0 }); } L.mark("roof", [2.6, roof(2.6), 0.8]);
    make(21, 120, (Q, i) => { const on = i < 46 ? 1 : grow(s.pr, i - 46, 74); if (on < 0.03) return; const X = (Q() - 0.5) * 17, y = lerp(top(X) + 1.2, roof(X) - 0.25, Q()), r = (0.045 + 0.10 * Q() * (0.3 + s.pr)) * on; L.cell(C.fat, [X + 0.35 * sway + 0.05 * Math.sin(x.t + i), y + 0.05 * Math.cos(x.t * 0.8 + i), 0.9 - 1.6 * Q()], r, { col: ENDO, nuc: 0, op: 0.72, gl: 0.3 }); }); L.mark("endo", [3.4, 2.2, 0.8]);
    /* inflammation gathers around the nerve */
    make(22, 24, (Q, i) => { const g = grow(s.inf, i, 24), a = Q() * 6.28, h = [i % 2 ? 6.0 : -5.6, -3.9, 0.7], e = [(Q() - 0.5) * 8.5, -2.55 - 1.7 * Q(), 0.75 + 0.35 * Q()], p = V.add(L3(h, e, g), [0.07 * Math.sin(x.t * 0.7 + a), 0.05 * Math.cos(x.t * 0.6 + a), 0]); if (g < 0.03) return; if (i % 4 === 0) macrophage(L, p, 0.38 * g, { seed: Q() }); else L.cell(C.round, p, 0.23 * g, { col: TC, nuc: 0.74, nc: [0.05, 0.05, 0.30], seed: Q() }); if (i === 5) L.mark("tc", p); });
    make(23, 60, (Q, i) => { const g = grow(s.inf, i, 60), u = (Q() + x.t * 0.07) % 1; if (g > 0.03) L.cell(C.round, [(Q() - 0.5) * 11, -4.2 + 2.8 * u, 1.1], 0.05 * g, { col: [1, 0.35, 0.10], nuc: 0, gl: 1.4 }); }); return L;
  },
  labels: {
    healthy: [["Hair bundle", "bun", "tl", 0, 0.48], ["Hair cell", "hc", "bl", 0, 0.48], ["Nerve fibre", "nf", "br", 0, 0.48], ["Gel cupula", "cup", "tl", 0.54], ["Endolymph", "endo", "tr", 0.54], ["Supporting cell", "sup", "br", 0.54]],
    inflammation: [["Nerve swells", "nf", "br", 0.1], ["Immune cells gather", "tc", "bl", 0.4]],
    "endolymph-pressure": [["Too much endolymph", "endo", "tr", 0.08], ["Membrane stretches", "roof", "tl", 0.35], ["Hair bundles pushed\nout of line", "bun5", "br", 0.6]],
    "hair-cell-loss": [["Hair cell lost", "gone", "tr", 0.12], ["Nerve signal falls", "nf2", "bl", 0.45]],
    asymmetry: [["Fewer signals from\nthis ear", "nf2", "bl", 0.1]],
    compensation: (v) => (NV(v) ? [["Nerve signal may stay weaker", "nf2", "bl", 0.1]] : [["Lost hair cells\ndo not grow back", "gone1", "bl", 0.1]])
  },
  hud(g, s, x, h) {
    if (x.stage === "asymmetry") sidesHud(g, s, x, h); else if (x.stage === "compensation") inputsHud(g, s, x, h);
    else if (x.stage === "endolymph-pressure") { const o = clamp(x.p / 0.12), l = 16 + 22 * s.pr; for (const [X, a] of [[300, -0.35], [400, 0], [500, 0.35]]) h.arrow(g, X, 118, X + Math.sin(a) * l * 1.5, 118 - Math.cos(a) * l * 1.5, { opacity: o }); }
  }
};

/* ----------------------------------------------------- vestibular schwannoma */
const TUM = [0.5, -0.1, 0.35], FX = [[2.2, -0.2, 0], [1.25, 0.45, 1], [0.35, 0.75, 2], [-0.55, 0.65, 3], [-1.45, 0.5, 4], [-2.35, 0.0, 5], [1.7, -1.3, 6], [0.6, -1.5, 7], [-0.5, -1.5, 8], [-1.7, -1.4, 9]], GAPS = 2.3;
const nerve8 = {
  rest: { tum: 0, sq: 0, tx: 0, asy: 0, comp: 0, dmg: 0 },
  ends: { healthy: {}, "schwann-overgrowth": { tum: 0.62 }, "nerve-compression": { tum: 1, sq: 1, asy: 0.7, dmg: 1 }, treatment: { tum: 0.34, tx: 1, sq: 0.15, asy: 0.9, dmg: 1 }, compensation: { tum: 0.30, tx: 1, sq: 0.1, asy: 0.9, dmg: 1, comp: 1 } },
  cam: { yaw: 0.22, pitch: 0.15, zoom: 1 }, env: (s) => ({ fog: L3([0.020, 0.022, 0.036], [0.036, 0.018, 0.026], 0.6 * s.sq), tint: [0.3, 0.35, 0.55, 0.3], fogA: 7 }),
  build(s, x, L) {
    const rx = 3.5 * Math.cbrt(s.tum), ry = 2.15 * Math.cbrt(s.tum); // mass
    for (const e of [1, -1]) L.block(4, { c: [0, e * 5.0, -1.1], h: [10.5, 1.15, 2.0], yt: e > 0 ? 9 : -3.92, yb: -9, A: [0.40, 0, 0, 0], E: [0.9, 0, 0, 0] }); for (let i = 0; i < 14; i++) for (const e of [1, -1]) L.tube([-12, e * (3.72 - (i % 2) * 0.12), 0.9 - i * 0.22], [12, e * (3.72 - (i % 2) * 0.12), 0.9 - i * 0.22], 0.14, { k: T.collagen, col: [0.60, 0.46, 0.44], amp: 0.05, waves: 9, ph: i, seed: i, capA: 0, capB: 0 }); L.mark("bone", [4.6, 3.85, 0.9]);
    const Y = (y, z, X) => { const u = (X - TUM[0]) / (rx * 1.12 + 0.35), w = s.tum > 0.01 ? Math.sqrt(Math.max(0, 1 - u * u * 0.85)) * Math.exp(-0.2 * u * u) : 0, d = V.norm([0, y - TUM[1] + (Math.abs(y) < 0.4 ? 0.7 : 0), z < 0 ? -0.9 : 0.35]), R = ry * w; const base = Math.hypot(y - TUM[1], z - TUM[2]), push = Math.max(0, R + 0.32 - base * 0.55) * (R > 0.02 ? clamp(w * 1.6) : 0); return [X, clamp(y + d[1] * push, -3.35, 3.35), z + d[2] * push * 0.75]; };
    FX.forEach(([y, z, i]) => {
      const lost = s.dmg * (i === 2 || i === 7 ? 1 : 0), pts = Array.from({ length: 17 }, (_, j) => Y(y, z, -10.4 + j * 1.3)), sq = s.sq, col = L3(N.axon, [0.48, 0.32, 0.28], 0.6 * lost), U = (X) => (X + 10.4) / 20.8, off = (i * 0.83) % GAPS;
      const thin = (u) => 0.15 * (1 - 0.35 * sq * Math.exp(-(((u - U(TUM[0])) / 0.13) ** 2))) * (1 - 0.35 * lost); if (lost > 0.9) { for (let j = 0; j < 17; j++) L.cell(C.fat, at(pts, U(TUM[0] - 1.4 + j * 0.62)), 0.13, { d: [1, 0.2, 0], asp: 1.5, col: [0.50, 0.32, 0.26], nuc: 0, seed: j }); duct(L, pts, thin, { k: T.axon, col, n: 18, to: 0.40, cap: 1, seed: i }); } else duct(L, pts, thin, { k: T.axon, col, n: 30, seed: i });
      for (let q = -5; q < 5; q++) { const x0 = q * GAPS + off, x1 = x0 + GAPS - 0.24, m = (x0 + x1) / 2; if (x0 < -10.3 || x1 > 10.3) continue; const near = Math.exp(-(((m - TUM[0]) / 2.6) ** 2)), strip = clamp(Math.max(0.95 * s.dmg * near * (0.45 + 0.55 * sq) * (0.6 + 0.4 * ((i * 0.618) % 1)), lost * (m > -1.5 ? 0.9 : 0))), seg = [0, 0.33, 0.67, 1].map((k) => at(pts, U(lerp(x0, x1, k)))); if (strip < 0.88) duct(L, seg, 0.36 * (1 - 0.25 * sq * near), { k: T.myelin, col: L3(N.myelin, [0.62, 0.42, 0.34], strip * 0.6), x: strip, n: 4, seed: i + q }); if (strip < 0.35) for (const e of [seg[0], seg[3]]) L.cell(C.fat, e, 0.352 * (1 - 0.25 * sq * near), { d: V.sub(seg[3], seg[0]), asp: 0.28, col: N.myelin, nuc: 0 }); if (z > -0.9) { const c = at(pts, U(m)); L.cell(C.fat, V.add(c, [0, 0.12, 0.33 * (1 - 0.2 * strip)]), 0.17, { d: V.sub(seg[3], seg[0]), asp: 2.1, col: [0.36, 0.28, 0.62], nuc: 0, seed: q }); if (i === 4 && q === -2) L.mark("sch", V.add(c, [0, 0.1, 0.45])); if (i === 5 && q === 1) L.mark("ax", V.add(at(pts, U(x0 - 0.12)), [0, 0, 0.15])); } }
      if (i === 1) L.mark("sqz", at(pts, U(TUM[0] - 0.3))); if (i === 0) L.mark("sqz0", V.add(at(pts, U(TUM[0] + 0.4)), [0, 0, 0.15])); if (i === 7 || i === 2) L.mark("lost" + i, V.add(at(pts, U(4.0)), [0, 0, 0.1])); if (i === 5) L.mark("ok", V.add(at(pts, U(2.6)), [0, 0, 0.3]));
      const h = (i * 0.618) % 1; for (let j = 0; j < 2; j++) { const u = x.still ? (h + j * 0.5) % 1 : (x.t * 0.32 + h + j * 0.5) % 1, slow = s.asy * ((h + j * 0.37) % 1) > 0.32; if (lost > 0.4 || (slow && u > U(TUM[0] - rx * 0.6)) || z < -1) continue; L.cell(C.round, at(pts, u), 0.24, { col: N.spark, nuc: 0, gl: 2.3 }); }
    });
    /* tumour: swirling bundles of Schwann cells in a thin capsule, with its own vessels */
    if (s.tum > 0.02) {
      const n = 230, dull = s.tx, tc = L3([0.36, 0.34, 0.74], [0.46, 0.42, 0.46], 0.8 * dull); make(31, n, (Q, i) => { const g = clamp((s.tum * 1.2 - (i / n) * 0.25) * 6), a = Q() * 6.28, u = Q() * 2 - 1, q = Math.cbrt(0.35 + 0.65 * Q()), w = Math.sqrt(1 - u * u), p = V.add(TUM, [Math.cos(a) * w * q * rx, u * q * ry, Math.abs(Math.sin(a) * w) * q * ry * 0.95 - 0.1]), sw = Math.sin(p[0] * 1.3) + Math.cos(p[1] * 1.6), d = [Math.cos(sw), Math.sin(sw), 0.35 * (Q() - 0.5)]; if (g < 0.05) return; if (dull > 0.4 && i % 4 === 0) L.cell(C.clot, p, 0.14, { col: [0.50, 0.38, 0.34], nuc: 0, seed: Q() }); else L.cell(C.spindle, p, 0.25 * g * (1 - 0.15 * dull), { d, asp: 3.3, col: shade(i % 3 ? tc : L3(tc, [0.62, 0.40, 0.70], 0.6), 0.85 + 0.3 * Q()), nuc: 0.72, nc: [0.12, 0.05, 0.34], seed: Q() }); });
      L.cell(C.round, V.add(TUM, [0, 0, -0.2]), ry * 0.84, { col: shade(tc, 0.6), nuc: 0 }); L.cell(C.fat, V.add(TUM, [0, 0, 0.1]), ry * 1.06, { asp: rx / Math.max(0.01, ry), col: [0.80, 0.62, 0.66], op: 0.20, nuc: 0 }); for (let i = 0; i < 4; i++) { const a = [2.6, 0.5, -0.6, -2.5][i]; pipe(L, [0, 0.4, 0.75, 1].map((k) => V.add(TUM, [Math.cos(a + k * 0.8) * rx * (1 - 0.75 * k), Math.sin(a + k * 0.8) * ry * (1 - 0.7 * k), ry * (0.35 + 0.72 * Math.sqrt(k))])), 0.10 * (1 - 0.6 * dull), { k: T.vessel, seed: i, t: x.t, rc: 0.07, endo: 0 }); }
    } L.mark("tum", V.add(TUM, [0.5, 0.35 * ry, ry * 0.95])); L.mark("tumb", V.add(TUM, [0.3, -0.5 * ry, ry * 0.8]));
    if (s.tx > 0.02) make(33, 7, (Q, i) => { const g = grow(s.tx * (1 - 0.6 * s.comp), i, 7), a = i * 0.9 + 0.3; if (g > 0.03) macrophage(L, V.add(TUM, [Math.cos(a) * (rx + 0.35), Math.sin(a) * (ry + 0.3), 0.9]), 0.36 * g, { seed: Q() }); });
    pipe(L, [[-11, -3.0, 0.9], [-5, -3.2, 0.9], [0, -3.35, 1.0], [5, -3.1, 0.9], [11, -3.25, 0.9]], 0.20 * (1 - 0.35 * s.sq), { t: x.t, k: T.vessel, seed: 8, rc: 0.14 }); return L;
  },
  labels: {
    healthy: [["Schwann cell", "sch", "bl", 0, 0.48], ["Balance nerve fibre", "ax", "br", 0, 0.48], ["Bony canal", "bone", "tr", 0.54], ["Signals travel to the brain", "ax", "br", 0.54]],
    "schwann-overgrowth": [["Schwann cells multiply", "tum", "tr", 0.12], ["Benign tumour", "tumb", "br", 0.5]],
    "nerve-compression": [["Fibres squeezed and thinned", "sqz0", "tr", 0.1], ["Signals slow or stop", "ok", "br", 0.45, 1.2, { color: "fx-force" }]],
    treatment: [["Tumour controlled\nor removed", "tum", "tr", 0.12], ["Some fibres stay damaged", "lost7", "br", 0.48]],
    compensation: [["One-sided signal remains", "ok", "br", 0.12]]
  },
  hud(g, s, x, h) { if (x.stage === "compensation") inputsHud(g, s, x, h); }
};
export default { "vestibular-hair-cell": hair, "cochlear-schwann": nerve8 };
