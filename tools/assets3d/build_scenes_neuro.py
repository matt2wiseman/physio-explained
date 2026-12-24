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
def smooth_sub(M, n=10 ** 7, it=1):
    V, F = trimesh.remesh.subdivide(*M) if it else M; return lowpoly(smooth(V, F, 4, .4), F, n)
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




@scene
def brain_lateral(s):
    V, F, lb = pial("l", 0); N = normals(V, F); keep = (V[F].mean(1)[:, 0] > .9) | (N[F].mean(1)[:, 0] > .25); T = cKDTree(V); nr = lambda q: N[T.query(q)[1]]
    c0 = v(3.4, 164, 4.4)
    for l in ("frontalLobe", "motorCortex", "sensoryCortex", "parietalLobe", "temporalLobe", "occipitalLobe", "languageArea"):
        q, f, _ = compact(V, F[keep & (lb == l)], np.zeros(len(V))); seg(s, l, (q, f), nrm=nr, axis=(c0 + v(0, 6, 0), c0 - v(0, 6, 0)))
    seg(s, "cerebellum", smooth_sub(G(CEREB(("l",))), 14000), axis=(v(0, 161, -1), v(0, 155, -1))); seg(s, "brainstem", smooth_sub(G(["N:pons_l", "N:pons_r", "N:midbrain_l", "N:midbrain_r", "N:medulla_oblongata_l", "N:medulla_oblongata_r", "N:base_of_peduncle_l"]), 6000), axis=(v(0, 162, 5), v(0, 154, 3)))
    # arteries (left side). The carotid bifurcation sits at the high end of normal (C2–C3) so that it stays in the picture
    bif = v(3.05, 150.35, 5.35); ica = G(CV("internal_carotid_artery_l")); q = ica[0]; q0 = q[np.argmin(q[:, 1])].copy(); y1 = 155.; m = q[:, 1] < y1; q[m, 1] = y1 - (y1 - q[m, 1]) * (y1 - bif[1] - .5) / (y1 - q0[1])
    cca = tubes([[v(2.75, 145, 5.6), v(2.9, 148.5, 5.45), bif, q[np.argsort(q[:, 1])[:12]].mean(0) + v(0, .3, 0)]], .36, m=14); bulb = blob(bif + v(.02, .25, -.05), (.46, .75, .46), sub=3); eca = tubes([[bif + v(0, -.2, .1), bif + v(.35, .9, .75), bif + v(.6, 2.4, .8), bif + v(1.0, 4.2, .3)]], .2)
    seg(s, "internalCarotidArtery", join(cca, bulb, eca, (q, ica[1])), ufn=along(v(2.75, 145, 5.6)))
    mca = G(CV("middle_cerebral_artery_m1_segment_l", "insular_branches_of_middle_cerebral_artery_m2_segment_l", "middle_cerebral_artery_m3_segment_l", "artery_of_precentral_sulcus_l", "artery_of_central_sulcus_l", "parietal_branches_of_middle_cerebral_artery_l", "temporal_branches_of_middle_cerebral_artery_l", *[k.split(".")[1] for k in A.S if k.startswith("cardio") and k.endswith("_l") and any(w in k for w in ("prefrontal_artery", "lateral_frontobasal", "anterior_temporal_branch", "posterior_temporal_branch", "temporo_occipital", "angular_gyrus", "posterior_parietal_artery", "postcentral_arterial", "polar_temporal"))]))
    pj = T.query(mca[0])[1]; h = ((mca[0] - V[pj]) * N[pj]).sum(1); mca = (mca[0] - N[pj] * np.maximum(h - .10, 0)[:, None], mca[1])        # keep surface branches on the cortex, under the skull
    seg(s, "middleCerebralArtery", lowpoly(mca[0] + normals(*mca) * .035, mca[1], 13000), ufn=along(v(1.0, 160.6, 7.4)))
    seg(s, "vertebrobasilarArtery", lowpoly(*G(CV("vertebral_artery_l", "basilar_artery", "posterior_inferior_cerebellar_artery_l", "superior_cerebellar_artery_l", "posterior_cerebral_artery_l")), 7000), ufn=along(v(2.5, 142.5, 3)))
    sk = ["frontal_bone", "occipital_bone", "sphenoid_bone", "mandible", "parietal_bone_l", "temporal_bone_l", "zygomatic_bone_l", "maxilla_l", "nasal_bone_l"]; S = G(["S:" + x for x in sk if any(f"skeletal.{x}{e}" in A.S for e in ("", "_r"))] + ["S:atlas_c1", "S:axis_c2", "S:vertebra_c3"]); S = (S[0] + np.where(S[0][:, 1:2] > 159, 1, 0) * (lambda d: d / np.linalg.norm(d, axis=1, keepdims=True))(S[0] - c0) * .16, S[1]); f = S[1][S[0][S[1]].mean(1)[:, 0] > -.2]; seg(s, "skull", lowpoly(*compact(S[0], f, S[0])[:2], 18000), ghost=.10)
    # dura: the brain's own envelope, moved outward and evened out
    D = trimesh.creation.icosphere(subdivisions=4); d = np.array(D.vertices); c = v(1.2, 164, 4.4); r = V - c; rl = np.linalg.norm(r, axis=1); t = cKDTree(r / rl[:, None]); dd, j = t.query(d, 40); R = (rl[j]).max(1) + .28; Vd = smooth(c + d * R[:, None], np.array(D.faces), 6); f = np.array(D.faces); f = f[(Vd[f].mean(1)[:, 0] > .4)]
    seg(s, "meninges", compact(Vd, f, d)[:2], ghost=0., axis=(c + v(0, 6, 0), c - v(0, 6, 0)))
    sc = G("N:white_matter_of_spinal_cord_2"); C = [sc[0][np.abs(sc[0][:, 1] - y) < 1.2].mean(0) * v(0, 0, 1) + v(0, y, 0) for y in (154.2, 152.5, 150, 147, 144)]; seg(s, "spinalCord", band([v(0, 155, C[0][2] + .15), *C], 1.25, .95, flat=An, flare=0, m=24), axis=(C[0], C[-1]))
    on = lambda i, y, z: (lambda q: q[np.argsort(np.hypot(q[:, 1] - y, q[:, 2] - z) - .35 * q[:, 0])[:3]].mean(0))(s.V(i)); mo, se = s.V("motorCortex"), s.V("sensoryCortex")
    at = lambda q, h: (lambda w: w[np.argsort(-w[:, 0])[:6]].mean(0))(q[np.abs(q[:, 1] - (q[:, 1].min() + h * np.ptp(q[:, 1]))) < .35]); m1 = G(CV("middle_cerebral_artery_m1_segment_l"))[0]; m2 = G(CV("insular_branches_of_middle_cerebral_artery_m2_segment_l"))[0]
    s.write(OUT, (1, .07, .10), v(0, 159.7, 4.6), 38, dict(mcaTrunk=m1.mean(0), mcaSuperiorDivision=m2[np.argsort(-m2[:, 1])[:20]].mean(0), motorHand=at(mo, .68), motorFace=at(mo, .22), motorLeg=mo[np.argsort(-mo[:, 1])[:10]].mean(0), sensoryHand=at(se, .68), broca=(lambda q: q[np.argsort(-q[:, 0])[:30]].mean(0))(s.V("languageArea")), wernicke=on("temporalLobe", 163.9, 1.6),
        occipitalPole=s.ext("occipitalLobe", Po), frontalPole=s.ext("frontalLobe", An), temporalPole=(lambda q: q[np.argsort(-q[:, 2] - .4 * q[:, 0])[:20]].mean(0))(A.get("N:temporal_pole_l")[0]), carotidBifurcation=bif, cerebellarHemisphere=(lambda q: q[np.argsort(-q[:, 0])[:30]].mean(0))(s.V("cerebellum")), pons=s.c("brainstem") * 0 + v(1.6, 159, 4.8), medulla=v(.8, 156, 3.6)), dirs=dict(lateral=Md, medial=Lt, anterior=An, posterior=Po), occ_types=("brain", "vessel"), ao_len=2.2)
