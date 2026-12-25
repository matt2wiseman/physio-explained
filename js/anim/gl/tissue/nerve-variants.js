/**
 * Peripheral nerve disease without a squeeze from outside. Used through `variant` on the `nerve` tissue:
 *   immune          (Guillain–Barré)   antibodies and macrophages strip segments of myelin; in some fibres the axon breaks; then thin new myelin and slow regrowth
 *   immune-chronic  (CIDP)             the same attack, but repeated damage and repair leaves layered Schwann cells, and lost axons stay lost
 *   inherited       (Charcot–Marie–Tooth) thin, patchy myelin and axons lost from the far end; no immune cells and no repair stage
 *   root-contact    (trigeminal neuralgia) an artery lies on the root, myelin is lost at that spot, bare fibres fire in bursts and set each other off
 */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, macrophage, vessel } from "./kit.js";
import { N, growthCone } from "./neurokit.js";
import { at, duct, flow } from "./path.js";
const IN = 2.7, GAP = 0.2, MY = [0.80, 0.66, 0.36], AXC = [0.86, 0.50, 0.24], SCH = [0.40, 0.30, 0.62], AB = [1, 0.42, 0.62], TC = [0.16, 0.40, 0.82], THIN = [0.66, 0.74, 0.70], HOT = [1, 0.34, 0.10];
const AX = [[1.42, 0.55], [0, 0.75], [-1.42, 0.55], [0.75, -0.75], [-0.75, -0.75], [2.1, -0.95], [-2.1, -0.95], [1.4, -2.1], [0, -2.2], [-1.4, -2.1]].map(([y, z], i) => ({ y, z, i, front: i < 3, off: (i * 1.13) % IN }));
const HIT = [[-2, 0, 1], [-1, 1], [-2, -1, 1]], hit = (i, q) => (i < 3 ? HIT[i].includes(q) : (i * 5 + q * 3 + 60) % 5 < 2);
const each = (a, f) => { for (let q = -5; q < 5; q++) { const x0 = q * IN + a.off, x1 = x0 + IN - GAP; if (x1 > -9.5 && x0 < 9.5) f(q, x0, x1, (x0 + x1) / 2); } };
const nucleus = (L, x, y, z, q, k = 1) => L.cell(C.fat, [x, y + 0.18, z + 0.36 * k], 0.15, { d: [1, 0, 0], asp: 2.1, col: SCH, nuc: 0, seed: q });
const spark = (L, p, r, col = N.spark) => r > 0.03 && L.cell(C.round, p, r, { col, nuc: 0, gl: 2.3 });
/** connective tissue sheath and the two small vessels inside the nerve */
function wrap(L, x, { flowK = 1, vein = 0.2 } = {}) {
  for (let i = 0; i < 13; i++) for (const e of [-1, 1]) { const y = e * (2.95 + (i % 3) * 0.26), z = 0.3 - Math.floor(i / 3) * 0.75; L.tube([-13, y, z], [13, y, z], 0.17, { k: T.collagen, col: [0.60, 0.44, 0.38], amp: 0.07, waves: 11, ph: i, seed: i, capA: 0, capB: 0 }); }
  for (const [y, i] of [[2.35, 0], [-2.35, 1]]) vessel(L, [-13, y, 1.0], [13, y, 1.0], i ? vein : 0.2, { t: x.t, seed: 5 + i, flow: flowK, fill: 0.8, col: i ? P.vein : P.vessel, rc: 0.13 });
  L.mark("vasa", [2.9, 2.35, 1.2]);
}
/** broken-up fibre: myelin and axon in ovoids that slowly clear */
function ovoids(L, a, q, x0, k, clear, sc = 1) { const R = rnd(a.i * 31 + q + 400); for (let j = 0; j < 6; j++) { const g = k * (1 - grow(clear, j, 6, 0.6)) * sc; if (g > 0.03) L.cell(C.fat, [x0 + (j + 0.5 + (R() - 0.5) * 0.4) / 6 * IN, a.y + (R() - 0.5) * 0.2, a.z + (R() - 0.5) * 0.2], (0.17 + 0.10 * R()) * g, { d: [1, R() - 0.5, 0], asp: 1.35, col: R() < 0.3 ? AXC : MY, nuc: 0, seed: R() }); } }
/** an impulse that leaps from node to node and, when blocked, dies at x = stop */
function impulse(L, x, a, stop) {
  const run = 20, u = (x.still ? (a.i * 3.7 + 6) % run : (x.t * 2.6 + a.i * 4.3) % run) - 9.5;
  if (stop !== null) { const w = x.still ? 0.85 : (x.t * 0.32 + a.i * 0.31) % 1, X = lerp(-9.2, stop, Math.min(1, w * 1.5)); spark(L, [X, a.y, a.z + 0.05], 0.30 * Math.sqrt(1 - seg(w, 0.78, 1)), w > 0.62 ? HOT : N.spark); return; }
  const nx = Math.round((u - a.off) / IN) * IN + a.off - 0.1, g = 1 - Math.abs(u - nx) / (IN * 0.45); if (g > 0) spark(L, [nx, a.y, a.z], 0.30 * Math.sqrt(g));
}
const healthyLabels = [["Node of Ranvier", "node", "tl", 0, 0.48], ["Myelin sheath (Schwann cell)", "myelin", "bl", 0, 0.48], ["Axon", "axon", "br", 0, 0.48], ["Small blood vessel", "vasa", "tr", 0.54]];
const marks0 = (L, a, q, x0, x1, mid) => { if (a.i === 0 && q === 0) L.mark("node", [x0 - 0.1, a.y + 0.1, a.z + 0.2]); if (a.i === 0 && q === -2) L.mark("myelin", [mid + 0.6, a.y + 0.25, a.z + 0.35]); if (a.i === 1 && q === 1) L.mark("axon", [x1 + 0.1, a.y, a.z + 0.18]); };

