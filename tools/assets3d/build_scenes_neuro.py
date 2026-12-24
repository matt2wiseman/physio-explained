#!/usr/bin/env python3
"""OWNER: E2. Bake assets/3d/scene-<id>.bin for the brain, nerve, skin and surgical close-ups from Z-Anatomy (CC BY-SA 4.0) + procedural parts.
usage: build_scenes_neuro.py <atlas prefix> <scenes.json (export of SCENES in js/anim/catalogue.js)> <out dir> [scene ids]
Patient axes: x = patient's left, y = up, z = anterior, centimetres. The left hemisphere is the affected one."""
import sys, json, traceback, numpy as np
from scene_engine import *
from scipy.interpolate import CubicSpline
B = {}
def scene(f): B[f.__name__.replace("_", "-")] = f; return f
v = lambda *a: np.array(a, float)
K = KIND

# ---------------------------------------------------------------- mesh helpers
def weld(V, F, lab=None, dec=2):
    q, i = np.unique(np.round(V, dec), axis=0, return_inverse=True); F = i.ravel()[F]; m = (F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])
    return (q, F[m]) if lab is None else (q, F[m], lab[m])
def vol(V, F): c = V.mean(0); a, b, d = V[F[:, 0]] - c, V[F[:, 1]] - c, V[F[:, 2]] - c; return (a * np.cross(b, d)).sum() / 6
def G(names, dec=3):
    """Atlas meshes, welded, every one wound outward (left-side atlas meshes are mirrored copies with inverted winding)."""
    P = []
    for n in ([names] if isinstance(names, str) else names):
        V, F, k = A.get(n); P.append((V, F[:, ::-1] if vol(V, F) < 0 else F, k))
    V, F, _ = merge(P); return weld(V, F, dec=dec)
def clipf(V, F, f, *att):
    """Exact cut: keep the part of a mesh where the scalar f (per vertex) is >= 0. att: per-vertex arrays to interpolate."""
    s = f[F] >= 0; n = s.sum(1); out = [F[n == 3]]; nv = len(V); E = {}; ea, eb = [], []
    def cut(a, b):
        k = np.stack([np.minimum(a, b), np.maximum(a, b)], 1); ea.append(k); return k
    one, two = F[n == 1], F[n == 2]; so, st = s[n == 1], s[n == 2]
    r = np.argmax(so, 1); i = np.arange(len(one)); a, b, c = one[i, r], one[i, (r + 1) % 3], one[i, (r + 2) % 3]
    r2 = np.argmin(st, 1); j = np.arange(len(two)); d, e, g = two[j, r2], two[j, (r2 + 1) % 3], two[j, (r2 + 2) % 3]
    ks = [cut(a, b), cut(a, c), cut(d, e), cut(d, g)]; al = np.concatenate(ks) if len(one) + len(two) else np.zeros((0, 2), int)
    u, inv = np.unique(al, axis=0, return_inverse=True); inv = inv.ravel() + nv; o = np.cumsum([0] + [len(k) for k in ks]); I = [inv[o[q]:o[q + 1]] for q in range(4)]
    t = (f[u[:, 0]] / (f[u[:, 0]] - f[u[:, 1]] + 1e-12))[:, None] if len(u) else np.zeros((0, 1))
    mix = lambda X: np.concatenate([X, X[u[:, 0]] * (1 - t if X.ndim > 1 else 1 - t[:, 0]) + X[u[:, 1]] * (t if X.ndim > 1 else t[:, 0])])
    out += [np.stack([a, I[0], I[1]], 1), np.stack([e, g, I[3]], 1), np.stack([e, I[3], I[2]], 1)]
    F2 = np.concatenate(out); ids, iv = np.unique(F2, return_inverse=True); return (mix(V)[ids], iv.reshape(-1, 3), *[mix(x)[ids] for x in att])
