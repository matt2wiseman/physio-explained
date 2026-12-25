/**
 * gl/micro3d.js — the `micro` phase in 3-D. micro/index.js calls frame3D(); it returns null when a tissue has no 3-D scene or
 * WebGL2 is missing, and the flat SVG drawing is used instead.
 * A tissue module (gl/tissue/*.js) exports { [tissue]: { rest, ends, build, labels, cam?, env?, hud? } }:
 *   rest    numbers describing healthy tissue            ends[stage]  what those numbers become by the end of a stage
 *   build(s, x)   → List of 3-D parts for state s        labels[stage]  [text, mark, slot, from, to, options]
 * The state glides from the previous stage's end to this stage's end, so nothing jumps between stages.
 */
import { getGL } from "./core.js";
import { camera, drawCells, List } from "./cells3d.js";
import { clamp, lerp, ease, label, arrow, col } from "../micro/index.js";
import * as collagen from "./tissue/collagen.js";
const LOADERS = { muscle: "muscle", compartment: "muscle", "bone-fracture": "bone", "bone-stress": "bone", cartilage: "bone", physis: "bone", nerve: "nerve", brain: "nerve", capsule: "synovium", bursa: "synovium", meniscus: "collagen", disc: "disc", vestibular: "disc",
  artery: "vessels", vein: "vessels", myocardium: "myocardium", alveolus: "alveolus", "airway-wall": "airway",
  microcirculation: "capillaries", lymphatic: "capillaries", "autonomic-vessel": "capillaries", "kidney-filter": "kidney", "muscle-wasting": "wasting", skin: "skin", "bone-implant": "implant", tumour: "tumour",
  "brain-ischaemia": "stroke", "cns-myelin": "myelin", "dopamine-synapse": "synapse", neurodegeneration: "degeneration", trigeminovascular: "meninges", "muscle-nociceptor": "myofascial", "neuromuscular-junction": "nmj", "vestibular-hair-cell": "haircell", "cochlear-schwann": "haircell" };
const SCENES = { ...collagen.default }, pending = new Map();
export function preload3D(t) {
  if (SCENES[t] || !LOADERS[t] || !getGL()) return Promise.resolve(SCENES[t] || null);
  const f = LOADERS[t]; if (!pending.has(f)) pending.set(f, import(`./tissue/${f}.js`).then((m) => Object.assign(SCENES, m.default)).catch((e) => console.warn(`[micro3d] ${f}`, e?.message || e)));
  return pending.get(f).then(() => SCENES[t] || null);
}
export const has3D = (t) => !!SCENES[t] && !!getGL();

const SLOT = { tl: [18, 82, "start"], tm: [400, 82, "middle"], tr: [782, 82, "end"], ml: [18, 225, "start"], mr: [782, 225, "end"], bl: [18, 408, "start"], bm: [330, 408, "middle"], br: [632, 408, "end"] };
const mix = (a, b, k) => { const o = {}; for (const q in { ...a, ...b }) { const x = a[q] ?? 0, y = b[q] ?? 0; o[q] = typeof x === "number" ? lerp(x, y, k) : y; } return o; };

const NS = "http://www.w3.org/2000/svg", mk = (n, a, g) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]); g.appendChild(e); return e; };
let _mc = null; const tw = (t, z) => { _mc ||= document.createElement("canvas").getContext("2d"); _mc.font = `600 ${z}px system-ui, sans-serif`; return _mc.measureText(t).width; };
/** label on a dark plate with a leader to its structure: readable over bright tissue */
function tag(g, x, y, text, { to, anchor, size = 14.5, color, opacity = 1 }) {
  const lines = String(text).split("\n"), w = Math.max(...lines.map((l) => tw(l, size))) + 18, lh = size * 1.22, h = lines.length * lh + 9, bx = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x, by = y - size - 4, gg = mk("g", { opacity: opacity < 1 ? opacity.toFixed(3) : undefined, "font-family": "system-ui, sans-serif", "font-size": size }, g);
  if (to && (to[0] < bx - 6 || to[0] > bx + w + 6 || to[1] < by - 6 || to[1] > by + h + 6)) { const sx = clamp(to[0], bx + 10, bx + w - 10), sy = clamp(to[1], by, by + h), d = `M${sx.toFixed(1)},${sy.toFixed(1)}L${to[0].toFixed(1)},${to[1].toFixed(1)}`; mk("path", { d, stroke: col("stage-bg", 0.7), "stroke-width": 4, fill: "none" }, gg); mk("path", { d, stroke: col("stage-ink"), "stroke-width": 1.5, fill: "none" }, gg); mk("circle", { cx: to[0].toFixed(1), cy: to[1].toFixed(1), r: 4, fill: col("stage-ink"), stroke: col("stage-bg", 0.85), "stroke-width": 1.6 }, gg); }
  mk("rect", { x: bx, y: by, width: w, height: h, rx: 7, fill: col("stage-bg", 0.78), stroke: color || col("stage-ink", 0.22), "stroke-width": 1 }, gg);
  const t = mk("text", { x: bx + w / 2, y, "text-anchor": "middle", fill: color || col("stage-ink"), "font-weight": 600 }, gg); lines.forEach((l, i) => { mk("tspan", { x: bx + w / 2, dy: i ? lh : 0 }, t).textContent = l; });
}