/* ---------------------------------------------------------------- immune attack */
const CUT = { 1: 0.9, 4: -1.2, 6: 2.0, 7: 0.5, 9: -0.4 }; // axons that break in the forms that injure axons
function immune(chronic) {
  return {
    rest: { att: 0, ab: 0, dem: 0, mac: 0, cut: 0, clear: 0, remy: 0, regen: 0, onion: 0, oed: 0 },
    ends: { healthy: {}, "immune-attack": { att: 1, ab: 1, dem: 0.22, mac: 0.35, oed: 0.7 }, demyelination: { att: 0.8, ab: 0.7, dem: 1, mac: 1, oed: 1, onion: chronic ? 0.35 : 0 }, "axonal-injury": { att: 0.55, ab: 0.35, dem: 1, mac: 0.85, cut: 1, clear: 0.35, oed: 0.6, onion: chronic ? 0.7 : 0 },
      remyelination: { att: 0.06, dem: 1, mac: 0.08, cut: 1, clear: 1, remy: 1, regen: chronic ? 0 : 1, onion: chronic ? 1 : 0 } },
    span: { remyelination: 0.9 }, cam: { yaw: 0.28, pitch: 0.17, zoom: 0.98 },
    env: (s) => ({ fog: L3([0.022, 0.018, 0.032], [0.046, 0.016, 0.026], 0.7 * s.att), tint: [0.45, 0.35, 0.15, 0.25], fogA: 7 }),
    build(s, x, L) {
      wrap(L, x, { vein: 0.2 });
      AX.forEach((a) => {
        const { y, z } = a, c = CUT[a.i], broken = c !== undefined ? s.cut : 0, end = c - 0.5 * broken;
        if (broken < 0.02) L.tube([-13, y, z], [13, y, z], 0.165, { k: T.axon, col: AXC, seed: a.i });
        else { L.tube([-13, y, z], [end, y, z], 0.165, { k: T.axon, col: AXC, seed: a.i }); L.cell(C.fat, [end, y, z], 0.165 + 0.13 * broken * (1 - s.regen), { d: [1, 0, 0], asp: 1.2, col: [0.90, 0.42, 0.22], nuc: 0, seed: a.i }); if (a.i === 1) L.mark("stump", [end, y, z + 0.25]);
          for (let j = 0; j < 16; j++) { const X = c + 0.3 + j * 0.62, g = (1 - 0.6 * broken) * (1 - s.clear); if (g > 0.05 && X < 10) L.tube([X, y, z], [X + 0.5 * g, y, z], 0.16 * g, { k: T.axon, col: shade(AXC, 0.75), seed: j }); }
          /* the row of Schwann cells stays as a guide */
          if (a.i === 1 || a.i === 4) for (let j = 0; j < 8; j++) { const g = clamp(s.clear * 1.6 - 0.05 * j), X = c + 0.9 + j * 1.12; if (X < 9 && g > 0.03) L.cell(C.spindle, [X, y - 0.04, z + 0.05], 0.18 * g, { d: [1, 0, 0], asp: 3.2, col: [0.34, 0.42, 0.74], nuc: 0.66, nc: P.nucD, seed: j * 0.17 }); if (a.i === 1 && j === 2) L.mark("row", [X, y, z + 0.2]); }
          if (s.regen > 0.01) { const e = lerp(c, a.i === 1 ? 5.4 : 4.2, s.regen); L.tube([end, y, z + 0.1], [e, y, z + 0.1], 0.11, { k: T.axon, col: N.fresh, seed: a.i, wob: 0.12 }); growthCone(L, [e + 0.12, y, z + 0.12], 0.34 + 0.04 * Math.sin(x.t * 2 + a.i), [1, 0, 0]); if (a.i === 1) L.mark("cone", [e + 0.15, y, z + 0.35]); } }
        each(a, (q, x0, x1, mid) => {
          const h = hit(a.i, q), lost = c !== undefined && mid > c ? broken : 0, R = rnd(a.i * 17 + q + 90), strip = Math.max(h ? clamp(s.dem * (1.25 - 0.25 * R())) : 0, lost);
          if (lost > 0.05) ovoids(L, a, q, x0, sm(clamp(lost * 2)), s.clear);
          if (strip < 0.97) L.tube([x0, y, z], [x1, y, z], 0.40, { k: T.myelin, col: L3(MY, [0.62, 0.44, 0.32], 0.4 * strip), x: strip, seed: a.i + q });
          if (lost < 0.3) nucleus(L, mid, y, z, q, h ? lerp(1, 0.62, s.dem) : 1);
          if (h && s.remy > 0.02 && lost < 0.1) for (let j = 0; j < 3; j++) { const w = (IN - GAP) / 3, g = sm(clamp(s.remy * 1.5 - 0.16 * j - 0.04 * a.i)), X = x0 + w * (j + 0.5); if (g > 0.04) { L.tube([X - w * 0.42 * g, y, z], [X + w * 0.42 * g, y, z], 0.245, { k: T.myelin, col: THIN, x: 0, seed: q + j }); if (a.i === 0 && q === 0 && j === 1) L.mark("thin", [X, y + 0.1, z + 0.25]); } }
          /* onion bulb: loose coats of Schwann cell around a segment that has been stripped and repaired again and again */
          if (h && a.front && s.onion > 0.02 && lost < 0.1) for (let k = 0; k < 3; k++) { const g = sm(clamp(s.onion * 1.7 - 0.35 * k)), r = 0.36 + 0.115 * k, l = (0.95 - 0.17 * k) * (IN - GAP) / 2; if (g < 0.04) continue; L.tube([mid - l * g, y, z], [mid + l * g, y, z], r, { k: T.membrane, col: [0.50, 0.44, 0.86], op: 0.30, seed: k + q, capA: 0, capB: 0 }); for (let j = 0; j < 3; j++) { const th = j * 2.1 + k * 0.9 + q; L.cell(C.spindle, [mid + (j - 1) * l * 0.55, y + Math.sin(th) * r, z + Math.abs(Math.cos(th)) * r], 0.095 * g, { d: [1, 0, 0], asp: 4, col: [0.52, 0.46, 0.88], nuc: 0.6, nc: P.nucD, seed: j + k }); } if (a.i === 0 && q === 1 && k === 2) L.mark("onion", [mid + 0.3, y + 0.1, z + r]); }
          if (a.i === 0 && q === 0) L.mark("bare", [mid + 0.75, y, z + 0.17]);
          marks0(L, a, q, x0, x1, mid);
        });
        const first = a.front ? HIT[a.i][0] * IN + a.off : 0, blocked = s.dem > 0.45 && s.remy < 0.6; if (a.front) impulse(L, x, a, blocked ? Math.max(-6.4, first) : broken > 0.3 ? end : null);
      });
      /* antibodies settle on the sheaths */
      make(62, 60, (R, i) => { const g = grow(s.ab, i, 60), a = AX[i % 3], qs = HIT[a.i], X = qs[Math.floor(R() * qs.length)] * IN + a.off + R() * (IN - GAP), th = (R() - 0.25) * 1.7, d = [0.2 * (R() - 0.5), Math.sin(th), Math.cos(th)], p = V.add([X, a.y, a.z], V.mul(d, 0.40 + (1 - g) * 1.6)); if (g < 0.03) return; const j = V.add(p, V.mul(d, 0.14)); L.tube(j, V.add(j, V.mul(d, 0.13)), 0.030, { k: T.filament, col: AB }); for (const e of [-1, 1]) L.tube(j, V.add(p, [0.11 * e, 0, 0]), 0.030, { k: T.filament, col: AB }); if (a.i === 2 && X > -1 && X < 6 && th > 0.1) L.mark("ab", V.add(p, V.mul(d, 0.05))); });
      /* lymphocytes leave the small vessel */
      make(61, 11, (R, i) => { const g = grow(s.att, i, 11, 0.5), h = [lerp(-6.5, 6.5, (i + R()) / 11), 2.35, 1.1], e = V.add(h, [(R() - 0.5) * 1.5, i % 3 ? -0.5 - 1.6 * R() : -0.1, 0.35]), p = L3(h, e, sm(g)); if (g < 0.03) return; L.cell(C.round, V.add(p, [0.06 * Math.sin(x.t * 0.7 + i), 0.04 * Math.cos(x.t + i), 0]), 0.24 * Math.min(1, g * 3), { col: TC, nuc: 0.74, nc: [0.05, 0.05, 0.30], seed: R() }); if (i === 3) L.mark("tc", p); });
      /* macrophages sit on the damaged segments, peel off myelin and carry it as droplets */
      const MP = []; for (const i of [0, 1, 2]) for (const q of HIT[i]) MP.push([AX[i], q]);
      MP.forEach(([a, q], i) => { const g = grow(s.mac, (i * 3) % 8, 8), X = q * IN + a.off + 0.75 + 0.5 * (i % 3), p = [X + 0.08 * Math.sin(x.t * 0.5 + i), a.y + 0.30, a.z + 0.52]; if (g < 0.03) return; macrophage(L, p, 0.50 * g, { seed: i * 0.13 }); for (let j = 0; j < 4; j++) L.cell(C.fat, V.add(p, [Math.cos(j * 1.7 + i) * 0.3 * g, Math.sin(j * 1.7 + i) * 0.26 * g, 0.38 * g]), 0.085 * g, { col: MY, nuc: 0, seed: j }); if (a.i === 0 && q === 1) L.mark("mac", V.add(p, [0, 0, 0.3])); });
      make(64, 70, (R, i) => { const g = grow(s.mac * s.dem * (1 - s.remy), i, 70), [a, q] = MP[i % 8], th = R() * 3.14, h = 0.3 + 0.35 * R(); if (g > 0.03) L.cell(C.clot, [q * IN + a.off + R() * IN, a.y + Math.cos(th) * h, a.z + Math.sin(th) * h], (0.05 + 0.08 * R()) * g, { d: [R(), R(), 0], asp: 1.6, col: MY, nuc: 0, seed: R() }); });
      make(91, 26, (R, i) => { const g = grow(s.oed, i, 26), p = [(R() - 0.5) * 14, (R() - 0.5) * 5, 1.2]; if (g > 0.02) L.cell(C.fat, p, (0.10 + R() * 0.18) * g, { col: [0.45, 0.65, 0.85], op: 0.36, nuc: 0 }); });
      return L;
    },
    labels: {
      healthy: healthyLabels,
      "immune-attack": [["Antibodies bind the nerve", "ab", "br", 0.12], ["Immune cells leave the vessel", "tc", "tl", 0.42]],
      demyelination: [["Macrophages strip myelin", "mac", "tr", 0.12], ["Bare segment: signal\nslows or stops", "bare", "bl", 0.42]],
      "axonal-injury": [[chronic ? "Some axons are lost" : "In some fibres\nthe axon breaks", "stump", "bl", 0.12], ...(chronic ? [["Layers build up around fibres", "onion", "tr", 0.45]] : [["Macrophages clear debris", "mac", "tr", 0.45]])],
      remyelination: chronic ? [["New myelin: thin, short segments", "thin", "tl", 0.12], ["Layered Schwann cells from\nrepeated damage and repair", "onion", "tr", 0.4], ["Lost axon: Schwann cells remain", "row", "br", 0.62]] : [["New myelin: thin, short segments", "thin", "tl", 0.12], ["Broken axon regrows slowly", "cone", "br", 0.45]]
    }
  };
}