def plane(V, F, p, n): return clipf(V, F, (np.asarray(p) - V) @ unit(n))       # keeps the side away from n
def wind2(V, F, p, ex, ey):
    """Signed distance function (2-D, in the plane through p spanned by ex, ey) to the section of a closed mesh; robust to gaps and overlaps."""
    n = np.cross(ex, ey); h = (V - p) @ n; h = np.where(np.abs(h) < 1e-7, 1e-7, h); s = h[F] > 0; m = (s.sum(1) % 3) != 0; T, s = F[m], s[m]
    fl = s.sum(1) == 2; o = np.where(fl, np.argmin(s, 1), np.argmax(s, 1)); i = np.arange(len(T)); a, b, c = T[i, o], T[i, (o + 1) % 3], T[i, (o + 2) % 3]
    X = lambda q, w: V[q] + (V[w] - V[q]) * (h[q] / (h[q] - h[w]))[:, None]
    P, Q = X(a, b), X(a, c); sw = fl; P, Q = np.where(sw[:, None], Q, P), np.where(sw[:, None], P, Q)
    P, Q = [np.stack([(z - p) @ ex, (z - p) @ ey], 1) for z in (P, Q)]
    L = np.linalg.norm(Q - P, axis=1); k = np.maximum(2, np.ceil(L / .02).astype(int)); t = np.concatenate([np.linspace(0, 1, x) for x in k]) if len(k) else np.zeros(0); r = np.repeat(np.arange(len(k)), k); tree = cKDTree(P[r] + (Q - P)[r] * t[:, None])
    def f(g):
        w = np.zeros(len(g))
        for j in range(0, len(g), 1500):
            q = g[j:j + 1500]; u, z = P[None] - q[:, None], Q[None] - q[:, None]; w[j:j + 1500] = np.arctan2(u[..., 0] * z[..., 1] - u[..., 1] * z[..., 0], (u * z).sum(-1)).sum(1) / (2 * np.pi)
        return tree.query(g)[0] * np.where(np.abs(w) > .5, 1., -1.)
    return f
def grid2(x0, x1, y0, y1, d):
    x, y = np.arange(x0, x1 + d, d), np.arange(y0, y1 + d, d); g = np.stack(np.meshgrid(x, y, indexing="ij"), -1).reshape(-1, 2); a, b = len(x), len(y); i = (np.arange(a - 1)[:, None] * b + np.arange(b - 1)).ravel()
    return g, np.concatenate([np.stack([i, i + b, i + b + 1], 1), np.stack([i, i + b + 1, i + 1], 1)])
def join(*M):
    M = [m for m in M if len(m[1])]; o = np.cumsum([0] + [len(m[0]) for m in M]); return np.concatenate([m[0] for m in M]), np.concatenate([m[1] + a for m, a in zip(M, o)]), np.concatenate([np.full(len(m[0]), m[2] if len(m) > 2 else 0) for m in M])
def lowpoly(V, F, n):
    if len(F) <= n: return V, F
    q, f = fast_simplification.simplify(V.astype(np.float32), F.astype(np.int32), 1 - n / len(F)); return q.astype(float), f.astype(np.int64)
def subdiv(V, F, it=1):
    for _ in range(it): V, F = trimesh.remesh.subdivide_loop(V, F, iterations=1)
    return V, F
def smooth(V, F, it=6, lam=.5):
    e = np.unique(np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1), axis=0); n = len(V); W = sparse.coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); d = np.maximum(np.asarray(W.sum(1)).ravel(), 1)
    for i in range(it): V = V + (W @ V / d[:, None] - V) * (lam if i % 2 == 0 else -lam * 1.03)
    return V
def along(*src):
    """Position along a branching tree (vessels, nerves) measured from a point; loose pieces are bridged to their nearest neighbour."""
    a = np.array(src, float)
    def f(V, F):
        n = len(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); d, j = cKDTree(V).query(V, 9); kk = np.stack([np.repeat(np.arange(n), 8), j[:, 1:].ravel()], 1); kd = d[:, 1:].ravel(); m = kd < .35
        E = np.concatenate([e, kk[m]]); w = np.concatenate([np.linalg.norm(V[e[:, 0]] - V[e[:, 1]], axis=1), kd[m] * 1.3]) + 1e-6
        for _ in range(40):
            M = sparse.coo_matrix((w, (E[:, 0], E[:, 1])), (n, n)).tocsr(); nc, lb = sparse.csgraph.connected_components(M, directed=False)
            if nc == 1: break
            big = np.argmax(np.bincount(lb)); x, y = np.where(lb == big)[0], np.where(lb != big)[0]; q, i = cKDTree(V[x]).query(V[y]); o = np.argmin(q); E = np.concatenate([E, [[y[o], x[i[o]]]]]); w = np.r_[w, q[o] * 1.5 + 1e-6]
        d = dijkstra(M.maximum(M.T), indices=np.argsort(np.linalg.norm(V - a, axis=1))[:6], min_only=True); d = np.where(np.isfinite(d), d, 0); return d / (np.percentile(d, 99.7) + 1e-9)
    return f
def pair(L):
    """u for a left/right pair in one structure: right far end 0 → midline .5 → left far end 1, so an injury at a left-side point stays on the left."""
    return lambda V, F: .5 + .5 * np.clip(V[:, 0] / L, -1, 1)
