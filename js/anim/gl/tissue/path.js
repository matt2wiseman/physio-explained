/** Curved vessels and ducts for the microscopic scenes: a smooth path through control points, drawn as joined tubes with moving red cells. */
import { T, C, V, P, rnd, shade, clamp } from "./kit.js";
/** point at u (0–1) on the Catmull–Rom curve through pts */
export function at(pts, u) {
  const n = pts.length - 1, q = clamp(u) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n, i + 2)];
  return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f));
}
export const dir = (pts, u) => V.norm(V.add(V.sub(at(pts, Math.min(1, u + 0.01)), at(pts, Math.max(0, u - 0.01))), [1e-6, 0, 0]));
/** tube along a path; r is a number or (u) → radius, col a colour or (u) → colour; from/to draw only part of it (growing sprouts) */
export function duct(L, pts, r, o = {}) {
  const R = typeof r === "function" ? r : () => r, u0 = o.from ?? 0, u1 = o.to ?? 1; if (u1 - u0 < 0.01) return; const fc = typeof o.col === "function"; const n = Math.max(1, Math.round((o.n || (pts.length - 1) * 3) * (u1 - u0))); let s = o.seed || 0;
  for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n, A = at(pts, a), B = at(pts, b), M = at(pts, (a + b) / 2); L.tube(A, B, R(a), { k: T.membrane, col: P.vessel, ...o, ...(fc ? { col: o.col((a + b) / 2) } : 0), r1: R(b), bend: V.sub(M, V.mul(V.add(A, B), 0.5)), seed: s, capA: 0, capB: o.cap && i === n - 1 ? 1 : 0 }); s += 0.8 * V.len(V.sub(B, A)); }
}
/** red cells drifting along a path. flow in path lengths ×0.05 per second; fill = cells per unit length */
export function flow(L, pts, r, { t = 0, flow = 1, fill = 2.2, rc = 0.16, seed = 1, to = 1, col = P.rbc, spread = 0.5 } = {}) {
  const R = rnd(seed); let len = 0; for (let i = 1; i < pts.length; i++) len += V.len(V.sub(pts[i], pts[i - 1])); const n = Math.round(len * fill), F = typeof r === "function" ? r : () => r;
  for (let i = 0; i < n; i++) { const u = (((i + R() * 0.7) / n + t * 0.05 * flow) % 1 + 1) % 1, a = R() * 6.28, q = R() * spread, e = [R() - 0.5, R() - 0.5, R() * 0.6 + 0.2]; if (u > to) continue; const rr = F(u); L.cell(C.rbc, V.add(at(pts, u), [Math.sin(a) * rr * q * 0.5, Math.cos(a) * rr * q, Math.sin(a) * rr * q]), Math.min(rc, rr * 0.74), { d: e, col: typeof col === "function" ? col(u) : col, nuc: 0 }); }
}
/** vessel with flat endothelial cells on the near wall; opts as duct + flow */
export function pipe(L, pts, r, o = {}) {
  const F = typeof r === "function" ? r : () => r; if ((o.fill ?? 2.2) > 0) flow(L, pts, r, { ...o, col: o.cells || P.rbc }); duct(L, pts, r, { op: 0.6, ...o });
  let len = 0; for (let i = 1; i < pts.length; i++) len += V.len(V.sub(pts[i], pts[i - 1])); const m = o.endo ?? Math.max(1, Math.round(len / 1.6)); for (let i = 0; i < m; i++) { const u = (i + 0.45) / m; if (u > (o.to ?? 1)) continue; const s = i % 2 ? 0.55 : -0.35, rr = F(u); L.cell(C.spindle, V.add(at(pts, u), [0, rr * s, rr * Math.sqrt(1 - s * s) * 0.98]), Math.min(0.2, rr * 0.34), { d: dir(pts, u), asp: 2.6, col: shade((typeof o.col === "function" ? o.col(u) : o.col) || P.vessel, 1.35), nuc: 0.68, nc: [0.14, 0.03, 0.16], seed: i * 0.3 }); }
}
/** keep whichever candidate point lies closest to the target [x, y] as the mark, so a leader always lands on a visible part */
export function nearest(L, name, p, to) { const d = Math.hypot(p[0] - to[0], p[1] - to[1]), k = (L.near ||= {}); if (!(k[name] <= d)) { k[name] = d; L.mark(name, p); } }