@scene
def brain_deep(s):
    z0 = 5.4; ex, ey = v(1, 0, 0), v(0, 1, 0); p0 = v(0, 0, z0); two = lambda *n: G([f"N:{x}_{e}" for x in n for e in "lr"]); one = lambda M: smooth(*subdiv(*M), 2), 
    PL, PR = pial("l", 0), pial("r", 0); P = join((PL[0], PL[1]), (PR[0], PR[1]))[:2]; W = two("white_matter_of_telencephalon"); lv, tv = two("lateral_ventricle"), G("N:third_ventricle"); sm = lambda M, it=1: smooth_sub(M, it=it)
    lv = sm(lv); g, gf = grid2(-7.3, 7.3, 157.5, 170.6, .095); gp = np.c_[g, np.full(len(g), z0)]; f = {k: wind2(*M, p0, ex, ey)(g) for k, M in dict(p=P, w=W, lv=lv, tv=tv).items()}
    vent = np.maximum(f["lv"], f["tv"]); core = .55 - np.maximum(np.abs(g[:, 0]) - 2.95, np.abs(g[:, 1] - 163.1) - .95); core = np.where(core > .5, .5, core)      # capsule region, which the atlas leaves open
    wm = np.minimum(np.maximum(np.maximum(f["w"], core), np.where(np.abs(g[:, 0]) < 2.6, -np.hypot(g[:, 0] * .55, g[:, 1] - 164.55) + .6, -1)), -vent); cx = np.minimum(np.maximum(f["p"], f["w"]), np.minimum(-np.maximum(f["w"], core), -vent))
    face = lambda h, z=0.: (lambda q: (q[0] + v(0, 0, z), q[1]))(clipf(gp, gf, h)); back = lambda M, z=z0, d=9.: clipf(*plane(*M, v(0, 0, z), An), (plane(*M, v(0, 0, z), An)[0][:, 2] - z + d))
    shell = back(P); shell = lowpoly(*shell[:2], 19000); cut = face(cx); M = join((*shell, K["brain"]), (*cut, K["grey-matter"])); seg(s, "cortex", M, M[2], axis=(v(0, 170, 5), v(0, 158, 5)))
    wall = flip(back(join(lv, tv)[:2], z0, 2.2)); wf = face(wm); wsh = lowpoly(*back(W, z0, 1.2)[:2], 6000); M = join((*wf, 0), (*wall, 0), (*wsh, 0)); seg(s, "whiteMatter", M, K["white-matter"], axis=(v(0, 170, 5), v(0, 158, 5)))
    # nuclei: cut just in front of the white-matter face so each stands out as a low relief with a flat section
    def nucleus(sid, M, z=.16, kind="grey-matter", **k):
        V, F = sm(M); p = v(0, 0, z0 + z); q, _ = grid2(V[:, 0].min() - .1, V[:, 0].max() + .1, V[:, 1].min() - .1, V[:, 1].max() + .1, .06); h = wind2(V, F, p, ex, ey)(q); cp = clipf(np.c_[q, np.full(len(q), z0 + z)], _, h); b = back((V, F), z0 + z, 1.4); seg(s, sid, join(cp, b)[:2], K[kind], axis=(v(0, 166, 5), v(0, 160, 5)), **k)
    nucleus("thalamus", two("thalamus")); nucleus("putamen", two("putamen")); nucleus("globusPallidus", two("globus_pallidus"), .2); nucleus("caudate", two("caudate_nucleus")); nucleus("hippocampus", two("hippocampus")); nucleus("corpusCallosum", G("N:corpus_callosum"), .14, "white-matter")
    for sid, M in (("lateralVentricles", lv), ("thirdVentricle", tv)): b = back(M, z0 - .05, 2.); seg(s, sid, b[:2], ghost=.35)
    # midbrain cut a little further back, so the substantia nigra shows between the crus and the tegmentum
    zm = 5.15; mb = join(G(["N:midbrain_l"]), G(["N:midbrain_r"]), two("base_of_peduncle"))[:2]; q, qf = grid2(-2.3, 2.3, 159.9, 162.1, .05); h = wind2(*mb, v(0, 0, zm), ex, ey)(q); b = back(mb, zm, 3.); cp = clipf(np.c_[q, np.full(len(q), zm)], qf, h); seg(s, "midbrain", join(cp, b)[:2], K["brain"], axis=(v(0, 162, 5), v(0, 160, 5)))
    t = q[:, 1] - 161; hs = np.minimum(.155 - np.abs(np.abs(q[:, 0]) - (.90 + .42 * t - .12 * t * t)) * .92, .62 - np.abs(t - .02)); fr = clipf(np.c_[q, np.full(len(q), zm + .07)], qf, hs); sk = fr[1]; e = np.sort(np.concatenate([sk[:, [0, 1]], sk[:, [1, 2]], sk[:, [2, 0]]]), 1)
    rim = np.concatenate([sk[:, [0, 1]], sk[:, [1, 2]], sk[:, [2, 0]]]); _, i, n = np.unique(e, axis=0, return_index=True, return_counts=True); rim = rim[i[n == 1]]; nv = len(fr[0]); sv = np.r_[fr[0], fr[0] - v(0, 0, .12)]; sf = np.r_[sk, np.stack([rim[:, 0], rim[:, 0] + nv, rim[:, 1]], 1), np.stack([rim[:, 1], rim[:, 0] + nv, rim[:, 1] + nv], 1)]; seg(s, "substantiaNigra", (sv, sf), K["grey-matter"], axis=(v(0, 162, 5), v(0, 160, 5)))
    seg(s, "pons", smooth_sub(join(G("N:pons_l"), G("N:pons_r"), G("N:medulla_oblongata_l"), G("N:medulla_oblongata_r"))[:2], 6000), axis=(v(0, 160.4, 5), v(0, 154, 5))); seg(s, "cerebellum", smooth_sub(G(CEREB()), 10000), axis=(v(0, 161, 0), v(0, 155, 0)))
    # corticospinal fibres: corona radiata → posterior limb (between lentiform nucleus and thalamus) → crus → pons
    def fan(g):
        for i in range(11):
            a = i / 10; top = v(1.7 + 3.0 * a, 168.6 - 2.6 * a ** 1.6, z0 + .16); c = (a - .5) * .42; yield [top, v(1.75 + 1.5 * a, 166.3 - .7 * a, z0 + .18), v(2.32 + c * .8, 164.4, z0 + .24), v(1.92 + c * .8, 162.9, z0 + .30), v(1.48 + c * .7, 161.6, 5.62), v(1.12 + c, 160.7, 5.75), v(.72 + c * .8, 160.1, 6.25), v(.55 + c * .7, 158.9, 6.32), v(.42 + c * .5, 157.4, 5.35)]
    C = [q for q in fan(1)]; T = tubes(C, .058, m=6, n=36); T = join(T, mir(T))[:2]; seg(s, "internalCapsule", T, axis=(v(0, 169, z0), v(0, 157, z0)), ufn=lambda V, F: (169 - V[:, 1]) / 12)
    for i, t in dict(substantiaNigra=.12, putamen=.72, caudate=.72, thalamus=.85, hippocampus=.8).items(): s.st[i]["tone"] = t
    # arteries: M1 on each side under the basal ganglia, with perforators rising into them (procedural, in the plane of the cut)
    m1 = lambda g: [v(1.15, 159.7, 7.35), v(1.2, 160.5, 7.2), v(1.9, 161.15, 6.75), v(3.0, 161.35, 6.45), v(4.05, 161.7, 6.2), v(4.75, 162.6, 5.95)]; up = [v(4.75, 162.6, 5.95), v(4.95, 163.5, 5.75), v(5.5, 164.35, 5.7), v(6.1, 164.7, 5.6), v(6.5, 165.05, 5.3)]; dn = [v(4.35, 161.95, 6.1), v(5.1, 162.1, 5.9), v(5.9, 161.9, 5.65), v(6.4, 161.75, 5.3)]
    T = tubes([m1(1), up, dn], [.15, .11, .10], m=12); T = join(T, mir(T))[:2]; seg(s, "middleCerebralArteries", T, ufn=pair(6.9))
    ls = [[v(1.75 + .34 * i, 161.08 + .08 * i, 6.7 - .1 * i), v(2.0 + .33 * i, 161.75, 6.2), v(2.12 + .36 * i, 162.5, z0 + .42), v(2.05 + .33 * i + .1 * (i % 2), 163.3 + .12 * (i % 3), z0 + .34), v(1.95 + .26 * i, 163.9 + .16 * (i % 2), z0 + .27)] for i in range(5)]; T = tubes(ls, .04, m=7, n=26); T = join(T, mir(T))[:2]; seg(s, "lenticulostriateArteries", T, axis=(v(0, 161, 6), v(0, 164, 6)), ufn=pair(3.6))
    L = lambda n, dz=.2: (lambda q: q[(q[:, 0] > 0) & (np.abs(q[:, 2] - z0) < .5)].mean(0) * v(1, 1, 0) + v(0, 0, z0 + dz))(s.V(n)); R = lambda p: p * v(-1, 1, 1); ni = s.V("substantiaNigra"); ni = ni[ni[:, 0] > 0].mean(0); st = (L("putamen") + L("caudate")) / 2; pv = v(1.95, 165.15, z0); ws = v(3.9, 168.3, z0)
    s.write(OUT, (0, .05, 1), v(0, 162.4, z0), 30, dict(leftPutamen=L("putamen"), leftInternalCapsule=v(1.98, 163.1, z0 + .3), leftThalamus=L("thalamus"), nigraLeft=ni, nigraRight=R(ni), striatumLeft=L("putamen") * .75 + L("caudate") * .25, striatumRight=R(L("putamen") * .75 + L("caudate") * .25), hippocampusLeft=L("hippocampus"), hippocampusRight=R(L("hippocampus")), periventricularLeft=pv, periventricularRight=R(pv), ventricleCentre=v(0, 164, z0),
        watershedLeft=ws, watershedRight=R(ws), midbrainCentre=v(0, 160.9, zm), ponsCentre=v(0, 159, 6.1), leftHemisphere=v(4.0, 165.9, z0)), dirs=dict(lateral=Md, medial=Lt), occ_types=("brain",), ao_len=1.6)
def extrude(h, g, gf, path, t0, t1, n=2, top=True, scale=None):
    """Prism over the region h >= 0 of a 2-D grid, swept along path(t) → (origin, ex, ey) from t0 to t1, with an end cap at t1 (and t0)."""
    q, f = clipf(np.c_[g, np.zeros(len(g))], gf, h); T = np.linspace(t0, t1, n); L = len(q); P = []
    for t in T: o, ex, ey = path(t); k = scale(t) if scale else 1.; P.append(o + q[:, :1] * k * ex + q[:, 1:2] * k * ey)
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); _, i, c = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); e = e[i[c == 1]]; W = []
    for i in range(n - 1): a, b = e[:, 0] + i * L, e[:, 1] + i * L; W += [np.stack([a, b, a + L], 1), np.stack([b, b + L, a + L], 1)]
    # walls and caps keep their own vertices so that edges stay crisp
    up = np.cross(P[-1][f[0, 1]] - P[-1][f[0, 0]], P[-1][f[0, 2]] - P[-1][f[0, 0]]) @ (P[-1].mean(0) - P[0].mean(0)) > 0; V = np.concatenate(P); W = np.concatenate(W); W = W if up else W[:, ::-1]; ids, iv = np.unique(W, return_inverse=True)
    M = [(V[ids], iv.reshape(-1, 3)), (P[-1], f if up else f[:, ::-1])] + ([(P[0], f[:, ::-1] if up else f)] if top else []); return join(*M)[:2]
def extrude(h, g, gf, path, t0, t1, n=2, top=True, scale=None):
    """Prism over the region h >= 0 of a 2-D grid, swept along path(t) → (origin, ex, ey) from t0 to t1, with an end cap at t1 (and t0)."""
    q, f = clipf(np.c_[g, np.zeros(len(g))], gf, h); T = np.linspace(t0, t1, n); L = len(q); P = []
    for t in T: o, ex, ey = path(t); k = scale(t) if scale else 1.; P.append(o + q[:, :1] * k * ex + q[:, 1:2] * k * ey)
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); _, i, c = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); e = e[i[c == 1]]; W = []
    for i in range(n - 1): a, b = e[:, 0] + i * L, e[:, 1] + i * L; W += [np.stack([a, b, a + L], 1), np.stack([b, b + L, a + L], 1)]
    # walls and caps keep their own vertices so that edges stay crisp
    up = np.cross(P[-1][f[0, 1]] - P[-1][f[0, 0]], P[-1][f[0, 2]] - P[-1][f[0, 0]]) @ (P[-1].mean(0) - P[0].mean(0)) > 0; V = np.concatenate(P); W = np.concatenate(W); W = W if up else W[:, ::-1]; ids, iv = np.unique(W, return_inverse=True)
    M = [(V[ids], iv.reshape(-1, 3)), (P[-1], f if up else f[:, ::-1])] + ([(P[0], f[:, ::-1] if up else f)] if top else []); return join(*M)[:2]
@scene
def spinal_cord(s):
    a, b = .74, .54; yt = 150.75; zc = lambda y: np.interp(y, [143, 145, 147, 149, 152], [1.35, 2.2, 2.86, 3.08, 3.10]); q0 = 1.2; path = lambda y: (v(0, y, zc(y) - .04), v(q0, 0, 0), v(0, 0, q0)); g, gf = grid2(-.85, .85, -.66, .66, .02); X, Z = g[:, 0], g[:, 1]; ax = np.abs(X)
    el = lambda x0, z0, rx, rz, th=0.: (lambda dx, dz: 1 - np.hypot((dx * np.cos(th) + dz * np.sin(th)) / rx, (-dx * np.sin(th) + dz * np.cos(th)) / rz))(ax - x0, Z - z0) * 1.
    cord = (1 - (np.abs(X / a) ** 2.2 + np.abs(Z / b) ** 2.2) ** (1 / 2.2)) * b; cord = np.minimum(cord, np.maximum(ax - .028, .20 - Z)); cord = np.minimum(cord, np.maximum(ax - .012, Z + .47))
    horn = el(.27, .17, .17, .19, -.35) * .17; post = np.minimum(.075 - np.abs(ax - (.20 - .42 * (Z + .05))), np.minimum(Z + .42, .1 - Z)); comm = np.minimum(.065 - np.abs(Z + .0), .3 - ax); lat = el(.30, .02, .13, .12) * .12; canal = .028 - np.hypot(X, Z)
    grey = np.maximum.reduce([horn, post, comm, lat]); grey = np.minimum(grey, -canal); wm = np.minimum(cord, -canal)
    seg(s, "whiteMatter", extrude(wm, g, gf, path, 143.2, yt, 14, scale=lambda t: 1.), K["white-matter"], axis=(v(0, yt, 3), v(0, 143, 2))); seg(s, "greyMatter", extrude(np.minimum(grey, -horn + .012), g, gf, path, yt - .3, yt + .05), K["grey-matter"]); seg(s, "anteriorHorn", extrude(horn, g, gf, path, yt - .3, yt + .2), K["grey-matter"]); s.st["anteriorHorn"]["tone"] = .8
    inn = cord - .035; lcst = np.minimum(np.minimum(el(.47, -.15, .15, .16) * .15, -grey - .02), inn); acst = np.minimum(np.minimum(np.minimum(.10 - ax, ax - .045), Z - .13), inn); lst = np.minimum(np.minimum(el(.50, .20, .10, .17, .5) * .1, -grey - .02), inn); dc = np.minimum(np.minimum(-Z - .10, .20 - .42 * (Z + .05) - .11 - ax), np.minimum(inn, ax - .012)); dc = np.minimum(dc, np.maximum(np.abs(ax - .13 + .12 * (Z + .5)) - .008, Z + .25))
    for sid, h, up in (("corticospinalTract", np.maximum(lcst, acst), .42), ("spinothalamicTract", lst, .28), ("dorsalColumns", dc, .34)): seg(s, sid, extrude(h, g, gf, path, yt - .03, yt + up), axis=(v(0, yt + up, 3), v(0, yt - .3, 3)), ufn=lambda V, F: (yt + .3 - V[:, 1]) / .6)
    s.st["spinothalamicTract"]["tone"] = .8
    # coverings: the dura is cut lower than the cord; the epidural space fills the canal around it
    ring = lambda k, y0, y1, n=44: band([np.array(path(y)[0]) for y in np.linspace(y1, y0, 9)], 2 * (a * q0 + k), 2 * (b * q0 + k), flat=An, flare=0, n=n, m=40)
    D = ring(.13, 143.2, 149.95); f = D[1][:-80]; cz = D[0][f].mean(1)[:, 1]; seg(s, "dura", (D[0], f[(cz < 149.8) & (cz > 143.4)]), ghost=.58, axis=(v(0, 150, 3), v(0, 143, 2))); E = ring(.30, 143.4, 149.6); seg(s, "epiduralSpace", E, ghost=0., axis=(v(0, 150, 3), v(0, 143, 2)))
    s.add("vertebra", ["S:vertebra_c5", "S:vertebra_c6"], target=.1, maxf=22000, ghost=.62); disc = A.get("J:intervertebral_disc_c5_c6"); s.add("disc", "J:intervertebral_disc_c5_c6", kind="annulus", target=.1, maxf=5000)
    # rootlets → root → ganglion → spinal nerve, at the foramen above C5 and the one above C6
    vr, dr, dg = [], [], []
    for y, G0 in ((149.55, v(1.50, 148.98, 3.62)), (147.75, v(1.72, 147.30, 3.55))):
        for sg in (1, -1):
            S = v(sg, 1, 1); o = path(y)[0]; w = G0 * S; out = v(sg * 1.35, -.62, 1.0); jn = w + v(sg * .62, -.22, .40); vp, dp = w + v(-sg * .42, .16, .30), w + v(-sg * .42, .10, -.12)
            for i in range(5): dy = .34 - .17 * i; vr.append([o + v(sg * .42, dy, .53), o + v(sg * .80, dy * .8 - .05, .62), vp + v(0, dy * .18, 0), w + v(sg * .1, -.02, .27), jn]); dr.append([o + v(sg * .48, dy, -.56), o + v(sg * .86, dy * .8 - .02, -.46), dp + v(0, dy * .18, 0), w - v(sg * .16, 0, 0)])
            vr.append([jn - v(sg * .12, 0, .06), jn + out * .5, jn + out, jn + out * 1.6]); dr.append([w + v(sg * .1, -.02, 0), w + v(sg * .4, -.14, .16), jn]); dg.append((w, sg))
    R = [.045] * 5 + [.15]; seg(s, "ventralRoot", tubes(vr, R * 4, m=9, n=26), ufn=lambda V, F: np.clip(np.abs(V[:, 0]) - .3, 0, 3) / 2.8, axis=(v(0, 149, 3), v(3, 148, 5))); seg(s, "dorsalRoot", tubes(dr, ([.045] * 5 + [.10]) * 4, m=9, n=26), ufn=lambda V, F: np.clip(np.abs(V[:, 0]) - .3, 0, 3) / 2.)
    M = []
    for w, sg in dg: ax0 = unit(v(sg, -.3, .15)); e2 = unit(np.cross(ax0, An)); M.append(blob(w, (.32, .17, .17), sub=3, ax=[ax0, e2, np.cross(ax0, e2)]))
    seg(s, "dorsalRootGanglion", join(*M)[:2], axis=(v(-2, 148, 3.5), v(2, 148, 3.5))); s.st["dorsalRootGanglion"]["tone"] = .85
    seg(s, "anteriorSpinalArtery", band([np.array(path(y)[0]) + v(0, 0, b * q0 - .06 + .015 * np.sin(y * 4)) for y in np.linspace(yt - .02, 143.3, 14)], .12, .12, flare=0, n=70, m=10), axis=(v(0, yt, 3.6), v(0, 143, 2)))
    top = lambda x, z: v(x * q0, yt + .25, zc(yt) + z * q0); s.write(OUT, (.10, 1.25, 1), v(0, 149.15, 3.3), 10.2, dict(cordCentre=v(0, yt, zc(yt)), injuryLevel=v(0, 148.1, zc(148.1) + .3), anteriorHornRight=top(-.27, .17), anteriorHornLeft=top(.27, .17), corticospinalRight=top(-.47, -.15), corticospinalLeft=top(.47, -.15), dorsalColumnMid=top(0, -.32), vertebralBody=v(0, 148.35, 4.7), epiduralAnterior=v(0, 148.6, zc(148.6) + b + .25), rootExit=v(1.55, 149.0, 3.75), posteriorArch=s.ext("vertebra", Su, (v(0, 148, 1.2), 1.3))),
        dirs=dict(lateral=Md, medial=Lt), occ_types=("bone", "disc", "brain", "nerve"), ao_len=1.0)
