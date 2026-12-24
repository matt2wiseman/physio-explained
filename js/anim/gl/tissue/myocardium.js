/** Heart muscle: branching, striated cardiomyocytes joined end to end by intercalated discs, with a capillary beside almost every cell. The beat is ambient motion. */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, fibroblast, vessel } from "./kit.js";
import { nearest } from "./path.js";
const CL = 3.5, LAY = [{ z: 0.25, o: 0, n: 5 }, { z: -0.85, o: 0.5, n: 5 }, { z: -1.9, o: 0.1, n: 5 }], h = (i, j = 0) => { const q = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return q - Math.floor(q); };
const beatAt = (u) => { const q = ((u % 1) + 1) % 1; return q < 0.16 ? sm(q / 0.16) : q < 0.5 ? 1 - sm((q - 0.16) / 0.34) : 0; };
const MYO = [0.62, 0.155, 0.125], ZX = 0.4, ZY = -0.1;
const zone = (X, Y) => { const d = Math.hypot((X - ZX) / 5.3, (Y - ZY) / 2.7); return clamp((1.12 - d) * 2.4); };
const myocardium = {
  rest: { flow: 1, isch: 0, nec: 0, neut: 0, mac: 0, scar: 0, hyp: 0, fail: 0, chaos: 0, caps: 0, beat: 1, mito: 0.45, fib: 0, trop: 0, occ: 0 },
  ends: {
    healthy: {}, ischaemia: { isch: 1, occ: 1, mito: 0.2 }, necrosis: { isch: 1, occ: 1, nec: 1, trop: 1, mito: 0 }, inflammation: { isch: 0.8, occ: 0.6, nec: 1, neut: 1, mac: 0.9, trop: 0.25, mito: 0 }, scar: { nec: 1, scar: 1, mac: 0.12, occ: 0.35, mito: 0.25 },
    hypertrophy: { hyp: 1, beat: 1.15, fib: 0.25 }, failing: { fail: 1, beat: 0.28, fib: 0.85, mito: 0.15 }, arrhythmia: { chaos: 1, beat: 1, fib: 0.2 }, "training-adaptation": { caps: 1, mito: 1, hyp: 0.25, beat: 1.3 }
  },
  cam: { yaw: 0.20, pitch: 0.12, zoom: 0.98 }, env: (s) => ({ fog: [0.034, 0.012, 0.016], tint: [0.55, 0.16, 0.16, 0.25], fogA: 6 }),
  build(s, x, L) {
    const t = x.still ? 0.13 : x.t, rate = lerp(lerp(1.05, 0.8, s.caps), 1.35, s.fail), g0 = beatAt(t * rate), amp = s.beat * (1 - s.chaos), sq = 1 - 0.055 * amp * g0, sp = 1.24 * (1 + 0.20 * s.hyp + 0.02 * s.fail), rad = 0.565 * (1 + 0.27 * s.hyp - 0.27 * s.fail) * (1 + 0.07 * amp * g0);
    const rowY = (l, r, X) => ((r - 2 + l.o) * sp + 0.17 * Math.sin(X * 0.42 + r * 1.3 + l.z) + 0.10 * s.fail * Math.sin(X * 1.6 + r * 2.4)) * (1 - 0.02 * amp * g0), cl = CL * (1 + 0.16 * s.fail);
    const jx = (li, r, i) => ((i - 3.5) * cl + (r % 2) * cl * 0.5 + li * 0.9 + (h(r + li * 9, i) - 0.5) * 0.7) * sq + s.chaos * 0.15 * Math.sin(t * (3 + 4 * h(i, r + li)) + 9 * h(r, i + li));
    L.sheet(2, 2, (u, v) => [-12 + 24 * u, 7 - 14 * v, -2.7], { k: 2, col: [0.28, 0.07, 0.07], us: 20, vs: 18 });
    LAY.forEach((l, li) => {
      for (let r = -1; r <= l.n; r++) for (let i = 0; i < 8; i++) {
        const xa = jx(li, r, i), xb = jx(li, r, i + 1), xm = (xa + xb) / 2; if (xb < -9.6 || xa > 9.6) continue; const A = [xa, rowY(l, r, xa), l.z], B = [xb, rowY(l, r, xb), l.z], M = [xm, rowY(l, r, xm), l.z], id = r * 13 + i * 5 + li * 31, hv = h(id, 3);
        const zn = zone(xm, M[1]), isc = s.isch * zn, dead = clamp(s.nec * zn * 1.4 - 0.25 * hv), sc = clamp(s.scar * zn * 1.5 - 0.2 * hv), act = s.chaos > 0.02 ? s.chaos * beatAt(t * (1.6 + 1.7 * hv) + h(id, 7)) : 0, rr = rad * (1 + 0.16 * act + 0.10 * isc * (1 - dead)) * (1 - 0.12 * dead) * (1 - 0.96 * sc);
        let c = L3(shade(MYO, 0.88 + 0.26 * hv), [0.40, 0.22, 0.30], isc * 0.85 * (1 - dead)); c = L3(c, [0.70, 0.40, 0.36], dead * 0.9); c = L3(c, [0.52, 0.20, 0.17], s.fail * 0.6); c = L3(c, [1.0, 0.62, 0.22], act * 0.55); if (s.chaos < 0.5 && !x.still) c = L3(c, [0.95, 0.42, 0.24], 0.22 * (1 - isc) * (1 - dead) * s.beat * beatAt(t * rate + 0.09 - xm * 0.012)); if (rr < 0.05) continue;
        const bend = V.sub(M, V.mul(V.add(A, B), 0.5)), brk = dead > 0.5 && hv > 0.45 ? 0.28 : 0, kind = dead > 0.55 ? T.axon : T.muscle, a2 = brk ? L3(A, B, brk * 0.5) : A, b2 = brk ? L3(A, B, 1 - brk * 0.5) : B;
        L.tube(a2, b2, rr, { k: kind, x: 2.5 / sq * (1 - 0.14 * s.fail), col: c, bend, seed: id * 0.37, capA: brk ? 1 : 0, capB: brk ? 1 : 0, wob: 0.16 * dead });
        if (dead > 0.4 && li === 0) for (let b = 0; b < 4; b++) { const u = 0.2 + 0.2 * b + 0.06 * h(id, b), q = V.add(L3(a2, b2, u), V.mul(bend, 4 * u * (1 - u))); L.cell(C.disc, q, rr * 1.03, { d: [1, 0.2 * (h(b, id) - 0.5), 0], col: [0.50, 0.12, 0.14], nuc: 0, seed: hv }); }
        // side branch to the next row
        if ((r * 2 + i + li) % 3 === 0 && r < l.n) { const X2 = xm + cl * 0.42, E = [X2 + 0.5, rowY(l, r + 1, X2 + 0.5), l.z - 0.06], S0 = [xm - 0.1, M[1], l.z - 0.06], g = 1 - 0.9 * Math.max(sc, dead * (hv > 0.5 ? 1 : 0)); if (g > 0.15) L.tube(S0, E, rr * 0.66 * g, { k: kind, x: 2.5, col: shade(c, 0.95), seed: id * 0.7, bend: [0, -0.10, 0] }); if (li === 0) nearest(L, "branch", V.add(L3(S0, E, 0.55), [0, 0, rr * 0.6]), [3.6, 1.6]); }
        if (dead < 0.6) { const n = [xm + 0.25, M[1] + 0.02, l.z + rr * 0.80], nr = 0.20 * (1 + 0.45 * s.hyp + 0.15 * s.fail); L.cell(C.fat, n, nr * (1 - dead), { d: [1, 0.1, 0], asp: 1.7, col: [0.17, 0.07, 0.34], nuc: 0, seed: hv }); if (li === 0) nearest(L, "nuc", n, [-4.6, -1.2]); }
        // intercalated disc: a stepped dark seam across the joint
        if (li < 2 && dead < 0.7 && sc < 0.6) { const D = (al, dx) => [xb + dx, B[1] + Math.sin(al) * rr * 1.01, l.z + Math.cos(al) * rr * 1.01], dc = [0.16, 0.025, 0.07], st = [[-1.45, -0.55, 0.10], [-0.55, 0.35, -0.08], [0.35, 1.45, 0.07]]; st.forEach(([p, q, dx], k) => { for (let m = 0; m < 2; m++) L.tube(D(lerp(p, q, m / 2), dx), D(lerp(p, q, (m + 1) / 2), dx), 0.055, { k: T.membrane, col: dc }); if (k < 2) L.tube(D(q, dx), D(q, st[k + 1][2]), 0.045, { k: T.membrane, col: dc }); }); if (li === 0) nearest(L, "disc", D(0.1, 0), [0.6, 1.0]); }
        if (li === 0) { nearest(L, "cell", [xm - 0.6, M[1] + 0.1, l.z + rr], [-3.8, 2.4]); if (dead < 0.3) nearest(L, "alive", [xm, M[1], l.z + rr], [6.2, 2.2]); nearest(L, "mid", [xm - 0.7, M[1], l.z + rr], [ZX - 0.8, 0.6]); nearest(L, "midB", [xm - 0.7, M[1], l.z + rr], [2.2, -1.6]); }
        // mitochondria packed between the myofibrils
        if (li === 0) for (let m = 0; m < 9; m++) { const g = grow(s.mito * (1 - Math.max(isc * 0.7, dead)), (m * 5) % 9, 9, 0.4); if (g < 0.06) continue; const u = (m + 0.5) / 9, al = (h(id, m) - 0.35) * 1.5, q = V.add(L3(A, B, u), V.mul(bend, 4 * u * (1 - u))), p = [q[0], q[1] + Math.sin(al) * rr * 0.97, l.z + Math.cos(al) * rr * 0.97]; L.cell(C.fat, p, 0.085 * g, { d: [1, 0.1, 0], asp: 2.1, col: [0.86, 0.44, 0.12], nuc: 0, gl: 0.15 }); nearest(L, "mito", p, [3.4, -1.0]); }
      }
      // capillaries run in the clefts between the rows
      if (li < 2) for (let r = -1; r < l.n; r++) for (let e = 0; e < 2; e++) {
        const g = e ? grow(s.caps, (r + 1) * 2 + li, 11, 0.5) : 1; if (g < 0.05) continue; const zz = l.z + (e ? 0.60 : 0.36) * (rad / 0.565), y0 = (X) => (rowY(l, r, X) + rowY(l, r + 1, X)) / 2 + (e ? 0.20 : 0), rc = 0.155 * g * (1 - 0.25 * s.hyp * (e ? 0 : 1)), K = 5;
        for (let k = 0; k < K; k++) { const a = -10 + 20 * k / K, b = -10 + 20 * (k + 1) / K, X = (a + b) / 2, zn = zone(X, y0(X)) * s.occ, sc = clamp(s.scar * zone(X, y0(X)) * 1.6); if (sc > 0.9 && k !== 2) continue; const z2 = zz + 0.10 * Math.sin(k * 2 + r); L.tube([a, y0(a), zz], [b, y0(b), zz], rc * (1 - 0.35 * zn), { k: T.vessel, col: L3(P.vessel, [0.40, 0.26, 0.34], zn * 0.9), op: 0.62, seed: r + k, capA: 0, capB: 0, bend: [0, y0(X) - (y0(a) + y0(b)) / 2, z2 - zz] }); }
        const n = 48; for (let j = 0; j < n; j++) { const u = (j + 0.5 * h(j, r)) / n + t * 0.022 * (1 + 0.3 * s.caps), X = -10 + 20 * (u % 1), Y = y0(X), z = zone(X, Y), q = clamp(1 - s.occ * z * 1.5) * (1 - clamp(s.scar * z * 1.6)); if (q > 0.08) L.cell(C.rbc, [X, Y, zz + 0.04], rc * 0.86 * q, { d: [0.8, 0.4 * Math.sin(j), 0.7], col: P.rbc, nuc: 0 }); } if (li === 0) { nearest(L, "cap", [-2.0, y0(-2), zz + 0.1], [-2, -2.4]); nearest(L, "capM", [1.4, y0(1.4), zz + 0.1], [1.4, -0.4]); }
      }
    });
    // leaked cell contents (troponin) and debris
    make(51, 70, (r, i) => { const g = grow(s.trop, i, 70, 0.4), a = r() * 6.28, q = Math.sqrt(r()), p = [ZX + Math.cos(a) * q * 5, ZY + Math.sin(a) * q * 2.6 + 0.08 * Math.sin(t + i), 0.95 + 0.5 * r()]; if (g < 0.05) return; L.cell(C.round, p, 0.07 * g, { col: [0.20, 0.66, 0.62], nuc: 0, gl: 0.5 }); nearest(L, "trop", p, [2.6, 1.6]); });
    make(52, 34, (r, i) => { const g = grow(s.neut, i, 34, 0.4), a = r() * 6.28, q = Math.sqrt(r()), p = [ZX + Math.cos(a) * q * 4.6 + 0.12 * Math.sin(t * 0.6 + i), ZY + Math.sin(a) * q * 2.5 + 0.10 * Math.cos(t * 0.5 + i), 0.95 + 0.25 * r()], sd = r(); if (g < 0.05) return; neutrophil(L, p, 0.23 * g, { seed: sd }); nearest(L, "neu", p, [-2.2, 1.6]); });
    make(53, 12, (r, i) => { const g = grow(s.mac, i, 12, 0.4), a = i * 2.4, q = Math.sqrt((i + 0.5) / 12), p = [ZX + Math.cos(a) * q * 4.4 + 0.10 * Math.sin(t * 0.4 + i), ZY + Math.sin(a) * q * 2.3, 1.05]; if (g < 0.05) return; macrophage(L, p, 0.40 * g, { seed: r() }); nearest(L, "mac", p, [2.6, -1.4]); });
    // replacement scar: dense parallel collagen with a few fibroblasts, no striations, no beat
    make(54, 210, (r, i) => { const g = grow(s.scar, i, 210, 0.3), a = r() * 6.28, q = Math.sqrt(r()), X = ZX + Math.cos(a) * q * 4.9, Y = ZY + Math.sin(a) * q * 2.65, z = lerp(-1.0, 0.75, r()), an = 0.14 * Math.sin(X * 0.6 + Y * 1.4) + (r() - 0.5) * 0.34, l = (1.1 + r() * 0.9) * g; if (g < 0.04) return; L.tube([X - Math.cos(an) * l, Y - Math.sin(an) * l, z], [X + Math.cos(an) * l, Y + Math.sin(an) * l, z], 0.10 + 0.07 * r(), { k: T.collagen, col: L3(P.scar, [0.74, 0.60, 0.48], r()), amp: 0.05, waves: 2.5, ph: X, seed: i }); }); L.mark("scar", [ZX - 0.6, ZY + 0.6, 0.9]);
    make(55, 11, (r, i) => { const g = grow(s.scar, i, 11, 0.4), X = ZX - 4 + i * 0.8, Y = ZY + (r() - 0.5) * 3.6, p = [X, Y, 0.98]; if (g < 0.05) return; fibroblast(L, p, 0.14 * g, [1, (r() - 0.5) * 0.4, 0], { seed: r() }); nearest(L, "fb", p, [1.5, -1.0]); });
    // interstitial fibrosis between the cells
    make(56, 130, (r, i) => { const g = grow(s.fib, i, 130, 0.3), l = LAY[0], X = -9 + r() * 18, k = Math.floor(r() * 6) - 1, Y = (rowY(l, k, X) + rowY(l, k + 1, X)) / 2 + (r() - 0.5) * 0.25, q = 0.7 + 0.5 * r(), a = (r() - 0.5) * 0.5; if (g < 0.04) return; const p = [X, Y, l.z + 0.30 + 0.25 * r()]; L.tube(V.sub(p, [q * g, a * q * g, 0]), V.add(p, [q * g, a * q * g, 0]), 0.055, { k: T.collagen, col: [0.78, 0.66, 0.54], wob: 0.35, seed: i }); nearest(L, "fib", p, [2.6, -1.8]); });
    return L;
  },
  labels: {
    healthy: [["Heart muscle cell", "cell", "tl", 0, 0.48], ["Intercalated disc:\njoins the cells", "disc", "tr", 0, 0.48], ["Capillary", "cap", "bl", 0, 0.48], ["Branching fibre", "branch", "tr", 0.54], ["Nucleus", "nuc", "bl", 0.54], ["Mitochondria", "mito", "br", 0.54]],
    ischaemia: [["No blood in the capillaries", "capM", "br", 0.12], ["Starved cells stop contracting", "mid", "tl", 0.40], ["Healthy border still beats", "alive", "tr", 0.60]],
    necrosis: [["Dead cells: stripes lost", "mid", "tl", 0.15], ["Cell contents leak\n(troponin)", "trop", "tr", 0.42]],
    inflammation: [["Neutrophils arrive first", "neu", "tl", 0.12], ["Macrophages clear dead cells", "mac", "br", 0.42]],
    scar: [["Collagen scar", "scar", "tl", 0.15], ["Fibroblasts", "fb", "br", 0.42], ["Surviving muscle", "alive", "tr", 0.60]],
    hypertrophy: [["Thicker cells", "cell", "tl", 0.12], ["Enlarged nucleus", "nuc", "bl", 0.38], ["Capillaries now further apart", "capM", "br", 0.60]],
    failing: [["Cells long and thin", "cell", "tl", 0.12], ["Collagen between cells", "fib", "br", 0.38], ["Weak contraction", null, "tr", 0.60, 1.2, { color: "fx-force" }]],
    arrhythmia: [["Cells fire out of step", "mid", "tl", 0.12], ["No coordinated squeeze", null, "bl", 0.45, 1.2, { color: "fx-force" }]],
    "training-adaptation": [["More capillaries", "cap", "bl", 0.12], ["More mitochondria", "mito", "br", 0.38], ["Stronger, slower beat", null, "tr", 0.60, 1.2, { color: "fx-heal" }]]
  },
  hud(g, s, x, hh) { // rhythm strip
    if (!["healthy", "arrhythmia", "training-adaptation"].includes(x.stage)) return; const N = "http://www.w3.org/2000/svg", mk = (n, a) => { const e = document.createElementNS(N, n); for (const k in a) e.setAttribute(k, a[k]); g.appendChild(e); }, X0 = 652, W = 130, Y = 418, rate = lerp(1.05, 0.8, s.caps), t = x.still ? 0.4 : x.t; let d = "";
    for (let i = 0; i <= 130; i++) { const q = t - (1 - i / 130) * 2.6, u = (((q * rate) % 1) + 1) % 1, n = u < 0.08 ? 3 * Math.sin(u / 0.08 * 3.14) : u > 0.12 && u < 0.18 ? (u < 0.15 ? (u - 0.12) / 0.03 : (0.18 - u) / 0.03) * 24 : u > 0.32 && u < 0.5 ? 5 * Math.sin((u - 0.32) / 0.18 * 3.14) : 0, c = 8 * Math.sin(q * 23 + 2 * Math.sin(q * 5.1)) * (0.6 + 0.4 * Math.sin(q * 3.7)) + 4 * Math.sin(q * 37); d += `${i ? "L" : "M"}${X0 + i * W / 130},${(Y - lerp(n, c, s.chaos)).toFixed(1)}`; }
    mk("rect", { x: X0 - 8, y: Y - 32, width: W + 16, height: 48, rx: 7, fill: hh.col("stage-bg", 0.78), stroke: hh.col("stage-ink", 0.22) }); mk("path", { d, fill: "none", stroke: hh.col(s.chaos > 0.5 ? "fx-force" : "fx-heal"), "stroke-width": 1.8, "stroke-linejoin": "round" });
  }
};
export default { myocardium };
