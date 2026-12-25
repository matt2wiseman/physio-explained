/**
 * MOI phase renderer. OWNER: A2.
 *   renderMoiFrame(g, phase, t, ctx) → { bbox: {x, y, w, h}, targets: { kneeR: [x, y], ... }, actors: { <id>: targets } }
 * Coordinates: everything is drawn in the user space of `g` with the y-flip already applied:
 *   cm, x right, y DOWN, ground at y = 0, head at negative y (no transform is set on `g`).
 *   bbox covers actors + attached/keyframed props only (NOT the environment, which is drawn ≈ x −1500…1500).
 * Pure & deterministic: the frame is a function of (phase, t) only; scrubbing backwards is safe.
 * ctx: { reducedMotion, width, height, defs, warn, pxPerCm? } — pxPerCm (stage units per cm) sizes labels
 * exactly; without it the size is estimated from the phase's framing so labels read ≈ 14 px on the 800×450 stage.
 * Also exported: moiBounds(phase) — union bbox over the whole phase (stable camera framing).
 */
import { BODY_TARGETS, FORCE_DIRS } from "./catalogue.js";
import { camera3D, buildBody, drawBody, drawShadow, resolveKeyframes, poseAt, targetFrames, svgEl, fmt, clamp, lerp, EASE, mixc, attachBed, cycleLegs } from "./rig.js";
import { drawProp, drawEnvironment, placeProp, ENV_IDS, PROP_IDS, SUPPORT_PROPS, CLINIC, CLINIC_FIXED, TREAD_H, placeClinic, autoProps, grip } from "./props.js";

const cache = new WeakMap();
const sigOf = (ph) => JSON.stringify([camera3D(), ph.view, ph.actors, ph.keyframes, ph.props, ph.environment]);

/** Falls onto the hands: tip the body until hands and feet are both on the ground (the lean differs with every arm position). */
function settle(kfs, view, a) {
  if (view === "anterior") return kfs;
  for (const k of kfs) {
    if (k.pose.name !== "foosh") continue;
    const gap = (rot) => {
      const b = buildBody({ ...k.pose, root: { ...k.pose.root, rot } }, view, { kit: a.kit, facing: a.facing }); let arm = Infinity, rest = Infinity;
      for (const o of b.pieces) for (const q of o.s) { const y = q.w[1] - q.r; if (/^arm/.test(o.unit || o.u || "")) arm = Math.min(arm, y); else rest = Math.min(rest, y); }
      return arm - rest;
    };
    let lo = 40, hi = 100; if (!(gap(lo) > 0 && gap(hi) < 0)) continue;
    for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (gap(m) > 0) lo = m; else hi = m; }
    k.pose.root = { ...k.pose.root, rot: lo };
  }
  return kfs;
}

