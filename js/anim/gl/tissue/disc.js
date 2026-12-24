/** Intervertebral disc (≈5 mm) and the vestibular labyrinth (≈1 mm). */
import { T, C, V, P, clamp, lerp, seg, sm, L3, rnd, make, grow, shade, neutrophil, macrophage, vessel } from "./kit.js";
import { VEST } from "../../micro/vestibular.js";
const PX = 2.3, YE = 1.72; // posterior disc margin and endplate height
const disc = {
  rest: { comp: 0, flex: 0, fis: 0, mig: 0, her: 0, inf: 0, res: 0, zm: 0 },
  ends: { healthy: {}, loaded: { comp: 1, flex: 1 }, "annular-fissure": { comp: 1, flex: 1, fis: 0.8 }, "nucleus-migration": { comp: 1, flex: 1, fis: 0.85, mig: 1 }, herniation: { comp: 0.6, flex: 0.6, fis: 1, mig: 1, her: 1 }, inflammation: { comp: 0.4, flex: 0.4, fis: 1, mig: 1, her: 1, inf: 1, zm: 1 }, resorption: { comp: 0.2, flex: 0.2, fis: 1, mig: 1, her: 1, inf: 0.3, res: 1, zm: 1 } },
  cam: (s) => ({ yaw: 0.22, pitch: 0.13, zoom: 0.96 + 0.42 * s.zm, pan: [1.7 * s.zm, -0.05 * s.zm, 0] }), env: { fog: [0.022, 0.022, 0.034], tint: [0.3, 0.4, 0.55, 0.25], fogA: 7 },
  build(s, x, L) {
    const ye = (X) => YE - 0.22 * s.comp + 0.055 * s.flex * (X + 2); // flexion closes the front (left) and opens the back
    for (const e of [1, -1]) { L.block(4, { c: [-2.55, e * 3.62, -1.2], h: [PX + 2.5, 1.62, 1.8], yt: e > 0 ? 5.5 : -YE - 0.18 + 0.15 * s.comp, yb: -9, A: [0.40, 0, 0, 0], E: [1.1, 0, 0, 0] }); for (let i = 0; i < 26; i++) { const a = -7.4 + i * 0.37, b = a + 0.42; for (let z = 0; z < 4; z++) L.tube([a, e * (ye(a) + 0.12), 0.6 - z * 0.75], [b, e * (ye(b) + 0.12), 0.6 - z * 0.75], 0.25, { k: T.membrane, col: [0.36, 0.52, 0.60], seed: i, capA: 0, capB: 0 }); } } L.mark("plate", [-3.2, YE + 0.1, 0.8]); L.mark("body", [-3.6, 3.4, 0.7]);
    // annulus: concentric lamellae, fibres alternating ±30°, cut open where the fissure tracks
    const nx = -2.4 + 0.55 * s.flex; for (const side of [-1, 1]) for (let q = 0; q < 7; q++) { const x0 = side > 0 ? 0.55 + q * 0.29 : -5.25 - q * 0.30, bow = side * (0.34 + q * 0.03) * (0.5 + 0.7 * s.comp) + (side > 0 ? 0.22 * s.mig * (q / 6) * (1 - 0.6 * s.her) : 0), til = q % 2 ? 0.55 : -0.55, gone = side > 0 ? clamp(s.fis * 7.4 - q) : 0; for (let z = 0; z < 7; z++) { const Z = 0.72 - z * 0.44, y1 = ye(x0), col = L3([0.62, 0.52, 0.42], [0.50, 0.56, 0.58], 1 - q / 7); if (gone > 0.05 && z < 4) { const h = (0.18 + 0.42 * Math.max(s.mig * 0.7, s.her)) * gone; for (const e of [-1, 1]) L.tube([x0, e * y1, Z - e * til], [x0 + bow * 0.85, e * h + 0.05, Z], 0.165, { r1: 0.07, bend: [bow * 0.25, 0, 0], k: T.collagen, col, seed: q + z, capA: 0 }); } else L.tube([x0, -y1, Z - til], [x0, y1, Z + til], 0.165, { bend: [bow, 0, 0], k: T.collagen, col, seed: q + z * 0.3, capA: 0, capB: 0 }); } if (side < 0 && q === 4) L.mark("annulus", [x0 + bow, 0.7, 0.9]); if (side > 0 && q === 6) { L.mark("outer", [x0 + bow, 0.75, 0.95]); L.mark("outer2", [x0 + bow, -0.8, 0.95]); } }
    L.mark("fis", [lerp(0.6, 1.9, s.fis), 0.05, 0.85]);
    const gel = [0.36, 0.60, 0.74], out = Math.max(0.35 * s.mig * (1 - s.her), s.her), fr = 0.98 * s.her * (1 - 0.72 * s.res); L.cell(C.cuboid, [nx, 0, -0.75], (1.68 - 0.16 * s.comp) * (1 - 0.08 * s.her), { d: [1, 0.03 * s.flex, 0], asp: 1.62 + 0.12 * s.comp, col: gel, nuc: 0, seed: 0.3 }); L.mark("nuc", [nx - 0.6, 0.2, 1.0]);
    make(11, 60, (R, i) => { const a = R() * 6.28, q = Math.sqrt(R()), p = [nx + Math.cos(a) * q * 2.2, Math.sin(a) * q * 1.2, 0.85 - q * q * 0.8]; if (i % 5 === 0) L.cell(C.chondrocyte, p, 0.14, { col: [0.55, 0.70, 0.78], nc: P.nuc, seed: R() }); else L.tube(p, V.add(p, [(R() - 0.5) * 0.7, (R() - 0.5) * 0.7, 0]), 0.026, { k: T.fibrin, col: [0.55, 0.78, 0.86], wob: 0.3, seed: R() * 9 }); });
    if (s.mig > 0.02) for (let i = 0; i < 11; i++) { const u = i / 10, g = grow(s.mig, i, 11, 0.4), X = lerp(-0.4, PX + 0.1, u); if (g > 0.03) L.cell(C.clot, [X, 0.05 * Math.sin(i), 0.45], 0.34 * g * (1 - 0.2 * s.res), { col: gel, nuc: 0, seed: i * 0.2, asp: 1.2 }); } L.mark("track", [1.2, 0.05, 0.85]);
    const push = 0.95 * s.her * (1 - 0.8 * s.res), rx = PX + 1.75 + push; if (fr > 0.05) { L.cell(C.clot, [PX + 0.75, -0.15, 0.35], fr, { d: [0.8, -0.35, 0], asp: 1.25, col: L3(gel, [0.52, 0.48, 0.44], s.res * 0.5), nuc: 0, seed: 0.7 }); L.cell(C.clot, [PX + 1.25, -0.75, 0.55], fr * 0.6, { d: [0.3, -1, 0], asp: 1.2, col: gel, nuc: 0, seed: 0.4 }); } L.mark("frag", [PX + 0.9, 0.35 * fr, 0.4 + fr * 0.8]); L.mark("bulge", [PX + 0.30, 0.1, 0.8]);
    for (const z of [0.9, 0.2, -0.5]) for (const o of [0, 0.22]) L.tube([PX + 0.42 + o, 5.2, z - o], [PX + 0.42 + o, -5.2, z - o], 0.10, { k: T.collagen, col: [0.60, 0.44, 0.38], bend: [0.35 * s.mig + 0.9 * s.her * (1 - s.res), 0, 0], seed: z }); // posterior longitudinal ligament
    // thecal sac and nerve root
    L.tube([rx + 2.4, 5.4, -1.3], [rx + 2.4, -5.4, -1.3], 1.15, { k: T.membrane, col: [0.32, 0.37, 0.48], bend: [0.35 * push, 0, 0], seed: 3 }); const hot = s.inf * (1 - 0.7 * s.res), rc = L3(P.nerve, [0.85, 0.22, 0.10], 0.6 * hot); for (let i = 0; i < 9; i++) { const a = i * 0.72, r = i ? 0.24 : 0; L.tube([rx - 0.9 + 1.0 + Math.cos(a) * r, 5.0, 0.2 + Math.sin(a) * r], [rx + 0.35 + Math.cos(a) * r, -5.0, 0.9 + Math.sin(a) * r], 0.135 * (1 - 0.12 * push), { k: T.axon, col: rc, bend: [push * 0.85, 0, 0.1], seed: i }); } L.mark("root", [rx + 0.15 + push * 0.62, 1.9, 0.9]); L.mark("root2", [rx + 0.3 + push * 0.8, -1.0, 1.1]);
    make(12, 13, (R, i) => { const g = grow(s.inf, i, 13), a = 0.6 + i * 0.47, r = fr * 1.05 + 0.35, p = [PX + 0.95 + Math.cos(a) * r, -0.35 + Math.sin(a) * r, 0.9 + R() * 0.3]; if (g > 0.02) { macrophage(L, V.add(p, [0.05 * Math.sin(x.t * 0.6 + i), 0, 0]), 0.27 * g, { seed: R() }); if (i === 2) L.mark("mac", p); } }); make(13, 60, (R, i) => { const g = grow(s.inf, i, 60), u = (R() + x.t * 0.05) % 1, a = R() * 6.28; if (g > 0.02) L.cell(C.round, [PX + 1.0 + Math.cos(a) * (0.9 + u * 1.3), -0.3 + Math.sin(a) * (0.9 + u * 1.3), 1.3], 0.045, { col: [1, 0.35, 0.10], nuc: 0, gl: 1.2 }); });
    if (s.inf > 0.02) for (let i = 0; i < 4; i++) { const a = [2.3, 1.6, -1.7, -2.3][i], c = [PX + 0.95, -0.35, 1.0], p0 = V.add(c, [Math.cos(a) * 2.6 + 0.6, Math.sin(a) * 2.5, 0]), p1 = V.add(c, [Math.cos(a) * fr * 0.8, Math.sin(a) * fr * 0.8, 0.1]); vessel(L, p0, L3(p0, p1, clamp(s.inf * 1.3 - 0.3 * s.res)), 0.085, { t: x.t, seed: 20 + i, bend: [0.25, 0, 0], rc: 0.065 }); if (i === 1) L.mark("nv", L3(p0, p1, 0.4)); } return L;
  },
  labels: {
    healthy: [["Cartilage endplate", "plate", "tl", 0, 0.48], ["Annulus fibrosus (lamellae ±30°)", "annulus", "bl", 0, 0.48], ["Nucleus pulposus\n(proteoglycan gel)", "nuc", "bm", 0.02, 0.48], ["Vertebral body", "body", "tl", 0.54], ["Nerve root", "root", "tr", 0.54], ["Outer annulus is innervated", "outer2", "br", 0.54]],
    loaded: [["Flexion + axial load", null, "tm", 0.03, 1.2, { color: "fx-force" }], ["Intradiscal pressure rises", "nuc", "bl", 0.2], ["Posterior annulus in hoop tension", "outer2", "br", 0.45]],
    "annular-fissure": [["Radial fissure through\nthe inner annulus", "fis", "br", 0.15], ["Outer lamellae still intact", "outer", "tr", 0.5]],
    "nucleus-migration": [["Nuclear gel tracks\nalong the fissure", "track", "br", 0.15], ["Contained bulge", "bulge", "tr", 0.5]],
    herniation: [["Nucleus extrudes through\nthe ruptured annulus", "frag", "br", 0.2], ["Nerve root displaced\nand compressed", "root", "tr", 0.45]],
    inflammation: [["Macrophages and cytokines\n(TNF-α, IL-1β)", "mac", "tl", 0.2], ["Chemical radiculitis", "root2", "br", 0.45], ["New vessels", "nv", "tr", 0.65]],
    resorption: [["Macrophages phagocytose\nthe fragment", "mac", "tl", 0.1], ["Fragment shrinks", "frag", "bl", 0.4], ["Root decompressed", "root2", "br", 0.6]]
  },
  hud(g, s, x, h) { if (x.stage !== "loaded") return; const o = clamp(x.p / 0.1), l = 20 + 24 * s.comp; h.arrow(g, 150, 100, 170, 100 + l, { opacity: o }); h.arrow(g, 330, 100, 330, 100 + l * 0.7, { opacity: o }); h.arrow(g, 250, 430, 250, 430 - l, { opacity: o }); }
};