SKULL = lambda sd: ["S:" + x for x in ["frontal_bone", "occipital_bone", "sphenoid_bone", "ethmoid_bone", "mandible", "vomer", *(f"{b}_{sd}" for b in ("parietal_bone", "temporal_bone", "zygomatic_bone", "maxilla", "nasal_bone", "palatine_bone", "lacrimal_bone"))] if any(f"skeletal.{x}{e}" in A.S for e in ("", "_r"))]
def skull_r(s, sid, n=26000, xmax=.25, both=False, **k):
    T = [k_.split(".")[1] for k_ in A.S if k_.startswith("skeletal") and k_.endswith("_r") and any(w in k_ for w in ("incisor", "molar", "canine", "premolar"))]
    S = G(SKULL("r") + ["S:" + t for t in T]); S = join(S, mir((S[0], S[1])))[:2] if both else S; f = S[1][S[0][S[1]].mean(1)[:, 0] < xmax]; seg(s, sid, lowpoly(*compact(S[0], f, S[0])[:2], n), **k)
fat = lambda M, d: (M[0] + normals(*M) * d, M[1])
SKULL = lambda sd: ["S:" + x for x in ["frontal_bone", "occipital_bone", "sphenoid_bone", "ethmoid_bone", "mandible", "vomer", *(f"{b}_{sd}" for b in ("parietal_bone", "temporal_bone", "zygomatic_bone", "maxilla", "nasal_bone", "palatine_bone", "lacrimal_bone"))] if any(f"skeletal.{x}{e}" in A.S for e in ("", "_r"))]
def skull_r(s, sid, n=26000, xmax=.25, both=False, **k):
    T = [k_.split(".")[1] for k_ in A.S if k_.startswith("skeletal") and k_.endswith("_r") and any(w in k_ for w in ("incisor", "molar", "canine", "premolar"))]
    S = G(SKULL("r") + ["S:" + t for t in T]); S = join(S, mir(S))[:2] if both else S; f = S[1][S[0][S[1]].mean(1)[:, 0] < xmax]; seg(s, sid, lowpoly(*compact(S[0], f, S[0])[:2], n), **k)
fat = lambda M, d: (M[0] + normals(*M) * d, M[1])
SKULL = lambda sd: ["S:" + x for x in ["frontal_bone", "occipital_bone", "sphenoid_bone", "ethmoid_bone", "mandible", "vomer", *(f"{b}_{sd}" for b in ("parietal_bone", "temporal_bone", "zygomatic_bone", "maxilla", "nasal_bone", "palatine_bone", "lacrimal_bone"))] if any(f"skeletal.{x}{e}" in A.S for e in ("", "_r"))]
def skull_r(s, sid, n=26000, xmax=.25, both=False, **k):
    T = [k_.split(".")[1] for k_ in A.S if k_.startswith("skeletal") and k_.endswith("_r") and any(w in k_ for w in ("incisor", "molar", "canine", "premolar"))]
    S = G(SKULL("r") + ["S:" + t for t in T]); S = join(S, mir(S))[:2] if both else S; f = S[1][S[0][S[1]].mean(1)[:, 0] < xmax]; seg(s, sid, lowpoly(*compact(S[0], f, S[0])[:2], n), **k)
fat = lambda M, d: (M[0] + normals(*M) * d, M[1])
@scene
def head_trigeminal(s):
    skull_r(s, "skull", ghost=.12); V, F, _ = pial("r", 0); f = V[F].mean(1)[:, 0] < -.5; seg(s, "cerebrum", lowpoly(*compact(V, F[f], V)[:2], 30000), ghost=.22, axis=(v(-3, 170, 4), v(-3, 158, 4)))
    seg(s, "brainstem", smooth_sub(join(*[G("N:" + n) for n in ("pons_l", "pons_r", "midbrain_l", "midbrain_r", "medulla_oblongata_l", "medulla_oblongata_r")])[:2], 6000), axis=(v(0, 162, 5), v(0, 154, 3))); seg(s, "_cerebellum", smooth_sub(G(CEREB(("r",))), 9000), K["brain"], ghost=.22)
    N = lambda *n: G(["N:" + x for x in n]); tr = N("trigeminal_nerve_v_r"); q = tr[0]; g0 = q[q[:, 2] > np.percentile(q[:, 2], 60)].mean(0); ro = q[np.argsort(q[:, 2])[:8]].mean(0)
    seg(s, "trigeminalGanglion", join(fat(tr, .05), blob(g0, (.50, .24, .72), sub=3, ax=[unit(v(-.7, -.5, .4)), unit(v(.5, .1, .9)), unit(v(-.5, .8, .2))]))[:2], axis=(ro, g0))
    V1 = N("ophthalmic_nerve_r"); V2 = N("maxillary_nerve_r"); V3 = N("anterior_division_of_mandibular_nerve_r", "posterior_division_of_mandibular_nerve_r", "inferior_alveolar_nerve_r", "lingual_nerve_r", "mental_nerve_r", "buccal_nerve_r", "nerve_to_mylohyoid_muscle_r")
    for sid, M in (("ophthalmicNerve", V1), ("maxillaryNerve", V2), ("mandibularNerve", V3)): M = fat(M, .05); seg(s, sid, lowpoly(*(subdiv(*M) if len(M[1]) < 2500 else M), 7000), ufn=along(g0), axis=(g0, g0 + v(0, 0, 5)))
    ma = lowpoly(*fat(G(["C:middle_meningeal_artery_r", "N:meningeal_branch_of_maxillary_nerve_r"]), .03), 5000); m0 = s.A.get("C:middle_meningeal_artery_r")[0]; seg(s, "meningealArtery", ma, ufn=along(m0[np.argmin(m0[:, 1])]))
    st = fat(G(CV("superficial_temporal_artery_r", "frontal_branch_of_superficial_temporal_artery_r")), .03); q = st[0]; seg(s, "superficialTemporalArtery", lowpoly(*st, 7000), ufn=along(q[np.argmin(q[:, 1])]), ghost=.7)
    ax = A.get("S:axis_c2")[0]; ax = (ax.max(0) + ax.min(0)) / 2; oc = A.get("S:occipital_bone")[0]; surf = lambda y, x: (lambda w: w[np.argmin(w[:, 2])] + v(0, 0, -.45))(oc[(np.abs(oc[:, 1] - y) < .8) & (np.abs(oc[:, 0] - x) < .8)])
    p2 = surf(158.8, -2.4); pierce = p2 + v(.25, -1.3, -.1); gon = [ax + v(-1.3, .6, -.8), ax + v(-1.7, .5, -2.3), ax + v(-1.6, 1.9, -3.5), pierce, p2, surf(161.5, -3.0), surf(163.8, -3.3)]; b2 = [p2, surf(160.6, -3.9) + v(-.05, 0, .1), surf(162., -4.7)]
    seg(s, "greaterOccipitalNerve", tubes([gon, b2], [.09, .06], n=50), ufn=along(gon[0]))
    # (the atlas swaps the names of the upper and lower trapezius)
    s.add("temporalis", "M:temporalis_muscle", ghost=0., maxf=7000); s.add("occipitofrontalis", ["M:frontalis_muscle", "M:occipitalis_muscle"], ghost=0., maxf=6000, axis=(v(-3, 168, 12), v(-3, 160, -5)))
    s.add("suboccipitals", ["M:" + x for x in ("obliquus_inferior_capitis_muscle", "obliquus_superior_capitis_muscle", "rectus_posterior_major_capitis_muscle", "rectus_posterior_minor_capitis_muscle")], ghost=.6, maxf=6000); s.add("upperTrapezius", "M:ascending_part_of_trapezius_muscle", ghost=0., maxf=6000, axis=(v(-1, 157, -3), v(-10, 143, 0))); s.add("upperCervicalSpine", ["S:atlas_c1", "S:axis_c2", "S:vertebra_c3"], target=.14, maxf=14000)
    sc, co, ir = G("N:sclera_r"), G("N:cornea_r"), G("N:iris_r"); E = join((*subdiv(*sc), K["crystal"]), (*fat(co, .02), K["nucleus"]), (*ir, K["vein"])); seg(s, "eye", E, E[2], axis=(v(-3, 160, 13), v(-3, 160, 10)))
    br = v(-.6, 156.9, 3.6); C = s.V("cerebrum"); lat_ = lambda y, z: (lambda w: w[np.argsort(w[:, 0])[:3]].mean(0))(C[np.hypot(C[:, 1] - y, C[:, 2] - z) < .8]); mv = s.V("meningealArtery"); i = np.argmin(np.hypot(mv[:, 1] - 162.5, mv[:, 2] - 5)); t = s.V("temporalis")
    s.write(OUT, (-1, .06, .14), v(0, 159.4, 4.8), 38, dict(occipitalCortex=s.ext("cerebrum", Po), visualWaveFront=lat_(167, 0.), trigeminalNucleus=br, ganglion=g0, orbit=s.c("eye"), temple=(lambda w: w[np.argsort(w[:, 0])[:5]].mean(0))(t[np.abs(t[:, 1] - 161.5) + np.abs(t[:, 2] - 8.) < 1.2]), occiput=surf(161.5, -1), greaterOccipitalExit=pierce, meningealBranch=mv[i], cheek=v(-3.6, 156.2, 12.4), jaw=v(-3.4, 151.8, 11.4), c2=ax + v(-1.2, 0, 0)), dirs=dict(lateral=Lt, medial=Md), occ_types=("bone", "brain", "nerve"), ao_len=1.6)
def retube(M, src, r, bins=14, lo=0., hi=1.):
    """Rebuild a vessel or nerve whose atlas mesh is open or thin as a clean tube along its own centre line."""
    u = along(src)(*M); P = [M[0][(u >= a) & (u <= a + 1.3 / bins)] for a in np.linspace(0, 1, bins)]; C = [p.mean(0) for p in P if len(p)]; C = C[int(lo * len(C)):max(2, int(np.ceil(hi * len(C))))]; return tubes([C], r, m=14, n=60)