function prepare(phase, warn) {
  const sig = sigOf(phase);
  const c = cache.get(phase);
  if (c && c.sig === sig) return c;
  const view = phase.view === "anterior" ? "anterior" : "lateral";
  const actorsIn = Array.isArray(phase.actors) && phase.actors.length ? phase.actors : [{ id: "athlete", kit: "athlete" }];
  const firstId = actorsIn[0].id || "athlete";
  const kfs = Array.isArray(phase.keyframes) ? phase.keyframes : [];
  const actors = actorsIn.map((a, i) => {
    const id = a.id || (i ? "actor" + i : "athlete");
    const mine = kfs.filter((k) => (k.actor || firstId) === id).slice().sort((p, q) => (p.t || 0) - (q.t || 0));
    return { id, kit: a.kit || (i ? "opponent" : "athlete"), facing: a.facing === "left" ? "left" : "right", kfs: settle(resolveKeyframes(mine.length ? mine : [{ t: 0, pose: "stand" }], view, warn), view, a) };
  });
  if (phase.environment && !ENV_IDS.includes(phase.environment)) warn(`[moi] unknown environment "${phase.environment}"`);
  for (const p of phase.props || []) if (!PROP_IDS.includes(p.type)) warn(`[moi] unknown prop type "${p.type}"`);
  for (const f of phase.forces || []) { if (!BODY_TARGETS.includes(f.at)) warn(`[moi] unknown force target "${f.at}"`); if (f.dir !== undefined && !FORCE_DIRS.includes(f.dir)) warn(`[moi] unknown force dir "${f.dir}"`); }
  for (const h of [...(phase.highlights || []), ...(phase.impacts || [])]) if (!BODY_TARGETS.includes(h.at)) warn(`[moi] unknown target "${h.at}"`);
  // hospital equipment: bed under the person, belt under the feet, a seat to step away from, limb loss that lasts the whole phase
  const extra = [];
  for (const a of actors) {
    const mine = (phase.props || []).filter((p) => (p.actor || firstId) === a.id), listed = mine.map((p) => p.type), poses = a.kfs.map((k) => k.pose);
    const plinth = poses.some((p) => p.hints?.plinth), bench = listed.includes("bench");
    const onBed = listed.includes("hospital-bed") || poses.some((p) => p.rest) || (plinth && !bench);
    if (onBed) attachBed(poses, view, a.kit, a.facing, { plinth });
    else {
      const bi = mine.find((p) => p.type === "bench" && plinth && (p.keyframes?.length === 1)); if (bi) attachBed(poses, view, a.kit, a.facing, { plinth, H: bi.h || 44 });
      const chairs = (!mine.some((p) => SUPPORT_PROPS.includes(p.type) && (p.attach || !["chair", "wheelchair", "table"].includes(p.type)))) && phase.environment !== "car";
      const seated = poses.find((p) => p.seat > 0.5 && p.hints?.seatProp !== "car-seat");
      if (chairs && seated && poses.some((p) => p.seat <= 0.5)) {   // feet stay put, the pelvis travels back to the seat
        const b = buildBody(seated, view, { kit: a.kit, facing: a.facing }), o = b.place([0, 0, 0]), q = b.place(b.frames.pelvis.a), l = Math.hypot(q[0] - o[0], q[2] - o[2]) || 1, d = [(q[0] - o[0]) / l, (q[2] - o[2]) / l];
        for (const p of poses) p.off = [-d[0] * 38 * (p.seat || 0), -d[1] * 38 * (p.seat || 0)];
        const cr = [-d[1], d[0]], tv = view === "anterior" ? [0, 1] : [0, -1], sg = cr[0] * tv[0] + cr[1] * tv[1] < 0 ? -1 : 1, seat = [o[0] - d[0] * 38, o[2] - d[1] * 38], along = (w) => (w[0] - seat[0]) * d[0] + (w[2] - seat[1]) * d[1], across = (w) => sg * ((w[0] - seat[0]) * cr[0] + (w[2] - seat[1]) * cr[1]);
        for (const p of poses) if (!(p.seat > 0.02)) {   // up on their feet: clear of the chair, in front of it or, when walking past, on the viewer's side of it
          const c = buildBody({ ...p, off: null }, view, { kit: a.kit, facing: a.facing }); let s0 = 1e9, n0 = 1e9;
          for (const pc of c.pieces) if (!/^arm/.test(pc.unit)) for (const s of pc.s) { const w = c.place(s.w); if (w[1] - s.r > 92) continue; s0 = Math.min(s0, along(w) - s.r); n0 = Math.min(n0, across(w) - s.r); }
          const go = Math.max(0, 33 - s0), side = Math.max(0, 30 - n0);
          p.off = go <= 24 ? [d[0] * go, d[1] * go] : [cr[0] * sg * side, cr[1] * sg * side];
        }
        a.fixedSeat = true;
      }
    }
    if (listed.includes("treadmill")) for (const p of poses) p.root = { ...p.root, lift: p.root.lift + TREAD_H };
    if (poses.some((p) => p.amp)) for (const p of poses) if (!p.amp) p.amp = p.rest === "lie" || Math.abs(p.root.rot) > 45 || p.seat > 0.5 ? 1 : 2;   // 2 = walking on a prosthesis
    const auto = new Set(); for (const p of poses) for (const t of autoProps(p, listed, onBed)) if (!(t === "hospital-bed" && bench)) auto.add(t);
    for (const t of auto) extra.push({ type: t, actor: a.id, auto: true });
  }
  const props = [...(phase.props || []), ...extra];
  // equipment that stays in the room is placed once, from the keyframe that uses it
  const want = { table: (p) => p.hints?.table || p.hints?.lean, cup: (p) => p.hints?.table, "static-cycle": (p) => p.cyc, _bedcycle: (p) => p.cyc, _armcycle: (p) => p.hints?.armCycle, _tilt: (p) => p.hints?.tilt, _towel: (p) => p.hints?.towel, _obstacle: (p) => p.hints?.obstacle, "parallel-bars": (p) => p.ik?.R?.some((e) => e.to === "bars") };
  const fixed = props.map((pr) => {
    if (!CLINIC.includes(pr.type) || pr.attach || pr.type === "hospital-bed" || pr.keyframes?.length) return null;
    const a = actors.find((x) => x.id === (pr.actor || firstId)) || actors[0], hasBed = a.kfs.some((k) => k.pose.bed);
    if (!CLINIC_FIXED.includes(pr.type) || (pr.type === "drip-stand" && !hasBed)) return null;
    const k = a.kfs.find((q) => want[pr.type]?.(q.pose)) || (hasBed && a.kfs.find((q) => q.pose.rest)) || (a.kfs.find((q) => q.pose.seat > 0.5)) || a.kfs[0];
    return placeClinic(pr.type, buildBody(k.pose, view, { kit: a.kit, facing: a.facing }), k.pose.hints || {}, { view });
  });
  // where the walking frame is: in the hands, in front of someone about to take it, or parked past the foot of the bed while they are in it
  const frames = Object.fromEntries(actors.map((a) => [a.id, a.kfs.filter((k) => k.pose.aid).map((k) => ({ t: k.t, g: ["R", "L"].map((q) => grip(buildBody(k.pose, view, { kit: a.kit, facing: a.facing }), q).p) }))]));
  for (const a of actors) {
    const held = frames[a.id]; if (!held.length) continue;
    const bed = a.kfs.find((k) => k.pose.bed)?.pose.bed;
    frames[a.id] = a.kfs.map((k) => {
      const h = held.find((q) => q.t >= k.t) || held[held.length - 1]; if (!(bed && k.pose.rest)) return { t: k.t, g: h.g };
      const m = [0, 2].map((i) => (h.g[0][i] + h.g[1][i]) / 2), go = bed.Lf + 34 - ((m[0] - bed.o[0]) * bed.ax[0] + (m[1] - bed.o[1]) * bed.ax[1]);
      return { t: k.t, parked: true, g: h.g.map((v) => [v[0] + bed.ax[0] * go, v[1], v[2] + bed.ax[1] * go]) };
    });
  }

  // reference body for environment alignment & seats: first actor at its first seated keyframe (else first keyframe)
  const a0 = actors[0];
  const seatK = a0.kfs.find((k) => k.pose.seat > 0.5) || a0.kfs[0];
  const ref = buildBody(seatK.pose, view, { kit: a0.kit, facing: a0.facing }).flatView();
  const seats = [];
  actors.forEach((a, i) => {
    const k = a.kfs.find((q) => q.pose.seat > 0.5);
    if (!k) return;
    const mine = props.filter((p) => (p.actor || firstId) === a.id);
    // an unattached chair is the seat itself
    if (k.pose.bed || mine.some((p) => SUPPORT_PROPS.includes(p.type) && p.type !== "table" && p.type !== "parallel-bars" && !(p.type === "chair" && !p.attach) && !(p.type === "wheelchair" && a.fixedSeat))) return;
    if (i === 0 && phase.environment === "car" && !camera3D()) return; // the car environment draws its own seat
    const b = i === 0 ? ref : buildBody(k.pose, view, { kit: a.kit, facing: a.facing }).flatView();
    const chair = mine.some((p) => p.type === "wheelchair") ? "wheelchair" : mine.some((p) => p.type === "chair") ? "chair" : k.pose.hints?.seatProp || "chair";
    if (chair === "wheelchair" && !a.fixedSeat) { extra.push({ type: "wheelchair", actor: a.id, auto: true }); props.push({ type: "wheelchair", actor: a.id }); fixed.push(null); return; }   // rolls with the person
    const pl = placeProp(chair, b, k.pose.hints || {}, { view, seat: true, frames: targetFrames(b) });
    for (const one of [].concat(pl || [])) seats.push({ ...one, actor: i, fixed: !!a.fixedSeat, depth: b.depth(b.pts.pelvis) });
  });
  // phase extent (for label sizing & moiBounds)
  const dur = Math.max(0.01, phase.duration || 5);
  let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
  for (let i = 0; i <= 8; i++) {
    const t = (dur * i) / 8;
    for (const a of actors) {
      const b = buildBody(poseAt(a.kfs, t, view), view, { kit: a.kit, facing: a.facing });
      bx0 = Math.min(bx0, b.bounds.x0); bx1 = Math.max(bx1, b.bounds.x1); by0 = Math.min(by0, -b.bounds.y1); by1 = Math.max(by1, -b.bounds.y0);
    }
  }
  const ext = { x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0 };
  const k = Math.min(800 / (Math.max(ext.w, 60) * 1.3), 450 / (Math.max(ext.h, 60) * 1.35));
  const out = { sig, view, actors, firstId, props, fixed, frames, ref, refFrames: targetFrames(ref), seats, ext, k };
  cache.set(phase, out);
  return out;
}