/* ------------------------------------------------------------- vestibular */
const OUT = 0.33;
const vestibular = {
  rest: { z: 0 }, ends: { healthy: {}, dislodged: {}, "canal-migration": {}, "head-movement": {}, "endolymph-drag": {}, repositioned: {} },
  cam: (s, x) => ({ yaw: 0.16, pitch: 0.12, zoom: Math.min(1.28, 1 / VEST.makeXf(VEST.params(x.stage, x.p).phi).sc) }), env: { fog: [0.014, 0.024, 0.034], tint: [0.2, 0.5, 0.6, 0.3], fogA: 9 },
  build(s, x, L) {
    const q = VEST.params(x.stage, x.p), X = VEST.makeXf(q.phi), sc = X.sc / 50, W = (pt, z = 0) => { const [a, b] = X.T(pt); return [(a - 400) / 50, (225 - b) / 50, z]; }, dir = (a, b) => V.norm(V.sub(W(b), W(a)));
    const c = W(VEST.RC), p0 = V.sub(W(VEST.canalPt(-0.02)), c), th = Math.atan2(p0[1], p0[0]), sw = (VEST.SWEEP * 1.02) / 360, ring = (r, op, col, zz = 0) => L.tube([c[0], c[1], zz - 0.01], [c[0], c[1], zz + 0.01], r, { amp: VEST.R * sc, waves: -sw, ph: Math.PI / 2 - th, wob: -1, k: T.membrane, col, op, capA: 0, capB: 0 });
    const duct = [0.42, 0.70, 0.80], wall = [0.74, 0.58, 0.44], k = sc * 50; ring(0.62 * k, 0.16, wall); ring(OUT * k, 0.42, duct);
    const crus = VEST.CRUS.map((p) => W(p)); { const bd = V.sub(L3(crus[1], crus[2], 0.42), L3(crus[0], crus[3], 0.5)); L.tube(crus[0], crus[3], OUT * k, { k: T.membrane, bend: bd, col: duct, op: 0.40, seed: 1, capA: 0, capB: 0 }); L.tube(crus[0], crus[3], 0.60 * k, { k: T.membrane, bend: bd, col: wall, op: 0.15, seed: 1, capA: 0, capB: 0 }); }
    const u = W(VEST.UT), ax = dir(VEST.UT, [VEST.UT[0] + 10, VEST.UT[1]]), up = dir(VEST.UT, [VEST.UT[0], VEST.UT[1] - 10]); L.cell(C.fat, u, VEST.URY * sc * 1.12, { d: ax, asp: VEST.URX / VEST.URY, col: duct, op: 0.40, nuc: 0 });
    const am = W(VEST.AMP), at = dir(VEST.AMP, V.add([...VEST.AMP, 0], [...VEST.AMP_T.map((v) => v * 10), 0])), an = dir(VEST.AMP, [VEST.AMP[0] + VEST.AMP_N[0] * 10, VEST.AMP[1] + VEST.AMP_N[1] * 10]); L.cell(C.fat, am, 0.66 * k, { d: at, asp: 1.2, col: duct, op: 0.42, nuc: 0 }); L.tube(am, W([VEST.UT[0] + VEST.URX - 20, VEST.UT[1] + 2]), OUT * k * 1.05, { k: T.membrane, col: duct, op: 0.34 });
    // macula: hair cells, otolithic gel, otoconia
    for (let i = 0; i <= 15; i++) for (let z = 0; z < 3; z++) { const lx = VEST.UT[0] - 48 + i * 6.4, base = W([lx, VEST.maculaY(lx)], 0.3 - z * 0.26); L.cell(C.cuboid, base, 0.115 * k, { d: up, asp: 1.5, col: [0.72, 0.42, 0.36], nuc: 0.5, nc: [0.2, 0.05, 0.2], seed: i }); for (const o of [-0.03, 0.03]) L.tube(V.add(base, V.mul(ax, o)), V.add(V.add(base, V.mul(ax, o)), V.mul(up, 0.26 * k)), 0.012, { k: T.filament, col: [0.9, 0.8, 0.7] }); }
    for (let i = 0; i < 9; i++) { const lx = VEST.UT[0] - 44 + i * 11; L.cell(C.fat, W([lx, VEST.maculaY(lx) - 11], 0.12), 0.15 * k, { d: ax, asp: 1.7, col: [0.50, 0.66, 0.78], op: 0.6, nuc: 0 }); }
    const R = rnd(4), cr = (p, o, r = 0.115, gl = 0) => L.cell(C.crystal, p, r * k * (0.85 + 0.3 * o.j), { d: [Math.cos(o.a), Math.sin(o.a), 0.4], col: [0.86, 0.78, 0.60], nuc: 0, seed: o.k, gl });
    VEST.oto.forEach((o) => { const free = o.free && q.mode !== "macula"; for (let z = 0; z < 4; z++) { const j = R(), h = R(); if (free && z < 2) continue; cr(W([o.x + (j - 0.5) * 5, VEST.maculaY(o.x) - 15 - h * 3], 0.38 - z * 0.24), { ...o, a: o.a + z * 2, j, k: h }); } });
    const fr = VEST.crystals(q, x.p); fr.forEach(([a, b, o], i) => { for (const [dx, dy, z] of [[0, 0, 0.05], [3.5, 2, -0.10], [-3, 2.5, 0.16]]) cr(W([a + dx, b + dy], z), { ...o, a: o.a + z * 20 + x.t * 0.2 }, 0.105, 0.35); }); L.mark("cr", fr.length ? W(fr[fr.length >> 1].slice(0, 2), 0.15) : W([VEST.UT[0], VEST.UT[1] + 20]));
    // crista and cupula
    const b0 = V.add(am, V.mul(an, 0.54 * k)), sg = q.cup; for (let i = -3; i <= 3; i++) for (let z = 0; z < 3; z++) { const p = V.add(V.add(b0, V.mul(at, i * 0.09 * k)), [0, 0, 0.2 - z * 0.2]); L.cell(C.cuboid, p, 0.085 * k, { d: an, asp: 1.5, col: L3([0.72, 0.42, 0.36], [1, 0.72, 0.2], clamp(sg)), nuc: 0.5, nc: [0.2, 0.05, 0.2], seed: i, gl: 1.0 * clamp(sg) }); L.tube(p, V.add(p, V.add(V.mul(an, -0.42 * k), V.mul(at, 0.22 * sg * k))), 0.012, { k: T.filament, col: [0.95, 0.85, 0.7] }); }
    for (let i = 0; i < 7; i++) { const h = i / 6; L.cell(C.fat, V.add(V.add(b0, V.mul(an, -(0.12 + h * 0.92) * k)), V.mul(at, 0.46 * sg * h * h * k + 0.0)), (0.27 - 0.10 * h) * k, { d: [0, 0, 1], asp: 1.5, col: [0.66, 0.72, 0.52], op: 0.62, nuc: 0 }); }
    make(6, 30, (R2, i) => { const v = ((R2() + (q.flow > 0.05 ? x.t * 0.12 * q.flow : x.t * 0.004)) % 1), p = W(VEST.canalPt(v, (R2() - 0.5) * 14), 0.1); L.cell(C.round, p, 0.035, { col: [0.7, 0.9, 1], nuc: 0, gl: 0.6 }); }); // endolymph tracers
    for (const [n, p] of [["canal", VEST.canalPt(0.55, 6)], ["bony", VEST.canalPt(0.5, 26)], ["amp", VEST.AMP], ["crus", VEST.CRUS[2]], ["crus1", VEST.CRUS[1]], ["mac", [VEST.UT[0] - 10, VEST.maculaY(VEST.UT[0] - 10) - 16]], ["hair", [VEST.UT[0] + 30, VEST.maculaY(VEST.UT[0] + 30)]]]) L.mark(n, W(p, 0.25)); return L;
  },
  labels: {
    healthy: [["Ampulla with crista and cupula", "amp", [18, 150, "start"], 0, 0.48], ["Semicircular canal\n(endolymph)", "canal", "mr", 0, 0.48], ["Utricle: otoconia on\nthe macula", "mac", "bl", 0, 0.48], ["Common crus", "crus", [18, 150, "start"], 0.54], ["Bony labyrinth\nand perilymph", "bony", "mr", 0.54], ["Hair cells under the\notolithic membrane", "hair", "bl", 0.54]],
    dislodged: [["Otoconia break free\nfrom the macula", "cr", "bl", 0.2]],
    "canal-migration": [["via the common crus", "crus1", [18, 150, "start"], 0.15, 0.6], ["Debris enters the canal and\nsettles at its lowest point", "cr", "br", 0.5]],
    "head-movement": [["Head moved into the\nplane of the canal", null, "br", 0.1, 0.6], ["Crystals roll after a\nshort latency", "cr", "br", 0.68]],
    "endolymph-drag": [["Crystals drag endolymph\naway from the ampulla", "cr", "mr", 0.05], ["Cupula deflects:\nhair cells fire", "amp", "br", 0.3]],
    repositioned: [["Crystals rolled round\nthe canal", "cr", "mr", 0.1, 0.55], ["Back in the utricle", "cr", "mr", 0.75]]
  }
};
export default { disc, vestibular };