def retube(M, src, r, bins=14, lo=0., hi=1.):
    """Rebuild a vessel or nerve whose atlas mesh is open or thin as a clean tube along its own centre line."""
    u = along(src)(*M); P = [M[0][(u >= a) & (u <= a + 1.3 / bins)] for a in np.linspace(0, 1, bins)]; C = [p.mean(0) for p in P if len(p)]; C = C[int(lo * len(C)):max(2, int(np.ceil(hi * len(C))))]; return tubes([C], r, m=14, n=60)
@scene
def brain_base(s):
    P = [pial(e, 0)[:2] for e in "lr"]; V, F = join(*P)[:2]; N = normals(V, F); c = V[F].mean(1); f = (c[:, 1] < 165.5) & (N[F].mean(1)[:, 1] < .35); seg(s, "cerebrum", lowpoly(*compact(V, F[f], V)[:2], 36000), axis=(v(0, 160, 13), v(0, 160, -4)))
    cb = G(CEREB()); f = cb[0][cb[1]].mean(1)[:, 1] < 160.3; seg(s, "cerebellum", smooth_sub(compact(cb[0], cb[1][f], cb[0])[:2], 14000), axis=(v(0, 158, 2), v(0, 158, -4)))
    two = lambda *n: join(*[G(f"N:{x}_{e}") for x in n for e in "lr"])[:2]; seg(s, "pons", smooth_sub(two("pons", "midbrain", "base_of_peduncle"), 7000), axis=(v(0, 158, 7), v(0, 158, 3))); seg(s, "medulla", smooth_sub(two("medulla_oblongata", "pyramid_of_medulla_oblongata", "olive"), 5000), axis=(v(0, 158, 5), v(0, 154, 3)))
    ve = lambda *n: G(CV(*[f"{x}_{e}" for x in n for e in "lr"])); cut = lambda M, f, n=7000: lowpoly(*compact(M[0], M[1][f(M[0][M[1]].mean(1))], M[0])[:2], n); fatv = lambda M, d=.025: fat(M, d)
    ic = [G(f"C:internal_carotid_artery_{e}") for e in "lr"]; ic = [retube(m, m[0][np.argmin(m[0][:, 1])], .20, 34, .66) for m in ic]; ic = join(*ic); ic = plane(ic[0], ic[1], v(0, 159., 0), In); seg(s, "internalCarotids", ic[:2], ufn=pair(2.4))
    seg(s, "middleCerebrals", cut(fatv(ve("middle_cerebral_artery_m1_segment", "distal_lateral_striate_branches", *["insular_branches_of_middle_cerebral_artery_m2_segment"] * 0)), lambda q: q[:, 1] < 170), ufn=pair(5.))
    M2 = [G(["C:insular_branches_of_middle_cerebral_artery_m2_segment_l"]), G(["C:insular_branches_of_middle_cerebral_artery_m2_r"])]; q = s.st.pop("middleCerebrals"); s.order.remove("middleCerebrals"); seg(s, "middleCerebrals", join((q["V"], q["F"]), *[fatv(m) for m in M2])[:2], ufn=pair(5.))
    seg(s, "anteriorCerebrals", fatv(join(ve("anterior_cerebral_artery", "orbitofrontal_branches_of_anterior_cerebral_artery"), G("C:anterior_communicating_artery"))[:2]), ufn=pair(1.4)); seg(s, "posteriorCerebrals", cut(fatv(ve("posterior_cerebral_artery", "posterior_communicating_artery")), lambda q: q[:, 1] < 170), ufn=pair(4.5))
    b0 = G("C:basilar_artery")[0]; ba = join(retube(G("C:basilar_artery"), b0[np.argmin(b0[:, 1])], .165, 9), fatv(ve("anterior_inferior_cerebellar_artery", "superior_cerebellar_artery")))[:2]; seg(s, "basilarArtery", lowpoly(*ba, 6000), ufn=along(b0[np.argmin(b0[:, 1])])); va = cut(fatv(ve("vertebral_artery", "posterior_inferior_cerebellar_artery")), lambda q: (q[:, 1] > 154.8) & (np.abs(q[:, 0]) < 3.6), 8000); seg(s, "vertebralArteries", va, ufn=pair(3.))
    tri = two("trigeminal_nerve_v"); stub = tubes([[v(1.65, 158.75, 4.5), v(2.05, 158.3, 6.3), v(2.25, 158., 7.0)]], .16); seg(s, "trigeminalNerve", join(fat(tri, .05), stub, mir(stub))[:2], ufn=pair(2.4))
    fc = two("facial_nerve_vii"); seg(s, "facialNerve", cut(fat(fc, .035), lambda q: (q[:, 2] < 5.4) & (np.abs(q[:, 0]) < 2.9) & (np.abs(q[:, 0]) > .5) & (q[:, 1] > 157.2)), ufn=pair(2.9)); seg(s, "vestibulocochlearNerve", fat(two("vestibulocochlear_nerve_viii"), .04), ufn=pair(2.3))
    op = cut(fat(two("optic_chiasm", "optic_nerve_ii", "optic_tract"), .03), lambda q: q[:, 2] < 9.6); seg(s, "opticChiasm", op, axis=(v(0, 161, 10), v(0, 161, 4))); seg(s, "subarachnoidSpace", blob(v(0, 159.4, 5.6), (3.4, 1.5, 3.6), rough=.08), ghost=0.)
    ac = G("C:anterior_communicating_artery")[0].mean(0); pc = G("C:posterior_communicating_artery_l")[0].mean(0); m1 = G("C:middle_cerebral_artery_m1_segment_l")[0]; bt = b0[np.argmax(b0[:, 1])]; il = s.V("internalCarotids"); il = il[il[:, 0] > 0]; vv = s.V("vertebralArteries"); T = tri[0][tri[0][:, 0] > 0]
    s.write(OUT, (.05, -1, .16), v(0, 159, 4.9), 27, dict(anteriorCommunicating=ac, posteriorCommunicating=pc, mcaBifurcation=m1[np.argsort(-m1[:, 0])[:8]].mean(0), basilarTip=bt, vertebralDissection=v(.75, 156.6, 4.7) * 0 + (lambda w: w[np.argmin(np.linalg.norm(w - v(.9, 156.2, 4.4), axis=1))])(vv), trigeminalRoot=v(1.9, 158.55, 5.2), cerebellopontineAngle=G("N:vestibulocochlear_nerve_viii_l")[0].mean(0), ponsCentre=v(0, 158.6, 5.9), leftCarotid=il[np.argsort(il[:, 1])[:12]].mean(0)),
        up=An, dirs=dict(lateral=Md, medial=Lt, superior=Su, inferior=In), occ_types=("brain", "vessel", "nerve"), ao_len=1.6)
@scene
def neck_plexus(s):
    s.add("cervicalSpine", ["S:atlas_c1", "S:axis_c2", *[f"S:vertebra_c{i}" for i in range(3, 8)], "S:vertebra_t1"], target=.16, maxf=16000); s.add("clavicle", "S:clavicle", target=.14); s.add("firstRib", ["S:first_rib", "S:costal_cartilage_of_first_rib"], target=.14); s.add("scapula", "S:scapula", target=.2, maxf=9000, keep=lambda q: q[:, 1] > 126); s.add("_sternum", "S:manubrium_of_sternum", target=.2); s.add("_humerus", "S:humerus", target=.2, maxf=5000, keep=lambda q: q[:, 1] > 126)
    skull_r(s, "_skull", 16000, xmax=99, both=True, ghost=.16)
    s.add("anteriorScalene", "M:scalenus_anterior_muscle", axis=(v(-3, 149, 4.5), v(-5, 141, 6)), kind="muscle"); s.add("middleScalene", ["M:scalenus_medius_muscle", "M:scalenus_posterior_muscle"], axis=(v(-3, 152, 3.5), v(-5, 142, 4)), kind="muscle")
    s.add("pectoralisMinor", "M:pectoralis_minor", ghost=.0) if "muscular.pectoralis_minor_r" in A.S else s.add("pectoralisMinor", "M:pectoralis_minor_muscle", ghost=0.); s.add("sternocleidomastoid", "M:sternocleidomastoid_muscle", ghost=0., axis=(v(-1.5, 138, 10), v(-6, 157, 1))); s.add("upperTrapezius", "M:ascending_part_of_trapezius_muscle", ghost=0., axis=(v(-1, 157, -3), v(-12, 142, 0)))
    N = lambda *n: G(["N:" + x for x in n]); rt = N("roots_of_brachial_plexus_r"); f = rt[1]; lb = sparse.csgraph.connected_components(sparse.coo_matrix((np.ones(3 * len(f)), (np.r_[f[:, 0], f[:, 1], f[:, 2]], np.r_[f[:, 1], f[:, 2], f[:, 0]])), (len(rt[0]),) * 2), directed=False)[1]
    ids = sorted(set(lb), key=lambda i: -rt[0][lb == i][np.argmax(rt[0][lb == i][:, 0])][1]); ids = ids[-5:]; part = lambda js: compact(rt[0], f[np.isin(lb[f[:, 0]], [ids[j] for j in js if j < len(ids)])], rt[0])[:2]; up = lambda M, n=5000: lowpoly(*fat(smooth_sub(M, it=2), .05), n)
    for sid, js, t in (("upperTrunk", (0, 1), "superior"), ("middleTrunk", (2,), "middle"), ("lowerTrunk", (3, 4), "inferior")): seg(s, sid, up(join(part(js), N(f"{t}_trunk_of_brachial_plexus_r"), *[blob(s.near(part([z])[0], N(f"{t}_trunk_of_brachial_plexus_r")[0], 12), (.17,) * 3, sub=2) for z in js])[:2]), ufn=along(v(-1.2, 149 - 1.5 * js[0], 3.5)), axis=(v(-1.5, 147, 3.5), v(-8.5, 142, 3.5)))
    c = N(*[f"{p}_division_of_{t}_trunk_of_brachial_plexus_r" for p in ("anterior", "posterior") for t in ("superior", "middle", "inferior")], "posterior_cord_of_brachial_plexus_r", *[f"{n}_nerve_r" for n in ("musculocutaneous", "median", "ulnar", "radial", "axillary")]); q = c[0][c[1]].mean(1); c = compact(c[0], c[1][q[:, 1] > 126], c[0])[:2]; seg(s, "cords", up(c, 9000), ufn=along(v(-8.6, 141.9, 3.5)), axis=(v(-8.6, 142, 3.5), v(-15, 128, 2)))
    seg(s, "longThoracicNerve", up(N("long_thoracic_nerve_r")), ufn=along(v(-3.5, 148, 3.5))); seg(s, "suprascapularNerve", up(N("suprascapular_nerve_r")), ufn=along(v(-6, 145, 3.5)))
    a = join(G("C:right_subclavian_artery"), G("C:axillary_artery_r"), G("C:right_common_carotid_artery"), G("C:brachiocephalic_trunk"))[:2]; seg(s, "subclavianArtery", lowpoly(*smooth_sub(a), 7000), ufn=along(v(-.6, 138, 6.5))); a = G(["C:right_subclavian_vein", "C:axillary_vein_r"]); seg(s, "subclavianVein", lowpoly(*smooth_sub(a), 5000), K["vein"], ufn=along(v(-15, 130, 2)))
    sc = A.get("S:scapula")[0]; cl = s.V("clavicle"); ss = s.V("suprascapularNerve"); co = sc[np.argmax(sc[:, 2])]; ut = s.V("upperTrunk"); erb = ut[np.argsort(np.linalg.norm(ut - v(-5.5, 145.4, 3.8), axis=1))[:20]].mean(0); ac = sc[np.argmin(sc[:, 0] - .3 * sc[:, 1])]
    top = sc[(sc[:, 1] > np.percentile(sc[:, 1], 70))]; sn = ss[np.argsort(cKDTree(top).query(ss)[0] + (ss[:, 0] > -9) * 9)[:10]].mean(0); r1 = s.V("firstRib"); av = s.V("subclavianArtery"); mid = av[np.argsort(np.abs(av[:, 0] + 6.6))[:20]].mean(0)
    s.write(OUT, (-.16, .10, 1), v(-8.0, 147.2, 3), 41, dict(interscaleneTriangle=s.near("anteriorScalene", "middleScalene", 60) * v(1, 0, 1) + v(0, 144.6, 0), costoclavicularSpace=mid + v(0, .1, .3), subpectoralSpace=co + v(1.0, -2.2, -1.2), erbsPoint=erb, shoulderTip=ac, headSide=v(-7.2, 157.2, 3.5), suprascapularNotch=sn, coracoid=co), dirs=dict(lateral=Lt, medial=Md))