/** Union bbox (y-down screen cm) of all actors over the whole phase — use for a steady camera. */
export function moiBounds(phase, ctx = {}) { return { ...prepare(phase, ctx.warn || (() => {})).ext }; }

function ensureDefs(ctx, g) {
  const defs = ctx.defs || null;
  const doc = g.ownerDocument;
  const has = (id) => (defs && defs.querySelector("#" + id)) || doc.getElementById(id);
  if (has("moi-glow")) return "url(#moi-glow)";
  const host = defs || svgEl("defs", null, g);
  const rg = svgEl("radialGradient", { id: "moi-glow", cx: "50%", cy: "50%", r: "50%" }, host);
  svgEl("stop", { offset: "0%", style: "stop-color: var(--fx-highlight); stop-opacity: .85" }, rg);
  svgEl("stop", { offset: "55%", style: "stop-color: var(--fx-highlight); stop-opacity: .32" }, rg);
  svgEl("stop", { offset: "100%", style: "stop-color: var(--fx-highlight); stop-opacity: 0" }, rg);
  return "url(#moi-glow)";
}

const win = (t, t0, t1, fin = 0.2, fout = 0.25) => (t < t0 || t > t1 ? 0 : Math.min(1, (t - t0) / fin, (t1 - t) / fout + (t1 - t0 < fout ? 1 : 0)));