/* ---------------------------------------------------------------- inherited neuropathy */
const FAR = { 1: 1.4, 2: 4.6, 4: -0.5, 5: 3.2, 6: 0.8, 8: 2.0, 9: 3.6 }; // how far back each axon is lost, from the far (right) end
const inherited = {
  rest: { thin: 0, loss: 0, clear: 0 }, ends: { healthy: {}, demyelination: { thin: 1 }, "axonal-injury": { thin: 1, loss: 1, clear: 0.75 } }, span: { "axonal-injury": 0.92 },
  cam: { yaw: 0.28, pitch: 0.17, zoom: 0.98 }, env: () => ({ fog: [0.022, 0.018, 0.032], tint: [0.45, 0.35, 0.15, 0.25], fogA: 7 }),
  build(s, x, L) {
    wrap(L, x);
    AX.forEach((a) => {
      const { y, z } = a, f = FAR[a.i], back = f === undefined ? 14 : lerp(10.5, f, s.loss), low = [0.62, 0.42, 0.30];
      if (f === undefined || s.loss < 0.02) L.tube([-13, y, z], [13, y, z], 0.165, { k: T.axon, col: AXC, seed: a.i });
      else { L.tube([-13, y, z], [back - 1.6, y, z], 0.165, { k: T.axon, col: AXC, seed: a.i }); L.tube([back - 1.6, y, z], [back, y, z], 0.165, { r1: 0.05, k: T.axon, col: L3(AXC, low, 0.4), seed: a.i }); for (let j = 0; j < 14; j++) { const X = back + 0.35 + j * 0.62, g = clamp(1 - (X - back) / 4.5); if (X < 10 && g > 0.05) L.cell(C.fat, [X, y + 0.05 * Math.sin(j * 3), z], 0.10 * g, { d: [1, 0, 0], asp: 1.5, col: low, nuc: 0, seed: j }); } }
      if (a.i === 1) L.mark("tip", [Math.min(back - 0.3, 7), y, z + 0.12]); if (a.i === 2) L.mark("empty", [Math.min(back + 1.6, 7.2), y, z + 0.2]);
      each(a, (q, x0, x1, mid) => {
        const R = rnd(a.i * 13 + q + 70), bad = 0.55 + 0.45 * R(), k = s.thin * bad, gone = f === undefined ? 0 : sm(clamp((mid - back + 1.0) / 1.6)) * clamp(s.loss * 3), cut = 0.42 * k * R(), r = lerp(0.40, 0.215 + 0.05 * R(), k);
        if (gone < 0.95) L.tube([x0 + cut, y, z], [x1 - cut * R(), y, z], r, { k: T.myelin, col: L3(MY, [0.70, 0.62, 0.48], k), x: Math.max(R() < 0.55 ? 0.42 * k : 0.12 * k, gone), seed: a.i + q });
        if (gone > 0.05) { ovoids(L, a, q, x0, gone, s.clear, 0.75); if (a.front) for (let j = 0; j < 2; j++) L.cell(C.spindle, [x0 + 0.6 + j * 1.25, y - 0.05, z + 0.12], 0.16 * gone, { d: [1, 0, 0], asp: 3.2, col: [0.34, 0.42, 0.74], nuc: 0.66, nc: P.nucD, seed: j * 0.3 + q }); }
        if (gone < 0.3) nucleus(L, mid, y, z, q, lerp(1, 0.72, k)); if (a.i === 0 && q === 1) L.mark("poor", [mid, y + 0.1, z + 0.24]); if (a.i === 0 && q === -1) L.mark("poor2", [mid + 0.4, y, z + 0.24]); marks0(L, a, q, x0, x1, mid);
      });
      /* poorly insulated fibres carry the signal slowly; it fades where the axon ends */
      if (a.front) { const sp = lerp(2.6, 1.0, s.thin), u = (x.still ? 6 + a.i * 3 : (x.t * sp + a.i * 6.3) % 20) - 9.5; if (u < back) { if (s.thin > 0.5) spark(L, [u, y, z + 0.05], 0.25 * clamp((back - u) / 1.2), [1, 0.66, 0.26]); else { const nx = Math.round((u - a.off) / IN) * IN + a.off - 0.1, g = 1 - Math.abs(u - nx) / (IN * 0.45); if (g > 0) spark(L, [nx, y, z], 0.30 * Math.sqrt(g)); } } }
    });
    return L;
  },
  labels: {
    healthy: healthyLabels,
    demyelination: [["Myelin is thin and patchy", "poor", "tr", 0.12], ["Signals travel slowly", "poor2", "bl", 0.45]],
    "axonal-injury": [["Axon shrinks back\nfrom its far end", "tip", "tr", 0.12], ["Axon lost: Schwann cells remain", "empty", "br", 0.5]]
  }
};

