/** Alveoli cut open: each air sac is a bowl facing the viewer, sharing thin walls (septa) packed with capillaries. Blood enters blue-purple on the left and leaves red on the right. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, fibroblast } from "./kit.js";
import { nearest } from "./path.js";
const BLUE = [0.17, 0.08, 0.34], RED = [0.64, 0.05, 0.04], RBLUE = [0.20, 0.07, 0.36], RRED = [0.72, 0.045, 0.03], PINK = [0.74, 0.40, 0.36], TAU = Math.PI * 2;
// centre x, y, weight; the five central sacs are the ones that fill, collapse or merge
const SACS = [[-0.35, 0.15, 0.6], [-4.0, 1.75, 0.2], [3.55, 1.35, 0.5], [-3.3, -2.45, 0.3], [1.7, -3.05, 0.1], [0.1, 3.95, 0], [5.3, -2.35, 0.3], [-7.1, -0.75, 0.1], [7.6, 1.15, 0.2], [-7.4, 3.6, 0], [4.2, 4.9, 0], [-6.9, -4.6, 0], [-1.1, -5.7, 0], [4.0, -6.1, 0], [8.8, -4.4, 0], [-3.4, 5.6, 0], [8.0, 4.9, 0], [-11, 1.4, 0], [-10.6, -3.4, 0], [11.4, -1.6, 0]];
const NA = 56, SEEN = 11, COLL = [1, 0, 0.45, 1, 0.9, 0, 0, 0.6, 0, 0, 0], FILL = [1, 0.7, 0.45, 1, 1, 0.3, 0.7, 0.85, 0.2, 0.3, 0.2], BROKEN = [[0, 2], [0, 4], [2, 6], [4, 6], [0, 1], [1, 3], [2, 8]];
const isBroken = (i, j) => { const n = BROKEN.findIndex((b) => (b[0] === i && b[1] === j) || (b[0] === j && b[1] === i)); return n; };
const oxy = (X) => sm(seg(X, -5.2, 4.6));
const alveolus = {
  rest: { sept: 0.16, bact: 0, exu: 0, oed: 0, surf: 1, coll: 0, fib: 0, holes: 0, clot: 0, perf: 1, oxy: 1, neut: 0, mac: 0.35, red: 0, breath: 1, inter: 0, open: 0, t2: 0 },
  ends: {
    healthy: {}, infection: { bact: 1, red: 0.6, neut: 0.35, mac: 1, sept: 0.22, surf: 0.8, oxy: 0.8 }, exudate: { bact: 0.7, red: 1, exu: 1, neut: 1, mac: 0.7, sept: 0.26, surf: 0.3, oxy: 0.35, breath: 0.5 },
    oedema: { oed: 1, sept: 0.34, inter: 1, surf: 0.3, oxy: 0.4, breath: 0.5, red: 0.3 }, "surfactant-loss": { surf: 0, sept: 0.24, coll: 0.28, breath: 0.45, oxy: 0.65, t2: -1, red: 0.25 }, collapse: { surf: 0, coll: 1, sept: 0.26, breath: 0.35, oxy: 0.35, red: 0.4 },
    fibrosis: { fib: 1, sept: 0.62, surf: 0.5, oxy: 0.35, breath: 0.25, perf: 0.55, mac: 0.7 }, "wall-destruction": { holes: 1, sept: 0.12, surf: 0.6, perf: 0.6, oxy: 0.55, breath: 0.3, mac: 1, neut: 0.25 }, "embolic-dead-space": { clot: 1, perf: 0, oxy: 0.1, sept: 0.14 },
    recruitment: { open: 1, surf: 0.6, sept: 0.22, coll: 0, breath: 1.5, oxy: 0.85, red: 0.2 }, recovery: { surf: 1, sept: 0.17, t2: 1, mac: 0.6, breath: 1.1 }
  },
  cam: (s) => ({ yaw: 0.20, pitch: 0.16, zoom: 1.0 }), env: { fog: [0.030, 0.016, 0.022], tint: [0.55, 0.28, 0.28, 0.22], fogA: 6.5 },
  build(s, x, L) {
    const br = x.still ? 0 : Math.sin(x.t * 1.35), R0 = rnd(3), full = clamp(s.exu + s.oed);
    // power diagram: collapsed sacs shrink and their neighbours are pulled wider
    const S = SACS.map(([X, Y, w], i) => { const c = (COLL[i] || 0) * s.coll, f = ((i * 7) % 5) / 5; return { X: X * (1 + 0.010 * br * s.breath), Y: Y * (1 + 0.010 * br * s.breath), w: w - 5.6 * c + (i === 1 || i === 2 ? 1.2 * s.coll : 0) + s.fib * (f - 0.5) * 5 + (s.breath * 0.35 * br) * (1 - c), c, i, fill: FILL[i] || 0 }; });
    const edges = [], vis = S.slice(0, 19);
    for (const a of vis) {
      a.r = []; a.j = []; a.in = []; a.low = [];
      for (let q = 0; q <= NA; q++) { const th = (q / NA) * TAU, dx = Math.cos(th), dy = Math.sin(th); let m = 9, mj = -1; for (const b of S) { if (b === a) continue; const ex = b.X - a.X, ey = b.Y - a.Y, dn = dx * ex + dy * ey; if (dn < 0.05) continue; const d = (ex * ex + ey * ey + a.w - b.w) / (2 * dn); if (d < m) { m = Math.max(0.25, d); mj = b.i; } } a.r.push(m); a.j.push(mj); }
      // inner rim: round the corners, take off half the septum
      for (let q = 0; q <= NA; q++) { let sum = 0, wt = 0; for (let k = -4; k <= 4; k++) { const w = 5 - Math.abs(k); sum += w / a.r[(q + k + NA) % NA]; wt += w; } const smth = Math.min(a.r[q], wt / sum), n = isBroken(a.i, a.j[q]), th = (q / NA) * TAU, wob = 0.05 * Math.sin(th * 5 + a.i) + s.fib * 0.16 * Math.sin(th * 3 + a.i * 2) + a.c * 0.16 * Math.sin(th * 7 + a.i); a.in.push(Math.max(0.12, smth * (1 - 0.10 * (1 - s.holes)) - s.sept * (1 + 1.1 * a.c) - wob * 0.8)); a.low.push(n < 0 ? 0 : grow(s.holes, n, BROKEN.length, 0.5)); }
      for (let k = 0; k < 2; k++) { const l = a.low.slice(); for (let q = 0; q <= NA; q++) a.low[q] = (l[(q + NA - 1) % NA] + l[q] * 2 + l[(q + 1) % NA]) / 4; a.low[NA] = a.low[0]; }
      a.dep = 2.0 * (1 - 0.35 * a.c); a.rim = (q) => -a.low[q] * (1.80 + 0.16 * Math.sin(q * 1.7 + a.i)); a.mean = a.in.reduce((p, q) => p + q, 0) / NA;
      let st = 0; for (let q = 1; q <= NA; q++) if (a.j[q] !== a.j[st] || q === NA) { const j = a.j[st]; if (j > a.i && q - st > 1) { const pt = (n) => [a.X + Math.cos(n / NA * TAU) * a.r[n], a.Y + Math.sin(n / NA * TAU) * a.r[n], 0]; edges.push({ a: pt(st), b: pt(q - 1), i: a.i, j, low: Math.max(...a.low.slice(st, q)) }); } st = q; }
    }
    const pt = (a, u, v) => { const q = Math.min(NA, Math.round(u * NA)), th = u * TAU, an = v * Math.PI / 2, rr = a.in[q] * Math.pow(Math.cos(an), 0.55), rz = a.rim(q), wr = a.c * 0.10 * Math.sin(th * 9 + v * 9); return [a.X + Math.cos(th) * (rr + wr), a.Y + Math.sin(th) * (rr + wr), lerp(rz, -a.dep, Math.pow(Math.sin(an), 1.0)) + 0.10 * Math.sin(th * 3 + a.i) * Math.sin(an) * Math.cos(an)]; };
    const wall = L3(L3(PINK, [0.72, 0.22, 0.18], s.red * 0.7), [0.66, 0.50, 0.44], s.fib * 0.8), cutc = L3(L3([0.72, 0.34, 0.32], [0.64, 0.14, 0.12], s.red * 0.6), [0.55, 0.33, 0.27], s.fib * 0.9);
    const oxAt = (X) => clamp(oxy(X) * s.oxy + 0.02);
    for (const a of vis) {
      if (Math.abs(a.X) - Math.max(...a.r) > 9.4 || Math.abs(a.Y) - Math.max(...a.r) > 5.6) continue; // out of frame
      const cc = L3(wall, [0.48, 0.16, 0.20], a.c * 0.7); L.sheet(NA, 9, (u, v) => pt(a, u, v), { k: 4, col: (u, v) => shade(cc, 1 - 0.25 * v), uv: (u, v) => { const e = v * 1.5708, r = (Math.pow(Math.max(0, Math.cos(e)), 0.55) + 1 - Math.sin(e)) * 3.3 * Math.max(0.6, a.mean / 2); return [Math.cos(u * TAU) * r + 40, Math.sin(u * TAU) * r + 40]; }, seed: a.i * 1.7, x: (u) => oxAt(a.X + Math.cos(u * TAU) * a.mean), y: Math.max(0, s.perf * (1 - 0.6 * s.fib)) });
      L.sheet(NA, 3, (u, v) => { const q = Math.round(u * NA), th = u * TAU, r = lerp(a.in[q], Math.max(a.r[q], a.r[(q + 1) % NA], a.r[(q + NA - 1) % NA]) + 0.03, v), z = a.rim(q) + 0.10 * Math.sin(Math.min(1, v * 1.5) * 1.57) - (v > 0.99 ? 0.04 : 0); return [a.X + Math.cos(th) * r, a.Y + Math.sin(th) * r, z]; }, { k: s.fib > 0.35 ? 3 : 0, col: L3(cutc, [0.46, 0.12, 0.16], a.c * 0.7), us: 14, vs: 0.8 + 2 * s.sept, seed: a.i });
    }
    if (s.holes > 0.02) L.sheet(2, 2, (u, v) => [-11 + 22 * u, 7 - 14 * v, -2.35], { k: 0, col: [0.42, 0.20, 0.20], us: 9, vs: 6 });
    // capillaries lie along every septum; red cells squeeze through in single file
    edges.forEach((e, n) => {
      const d = V.sub(e.b, e.a), len = V.len(d); if (len < 0.7 || e.low > 0.45 || Math.abs((e.a[0] + e.b[0]) / 2) > 9 || Math.abs((e.a[1] + e.b[1]) / 2) > 5.2) return; const [p, q] = e.a[0] <= e.b[0] ? [e.a, e.b] : [e.b, e.a], keep = 1 - 0.75 * s.fib * (n % 3 === 0 ? 0 : 1), r = 0.17 * keep * (0.8 + 0.2 * s.perf) * (1 + 0.15 * s.red), z = 0.13 + 0.05 * s.inter, N = [-(q[1] - p[1]) / len, (q[0] - p[0]) / len, 0]; if (r < 0.05) return;
      const at = (u) => V.add(L3(p, q, u), V.add(V.mul(N, 0.10 * Math.sin(u * 6.3 + n)), [0, 0, z])), K = Math.max(2, Math.round(len / 0.9)), ox = oxAt((p[0] + q[0]) / 2);
      for (let k = 0; k < K; k++) { const o2 = oxAt(at((k + 0.5) / K)[0]); L.tube(at(k / K), at((k + 1) / K), r, { k: T.vessel, col: L3([0.52, 0.42, 0.44], L3(BLUE, RED, o2), 0.35 + 0.65 * s.perf), op: 0.55, seed: n, capA: 0, capB: 0 }); }
      const m = Math.max(2, Math.round(len / 0.30)); for (let i = 0; i < m; i++) { const g = grow(s.perf, (i * 5) % m, m, 0.4); if (g < 0.05) continue; const u = ((i + 0.3 * R0()) / m + (x.still ? 0 : x.t * 0.22 / len)) % 1, w = at(u); L.cell(C.rbc, V.add(w, [0, 0, 0.02]), r * 0.86 * g, { d: [0.8, 0.35 * Math.sin(i * 2.1), 0.75], col: L3(RBLUE, RRED, oxAt(w[0])), nuc: 0 }); }
      if (n === 1) L.mark("capB", at(0.5)); if (Math.abs((p[0] + q[0]) / 2 - 2) < 1.7 && Math.abs((p[1] + q[1]) / 2 - 1.2) < 2.2) L.mark("cap", at(0.45)); nearest(L, "capL", at(0.3), [-5.4, -1.2]); nearest(L, "capT", at(0.5), [-2.6, 2.0]);
      // interstitial fluid and scar inside the wall
      make(70 + n, Math.round(len * 6), (R, i, k = R(), h = R(), ff = R()) => { const w = V.add(at(k), V.mul(N, (h - 0.5) * 2 * s.sept)); if (s.inter > 0.05 && i % 3 === 0) L.cell(C.fat, V.add(w, [0, 0, 0.05]), (0.08 + 0.10 * ff) * s.inter, { col: [0.62, 0.70, 0.78], op: 0.5, nuc: 0 }); const g = grow(s.fib, i, len * 6); if (g > 0.03) { const D = V.mul(V.norm(V.add(V.mul(d, 1 / len), [0, 0, 0])), 0.55 * g), t = V.mul(N, (ff - 0.5) * 0.5); L.tube(V.sub(w, V.add(D, t)), V.add(V.add(w, V.add(D, t)), [0, 0, 0.12]), 0.05, { k: T.collagen, col: L3(P.scar, [0.74, 0.56, 0.44], ff), wob: 0.3, seed: ff * 9 }); if (i % 9 === 4) { fibroblast(L, V.add(w, [0, 0, 0.18]), 0.15 * g, d, { col: i % 2 ? P.myo : P.fibro, asp: 4, seed: ff }); if (!L.m.fib || Math.abs(w[0] - 1.5) + Math.abs(w[1] - 1) < Math.abs(L.m.fib[0] - 1.5) + Math.abs(L.m.fib[1] - 1)) L.mark("fib", w); } } });
    });
    L.mark("space", [S[0].X - 0.3, S[0].Y - 0.1, -1.7]); L.mark("sep", [vis[0].X + vis[0].in[6] * Math.cos(6 / NA * TAU) + 0.1, vis[0].Y + vis[0].in[6] * Math.sin(6 / NA * TAU), 0.05]); L.mark("t1", pt(vis[2], 0.42, 0.35)); L.mark("broken", [1.5, 0.4, -1.4]);
    for (const a of vis.slice(0, SEEN)) {
      const R = rnd(a.i + 40), nn = 3;
      // type II cells: plump, granular, in the corners
      for (let k = 0; k < nn; k++) { const u = (k + 0.25 + 0.5 * R()) / nn, q = pt(a, u, 0.20 + 0.10 * R()), sd = R(), c = [a.X, a.Y, -0.6], p = V.add(q, V.mul(V.norm(V.sub(c, q)), 0.10)); if (a.low[Math.round(u * NA)] > 0.3) continue; const rr = (0.27 + 0.05 * Math.max(0, s.t2)) * (1 - 0.45 * a.c) * (1 + 0.2 * s.fib); L.cell(C.cuboid, p, rr, { d: V.sub(c, q), asp: 0.9, col: L3([0.34, 0.50, 0.66], [0.40, 0.36, 0.38], Math.max(0, -s.t2)), nuc: 0.42, nc: [0.10, 0.08, 0.30], seed: sd }); for (let m = 0; m < 5; m++) { const an = m * 1.26; L.cell(C.round, V.add(p, [Math.cos(an) * rr * 0.62, Math.sin(an) * rr * 0.62, rr * 0.72]), rr * 0.19, { col: [0.80, 0.86, 0.72], nuc: 0 }); } if (a.i === 0 && k === 1) L.mark("t2", p); if (a.i === 2 && k === 0) L.mark("t2b", p); }
      // surfactant: thin shining film just inside the rim, breaking into patches as it is lost
      for (let q = 0; q < NA; q += 2) { if (a.i === 0 && q === 20) L.mark("surf", pt(a, 20 / NA, 0.04)); const g = grow(s.surf * (1 - 0.6 * full * a.fill), (q * 11 + a.i * 5) % 29, 29, 0.3); if (g < 0.05 || a.low[q] > 0.2) continue; const f = (n) => V.add(pt(a, (n % NA) / NA, 0.05), [-Math.cos(n / NA * TAU) * 0.05, -Math.sin(n / NA * TAU) * 0.05, 0]); L.tube(f(q), f(q + 2.2), 0.045 * g, { k: T.membrane, col: [0.42, 0.74, 0.92], seed: q }); if (a.i === 2 && q === 20) L.mark("surfB", f(q)); }
      // liquid filling from the bottom of the sac
      const lv = clamp(full * a.fill * 1.1); if (lv > 0.02) { const top = lerp(-a.mean, a.mean * 0.72, lv), col = L3([0.78, 0.55, 0.50], [0.66, 0.60, 0.22], s.exu / (s.exu + s.oed + 1e-6)), f = (z, o) => L.sheet(NA, 5, (u, v) => { const q = Math.round(u * NA), th = u * TAU, r = a.in[q] * 0.99 * v; const y = Math.sin(th) * r; return [a.X + Math.cos(th) * r, a.Y + Math.min(y, top + 0.05 * Math.sin(Math.cos(th) * r * 3 + x.t * 1.5 + a.i)), z - 0.25 * (1 - v)]; }, { k: 5, col, op: o, us: 5, vs: 3, seed: a.i }); f(-1.1, 0.5); f(-0.22, 0.62);
        make(200 + a.i, 34, (R2, i) => { const th = R2() * TAU, r = Math.sqrt(R2()) * a.mean * 0.86, y = Math.sin(th) * r, z = -0.10 - R2() * 0.5, sd = R2(), rb = R2(); if (y > top - 0.12) return; const p = [a.X + Math.cos(th) * r, a.Y + y, z]; if (s.oed > 0.05 && i % 2) L.cell(C.fat, V.add(p, [0, 0.05 * Math.sin(x.t + i), 0.1]), (0.07 + 0.17 * rb) * s.oed, { col: [0.86, 0.78, 0.80], op: 0.34, nuc: 0 }); if (s.oed > 0.05 && i % 7 === 0) L.cell(C.rbc, p, 0.13 * s.oed, { d: [sd, rb, 0.6], col: RRED, nuc: 0 }); if (s.exu > 0.05) { if (i % 3 !== 1) { const g = grow(s.exu, i, 34, 0.5); neutrophil(L, V.add(p, [0, 0.03 * Math.sin(x.t + i), 0]), 0.22 * g, { seed: sd }); if (a.i === 0 && i === 6) L.mark("pus", p); } else { const an = rb * TAU, dd = [Math.cos(an) * 0.6 * s.exu, Math.sin(an) * 0.35 * s.exu, 0.1]; L.tube(V.sub(p, dd), V.add(p, dd), 0.026, { k: T.fibrin, col: P.fibrin, wob: 0.4, seed: sd * 9 }); } } });
        if (a.i === 0) { L.mark("fluid", [a.X + 0.3, a.Y + top - 0.35, -0.1]); } if (a.i === 4) L.mark("fluidB", [a.X, a.Y + 0.2, -0.1]); }
      // bacteria: capsulated pairs in clusters on the wall
      if (s.bact > 0.02 && a.i < 9) make(300 + a.i, 16, (R2, i) => { const g = grow(s.bact * (a.fill + 0.2), i, 16, 0.4), p = pt(a, 0.15 + 0.35 * Math.floor(i / 6) + R2() * 0.16, 0.25 + 0.5 * R2()), sd = R2(), h = R2() * TAU; if (g < 0.05) return; const w = V.add(p, [0.10 * Math.sin(x.t * 0.7 + i), 0.10 * Math.cos(x.t * 0.6 + i * 2), 0.25 + 0.3 * sd]); for (const e of [-1, 1]) L.cell(C.round, V.add(w, [Math.cos(h) * 0.085 * e, Math.sin(h) * 0.085 * e, 0]), 0.095 * g, { col: [0.22, 0.62, 0.20], nuc: 0, gl: 0.25, seed: sd }); if (a.i === 0 && i === 3) L.mark("bact", w); });
      // alveolar macrophage patrolling the wall
      if (a.i % 2 === 0 || s.mac > 0.5) { const g = clamp(s.mac * 1.6 - (a.i % 3) * 0.35) * (1 - 0.8 * a.c); if (g > 0.05 && a.i < 8) { const p = V.add(pt(a, 0.62 + a.i * 0.13 + 0.015 * Math.sin(x.t * 0.25), 0.42), [0.05, 0.12, 0.28]); macrophage(L, p, 0.40 * g, { seed: a.i * 0.13, col: s.holes > 0.3 ? [0.44, 0.24, 0.12] : P.macro }); if (a.i === 0) L.mark("mac", p); if (a.i === 2) L.mark("macB", p); } }
      if (s.neut > 0.02) for (let k = 0; k < 6; k++) { const g = grow(s.neut, k, 6, 0.5) * (1 - 0.6 * s.exu); if (g > 0.05) { const p = V.add(pt(a, R() , 0.10 + 0.3 * R()), [0, 0, 0.2]); neutrophil(L, p, 0.22 * g, { seed: R() }); if (a.i === 0 && k === 1) L.mark("neu", p); if (a.i === 2 && k === 0) L.mark("neuB", p); } }
    }
    // small pulmonary artery feeding the front of the cluster, blocked by an embolus in the dead-space stage
    if (s.clot > 0.02 || x.stage === "embolic-dead-space") { const f = clamp(s.clot * 1.5), A = [-8.8, -4.6, 1.0], B = [-1.5, -1.05, 0.1], bend = [-0.5, 0.45, 0.3], at = (u) => V.add(L3(A, B, u), V.mul(bend, 4 * u * (1 - u))); L.tube(A, B, 0.62 * f, { r1: 0.2 * f, k: T.vessel, col: [0.30, 0.16, 0.42], op: 0.42, bend, seed: 3, capA: 0, capB: 0 });
      make(401, 46, (R, i) => { const u = 0.02 + 0.44 * R(), an = R() * TAU, q = V.add(at(u), [Math.cos(an) * 0.26, Math.sin(an) * 0.26, 0.1 * R()]); L.cell(C.rbc, q, 0.19 * f, { d: [R() - 0.5, R(), R()], col: RBLUE, nuc: 0 }); }); const c = at(0.62 - 0.35 * (1 - f)); L.cell(C.clot, c, 0.60 * f, { d: V.sub(at(0.75), at(0.5)), asp: 1.9, col: [0.36, 0.03, 0.04], nuc: 0, seed: 0.4 }); make(402, 26, (R, i) => { const an = R() * TAU, e = R() * 2 - 1, D = V.norm(V.sub(at(0.75), at(0.5))), p = V.add(c, V.add(V.mul(D, e * 1.0), [Math.sin(an) * 0.45 * f, Math.cos(an) * 0.45 * f, 0.32 * f])); if (i % 2) L.tube(V.sub(p, V.mul(D, 0.4)), V.add(p, V.mul(D, 0.4)), 0.03, { k: T.fibrin, col: P.fibrin, wob: 0.4, seed: i }); else L.cell(C.rbc, p, 0.16 * f, { d: [R(), R(), R()], col: P.rbc, nuc: 0 }); }); L.mark("emb", V.add(c, [0, 0.2, 0.6])); }
    make(9, 26, (R, i) => { const X = -8 + R() * 16, Y = -4 + R() * 8; L.cell(C.fat, [X + 0.2 * Math.sin(x.t * 0.4 + i), Y + 0.2 * Math.cos(x.t * 0.3 + i), 0.8 + R() * 1.4], 0.03 + R() * 0.03, { col: [0.5, 0.75, 0.9], op: 0.35, nuc: 0 }); });
    return L;
  },
  labels: {
    healthy: [["Air space", "space", "tl", 0, 0.48], ["Type I cells: thin wall", "t1", "tr", 0, 0.48], ["Type II cell\n(makes surfactant)", "t2", "bl", 0, 0.48], ["Capillaries in the wall", "capT", "tl", 0.54], ["Alveolar macrophage", "mac", "bl", 0.54], ["Blood leaves full of oxygen", "cap", "tr", 0.54]],
    infection: [["Bacteria multiply", "bact", "tr", 0.10], ["Macrophage engulfs", "mac", "bl", 0.32], ["Neutrophils arrive", "neuB", "br", 0.55]],
    exudate: [["Pus: neutrophils and fibrin", "pus", "tl", 0.15], ["Sac filled: consolidation", "fluidB", "br", 0.42], ["Blood stays blue", "capL", "bl", 0.62]],
    oedema: [["Fluid leaks into the wall", "capT", "tl", 0.10], ["Frothy fluid fills the sac", "fluid", "br", 0.40]],
    "surfactant-loss": [["Surfactant film breaks up", "surf", "tl", 0.12], ["Type II cell failing", "t2", "bl", 0.40], ["Surface tension pulls inward", null, "br", 0.6, 1.2, { color: "fx-force" }]],
    collapse: [["Collapsed alveolus", "space", "tl", 0.18], ["Neighbour over-stretched", "t1", "tr", 0.45], ["Little oxygen picked up", "capL", "bl", 0.62]],
    fibrosis: [["Wall thick with collagen", "fib", "tr", 0.15], ["Fewer capillaries", "capL", "bl", 0.42], ["Small, stiff air space", "space", "tl", 0.6]],
    "wall-destruction": [["Walls lost: one large air space", "broken", "tr", 0.15], ["Macrophages release enzymes", "mac", "bl", 0.42], ["Fewer capillaries left", "capT", "tl", 0.62]],
    "embolic-dead-space": [["Embolus blocks the artery", "emb", "bl", 0.12], ["No capillary flow", "cap", "tr", 0.40], ["Ventilated but no gas exchange", "space", "tl", 0.60]],
    recruitment: [["Alveoli reopen", "space", "tl", 0.15], ["Blood turns red again", "cap", "tr", 0.55]],
    recovery: [["Surfactant film restored", "surf", "tl", 0.12], ["Type II cells renew the lining", "t2", "bl", 0.35], ["Gas exchange returns", "cap", "tr", 0.60]]
  },
  hud(g, s, x, h) {
    const c = [[-0.35, 0.15, -0.3], 0];
    if (x.stage === "surfactant-loss" || x.stage === "recruitment" || x.stage === "collapse") { const out = x.stage === "recruitment", o = clamp((x.p - 0.25) / 0.12) * (x.stage === "collapse" ? clamp((0.6 - x.p) / 0.1) : 1), q = h.P(c[0]); if (o > 0.02) for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.78, r0 = out ? 26 : 92, r1 = out ? 66 : 54; h.arrow(g, q[0] + Math.cos(a) * r0, q[1] + Math.sin(a) * r0, q[0] + Math.cos(a) * r1, q[1] + Math.sin(a) * r1, { opacity: o }); } }
  }
};
export default { alveolus };