/** Map a force direction to screen (y-down): { kind: "arrow", u } or { kind: "out" | "in" }. */
function forceVector(f, view, side, facing) {
  if (typeof f.angle === "number") { const a = (f.angle * Math.PI) / 180; return { kind: "arrow", u: [Math.cos(a), -Math.sin(a)] }; }
  const d = f.dir;
  if (d === "up") return { kind: "arrow", u: [0, -1] };
  if (d === "down") return { kind: "arrow", u: [0, 1] };
  if (d === "toward-viewer") return { kind: "out" };
  if (d === "away-from-viewer") return { kind: "in" };
  if (view === "lateral") {
    if (d === "forward") return { kind: "arrow", u: [facing, 0] };
    if (d === "backward") return { kind: "arrow", u: [-facing, 0] };
    // viewer stands on the patient's right: R-limb lateral = toward viewer
    if (d === "lateral") return { kind: side > 0 ? "out" : "in" };
    if (d === "medial") return { kind: side > 0 ? "in" : "out" };
  } else {
    if (d === "forward") return { kind: "out" };
    if (d === "backward") return { kind: "in" };
    // patient's R is on the viewer's left: medial for R = screen +x
    const med = side * facing;
    if (d === "medial") return { kind: "arrow", u: [med, 0] };
    if (d === "lateral") return { kind: "arrow", u: [-med, 0] };
  }
  return { kind: "arrow", u: [1, 0] };
}

function textEl(g, x, y, str, fs, anchor, style) {
  const t = svgEl("text", { x: fmt(x), y: fmt(y), "font-size": fmt(fs), "text-anchor": anchor, "dominant-baseline": "middle",
    style: `font-family: var(--font-body); font-weight: 600; fill: ${style || "var(--stage-ink)"}; stroke: var(--stage-bg); stroke-width: ${fmt(fs * 0.32)}; stroke-linejoin: round; paint-order: stroke` }, g);
  t.textContent = str;
  return t;
}

/** A player who goes down lets go of the ball: it falls, bounces and rolls clear. Pure function of t. */
const BALL_R = { "ball-basketball": 12, "ball-volleyball": 10.5, "ball-soccer": 11, "ball-rugby": 9.3 }, drops = new WeakMap();
function dropped(pr, P, ai, view, t) {
  const r = BALL_R[pr.type]; if (!r || !/^hand/.test(pr.attach)) return null;
  let d = drops.get(pr);
  if (!d || d.P !== P || d.view !== view) {
    const a = P.actors[ai], F = (s) => targetFrames(buildBody(poseAt(a.kfs, s, view), view, { kit: a.kit, facing: a.facing }).flatView());
    const end = a.kfs[a.kfs.length - 1].t, tall = -F(0).head.p[1]; d = { P, view, t: Infinity };
    if (-F(end).head.p[1] < 0.62 * tall) for (let s = 0; s <= end; s += 0.04) { const f = F(s); if (-f.head.p[1] < 0.8 * tall) { d.t = s; d.p = f[pr.attach].p.slice(); break; } }
    drops.set(pr, d);
  }
  if (t < d.t) return null;
  // two bounces under gravity (cm, s), then a roll that dies away
  const s = t - d.t, g = 981; let h = Math.max(0, -d.p[1] - r), q = s, y = h, t0 = Math.sqrt(2 * h / g);
  if (q < t0) y = h - g * q * q / 2;
  else { q -= t0; y = 0; for (let v = 0.55 * g * t0, i = 0; i < 3; i++, v *= 0.5) { const T = 2 * v / g; if (q < T) { y = v * q - g * q * q / 2; break; } q -= T; } }
  const x = 165 * (1 - Math.exp(-s / 0.9)) * (P.actors[ai].facing === -1 ? -1 : 1);
  return { type: pr.type, x: d.p[0] + x, y: -(y + r), ang: x / r * 57.3, free: true, front: true, facing: 1, spin: s };
}

/** Nobody holds perfectly still: breathing, a little sway, and moving hands at a keyboard. */
function alive(p, t, view) {
  const k = view === "anterior" ? "ant" : "lat", q = { ...p, [k]: { ...p[k] } }, o = q[k], add = (j, v) => { if (typeof o[j] === "number") o[j] += v; };
  const br = Math.sin(t * 2.6), sw = Math.sin(t * 1.1 + 0.6);
  if (p.cyc > 0.01) { const c = cycleLegs(p.hints?.cycle || "seat", 0.5 + t * 4.2, p.lat.pelvis); for (const j in c) p = { ...p, lat: { ...p.lat, [j]: lerp(p.lat[j], c[j], p.cyc) } }; q.lat = k === "lat" ? Object.assign(o, Object.fromEntries(Object.keys(c).map((j) => [j, p.lat[j]]))) : p.lat; }
  if (/^parkinson/.test(p.name)) { const tr = 2.4 * Math.sin(t * 29); add("elbowR", tr); add("wristR", -1.6 * tr); add("wristL", 0.5 * tr); }   // rest tremor, worse on one side
  add("trunk", 0.7 * br + 0.5 * sw); add("neck", -0.6 * br + 1.1 * sw); add("shoulderR", 1.0 * br); add("shoulderL", 1.0 * br - 0.4 * sw); add("elbowR", 1.2 * sw); add("elbowL", -1.0 * sw);
  if (p.hints?.desk) { add("wristR", 4 * Math.sin(t * 9)); add("wristL", 4 * Math.sin(t * 8.3 + 1)); }
  return q;
}