/* ---------------------------------------------------------------- artery on the trigeminal root */
const LX = 0.7, PW = 1.55, FL = -4.2; // contact point, its width, and the level that stays still while the top is pushed down
const root = {
  rest: { near: 0, press: 0, dem: 0, fire: 0 }, ends: { healthy: {}, compression: { near: 1, press: 1 }, demyelination: { near: 1, press: 1, dem: 1, fire: 0.15 }, "cross-firing": { near: 1, press: 1, dem: 1, fire: 1 } },
  cam: { yaw: 0.24, pitch: 0.17, zoom: 0.98 },
  env: (s, x) => ({ fog: L3([0.022, 0.018, 0.032], [0.050, 0.020, 0.016], 0.6 * s.fire), tint: [0.45, 0.35, 0.15, 0.25], fogA: 7, pinch: [(0.19 + (x.still ? 0 : 0.012 * Math.sin(x.t * 4.4))) * s.press, LX, PW, FL], pinchR: 30 }),
  build(s, x, L) {
    wrap(L, x); const k0 = 0.19 * s.press, un = (X, y) => { const k = k0 * Math.exp(-(((X - LX) / PW) ** 2)); return (y - FL * k) / (1 - k); };
    /* the artery comes in from above, lies along the root for a short way and leaves again */
    if (s.near > 0.01) { const up = 5.5 * (1 - sm(s.near)), pts = [[-5.6, 8.6, -0.2], [-3.2, 5.6, 0.5], [-0.9, 3.65, 0.9], [LX, 3.05, 1.0], [2.4, 3.6, 0.9], [4.6, 5.5, 0.4], [6.6, 8.8, -0.4]].map(([X, y, z]) => [X, un(X, y + up), z]), beat = x.still ? 0 : Math.max(0, Math.sin(x.t * 4.4)) ** 3; flow(L, pts, 0.8, { t: x.t, flow: 1, fill: 5, rc: 0.26, seed: 4, spread: 0.7 }); duct(L, pts, 0.86 + 0.05 * beat, { k: T.vessel, col: [0.62, 0.08, 0.06], op: 0.72, n: 26, seed: 3 }); L.mark("art", [2.5, un(2.5, 3.6 + up), 1.6]); }
    AX.forEach((a) => {
      const { y, z } = a; L.tube([-13, y, z], [13, y, z], 0.165, { k: T.axon, col: L3(AXC, [0.95, 0.40, 0.16], 0.6 * s.fire * (a.front ? 1 : 0.4)), seed: a.i });
      each(a, (q, x0, x1, mid) => { const nr = Math.exp(-(((mid - LX) / 1.9) ** 4)), reach = clamp(1.15 - 0.25 * (1.5 - y) / 3), strip = clamp(s.dem * nr * 1.25 * reach); if (strip < 0.97) L.tube([x0, y, z], [x1, y, z], 0.40, { k: T.myelin, col: L3(MY, [0.62, 0.44, 0.32], 0.4 * strip), x: strip, seed: a.i + q }); nucleus(L, mid, y, z, q, lerp(1, 0.6, strip)); marks0(L, a, q, x0, x1, mid); });
      if (a.i === 0) L.mark("bare", [LX - 0.1, y, z + 0.17]);
    });
    make(64, 30, (R, i) => { const g = grow(s.dem, i, 30) * (1 - 0.6 * s.fire), a = AX[i % 3], th = R() * 6.28; if (g > 0.03) L.cell(C.clot, [LX + (R() - 0.5) * 3.6, a.y + Math.cos(th) * 0.45, a.z + Math.abs(Math.sin(th)) * 0.45], (0.04 + 0.07 * R()) * g, { d: [R(), R(), 0], asp: 1.6, col: MY, nuc: 0, seed: R() }); });
    /* signals run from the face (right) to the brainstem (left) */
    const T0 = 2.6, ph = x.still ? 0.62 : (x.t / T0) % 1;
    if (s.fire < 0.35) AX.slice(0, 3).forEach((a) => { const u = 9.5 - (x.still ? 4 + a.i * 5 : (x.t * 2.6 + a.i * 6.3) % 19.5), nx = Math.round((u - a.off) / IN) * IN + a.off - 0.1, g = 1 - Math.abs(u - nx) / (IN * 0.45); if (g > 0) spark(L, [nx, a.y, a.z], 0.30 * Math.sqrt(g)); });
    else {
      const f = clamp((s.fire - 0.35) / 0.3), mid = AX[1], touch = [0.55, 0.85, 1], u0 = lerp(9, LX, clamp(ph / 0.35)); if (ph < 0.35) for (let j = 0; j < 3; j++) spark(L, [u0 + j * 0.34, mid.y + 0.05, mid.z + 0.40], f * (0.27 - 0.06 * j), touch); L.mark("touch", [4.6, mid.y, mid.z + 0.42]);
      const jump = x.still ? 1 : seg(ph, 0.33, 0.42) * (1 - seg(ph, 0.85, 1));
      /* the spark jumps from the bare fibre to its neighbours */
      if (jump > 0.02) for (const [b, sd] of [[0, 1], [2, 2]]) for (let m = 0; m < 2; m++) { const A = [LX - 0.5 + m * 0.9, mid.y, mid.z + 0.15], B = [LX - 0.3 + m * 0.9, AX[b].y, AX[b].z + 0.15], R = rnd(sd * 7 + m + Math.floor(x.t * 9)); let p = A; for (let j = 1; j <= 5; j++) { const e = L3(A, B, j / 5), w = j < 5 ? V.add(e, [(R() - 0.5) * 0.42, 0, 0.25 * R()]) : B; L.tube(p, w, 0.045 * jump * f, { k: T.filament, col: [1, 0.90, 0.55] }); L.cell(C.round, w, 0.075 * jump * f, { col: N.spark, nuc: 0, gl: 2.6 }); p = w; } if (b === 0 && m === 0) L.mark("jump", L3(A, B, 0.5)); }
      for (const a of AX.slice(0, 3)) { const burst = x.still ? 1 : seg(ph, 0.36, 0.42); spark(L, [LX, a.y, a.z + 0.05], 0.30 * f * burst * (x.still ? 1 : 1 - seg(ph, 0.8, 1)), HOT); for (let j = 0; j < 6; j++) { const u = LX - (((x.still ? 0.62 : ph) - 0.38 - j * 0.055) * 20); if (u < LX && u > -9.5) spark(L, [u, a.y + 0.05, a.z + (u > LX - 1.6 ? 0.1 : 0.40)], 0.23 * f, [1, 0.50, 0.12]); } }
      L.mark("burst", [-3.6, AX[2].y, AX[2].z + 0.2]);
    }
    return L;
  },
  labels: {
    healthy: [["Myelin keeps signals apart", "myelin", "bl", 0, 0.9], ["Trigeminal nerve fibre", "axon", "br", 0, 0.9]],
    compression: [["Artery lies on the root", "art", "tr", 0.3], ["Contact dents the root", "bare", "bl", 0.6]],
    demyelination: [["Myelin lost where they touch", "bare", "bl", 0.12]],
    "cross-firing": [["Light touch signal arrives", "touch", "br", 0.08], ["Signal jumps to neighbours", "jump", "tl", 0.32], ["Burst runs to the brainstem", "burst", "bl", 0.55]]
  }
};
export default { immune: immune(false), "immune-chronic": immune(true), inherited, "root-contact": root };