def slab(top, bot, X, Z, front=True):
    """Closed layer between two height functions over the rectangle X × Z (front face at max Z)."""
    nx, nz = len(X), len(Z); x, z = [q.ravel() for q in np.meshgrid(X, Z, indexing="ij")]; i = (np.arange(nx - 1)[:, None] * nz + np.arange(nz - 1)).ravel(); T = np.c_[x, top(x, z), z]; Bm = np.c_[x, bot(x, z), z]; f = np.concatenate([np.stack([i, i + 1, i + nz + 1], 1), np.stack([i, i + nz + 1, i + nz], 1)])
    M = [(T, f), (Bm, f[:, ::-1])]
    def wall(ix, flp, rows=5):
        a, b = T[ix], Bm[ix]; n = len(ix); W = np.concatenate([b + (a - b) * t for t in np.linspace(0, 1, rows)]); j = (np.arange(rows - 1)[:, None] * n + np.arange(n - 1)).ravel(); g = np.concatenate([np.stack([j, j + 1, j + n + 1], 1), np.stack([j, j + n + 1, j + n], 1)]); return W, g[:, ::-1] if flp else g
    if front: M.append(wall(np.arange(nx) * nz + nz - 1, False))
    M += [wall(np.arange(nx) * nz, True), wall(np.arange(nz), False), wall((nx - 1) * nz + np.arange(nz), True)]; return join(*M)[:2]
def slab(top, bot, X, Z, front=True):
    """Closed layer between two height functions over the rectangle X × Z (front face at max Z)."""
    nx, nz = len(X), len(Z); x, z = [q.ravel() for q in np.meshgrid(X, Z, indexing="ij")]; i = (np.arange(nx - 1)[:, None] * nz + np.arange(nz - 1)).ravel(); T = np.c_[x, top(x, z), z]; Bm = np.c_[x, bot(x, z), z]; f = np.concatenate([np.stack([i, i + 1, i + nz + 1], 1), np.stack([i, i + nz + 1, i + nz], 1)])
    M = [(T, f), (Bm, f[:, ::-1])]
    def wall(ix, flp, rows=5):
        a, b = T[ix], Bm[ix]; n = len(ix); W = np.concatenate([b + (a - b) * t for t in np.linspace(0, 1, rows)]); j = (np.arange(rows - 1)[:, None] * n + np.arange(n - 1)).ravel(); g = np.concatenate([np.stack([j, j + 1, j + n + 1], 1), np.stack([j, j + n + 1, j + n], 1)]); return W, g[:, ::-1] if flp else g
    if front: M.append(wall(np.arange(nx) * nz + nz - 1, False))
    M += [wall(np.arange(nx) * nz, True), wall(np.arange(nz), False), wall((nx - 1) * nz + np.arange(nz), True)]; return join(*M)[:2]
@scene
def skin_layers(s):
    w, zf, zb = 7.4, 2.6, -2.6; G2 = lambda x, z, a, b: np.exp(-(x * x) / (2 * a * a) - z * z / (2 * b * b)); wv = lambda x, z, k, p: np.sin(x * k + p) * np.cos(z * k * .8 + p * 2)
    yb = lambda x, z: -2.0 + 2.05 * G2(x, z, 2.5, 4.5) + .05 * wv(x, z, 1.7, .4); yf = lambda x, z: .35 + .75 * G2(x, z, 3.0, 5) + .05 * wv(x, z, 1.1, 1.); yt = lambda x, z: 2.10 + .42 * G2(x, z, 3.4, 5) + .07 * wv(x, z, 2.3, .2) + .05 * wv(x, z, 4.1, 2.); yd = lambda x, z: 3.42 + .30 * G2(x, z, 3.6, 5) + .10 * np.sin(x * 11.5) * np.sin(z * 8.5 + 1.2 + .4 * np.sin(x * 2)) + .02 * wv(x, z, 3, 1); ys = lambda x, z: 3.78 + .30 * G2(x, z, 3.6, 5) + .012 * wv(x, z, 9., .4)
    L = lambda n: np.linspace(-w, w, n); D = lambda n: np.linspace(zb, zf, n); fasc = lambda x, z: yf(x, z) + .13; F0 = lambda x, z: yb(x, z) * 0 - 2.75; run = lambda V, F: (V[:, 0] + w) / (2 * w)
    seg(s, "epidermis", slab(ys, yd, L(170), D(28)), K["epidermis"], axis=(v(0, 4.2, 0), v(0, 3.2, 0))); seg(s, "dermis", slab(yd, yt, L(170), D(28)), K["dermis"], axis=(v(0, 4, 0), v(0, 2, 0)))
    seg(s, "fat", slab(yt, fasc, L(80), D(24)), axis=(v(0, 2.6, 0), v(0, .3, 0))); seg(s, "fascia", slab(fasc, yf, L(80), D(16)), axis=(v(-w, .4, 0), v(w, .4, 0)), ufn=run); seg(s, "muscle", slab(yf, yb, L(80), D(20)), axis=(v(-w, 0, 0), v(w, 0, 0)), ufn=lambda V, F: run(V, F) * .8 + .1)
    # bone: cortical shell with a cut face that shows the cancellous inside (inward winding selects that shading)
    x = L(80); hi, lo = yb(x, zf), yb(x, zf) - .22; n = len(x); shell = slab(yb, F0, x, D(20), front=False); rim = (np.r_[np.c_[x, lo, x * 0 + zf], np.c_[x, hi, x * 0 + zf]], np.concatenate([[[j, j + 1, j + n + 1], [j, j + n + 1, j + n]] for j in range(n - 1)])); inn = (np.r_[np.c_[x, x * 0 - 2.75, x * 0 + zf], np.c_[x, np.maximum(lo, -2.74), x * 0 + zf]], rim[1][:, ::-1]); seg(s, "bone", join(shell, rim, inn)[:2], axis=(v(0, 0, 0), v(0, -2.75, 0)))
    # vessels lie on the cut face: perforators from the muscle → deep plexus → subpapillary plexus → loops in the papillae
    z = zf + .015; at = lambda f, x, d=0.: v(x, float(f(np.array(x), np.array(zf))) + d, z); A1, V1, r1, r2 = [], [], [], []
    for o, P, R in ((0., A1, r1), (.16, V1, r2)):
        P.append([at(yt, x, .16 + o * .9) for x in np.linspace(-w + .05, w - .05, 26)]); R.append(.055); P.append([at(yd, x, -.30 - o * .8) + v(0, .03 * np.sin(x * 5 + o * 9), 0) for x in np.linspace(-w + .05, w - .05, 34)]); R.append(.036)
        for x in (-4.9, -.9, 3.6): x += o * 1.6; P.append([at(yf, x - .3, -.5), at(yf, x - .1, .1), at(yf, x + .15, .7), at(yt, x + .05, -.3), at(yt, x, .16 + o * .9)]); R.append(.075)
        for x in np.arange(-6.6, 6.9, 1.35): x += o * 2; P.append([at(yt, x, .16 + o * .9), at(yt, x + .12, .6), at(yd, x + .05, -.30 - o * .8)]); R.append(.036)
    for x in np.arange(-7.0, 7.1, 2 * np.pi / 11.5): top_ = at(yd, x, -.09); lo_ = at(yd, x, -.36); A1.append([lo_ + v(-.05, 0, 0), top_ + v(-.045, -.03, 0), top_ + v(0, .03, 0), top_ + v(.045, -.03, 0), lo_ + v(.05, -.06, 0)]); r1.append(.016)
    TA, TV = tubes(A1, r1, m=7, n=22), tubes(V1, r2, m=7, n=22); T = join((*TA, K["artery"]), (*TV, K["vein"])); seg(s, "capillaries", T, T[2], axis=(v(0, 0, z), v(0, 4, z)), ufn=lambda V, F: np.clip((V[:, 1] + .2) / 4.1, 0, 1))
    Nn, rn, blobs = [], [], []
    for x0, tips in ((-3.0, (-3.9, -3.1, -2.2)), (1.6, (.75, 1.7, 2.6)), (5.6, (5.0, 6.2))):
        Nn.append([at(yf, x0 + .8, .15), at(yf, x0 + .5, .6), at(yt, x0 + .1, -.5), at(yt, x0, .05)]); rn.append(.062)
        for x in tips: Nn.append([at(yt, x0, .05), at(yt, (x0 + x) / 2, .45), at(yd, x, -.55), at(yd, x + .05, -.12), at(yd, x, .12)]); rn.append(.024)
        blobs.append(blob(at(yt, x0 + .62, -.42), (.17, .27, .10), sub=3)); Nn.append([at(yf, x0 + .5, .6), at(yt, x0 + .62, -.62)]); rn.append(.03); blobs.append(blob(at(yd, tips[1] + .27, -.13), (.055, .10, .05), sub=2)); Nn.append([at(yd, tips[1], -.5), at(yd, tips[1] + .25, -.2)]); rn.append(.02)
    seg(s, "nerveEndings", join(tubes(Nn, rn, m=8, n=24), *blobs)[:2], axis=(v(0, 0, z), v(0, 4, z)), ufn=lambda V, F: np.clip((V[:, 1] + .2) / 4.1, 0, 1))
    H = []
    for x in (-5.7, -1.7, 2.95, 4.5): b = at(yt, x + .38, .02); m = at(yd, x, 0); t = at(ys, x - .12, 0); H += [(*band([b, (b + m) / 2, m, t], .17, .15, flare=0, n=30, m=12), K["epidermis"]), (*blob(b, (.15, .19, .13), sub=3), K["epidermis"]), (*band([t - v(0, .3, 0), t + v(-.10, .3, .05), t + v(-.35, .8, .1), t + v(-.75, 1.15, .1)], .05, .05, flare=0, n=30, m=8), K["bone"]), (*blob(at(yd, x + .27, -.34), (.13, .20, .10), sub=3, rough=.35), K["gland"])]
    H = join(*H); seg(s, "hairFollicles", H, H[2], axis=(v(0, 5, z), v(0, 2, z)))
    q = lambda f, x, d=0.: v(x, float(f(np.array(x), np.array(zf))) + d, zf); s.write(OUT, (.10, .36, 1), v(0, .78, 0), 17.2, dict(surfaceCentre=v(0, float(ys(np.array(0.), np.array(1.6))), 1.6), surfaceEdge=v(1.9, float(ys(np.array(1.9), np.array(1.6))), 1.6), dermisMid=q(yd, 0, -.6), fatMid=q(yf, 0, .75), bonyProminence=q(yb, 0), muscleBoneInterface=q(yb, .9, .05)), dirs=dict(lateral=Lt, medial=Md), occ_types=("bone", "skin", "muscle", "fatpad"), ao_len=1.2)