export function renderMoiFrame(g, phase, t, ctx = {}) {
  const warn = typeof ctx.warn === "function" ? ctx.warn : (m) => console.warn(m);
  while (g.firstChild) g.removeChild(g.firstChild);
  let P;
  try { P = prepare(phase || {}, warn); } catch (e) { warn("[moi] " + e.message); return { bbox: { x: -60, y: -190, w: 120, h: 200 }, targets: {} }; }
  const view = P.view, rm = !!ctx.reducedMotion;
  const k = ctx.pxPerCm > 0 ? ctx.pxPerCm : P.k;
  const fs = Math.max(13.5 / k, 4);
  const W = svgEl("g", { class: "moi-world" }, g);
  const envG = svgEl("g", { class: "moi-env" }, W);
  const shadowG = svgEl("g", { class: "moi-shadow" }, W);
  const backG = svgEl("g", { class: "moi-props-back" }, W);
  const figG = svgEl("g", { class: "moi-figures" }, W);
  const frontG = svgEl("g", { class: "moi-props-front" }, W);
  const fxG = svgEl("g", { class: "moi-fx" }, W);
  const labG = svgEl("g", { class: "moi-labels" }, W);

  const g3 = !!ctx.gl3d;                       // the WebGL layer draws the world; this SVG only carries the teaching overlays
  if (!g3) try { drawEnvironment(envG, phase.environment || "plain", { view, ref: P.ref, frames: P.refFrames }); } catch (e) { warn("[moi] environment: " + e.message); }

  // bodies
  const bodies = P.actors.map((a, i) => buildBody(rm ? poseAt(a.kfs, t, view) : alive(poseAt(a.kfs, t, view), t + i * 1.7, view), view, { kit: a.kit, facing: a.facing }));
  const byId = {}; P.actors.forEach((a, i) => { byId[a.id] = i; });
  // impact shake (first actor)
  let shake = 0;
  if (!rm) for (const im of phase.impacts || []) { const dt = t - im.t; if (dt >= 0 && dt < 0.32) shake += 1.3 * Math.sin(dt * 75) * (1 - dt / 0.32); }
  const flats = g3 ? bodies.map((b) => b.flatView()) : bodies, props3d = [];
  if (g3) shake = 0;
  const dxOf = (i) => (i === 0 ? shake : 0);
  const frames = bodies.map((b, i) => { const F = targetFrames(flats[i]); if (dxOf(i)) for (const id in F) F[id].p = [F[id].p[0] + dxOf(i), F[id].p[1]]; return F; });

  // bbox accumulator (screen y-down)
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const grow = (bb) => { if (!bb) return; x0 = Math.min(x0, bb.x0); x1 = Math.max(x1, bb.x1); y0 = Math.min(y0, -bb.y1); y1 = Math.max(y1, -bb.y0); };
  bodies.forEach((b, i) => grow({ x0: b.bounds.x0 + dxOf(i), x1: b.bounds.x1 + dxOf(i), y0: b.bounds.y0, y1: b.bounds.y1 }));

  // seats (static per phase)
  for (const pl of P.seats) { if (g3) { if (pl.part !== "front") props3d.push(pl.actor === undefined ? { ...pl, actor: 0 } : pl); continue; } try { drawProp(pl.front ? frontG : backG, pl.type, pl, { view }); } catch (e) { warn("[moi] seat: " + e.message); } }

  // props
  for (const [pi, pr] of P.props.entries()) {
    if (!PROP_IDS.includes(pr.type) && !pr.auto) continue;
    if (((pr.type === "chair" && !pr.attach) || (pr.type === "wheelchair" && P.actors[byId[pr.actor || P.firstId] ?? 0].fixedSeat)) && P.actors[byId[pr.actor || P.firstId] ?? 0].kfs.some((q) => q.pose.seat > 0.5)) continue;   // drawn with the seats
    try {
      const ai = byId[pr.actor || P.firstId] ?? 0, body = flats[ai];
      let pl = null;
      const kf = Array.isArray(pr.keyframes) && pr.keyframes.length ? pr.keyframes.slice().sort((a, b) => a.t - b.t) : null;
      if (CLINIC.includes(pr.type) && !(kf && !kf[0].at && kf[0].x !== undefined && !CLINIC_FIXED.includes(pr.type))) {
        const cur = bodies[ai]; pl = P.fixed[pi] || placeClinic(pr.type, cur, cur.pose.hints || {}, { view, attach: pr.attach });
        if (!pl) continue;
        if (pr.type === "walking-frame" && P.frames[P.actors[ai].id].length && !(cur.pose.aid > 0.995)) { const l = P.frames[P.actors[ai].id], j = l.findIndex((q) => q.t >= t), q1 = l[j < 0 ? l.length - 1 : j], q0 = l[Math.max(0, (j < 0 ? l.length : j) - 1)], v = clamp((t - q0.t) / (q1.t - q0.t || 1)), e = v * v * (3 - 2 * v);
          pl.g = q0.parked || q1.parked ? q1.g.map((p, i) => p.map((c, n) => lerp(q0.g[i][n], c, e))) : q1.g; pl.still = true;
          for (const p of pl.g) { const w = cur.pr3(p); grow({ x0: w[0] - 14, x1: w[0] + 14, y0: w[1], y1: w[1] }); } }
        if (pr.type === "drip-stand" || pr.type === "monitor") pl = { ...pl, to: placeClinic(pr.type, cur, {}, { view }).to };
        if (pr.type === "ventilator") pl = { ...pl, face: placeClinic("oxygen-mask", cur, {}, { view }).face };
        if (pr.type === "static-cycle" || pr.type === "_bedcycle") pl = { ...pl, feet: placeClinic(pr.type, cur, {}, { view }).feet, still: pl.feet };
        if (pr.type === "hospital-bed") { // its pillow stays where the head lies
          const a = P.actors[ai], lk = a.kfs.find((q) => q.pose.rest === "lie"); if (pl.head && lk && !a.pillowRef) a.pillowRef = placeClinic("hospital-bed", buildBody(lk.pose, view, { kit: a.kit, facing: a.facing }), {}, { view }).head;
          if (pl.head && lk && !cur.pose.back && pl.head.y > a.pillowRef.y + 3) pl = { ...pl, head: { ...a.pillowRef } };   // sitting up from lying: the pillow stays, it does not follow the head
          if (!pl.head && lk) { const b0 = a.pillowRef ||= placeClinic("hospital-bed", buildBody(lk.pose, view, { kit: a.kit, facing: a.facing }), {}, { view }).head; pl = { ...pl, head: { ...b0, y: 0 } }; }
          const c = pl.bed; for (const s1 of [-c.Lh - 5, c.Lf + 5]) for (const n1 of [-c.hw, c.hw]) for (const y1 of [0, c.H + 16]) { const w = cur.pr3([c.o[0] + c.ax[0] * s1 + c.nx[0] * n1, y1, c.o[1] + c.ax[1] * s1 + c.nx[1] * n1]); grow({ x0: w[0], x1: w[0], y0: w[1], y1: w[1] }); }
        }
        if (g3) { props3d.push({ ...pl, actor: ai, attach: pr.attach }); continue; }
        const mid = view === "anterior" ? pl.pel[0] : -pl.pel[2]; for (const part of ["back", "front"]) grow(drawProp(part === "front" ? frontG : backG, pr.type, { ...pl, mid, part }, { view, t }));
        continue;
      }
      if (kf && (!pr.attach || t >= kf[0].t)) {
        const posOf = (q) => {
          if (q.at && frames[ai][q.at]) return [frames[ai][q.at].p[0], frames[ai][q.at].p[1]];
          return [Number(q.x) || 0, -(Number(q.y) || 0)];
        };
        let a = kf[0], b = kf[0], u = 0;
        if (t >= kf[kf.length - 1].t) { a = b = kf[kf.length - 1]; }
        else for (let i = 1; i < kf.length; i++) if (t <= kf[i].t) { a = kf[i - 1]; b = kf[i]; u = (EASE[b.ease] || EASE.inOut)(clamp((t - a.t) / Math.max(1e-6, b.t - a.t))); break; }
        const pa = posOf(a), pb = posOf(b);
        pl = { type: pr.type, x: lerp(pa[0], pb[0], u), y: lerp(pa[1], pb[1], u), ang: lerp(Number(a.rot) || 0, Number(b.rot) || 0, u), free: true, front: true, w: pr.w ?? (pr.type === "kerb" ? 48 : 122), h: pr.h ?? (pr.type === "kerb" ? 3 : 44), facing: 1, spin: lerp(a.t, b.t, u) };
      } else if (pr.attach && dropped(pr, P, ai, view, t)) {
        pl = dropped(pr, P, ai, view, t);
      } else if (pr.attach) {
        pl = placeProp(pr.type, body, body.pose.hints || {}, { view, frames: frames[ai], attach: pr.attach });
      } else {
        pl = placeProp(pr.type, body, body.pose.hints || {}, { view, frames: frames[ai] });
      }
      if (!pl) continue;
      if (g3) { for (const one of [].concat(pl)) props3d.push({ ...one, actor: ai, attach: pr.attach }); continue; }
      for (const one of [].concat(pl)) grow(drawProp(one.front ? frontG : backG, one.type, one, { view, t }));
    } catch (e) { warn(`[moi] prop ${pr.type}: ${e.message}`); }
  }

  // figures: other actors first, the patient (first actor) on top
  const order = bodies.map((_, i) => i).sort((a, b) => (a === 0 ? 1 : b === 0 ? -1 : a - b));
  if (!g3) for (const i of order) {
    drawShadow(shadowG, bodies[i], { dx: dxOf(i) });
    drawBody(figG, bodies[i], { dx: dxOf(i) });
  }

  const tg = (id, actor) => {
    const i = byId[actor || P.firstId] ?? 0, b = bodies[i];
    const p = b.targets[id];
    return p ? [p[0] + dxOf(i), -p[1]] : null;
  };
  const S0 = bodies[0].scale;

  // highlights
  const glow = ensureDefs(ctx, g);
  for (const h of ctx.realtime ? [] : phase.highlights || []) {
    const r = Array.isArray(h.t) ? h.t : [h.t, h.t + 1];
    const a = win(t, r[0], r[1], 0.3, 0.3) * (g3 ? 0.3 : 1);
    if (a <= 0) continue;
    const p = tg(h.at, h.actor); if (!p) continue;
    const pulse = rm ? 0.6 : 0.5 + 0.5 * Math.sin((2 * Math.PI * (t - r[0])) / 1.15);
    const R = 12 * S0 * (1 + 0.16 * pulse);
    svgEl("circle", { cx: fmt(p[0]), cy: fmt(p[1]), r: fmt(R * 1.25), style: `fill: ${glow}; opacity: ${fmt(a * (0.55 + 0.35 * pulse))}` }, fxG);
    svgEl("circle", { cx: fmt(p[0]), cy: fmt(p[1]), r: fmt(R * 0.82), style: `fill: none; stroke: var(--fx-highlight); stroke-width: ${fmt(0.9 * S0)}; opacity: ${fmt(a * (0.45 + 0.4 * pulse))}` }, fxG);
  }

  // impacts
  for (const im of phase.impacts || []) {
    const dt = t - im.t;
    if (dt < -0.03 || dt > 0.75) continue;
    const p = tg(im.at, im.actor); if (!p) continue;
    const u = clamp(dt / 0.75);
    if (rm) { svgEl("circle", { cx: fmt(p[0]), cy: fmt(p[1]), r: fmt(14 * S0), style: `fill: none; stroke: var(--fx-injury); stroke-width: 1.4; opacity: .8` }, fxG); continue; }
    const eo = 1 - Math.pow(1 - u, 3);
    svgEl("circle", { cx: fmt(p[0]), cy: fmt(p[1]), r: fmt((6 + 34 * eo) * S0), style: `fill: none; stroke: var(--fx-injury); stroke-width: ${fmt(2.2 * (1 - u) + 0.3)}; opacity: ${fmt(1 - u)}` }, fxG);
    if (dt < 0.24) {
      const v = clamp(dt / 0.24);
      svgEl("circle", { cx: fmt(p[0]), cy: fmt(p[1]), r: fmt((7 + 6 * v) * S0), style: `fill: var(--fx-injury); opacity: ${fmt(0.75 * (1 - v))}` }, fxG);
      let d = "";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.2, r1 = (10 + 6 * v) * S0, r2 = (17 + 12 * v) * S0;
        d += `M${fmt(p[0] + Math.cos(a) * r1)},${fmt(p[1] + Math.sin(a) * r1)}L${fmt(p[0] + Math.cos(a) * r2)},${fmt(p[1] + Math.sin(a) * r2)}`;
      }
      svgEl("path", { d, style: `fill: none; stroke: ${mixc("--fx-injury", 60, "--stage-ink")}; stroke-width: 1.3; stroke-linecap: round; opacity: ${fmt(1 - v)}` }, fxG);
    }
  }

  // forces + labels
  const placed = [];
  const place = (x, y, w, h) => {
    let yy = y;
    for (let n = 0; n < 8; n++) {
      const hit = placed.some((r) => x < r.x + r.w && x + w > r.x && yy < r.y + r.h && yy + h > r.y);
      if (!hit) break;
      yy += (n % 2 ? -1 : 1) * h * 1.15 * (n + 1);
    }
    placed.push({ x, y: yy, w, h });
    return yy;
  };
  const label = (x, y, str, anchor, color) => {
    if (!str) return;
    const w = String(str).length * fs * 0.56, h = fs * 1.2;
    const bx = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
    if (ctx.viewRect) { const v = ctx.viewRect, m = 10 / k; x += Math.max(0, v.x0 + m - bx) - Math.max(0, bx + w - (v.x1 - m)); y = clamp(y, v.y0 + 46 / k, v.y1 - 14 / k); }
    const yy = place(anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x, y - h / 2, w, h) + h / 2;
    textEl(labG, x, yy, String(str), fs, anchor, color);
  };
  for (const f of ctx.realtime ? [] : phase.forces || []) {
    const r = Array.isArray(f.t) ? f.t : [0, phase.duration || 5];
    const a = win(t, r[0], r[1], 0.18, 0.25);
    if (a <= 0) continue;
    const p = tg(f.at, f.actor); if (!p) continue;
    const ai = byId[f.actor || P.firstId] ?? 0;
    const side = /L$/.test(f.at) ? -1 : 1;
    const fv = forceVector(f, view, side, bodies[ai].facing);
    const col = "var(--fx-force)";
    const sc = f.size === "s" ? 0.75 : f.size === "l" ? 1.3 : 1;
    if (fv.kind === "arrow") {
      const [ux, uy] = fv.u, n = Math.hypot(ux, uy) || 1, vx = ux / n, vy = uy / n;
      const push = rm ? 0 : 1.6 * Math.sin((t - r[0]) * 9);
      const grow2 = 0.55 + 0.45 * clamp((t - r[0]) / 0.25);
      const upFromFloor = vy < -0.8 && p[1] > -30;     // ground reaction: keep it (and its label) clear of the caption bar
      const gap = (upFromFloor ? 5 : 8.5) * S0, len = (upFromFloor ? 17 : 30) * sc * grow2;
      const tip = [p[0] - vx * (gap - push), p[1] - vy * (gap - push)];
      const tail = [tip[0] - vx * len, tip[1] - vy * len];
      const hw = 4.2 * sc, hl = 7.5 * sc, base = [tip[0] - vx * hl, tip[1] - vy * hl];
      const nx = -vy, ny = vx;
      const ag = svgEl("g", { style: `opacity: ${fmt(a)}` }, fxG);
      const shaft = `M${fmt(tail[0])},${fmt(tail[1])}L${fmt(base[0])},${fmt(base[1])}`;
      const head = `M${fmt(tip[0])},${fmt(tip[1])}L${fmt(base[0] + nx * hw)},${fmt(base[1] + ny * hw)}L${fmt(base[0] - nx * hw)},${fmt(base[1] - ny * hw)}Z`;
      svgEl("path", { d: shaft, style: `fill: none; stroke: var(--stage-bg); stroke-width: ${fmt(4.6 * sc)}; stroke-linecap: round` }, ag);
      svgEl("path", { d: head, style: `fill: var(--stage-bg); stroke: var(--stage-bg); stroke-width: ${fmt(2 * sc)}; stroke-linejoin: round` }, ag);
      svgEl("path", { d: shaft, style: `fill: none; stroke: ${col}; stroke-width: ${fmt(2.6 * sc)}; stroke-linecap: round` }, ag);
      svgEl("path", { d: head, style: `fill: ${col}` }, ag);
      if (f.label && a > 0.3) {
        const lx = upFromFloor ? tail[0] + fs * 0.8 : tail[0] - vx * fs * 0.5, ly = upFromFloor ? tail[1] - fs * 0.6 : tail[1] - vy * fs * 0.8;
        const anchor = upFromFloor ? "start" : Math.abs(vx) < 0.35 ? "middle" : vx > 0 ? "end" : "start";
        label(lx, ly, f.label, anchor, col);
      }
    } else {
      const off = 13 * S0;
      const c = [p[0] + off, p[1] - off * 0.7], R = 5.4 * sc;
      const ag = svgEl("g", { style: `opacity: ${fmt(a)}` }, fxG);
      svgEl("path", { d: `M${fmt(p[0] + 3)},${fmt(p[1] - 2)}L${fmt(c[0] - R * 0.7)},${fmt(c[1] + R * 0.7)}`, style: `stroke: ${col}; stroke-width: .8; opacity: .7` }, ag);
      svgEl("circle", { cx: fmt(c[0]), cy: fmt(c[1]), r: fmt(R), style: `fill: var(--stage-bg); stroke: ${col}; stroke-width: ${fmt(1.4 * sc)}` }, ag);
      if (fv.kind === "out") svgEl("circle", { cx: fmt(c[0]), cy: fmt(c[1]), r: fmt(R * 0.32), style: `fill: ${col}` }, ag);
      else { const q = R * 0.55; svgEl("path", { d: `M${fmt(c[0] - q)},${fmt(c[1] - q)}L${fmt(c[0] + q)},${fmt(c[1] + q)}M${fmt(c[0] + q)},${fmt(c[1] - q)}L${fmt(c[0] - q)},${fmt(c[1] + q)}`, style: `stroke: ${col}; stroke-width: ${fmt(1.3 * sc)}; stroke-linecap: round` }, ag); }
      if (f.label && a > 0.3) label(c[0] + R + fs * 0.4, c[1], f.label, "start", col);
    }
  }

  const heat = [];
  if (g3) {
    for (const h of phase.highlights || []) { const r = Array.isArray(h.t) ? h.t : [h.t, h.t + 1], a = win(t, r[0], r[1], 0.5, 0.4), ai = byId[h.actor || P.firstId] ?? 0; if (a > 0) heat.push({ at: h.at, actor: ai, a: a * (rm ? 0.6 : 0.5 + 0.14 * Math.sin((2 * Math.PI * (t - r[0])) / 1.6)) }); }
    for (const im of phase.impacts || []) { const dt = t - im.t; if (dt >= 0 && dt < 0.75) heat.push({ at: im.at, actor: byId[im.actor || P.firstId] ?? 0, a: 0.8 * (1 - dt / 0.75), hot: 1 }); }
  }
  const targets = {}, actorsOut = {};
  bodies.forEach((b, i) => {
    const o = {};
    for (const id of BODY_TARGETS) { const p = b.targets[id]; o[id] = [p[0] + dxOf(i), -p[1]]; }
    actorsOut[P.actors[i].id] = o;
    if (i === 0) Object.assign(targets, o);
  });
  if (!isFinite(x0)) { x0 = -60; x1 = 60; y0 = -190; y1 = 0; }
  const cot = P.actors[0].kit === "infant" ? P.actors[0].kfs[0].pose.bed : null; if (cot) { x0 = Math.min(x0, -40); x1 = Math.max(x1, 34); y0 = -(cot.H + 46); y1 = -(cot.H - 9); }   // frame the cot, not the empty floor
  return { bbox: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, ...(cot ? { close: { minW: 80, minH: 50 } } : {}), targets, actors: actorsOut, pxPerCm: k, scene3d: g3 ? { view, bodies, props: props3d, heat, env: phase.environment || "plain", kits: P.actors.map((a) => a.kit), t } : null };
}