def tubes(paths, r, m=10, n=36):
    M = [band(p, (r[i] if np.ndim(r) else r) * 2, (r[i] if np.ndim(r) else r) * 2, flare=0, n=n, m=m) for i, p in enumerate(paths)]; return join(*M)[:2]
flip = lambda M: (M[0], M[1][:, ::-1])
mir = lambda M: (M[0] * v(-1, 1, 1), M[1][:, ::-1])
def seg(s, sid, M, kinds=None, **k):
    """Add a ready mesh without resampling. kinds: per-vertex codes (survive because each kind is written back afterwards)."""
    k.setdefault("target", 9.); k.setdefault("maxf", 10 ** 7); s.add(sid, (M[0], M[1]), **k)
    if kinds is not None: s.st[sid]["k"] = np.asarray(kinds) if np.ndim(kinds) else np.full(len(s.st[sid]["V"]), kinds)
    return s

# ---------------------------------------------------------------- brain
LOBE = dict(frontalLobe="superior_frontal middle_frontal inferior_frontal orbital straight_gyrus frontopolar olfactory lat_fis_ant paracentral precentral cingulate_gyrus_and_sulcus_middle_anterior".split(),
    parietalLobe="postcentral superior_parietal supramarginal angular intraparietal precuneus subparietal jensen central_sulcus parieto_occipital marginal_part posterior_dorsal posteroventral middle_posterior".split(),
    temporalLobe="temporal occipitotemporal collateral insula lat_fis_post".split(), occipitalLobe="occipital cuneus lingual calcarine lunate".split())
def gyri(sd):
    ks = [k.split(".")[1] for k in A.S if k.startswith("nervous") and k.endswith("_" + sd)]
    return [k for k in ks if any(w in k for w in ("gyr", "sulc", "lobule_" + sd, "cuneus", "pole", "lat_fis", "insula", "temporal_plane")) and not any(w in k for w in ("semilunar", "biventral", "quadrangular", "gracile", "cerebell", "central_lobule"))]
def lobe(k):
    if k.startswith("precentral_gyrus"): return "motorCortex"
    if k.startswith("postcentral_gyrus"): return "sensoryCortex"
    if k.startswith(("opercular", "triangular")): return "languageArea"
    for l in ("occipitalLobe", "temporalLobe", "frontalLobe", "parietalLobe"):
        if any(w in k for w in LOBE[l]) and not (l == "occipitalLobe" and any(w in k for w in ("occipitotemporal", "parieto_occipital"))) and not (l == "temporalLobe" and "precuneus" in k): return l
    return "parietalLobe"
def pial(sd, it=1):
    P, lb, names = [], [], gyri(sd); L = sorted({lobe(k) for k in names})
    for k in names: V, F = G("N:" + k); P.append((V, F, np.zeros(len(V)))); lb.append(np.full(len(F), L.index(lobe(k))))
    V, F, _ = merge(P); V, F, lb = weld(V, F, np.concatenate(lb))
    fk = np.sort(F, 1); _, i, c = np.unique(fk, axis=0, return_index=True, return_counts=True); F, lb = F[i[c == 1]], lb[i[c == 1]]        # shared walls between neighbouring gyri
    for _ in range(it): c0 = cKDTree(V[F].mean(1)); V2, F2 = trimesh.remesh.subdivide(V, F); lb = lb[c0.query(V2[F2].mean(1))[1]]; V, F = smooth(V2, F2, 2, .35), F2
    return V, F, np.array(L)[lb]
CEREB = lambda sd=("l", "r"): ["N:" + k.split(".")[1] for k in A.S if k.startswith("nervous") and any(k.endswith("_" + x) for x in sd) and any(w in k for w in ("semilunar", "biventral", "quadrangular", "gracile_lob", "tonsil", "flocculus", "wing_of"))] + (["N:" + x for x in ("central_lobule", "culmen", "declive", "folium_of_vermis", "tuber_of_vermis", "pyramis_of_vermis", "uvula_of_vermis", "nodule_of_vermis")])
CV = lambda *k: ["C:" + x for x in k]

def _main():
    global A, OUT
    A = Atlas(sys.argv[1]); CAT = json.load(open(sys.argv[2])); OUT = sys.argv[3]; ONLY = sys.argv[4:]
    for n, f in B.items():
        if ONLY and n not in ONLY: continue
        try:
            s = Scene(A, n, CAT[n]); f(s); c = CAT[n]
            miss = [x for x in c["structures"] if x not in s.st]
            if miss: print("   ! missing structures:", *miss)
        except Exception as e: print("FAIL", n, type(e).__name__, e); traceback.print_exc()