@scene
def face_nerve(s):
    skull_r(s, "skull", 34000, xmax=2.2); mm = lambda *n: ["M:" + x for x in n]
    s.add("frontalis", "M:frontalis_muscle", axis=(v(-3, 167, 11), v(-3, 160.5, 14)), target=.12); s.add("orbicularisOculi", mm("orbital_part_of_orbicularis_oculi", "palpebral_part_of_orbicularis_oculi"), axis=(v(-5.2, 159, 11), v(-1, 159, 13.8)), target=.12); s.add("zygomaticus", mm("zygomaticus_major_muscle", "zygomaticus_minor_muscle"), axis=(v(-5.4, 157.8, 10.5), v(-2.6, 153, 13)), target=.10); s.add("orbicularisOris", "M:orbicularis_oris_muscle", target=.10, axis=(v(-3.2, 153, 12), v(0, 153, 14.8)))
    seg(s, "_oris", mir(G("M:orbicularis_oris_muscle_r")), K["muscle"]); oo = s.V("orbicularisOris"); mc = oo[np.argsort(oo[:, 0])[:14]].mean(0)
    # buccinator (absent from the atlas): a thin sheet from the molar region of both jaws and the raphe behind them, converging on the corner of the mouth
    V, F = [], []; nu, nv_ = 26, 16; bk = lambda t: v(-3.15 - .25 * np.sin(np.pi * t), 151.9 + 4.2 * t, 8.6 + .5 * np.sin(np.pi * t))
    for i in range(nu):
        a = i / (nu - 1)
        for j in range(nv_): t = j / (nv_ - 1); q = bk(t); e = mc + v(.25, (t - .5) * 1.5, -.35); V.append(q * (1 - a) + e * a + v(-.55 * np.sin(np.pi * a) * (.5 + .5 * np.sin(np.pi * t)), 0, 0))
    for i in range(nu - 1):
        for j in range(nv_ - 1): a = i * nv_ + j; F += [[a, a + 1, a + nv_ + 1], [a, a + nv_ + 1, a + nv_]]
    V, F = np.array(V), np.array(F); n = normals(V, F); F = F if n[:, 0].mean() < 0 else F[:, ::-1]; n = normals(V, F); sh = join((V + n * .09, F), (V - n * .09, F[:, ::-1]))[:2]; seg(s, "buccinator", sh, K["muscle"], axis=(v(-3.3, 154, 8.6), mc), ufn=lambda V, F: .1 + .8 * (V[:, 2] - 8.4) / (mc[2] - 8.4))
    # facial nerve: one atlas tree, split at the pes anserinus; each branch goes to the group its far end points to
    M = G("N:facial_nerve_vii_r"); q = M[0]; o = q[np.argsort(-q[:, 0])[:6]].mean(0); d = along(o)(*M); pg = A.get("V:parotid_gland")[0]; pes = v(-5.6, 155.0, 6.9)
    pes = q[np.argmin(np.linalg.norm(q - pes, axis=1))]; dp = d[np.argmin(np.linalg.norm(q - pes, axis=1))]; ft = d[M[1]].mean(1) <= dp * 1.02; up = lambda m, t, n: lowpoly(*fat(subdiv(*m), t), n)
    seg(s, "facialNerve", up(compact(q, M[1][ft], q)[:2], .07, 5000), ufn=along(o), axis=(o, pes)); g = M[1][~ft]; w = np.r_[g[:, 0], g[:, 1], g[:, 2]], np.r_[g[:, 1], g[:, 2], g[:, 0]]; lb = sparse.csgraph.connected_components(sparse.coo_matrix((np.ones(len(w[0])), w), (len(q), len(q))), directed=False)[1]; grp = {k: [] for k in ("temporalBranch", "zygomaticBranch", "buccalBranch", "marginalBranch")}
    for i in set(lb[g[:, 0]]):
        p = q[lb == i]; far = p[np.argsort(-d[lb == i])[:max(3, len(p) // 6)]].mean(0); an = np.degrees(np.arctan2(far[1] - pes[1], far[2] - pes[2])); k = "temporalBranch" if an > 40 else "zygomaticBranch" if an > 14 else "buccalBranch" if an > -22 else "marginalBranch"; grp[k].append(i); print("   branch", len(p), far.round(1), round(an), k)
    for k, js in grp.items():
        if js: seg(s, k, up(compact(q, g[np.isin(lb[g[:, 0]], js)], q)[:2], .05, 4000), ufn=along(pes), axis=(pes, pes + v(0, 0, 5)))
    s.add("parotid", ["V:parotid_gland", "V:accessory_parotid_gland", "V:parotid_duct"], kind="gland", ghost=.36, target=.12)
    E = join((*subdiv(*G("N:sclera_r")), K["crystal"]), (*fat(G("N:cornea_r"), .02), K["nucleus"]), (*G("N:iris_r"), K["vein"])); seg(s, "_eye", E, E[2]); s.add("_masseter", ["M:superficial_part_of_masseter", "M:deep_part_of_masseter"], kind="muscle", target=.14, maxf=5000) ; s.st["_masseter"]["type"] = "muscle"
    for k in ("facialNerve", *grp):       # the branches run over the masseter, within and then in front of the parotid
        z = s.st[k]["V"]; z[:, 0] -= .32 * np.exp(-((z[:, 2] - 8.3) / 1.9) ** 4) * (np.abs(z[:, 1] - 154.5) < 6)
    s.st["_masseter"]["V"][:, 0] += .25; fo = s.V("frontalis"); s.write(OUT, (-1, .04, .55), v(-2, 158.4, 6.6), 32, dict(facialCanal=v(-3.9, 157.6, 4.2), stylomastoidForamen=s.on("facialNerve", v(-4.6, 156., 4.36)), mouthCorner=mc + v(0, 0, .35), eyelid=v(-3.4, 159.3, 13.1), forehead=(lambda w: w[np.argsort(np.abs(w[:, 1] - 164.5) - .3 * w[:, 2] * 0 + np.abs(w[:, 0] + 3.2))[:4]].mean(0))(fo)), dirs=dict(lateral=Lt, medial=Md), occ_types=("bone", "muscle"), ao_len=2.)
def revolve(prof, m=48, a0=0., a1=2 * np.pi):
    """Surface of revolution about +y from a closed or open (r, y) profile; wound outward for a profile running from top to bottom on the outside."""
    P = np.array(prof, float); n = len(P); full = abs(a1 - a0 - 2 * np.pi) < 1e-6; t = np.linspace(a0, a1, m + 1)[:m if full else m + 1]; V = np.concatenate([np.c_[P[:, 0] * np.cos(x), P[:, 1], P[:, 0] * np.sin(x)] for x in t]); F = []
    for j in range(m):
        b = ((j + 1) % len(t)) * n
        for i in range(n - 1): p = j * n + i; F += [[p, b + i, p + 1], [p + 1, b + i, b + i + 1]]
    F = np.array(F); return (V, F) if vol(V, F) > 0 else (V, F[:, ::-1])
def frame(ax, ref=An): y = unit(ax); x = unit(np.cross(ref, y)) if abs(unit(ref) @ y) < .98 else unit(np.cross(Md, y)); return np.array([x, y, np.cross(x, y)])   # rows: local x, y, z
def place(M, o, R): V = M[0] @ R + o; F = M[1]; return V, (F if np.linalg.det(R) > 0 else F[:, ::-1])
def arc(r, a0, a1, n=16): t = np.radians(np.linspace(a0, a1, n)); return [(r * np.sin(x), r * np.cos(x)) for x in t]      # polar angle from +y
def loft(secs, m=40, cap=True):
    """Skin over a list of (centre, half-width x, half-depth z, exponent, axis-x, axis-z) super-elliptic sections."""
    V, F = [], []; t = np.linspace(0, 2 * np.pi, m, endpoint=False); p = lambda c, e: np.sign(c) * np.abs(c) ** (2 / e)
    for c, a, b, e, X, Z in secs: V += [np.asarray(c) + X * a * x + Z * b * y for x, y in zip(p(np.cos(t), e), p(np.sin(t), e))]
    n = len(secs)
    for i in range(n - 1):
        for j in range(m): a, b = i * m + j, i * m + (j + 1) % m; F += [[a, b, a + m], [b, b + m, a + m]]
    if cap:
        for i, q in ((0, 1), (n - 1, 0)): k = len(V); V.append(np.asarray(secs[i][0])); F += [[k, i * m + j, i * m + (j + 1) % m] if not q else [k, i * m + (j + 1) % m, i * m + j] for j in range(m)]
    V, F = np.array(V), np.array(F); return (V, F) if vol(V, F) > 0 else (V, F[:, ::-1])
@scene
def hip_replacement(s):
    fv = A.get("S:femur")[0]; hc = A.get("S:femur@cartilage")[0]; hc = hc[hc[:, 1] > fv[:, 1].max() - 8]; h = (hc.max(0) + hc.min(0)) / 2; R = float(np.percentile(np.linalg.norm(hc - h, axis=1), 60))
    P = subdiv(*G("S:hip_bone")); F = subdiv(*G("S:femur")); seg(s, "pelvis", lowpoly(P[0], P[1][P[0][P[1]].mean(1)[:, 1] > h[1] - 13], 20000), axis=(h + Su * 14, h - Su * 8))
    nk = lambda y: (lambda q: (q.max(0) + q.min(0)) / 2)(fv[np.abs(fv[:, 1] - y) < 1.2]); s1, s2 = nk(h[1] - 14), nk(h[1] - 9); shaft = unit(s2 - s1); lt = fv[(fv[:, 1] < h[1] - 4) & (fv[:, 1] > h[1] - 9)]; lt = lt[np.argmax(lt[:, 0] - lt[:, 2] * .3)]
    # neck cut: from the piriform fossa side down to 1.3 cm above the lesser trochanter; head and neck are a separate, removable part
    neck = unit(h - (s2 + shaft * 6.2)); cut = h - neck * 3.3; nr = unit(neck * .97 + v(0, .12, 0)); femur = plane(*F, cut, nr); head = plane(*F, cut, -nr)
    ex = unit(np.cross(nr, An)); ey = np.cross(nr, ex); g, gf = grid2(-4, 4, -4, 4, .08); sd = wind2(*F, cut, ex, ey)(g); sd = np.where(np.linalg.norm(g, axis=1) < 3.6, sd, -1); q, f = clipf(np.c_[g, g[:, 0] * 0], gf, sd); pl = cut + q[:, :1] * ex + q[:, 1:2] * ey; up = np.cross(pl[f[0, 1]] - pl[f[0, 0]], pl[f[0, 2]] - pl[f[0, 0]]) @ nr > 0
    f1 = f[:, ::-1] if up else f; m = femur[0][femur[1]].mean(1)[:, 1] > h[1] - 21; seg(s, "femur", join(lowpoly(*compact(femur[0], femur[1][m], femur[0])[:2], 14000), (pl, f1))[:2], axis=(h + Su * 3, h - Su * 20))      # inward-wound cut face = cancellous bone
    rg = head[0] - h; bump = .10 * np.sin(rg @ v(5, 2, 3)) * np.sin(rg @ v(-2, 4, 3.3)) * (np.linalg.norm(rg, axis=1) > R * .8); osteo = .30 * np.exp(-((rg @ neck + .9) / .45) ** 2); hv = head[0] + unit(v(1, 0, 0)) * 0 + rg / (np.linalg.norm(rg, axis=1, keepdims=True) + 1e-9) * (bump + osteo)[:, None]
    seg(s, "femoralHead", join((hv, head[1]), (pl, f1[:, ::-1][:, ::-1]))[:2], axis=(h + neck * 3, cut))
    ac = G("S:hip_bone@cartilage"); c = ac[0][ac[1]].mean(1); m = np.linalg.norm(c - h, axis=1) < 4.8; s.add("acetabularCartilage", "S:hip_bone@cartilage", keep=lambda q: np.linalg.norm(q - h, axis=1) < 4.8, thick=.06, target=.12)
    # implants, all centred on the anatomical hip centre: cup 40° inclination, 15° anteversion
    n = unit(v(-np.sin(np.radians(42)), -np.cos(np.radians(42)), np.sin(np.radians(15)))); Rc = frame(-n); ro = R + .42; ri = ro - .32; rl = ri - .02; hr = R * .66
    cup = place(revolve(arc(ro, 0, 89, 22) + [(ri, 0.)] + arc(ri, 88, 0, 18)), h, Rc); holes = []; liner = place(revolve(arc(rl, 60, 88, 8) + [(rl, -.10), (rl - .12, -.20), (hr + .12, -.20)] + arc(hr + .03, 88, 0, 18)), h, Rc); seg(s, "cup", cup, K["metal"], ghost=0., axis=(h - n * 3, h)); seg(s, "liner", liner, K["plastic"], ghost=0., axis=(h - n * 3, h))
    ball = place(revolve(arc(hr, 0, 158, 30) + [(hr * .374, -hr * .927 + .5)]), h, frame(neck)); seg(s, "headImplant", ball, K["metal"], ghost=0., axis=(h + neck * hr, h - neck * hr))
    # stem: tapered trunnion, neck, then a flattened wedge that follows the canal
    X0 = unit(np.cross(shaft, An)); X0 = X0 * (1 if X0[0] > 0 else -1); Z0 = np.cross(X0, shaft); Z0 = Z0 * (1 if Z0[2] > 0 else -1); ax = lambda y: s2 + shaft * ((y - s2[1]) / shaft[1]); X1 = unit(np.cross(neck, Z0)); X1 = X1 * (1 if X1 @ X0 > 0 else -1); top = cut + neck * .1; yb = ax(h[1] - 16.5)
    secs = [(h + neck * .1, .48, .48, 2, X1, Z0), (h - neck * 1.5, .55, .55, 2, X1, Z0), (h - neck * 1.55, .50, .50, 2.2, X1, Z0), (h - neck * 2.7, .68, .56, 2.4, X1, Z0), (top - neck * .15, 1.15, .72, 2.8, X1, Z0), ((top - neck * 1.5) * .72 + ax(h[1] - 5.) * .28, 1.45, .78, 3, unit(X1 * .7 + X0 * .3), Z0), (ax(h[1] - 6.0) + X0 * .32, 1.22, .74, 3, unit(X1 * .3 + X0), Z0), (ax(h[1] - 8.0) + X0 * .08, .92, .68, 3, X0, Z0), (ax(h[1] - 11.), .70, .58, 3, X0, Z0), (ax(h[1] - 14.5), .54, .50, 2.6, X0, Z0), (yb + shaft * .3, .42, .40, 2.2, X0, Z0), (yb, .18, .18, 2, X0, Z0)]
    st = loft(secs, 44); st = subdiv(*st) ; seg(s, "stem", st, K["metal"], ghost=0., ufn=lambda V, F: np.clip((h[1] + .5 - V[:, 1]) / 17, 0, 1), axis=(h, yb))
    M = lambda n: "M:" + n; box = lambda q: q[:, 1] > h[1] - 15
    for sid, ms, gh in (("gluteusMedius", ["gluteus_medius_muscle"], 0.), ("gluteusMaximus", ["gluteus_maximus_muscle"], 0.), ("externalRotators", ["piriformis_muscle", "superior_gemellus_muscle", "inferior_gemellus_muscle", "obturator_internus", "quadratus_femoris_muscle"], 0.), ("tensorFasciaeLatae", ["tensor_fasciae_latae"], 0.)): s.add(sid, [M(x) for x in ms], kind="muscle", ghost=gh, keep=box, maxf=8000)
    s.add("sciaticNerve", "N:sciatic_nerve", keep=box, axis=(h + Su * 6, h + In * 15), ghost=.55); s.add("capsule", "J:articular_capsule_of_hip_joint", ghost=0., axis=(h, h + v(-3, -3, 0)))
    gt = s.ext("femur", unit(Lt + Su * .25)); s.write(OUT, (-.16, .05, 1), h + v(-.2, -5.2, 0), 41, dict(jointCentre=h, neckCut=cut, greaterTrochanter=gt, femoralCanal=ax(h[1] - 9), posteriorDislocation=h + v(-1.4, 3.4, -3.6), calcar=s.on("femur", lt + v(.1, 1.6, .4)), stemTip=yb), occ_types=("bone", "cartilage"), ao_len=3.)
def capface(M, p, ex, ey, lim=None, h=.09, size=6., inset=0.):
    """Triangulated section of closed mesh M by the plane through p spanned by ex, ey; lim(g) >= 0 restricts it."""
    g, gf = grid2(-size, size, -size, size, h); sd = wind2(*M, p, ex, ey)(g) - inset
    if lim is not None: sd = np.minimum(sd, lim(g))
    q, f = clipf(np.c_[g, g[:, 0] * 0], gf, sd); return p + q[:, :1] * ex + q[:, 1:2] * ey, f
def facing(M, n): V, F = M; k = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ n > 0; return V, F if k else F[:, ::-1]
def prism(M, lo, hi):
    """Solid between two heights lo(V), hi(V) over a flat, horizontal mesh."""
    V, F = weld(*M); F = facing((V, F), Su)[1]; T, Bm = V.copy(), V.copy(); T[:, 1] = hi(V); Bm[:, 1] = lo(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); s_ = set(map(tuple, e)); b = np.array([x for x in e if (x[1], x[0]) not in s_]); n = len(V)
    W = np.r_[T, Bm]; w = np.concatenate([np.stack([b[:, 0], b[:, 0] + n, b[:, 1]], 1), np.stack([b[:, 1], b[:, 0] + n, b[:, 1] + n], 1)]); return join((T, F), (Bm, F[:, ::-1]), (W, w))[:2]
def capface(M, p, ex, ey, lim=None, h=.09, size=6., inset=0.):
    """Triangulated section of closed mesh M by the plane through p spanned by ex, ey; lim(g) >= 0 restricts it."""
    g, gf = grid2(-size, size, -size, size, h); sd = wind2(*M, p, ex, ey)(g) - inset
    if lim is not None: sd = np.minimum(sd, lim(g))
    q, f = clipf(np.c_[g, g[:, 0] * 0], gf, sd); return p + q[:, :1] * ex + q[:, 1:2] * ey, f
def facing(M, n): V, F = M; k = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ n > 0; return V, F if k else F[:, ::-1]
def prism(M, lo, hi):
    """Solid between two heights lo(V), hi(V) over a flat, horizontal mesh."""
    V, F = weld(*M); F = facing((V, F), Su)[1]; T, Bm = V.copy(), V.copy(); T[:, 1] = hi(V); Bm[:, 1] = lo(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); s_ = set(map(tuple, e)); b = np.array([x for x in e if (x[1], x[0]) not in s_]); n = len(V)
    W = np.r_[T, Bm]; w = np.concatenate([np.stack([b[:, 0], b[:, 0] + n, b[:, 1]], 1), np.stack([b[:, 1], b[:, 0] + n, b[:, 1] + n], 1)]); return join((T, F), (Bm, F[:, ::-1]), (W, w))[:2]
def capface(M, p, ex, ey, lim=None, h=.09, size=6., inset=0.):
    """Triangulated section of closed mesh M by the plane through p spanned by ex, ey; lim(g) >= 0 restricts it."""
    g, gf = grid2(-size, size, -size, size, h); sd = wind2(*M, p, ex, ey)(g) - inset
    if lim is not None: sd = np.minimum(sd, lim(g))
    q, f = clipf(np.c_[g, g[:, 0] * 0], gf, sd); return p + q[:, :1] * ex + q[:, 1:2] * ey, f
def facing(M, n): V, F = M; k = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ n > 0; return V, F if k else F[:, ::-1]
def prism(M, lo, hi):
    """Solid between two heights lo(V), hi(V) over a flat, horizontal mesh."""
    V, F = weld(*M); F = facing((V, F), Su)[1]; T, Bm = V.copy(), V.copy(); T[:, 1] = hi(V); Bm[:, 1] = lo(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); s_ = set(map(tuple, e)); b = np.array([x for x in e if (x[1], x[0]) not in s_]); n = len(V)
    W = np.r_[T, Bm]; w = np.concatenate([np.stack([b[:, 0], b[:, 0] + n, b[:, 1]], 1), np.stack([b[:, 1], b[:, 0] + n, b[:, 1] + n], 1)]); return join((T, F), (Bm, F[:, ::-1]), (W, w))[:2]
def capface(M, p, ex, ey, lim=None, h=.09, size=6., inset=0.):
    """Triangulated section of closed mesh M by the plane through p spanned by ex, ey; lim(g) >= 0 restricts it."""
    g, gf = grid2(-size, size, -size, size, h); sd = wind2(*M, p, ex, ey)(g) - inset
    if lim is not None: sd = np.minimum(sd, lim(g))
    q, f = clipf(np.c_[g, g[:, 0] * 0], gf, sd); return p + q[:, :1] * ex + q[:, 1:2] * ey, f
def facing(M, n): V, F = M; k = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ n > 0; return V, F if k else F[:, ::-1]
def prism(M, lo, hi):
    """Solid between two heights lo(V), hi(V) over a flat, horizontal mesh."""
    V, F = weld(*M); F = facing((V, F), Su)[1]; T, Bm = V.copy(), V.copy(); T[:, 1] = hi(V); Bm[:, 1] = lo(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); s_ = set(map(tuple, e)); b = np.array([x for x in e if (x[1], x[0]) not in s_]); n = len(V)
    W = np.r_[T, Bm]; w = np.concatenate([np.stack([b[:, 0], b[:, 0] + n, b[:, 1]], 1), np.stack([b[:, 1], b[:, 0] + n, b[:, 1] + n], 1)]); return join((T, F), (Bm, F[:, ::-1]), (W, w))[:2]
@scene
def knee_replacement(s):
    tv = A.get("S:tibia")[0]; ty = tv[:, 1].max(); c = tv[tv[:, 1] > ty - 2]; K0 = v(0, ty, 0); K0[[0, 2]] = ((c.max(0) + c.min(0)) / 2)[[0, 2]]; F = subdiv(*G("S:femur")); T = subdiv(*G("S:tibia")); crop = lambda M, lo, hi: (lambda y: compact(M[0], M[1][(y > lo) & (y < hi)], M[0])[:2])(M[0][M[1]].mean(1)[:, 1])
    fd = F[0][F[0][:, 1] < 50]; yD = fd[:, 1].min() + .95; zP = fd[fd[:, 1] < 48][:, 2].min() + .9; az = lambda y: (lambda q: q[(np.abs(q[:, 1] - y) < .35) & (np.abs(q[:, 0] - fd[:, 0].mean()) < 1.2), 2].max())(F[0]); yA = K0[1] + 5.4; tn = np.clip((az(yA + 5) - az(yA)) / 5, 0, .4); za = lambda y: az(yA) - .22 + tn * (y - yA); nA = unit(v(0, -tn, 1)); ch = 1.15; zA = za(yD + ch); r2 = np.sqrt(.5); print("   cuts", yD.round(2), zP.round(2), zA.round(2), tn, K0.round(1))
    # box cuts of the distal femur (anterior, distal, posterior and two chamfers); g > 0 is removed bone
    P = [(v(0, yA, za(yA)), nA), (v(0, yD, 0), v(0, -1, 0)), (v(0, 0, zP), v(0, 0, -1)), (v(0, yD + ch, zA), v(0, -r2, r2)), (v(0, yD + ch, zP), v(0, -r2, -r2))]; g = lambda V: np.max([(V - p) @ n for p, n in P], 0); top = yA
    FF = crop(F, 0, K0[1] + 13); keep = clipf(*FF, np.maximum(-g(FF[0]), FF[0][:, 1] - top)); off = clipf(*FF, np.minimum(g(FF[0]), top - FF[0][:, 1])); ct = lambda V: top - .22 - .14 * (V[:, 0] - fd[:, 0].mean() + .7) ** 2 - V[:, 1]; caps, icaps = [], []; Fo = fat(F, .10)
    for i, (p, n) in enumerate(P):
        o = p + v(K0[0], 0, 0) + (Su * (K0[1] + 2.5) if i == 2 else An * (zA + zP) / 2 if i == 1 else 0); ey = np.cross(n, Md); lim = lambda q, o=o, ey=ey, i=i, tp=lambda W: top - W[:, 1]: (lambda W: np.minimum(np.min([-(W - p2) @ n2 for j, (p2, n2) in enumerate(P) if j != i], 0), tp(W)))(o + q[:, :1] * Md + q[:, 1:] * ey)
        caps.append(facing(capface(F, o, Md, ey, lim), n)); icaps.append(facing(capface(Fo, o, Md, ey, (lambda q, l=lim: l(q, tp=ct)) if i == 0 else lim), -n))
    inward = lambda M: (M[0], M[1][:, ::-1]); seg(s, "femur", join(lowpoly(*keep, 15000), *[inward(m) for m in caps])[:2], axis=(K0 + Su * 12, K0))
    comp = clipf(*Fo, np.minimum(g(Fo[0]), np.where(Fo[0][:, 2] > zA, ct(Fo[0]), 9.))); pegs = tubes([[v(K0[0] + x, yD - .1, (zA + zP) / 2 - .4), v(K0[0] + x, yD + 1.3, (zA + zP) / 2 - .4)] for x in (-2.2, 2.2)], [.33, .33], m=14, n=6); seg(s, "femoralComponent", join(lowpoly(*comp, 9000), *icaps, pegs)[:2], K["metal"], ghost=0., axis=(K0 + v(0, 5, 3), K0 - v(0, 0, 2)))
    # tibial resection, tray with keel, and a dished plastic insert that matches the femoral component
    yT = K0[1] - 1.75; o = v(K0[0], yT, K0[2]); TT = crop(T, K0[1] - 13, 99); seg(s, "tibia", join(lowpoly(*clipf(*TT, yT - TT[0][:, 1]), 13000), inward(facing(capface(T, o, Md, An), Su)))[:2], axis=(K0, K0 - Su * 12)); rt = clipf(*TT, TT[0][:, 1] - yT)
    base = capface(T, o, Md, An, inset=-.10); tray = prism(base, lambda V: V[:, 1] * 0 + yT + .01, lambda V: V[:, 1] * 0 + yT + .36); kc = o + v(0, 0, -.2); keel = revolve([(.0, -4.2), (.55, -4.0), (.62, -2.), (.78, 0.05), (0, .05)][::-1], 24); fins = [(lambda b: (b[0], b[1]))(prism((np.array([[a, 0, -.12], [b_, 0, -.12], [b_, 0, .12], [a, 0, .12]], float), np.array([[0, 2, 1], [0, 3, 2]])), lambda V: -.2 - 2.6 * (1 - np.abs(V[:, 0]) / 2.3), lambda V: V[:, 1] * 0 + .05)) for a, b_ in ((-2.2, -.3), (.3, 2.2))]
    seg(s, "tibialTray", join(tray, (keel[0] + kc, keel[1]), *[(f[0] + kc, f[1]) for f in fins])[:2], K["metal"], ghost=0., axis=(K0, K0 - Su * 5)); lowf = comp[0][comp[0][:, 1] < K0[1] + 2.5]; tr = cKDTree(lowf[:, [0, 2]])
    def under(V):      # underside of the femoral component above (x, z)
        q = tr.query_ball_point(V[:, [0, 2]], .22); return np.array([lowf[i, 1].min() if len(i) else 99. for i in q])
    y1 = yT + .37; hiF = lambda V: np.clip(np.minimum(y1 + 1.15, under(V) - .03), y1 + .28, None); seg(s, "polyethyleneInsert", prism(capface(T, o, Md, An, inset=-.06, h=.12), lambda V: V[:, 1] * 0 + y1, hiF), K["plastic"], ghost=0., axis=(K0, K0 - Su))
    # worn cartilage together with the bone slices that the cuts remove, so that hiding it shows the prepared bone
    cart = []; nz = lambda V: .35 * np.sin(V @ v(3.1, 1.3, 2.2)) + .25 * np.sin(V @ v(-1.7, 2.6, 4.1)); md = K0 + v(2.3, 0, .6)
    for nm, lo, hi in (("S:femur@cartilage", 0, K0[1] + 8), ("S:tibia@cartilage", K0[1] - 4, 99)): m = crop(subdiv(*G(nm)), lo, hi); m = (m[0] + normals(*m) * .05, m[1]); q = (m[0] - md) * np.array([1, .6, .8]); cart.append((*clipf(*m, np.linalg.norm(q, axis=1) - 1.55 - nz(m[0])), K["cartilage"]))
    W = join(*cart, (*lowpoly(*off, 9000), K["bone"]), (*lowpoly(*rt, 5000), K["bone"])); seg(s, "femoralCartilage", W, W[2], axis=(K0 + Su * 3, K0 - Su * 2))
    s.add("fibula", "S:fibula", keep=lambda q: q[:, 1] > K0[1] - 13); s.add("patella", "S:patella", target=.1, ghost=.22); pv = s.V("patella"); p = s.c("patella"); sp, ip = pv[np.argmax(pv[:, 1])], pv[np.argmin(pv[:, 1])]; tt = tv[(tv[:, 1] < K0[1] - 3) & (tv[:, 1] > K0[1] - 8)]; tt = tt[np.argmax(tt[:, 2])]
    s.add("patellarTendon", band([ip + v(0, .4, .35), (ip + tt) / 2 + v(0, 0, .55), tt + v(0, -.1, .1)], 2.6, .42, flat=An, flare=.10), axis=(ip, tt), target=.1, ghost=.0); s.add("quadricepsTendon", band([sp + v(0, 6.5, .2), sp + v(0, 3, .35), sp + v(0, -.3, .2)], 3.0, .7, flat=An, flare=.1), axis=(sp + Su * 6, sp), target=.1, ghost=0.); s.add("quadriceps", ["M:rectus_femoris_muscle", "M:vastus_intermedius_muscle", "M:vastus_medialis_muscle", "M:vastus_lateralis_muscle"], kind="muscle", keep=lambda q: (q[:, 1] > p[1]) & (q[:, 1] < K0[1] + 14), ghost=0.)
    s.add("mcl", ["J:superficial_part_of_tibial_collateral_ligament"], target=.1); s.add("lcl", "J:fibular_collateral_ligament", target=.08); s.add("jointSpace", blob(K0 + v(0, .9, .6), (3.9, 2.4, 2.7), rough=.14), maxf=4000, ghost=0.)
    s.write(OUT, (-.10, .10, 1), K0 + v(0, .6, 0), 23, dict(medialCompartment=K0 + v(2.3, -.35, 1.9), lateralCompartment=K0 + v(-2.3, -.35, 1.9), jointCentre=K0 + v(0, .1, 1.2), suprapatellar=sp + v(0, 1.2, -.6), tibialCut=v(K0[0], yT, K0[2] + 2.2), femoralCut=v(K0[0] + 1.9, yD + .4, zA), incision=p + v(0, 0, 1.6)), occ_types=("bone", "cartilage", "implant"), ao_len=1.6)
@scene
def residual_limb(s):
    yT, yF, y0, zp = 30.2, 31.7, 29.5, 4.3; topc = 56.5; LG = ["fibularis_longus_muscle", "tibialis_anterior_muscle", "extensor_digitorum_longus"]; fv = A.get("S:femur")[0]
    def cutbone(n, y):      # stump with a cancellous cut face, and the part below
        M = subdiv(*G(n)); q = M[0][np.abs(M[0][:, 1] - y) < 1]; o = (q.max(0) + q.min(0)) / 2; o[1] = y; c = facing(capface(M, o, Md, An, size=3., h=.07), In); return join(clipf(*M, M[0][:, 1] - y), (c[0], c[1][:, ::-1]))[:2], join(clipf(*M, y - M[0][:, 1]), (c[0], c[1]))[:2], o
    t0, t1, ot = cutbone("S:tibia", yT); f0, f1, of = cutbone("S:fibula", yF); s.add("femur", "S:femur", keep=lambda q: q[:, 1] < topc, maxf=9000, target=.2); s.add("patella", "S:patella", target=.12)
    seg(s, "tibia", lowpoly(*t0, 10000), axis=(v(ot[0], 43, 2), ot)); seg(s, "fibula", lowpoly(*f0, 6000), axis=(v(of[0], 41, 1), of)); foot = ["S:" + k.split(".")[1] for k in A.S if k.startswith("skeletal") and k.endswith("_r") and A.get("S:" + k.split(".")[1])[0][:, 1].max() < 9 and A.get("S:" + k.split(".")[1])[0][:, 0].mean() < -5]
    seg(s, "distalLeg", lowpoly(*join(t1, f1, G(foot))[:2], 16000), axis=(ot, v(-8, 6, 1)), ghost=.14)
    # long posterior flap: gastrocnemius and soleus, turned forward under the bone ends and sutured in front
    C = subdiv(*G(["M:soleus_muscle", "M:medial_head_of_gastrocnemius", "M:lateral_head_of_gastrocnemius"])); C = clipf(*C, C[0][:, 1] - 21.0); V = C[0].copy(); sm = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1)); t = np.clip(y0 - V[:, 1], 0, None); a = t / 5.4; r = zp - V[:, 2]; k = sm(t / 4.5); r = r * (1 - k) + (1.0 + np.clip(r, 0, 9) * .42) * k; b = t > 0
    V[b, 1] = y0 - (r * np.sin(a))[b]; V[b, 2] = zp - (r * np.cos(a))[b]; V[:, 0] += (ot[0] - V[:, 0]) * .22 * k; seg(s, "posteriorFlap", lowpoly(V, C[1], 15000), K["muscle"], axis=(v(-8, 49, -2), v(-8, 27, 4)), ufn=lambda V, F: np.clip((50 - V[:, 1]) / 26, 0, 1) * .8 + .1); fl = s.V("posteriorFlap")
    up = lambda q: (q[:, 1] < topc) & (q[:, 1] > 43); s.add("quadriceps", ["M:rectus_femoris_muscle", "M:vastus_intermedius_muscle", "M:vastus_medialis_muscle", "M:vastus_lateralis_muscle"], kind="muscle", keep=up, maxf=9000)
    s.add("hamstrings", ["M:long_head_of_biceps_femoris", "M:short_head_of_biceps_femoris", "M:semimembranosus_muscle", "M:semitendinosus_muscle"], kind="muscle", keep=lambda q: q[:, 1] < topc, maxf=9000)
    p = s.c("patella"); pv = s.V("patella"); ip = pv[np.argmin(pv[:, 1])]; tv = s.V("tibia"); tt = tv[(tv[:, 1] < 40.4) & (tv[:, 1] > 35.4)]; tt = tt[np.argmax(tt[:, 2])]; s.add("_patellarTendon", band([ip + v(0, .4, .35), (ip + tt) / 2 + v(0, 0, .45), tt + v(0, -.1, .1)], 2.6, .42, flat=An, flare=.10), axis=(ip, tt), target=.1); s.st["_patellarTendon"]["type"] = "tendon"; s.st["_patellarTendon"]["kind"] = K["tendon"]
    def nerve(ns, lo, bulb=.17):
        M = G(ns); y = M[0][:, 1]; M = subdiv(*M); M = clipf(*M, np.minimum(M[0][:, 1] - lo, topc - M[0][:, 1])); q = M[0]; e = q[q[:, 1] < lo + .3].mean(0); return join(fat(M, .05), blob(e, (bulb, bulb * 1.3, bulb), sub=3))[:2], e
    tn, ne = nerve("N:tibial_nerve", 31.8, .26); cn, ce = nerve(["N:common_fibular_nerve", "N:deep_fibular_nerve"], 34.0, .2); seg(s, "tibialNerve", lowpoly(*tn, 5000), ufn=along(v(-8, 56, 1)), axis=(v(-8, 54, 0), ne)); seg(s, "commonPeronealNerve", lowpoly(*cn, 5000), ufn=along(v(-8, 56, 1)), axis=(v(-8, 54, 0), ce)); ar = G(["C:popliteal_artery", "C:posterior_tibial_artery"]); ar = smooth_sub(ar); ar = clipf(*ar, np.minimum(ar[0][:, 1] - 32.3, topc - ar[0][:, 1])); seg(s, "poplitealArtery", lowpoly(*ar, 5000), K["artery"], ufn=along(v(-6.5, 56, 3)), axis=(v(-7, 55, 2), v(-8, 32, 1)))
    # skin envelope from the section extents of everything in the limb, with a rounded end over the flap
    Q = np.concatenate([subdiv(*G(["M:" + n for n in LG] + ["M:sartorius_muscle", "M:gracilis_muscle"]))[0], *[s.V(i) for i in ("femur", "patella", "tibia", "fibula", "quadriceps", "hamstrings", "_patellarTendon")], fl]); Q = Q[Q[:, 1] < topc]; ye = fl[:, 1].min() - .55; ys = np.linspace(topc - .5, y0, 34)
    B = np.array([[*(lambda q: (np.percentile(q[:, 0], .3), np.percentile(q[:, 0], 99.7), np.percentile(q[:, 2], .3), np.percentile(q[:, 2], 99.7)))(Q[np.abs(Q[:, 1] - y) < .7])] for y in ys]); fz = np.percentile(fl[fl[:, 1] < y0][:, 2], 99.5); B[-1, 3] = max(B[-1, 3], fz); B = np.array([np.convolve(np.r_[[c[0]] * 2, c, [c[-1]] * 2], [.1, .2, .4, .2, .1], "valid") for c in B.T]).T; pad = .5
    def lim(off, ylo=None, yhi=99.):
        S = [(v((x0 + x1) / 2, y, (z0 + z1) / 2), (x1 - x0) / 2 * 1.06 + pad + off, (z1 - z0) / 2 + pad + off, 2.25, Md, An) for y, (x0, x1, z0, z1) in zip(ys, B) if y < yhi]; c, a, b = S[-1][:3]; H = y0 - ye + off; return S + [(c + v(0, -H * np.sin(w), 0), a * max(np.cos(w), .02) ** .75, b * max(np.cos(w), .02) ** .75, 2.2, Md, An) for w in np.linspace(.12, np.pi / 2, 14)[:]]
    sk = loft(lim(0.), 64); seg(s, "skin", sk, K["skin"], ghost=.16, axis=(v(-8, 56, 1), v(-8, 26, 1)))
    # prosthesis: total-surface-bearing socket up to the patellar tendon, pylon, ankle and foot shell
    out, inn = lim(.55, yhi=41.6), lim(.18, yhi=41.6); O = loft(out, 64); I = loft(inn, 64); brim = lambda V: np.minimum(39.6 + 1.6 * np.exp(-((V[:, 2] - 1.6) / 2.4) ** 2) - np.where(V[:, 2] < -1, .9, 0) - V[:, 1], 9); O = clipf(*O, brim(O[0])); I = clipf(*I, brim(I[0])); e = out[-1][0]; ax = v(e[0], 0, 1.6); py = lambda y: v(e[0], y, e[2] * .45 + ax[2] * .55)
    cone = loft([(v(e[0], ye + 1.4, e[2]), 2.9, 2.9, 2, Md, An), (v(e[0], ye - .6, e[2] * .8 + py(0)[2] * .2), 2.4, 2.4, 2, Md, An), (py(ye - 2.2), 1.9, 1.9, 2, Md, An), (py(ye - 3.), 1.9, 1.9, 2, Md, An)], 40); ring = [(py(y), r_, r_, 2, Md, An) for y, r_ in ((ye - 2.9, 1.5), (ye - 3.7, 1.75), (ye - 4.6, 1.75), (ye - 4.7, 1.5), (ye - 4.8, 1.38), (9.6, 1.38), (9.5, 1.65), (8.2, 1.65), (8.1, 1.4), (6.4, 1.4))]
    fs = [(-4.2, 2.6, 1.5, 1.7), (-3.6, 3.2, 2.5, 2.5), (-1.6, 3.7, 2.9, 3.1), (.6, 4.1, 3.0, 3.5), (3., 3.9, 3.1, 3.3), (6., 3.2, 3.5, 2.6), (9.5, 2.5, 4.0, 1.9), (13., 2.0, 4.1, 1.4), (16., 1.7, 3.4, 1.1), (18.2, 1.5, 2.2, .85), (19., 1.45, 1.0, .5)]; ft = loft([(v(-8.3 - .13 * z, y - .55, z), a_, b_, 2.5, unit(v(1, 0, .0)), Su) for z, y, a_, b_ in fs], 40)
    PR = join((*O, K["plastic"]), (I[0], I[1][:, ::-1], K["plastic"]), (*cone, K["plastic"]), (*loft(ring, 32), K["metal"]), (*subdiv(*ft), K["plastic"])); seg(s, "prosthesis", PR, PR[2], ghost=0., axis=(v(-8, 41, 1), v(-8, 1, 3)))
    kv = s.V("skin"); sl = kv[(kv[:, 1] < y0 - .3) & (np.abs(kv[:, 0] - ot[0]) < 1.4)]; sl = sl[np.argmax(sl[:, 2])]
    s.write(OUT, (-1, .05, .34), v(-8, 27.6, 2.2), 102, dict(boneCut=ot, fibularCut=of, sutureLine=sl, nerveEnd=ne, patellarTendon=(ip + tt) / 2 + v(0, 0, .6), kneeJoint=v(-7.7, 43, 2.2), distalEnd=v(ot[0], ye, float(e[2])), popliteal=v(-7.7, 43.5, float(B[np.argmin(np.abs(ys - 43.5)), 2]))), dirs=dict(lateral=Lt, medial=Md), occ_types=("bone", "muscle", "implant"), ao_len=3.)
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

if __name__ == "__main__": _main()