/** → { paint3d, draw(g) } for one moment. info: { stage, prevStage, progress, since, dur }; tm: seconds for ambient motion */
export function frame3D(tissue, info, phase, { still = false, tm = 0 } = {}) {
  const S0 = SCENES[tissue], S = S0?.variants?.[phase?.variant] || S0; if (!S || !getGL()) return null; // a variant may bring its own scene
  const v = phase?.variant ?? null, E = (st) => ({ ...S.rest, ...((typeof S.ends[st] === "function" ? S.ends[st](v) : S.ends[st]) || {}) });
  const p = clamp(info.progress), span = S.span?.[info.stage] ?? 0.72, k = still && info.still !== false && p > 0.98 ? 1 : ease(clamp(p / span));
  const s = mix(E(info.prevStage || "healthy"), E(info.stage), k), time = still ? 2 : tm;
  const x = { stage: info.stage, p, k, v, t: time, still };
  const L = S.build(s, x, new List()), c = { yaw: 0.30, pitch: 0.20, zoom: 1, pan: [0, 0, 0], ...(typeof S.cam === "function" ? S.cam(s, x) : S.cam) };
  if (!still) { c.yaw += 0.05 * Math.sin(time * 0.13); c.pitch += 0.018 * Math.sin(time * 0.17 + 1); }
  const cam = camera(c.yaw, c.pitch, c.zoom, c.pan), env = { time, ...(typeof S.env === "function" ? S.env(s, x) : S.env) };
  const P = (m) => (Array.isArray(m) ? (m.length === 3 ? cam.proj(m) : m) : L.m[m] ? cam.proj(L.m[m]) : null);
  return {
    paint3d: (w, h) => drawCells(L, cam, w, h, env),
    draw(g) {
      const put = (stage, q, op) => {
        const list = typeof S.labels[stage] === "function" ? S.labels[stage](v, x) : S.labels[stage] || [];
        for (const [text, mark, slot, a = 0.05, b = 1.2, o = {}] of list) {
          const up = a <= 0 && !info.prevStage ? 1 : clamp((q - a) / 0.07 + (still ? 1 : 0)), dn = clamp((b - q) / 0.06), f = Math.min(up, dn) * op; if (f < 0.02) continue;
          const [lx, ly, anchor] = SLOT[slot] || slot, n = String(text).split("\n").length, to = mark ? P(mark) : null;
          const y = slot[0] === "b" ? ly - (n - 1) * 17 : ly;
          tag(g, lx, y, text, { to: to && to[0] > 4 && to[0] < 796 && to[1] > 4 && to[1] < 446 ? to : null, anchor, size: o.size, color: o.color ? col(o.color) : undefined, opacity: f });
        }
      };
      if (S.scene && !still) { const nx = phase?.stages?.[info.index + 1]?.stage, a = info.prevStage && S.scene(info.prevStage) !== S.scene(info.stage) ? 1 - info.since / 0.55 : 0, b = nx && S.scene(nx) !== S.scene(info.stage) ? 1 - (info.dur - info.since) / 0.35 : 0, d = clamp(Math.max(a, b)); if (d > 0.01) mk("rect", { x: 0, y: 0, width: 800, height: 450, fill: col("stage-bg"), opacity: d.toFixed(3) }, g); } // change of magnification
      put(info.stage, p, 1); S.hud?.(g, s, x, { P, label, tag, arrow, col, clamp, lerp, L });
    }
  };
}
