#!/usr/bin/env python3
"""Bake assets/3d/scene-<id>.bin for the heart, lung, airway, abdomen, axilla and leg-vessel close-ups.
usage: build_scenes_body.py <atlas prefix> <scenes.json> <out dir> [scene ids]      (same arguments as build_scenes.py)
Z-Anatomy meshes (CC BY-SA 4.0) are turned into voxel fields where a real cutaway or a clean solid is needed, then re-meshed."""
import sys, json, traceback, numpy as np
from scipy import ndimage as ndi
from scipy.interpolate import RBFInterpolator
from scene_engine import *
A = Atlas(sys.argv[1]); CAT = json.load(open(sys.argv[2])); OUT = sys.argv[3]; ONLY = sys.argv[4:]
B = {}
_get = A.get
def outward(V, F, k=24):
    """Turn each connected tube so that its faces point away from the local centre line (some atlas vessels are inside-out)."""
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]]]); n, l = sparse.csgraph.connected_components(sparse.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(V),) * 2)); F = F.copy(); fl = l[F[:, 0]]
    for j in np.unique(fl):
        i = np.nonzero(fl == j)[0]; f = F[i]; P = V[l == j]; c = V[f].mean(1); nn = np.cross(V[f[:, 1]] - V[f[:, 0]], V[f[:, 2]] - V[f[:, 0]]); m = P[cKDTree(P).query(c, k=min(k, len(P)))[1]].mean(1)
        if (nn * (c - m)).sum() < 0: F[i] = f[:, ::-1]
    return F
_band = band
def band(*a, **k): V, F = _band(*a, **k); return V, outward(V, F)
def get(name):
    """Atlas.get, but mirrored left-side meshes that were stored inside-out are turned the right way."""
    V, F, k = _get(name); base = name.partition("@")[0]
    if base[0] in "CN" and "ventric" not in base and "atrium" not in base: return V, outward(V, F), k
    if base.endswith("_l"):
        vol = lambda V, F: (lambda W: np.einsum("ij,ij->i", W[F[:, 0]], np.cross(W[F[:, 1]], W[F[:, 2]])).sum())(V - V.mean(0))
        try: R = _get(name.replace("_l", "_r") if name.count("_l") == 1 else base[:-2] + "_r" + name[len(base):])
        except KeyError: return V, F, k
        if vol(V, F) * vol(*R[:2]) < 0: F = F[:, ::-1]
    return V, F, k
A.get = get
def scene(f): B[f.__name__.replace("_", "-")] = f; return f
v = lambda *a: np.array(a, float)
def tube(s, i, pts, r, **k): s.add(i, band(pts, r * 2, r * 2, flare=0), axis=(pts[0], pts[-1]), **k)
def geom(*names): V, F, _ = merge([A.get(n) for n in names]); return V, F
def flipx(g): V, F = g[0].copy(), g[1]; V[:, 0] *= -1; return V, F[:, ::-1]
def join(*gs): V, F, _ = merge([(g[0], g[1], np.zeros(len(g[0]), int)) for g in gs]); return V, F
def cut(g, *planes):
    """Clean planar cuts: keep the side the normal points to. planes: (normal, point) or (signed field, None)."""
    V, F = np.array(g[0], float), np.array(g[1])
    for n, p in planes:
        d = n(V) if callable(n) else (V - np.asarray(p, float)) @ unit(n); d = np.where(np.abs(d) < 1e-9, 1e-9, d); c = (d[F] > 0).sum(1); new, idx = [], {}; out = [F[c == 3]]
        def x(i, j):
            k = (min(i, j), max(i, j))
            if k not in idx: idx[k] = len(V) + len(new); new.append(V[i] + (V[j] - V[i]) * d[i] / (d[i] - d[j]))
            return idx[k]
        for t in F[(c == 1) | (c == 2)]:
            r = next(r for r in range(3) if (d[t[r]] > 0) == (sum(d[t] > 0) == 1)); o, q, w = (int(t[(r + j) % 3]) for j in range(3)); e, f = x(o, q), x(o, w); out.append(np.array([[o, e, f]] if d[o] > 0 else [[e, q, w], [e, w, f]]))
        V = np.concatenate([V, np.array(new).reshape(-1, 3)]); F = np.concatenate(out)
    V, F, _ = compact(V, F, np.zeros(len(V))); return V, F
def sample(g, d, seed=0):
    """Even surface samples (about one per d² cm²) with outward normal × area."""
    V, F = g; rg = np.random.default_rng(seed); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]) / 2; a = np.linalg.norm(n, axis=1); m = int(a.sum() / d ** 2) + 60
    f = rg.choice(len(F), m, p=a / a.sum()); u = np.sqrt(rg.random(m)); w = rg.random(m); p = V[F[f, 0]] * (1 - u)[:, None] + V[F[f, 1]] * (u * (1 - w))[:, None] + V[F[f, 2]] * (u * w)[:, None]; return p, n[f] / (a[f][:, None] + 1e-12) * (a.sum() / m)
class Grid:
    """Regular voxel grid; fields are > 0 inside (roughly cm near the surface)."""
    def __init__(s, lo, hi, h): s.lo, s.h = np.array(lo, float), h; s.n = tuple(np.ceil((np.array(hi, float) - lo) / h).astype(int) + 1); s.X, s.Y, s.Z = (s.lo[i] + np.arange(s.n[i]).reshape([-1 if j == i else 1 for j in range(3)]) * h for i in range(3))
    def pts(s): return np.stack(np.broadcast_arrays(s.X, s.Y, s.Z), -1).reshape(-1, 3)
    def solid(s, g, blur=.55):
        """Indicator field of an (almost) closed surface: Poisson solve of the splatted normals; tolerates small gaps and open rims."""
        p, n = sample(g, s.h * .45); q = (p - s.lo) / s.h; i0 = np.floor(q).astype(int); fr = q - i0; pad = [m + m // 2 + 16 for m in s.n]; N = np.zeros((3, *pad))
        for c in range(8):
            o = np.array([c >> 2 & 1, c >> 1 & 1, c & 1]); w = np.prod(np.where(o, fr, 1 - fr), 1); i = i0 + o; ok = ((i >= 0) & (i < np.array(s.n))).all(1); idx = np.ravel_multi_index(i[ok].T, pad)
            for a in range(3): N[a] += np.bincount(idx, (w * n[:, a])[ok], N[a].size).reshape(pad)
        N /= s.h ** 3; import scipy.fft as sf; K = [2 * np.pi * np.fft.fftfreq(m, s.h) for m in pad[:2]] + [2 * np.pi * np.fft.rfftfreq(pad[2], s.h)]; K = [k.reshape([-1 if j == i else 1 for j in range(3)]) for i, k in enumerate(K)]; k2 = K[0] ** 2 + K[1] ** 2 + K[2] ** 2; k2[0, 0, 0] = 1
        H = sum(1j * K[a] * sf.rfftn(N[a], workers=2) for a in range(3)) / k2 * np.exp(-k2 * (blur * s.h) ** 2 / 2); x = sf.irfftn(H, pad, workers=2); x -= x[-6:, -6:, -6:].mean(); return -x[:s.n[0], :s.n[1], :s.n[2]] * np.sign(-1.)
    def dist(s, g):
        """Unsigned distance (cm) to a surface: exact near it, voxel-accurate far away."""
        p, _ = sample(g, s.h * .5); i = np.round((p - s.lo) / s.h).astype(int); i = i[((i >= 0) & (i < np.array(s.n))).all(1)]; m = np.zeros(s.n, bool); m[tuple(i.T)] = True
        d = s.edt(m) if m.any() else np.full(s.n, 99.); n = d < 3.5 * s.h; d[n] = cKDTree(p).query(s.lo + np.argwhere(n) * s.h)[0]; return d
    def edt(s, m): return ndi.distance_transform_edt(~m) * s.h
    def at(s, f, p): return ndi.map_coordinates(f, ((np.atleast_2d(p) - s.lo) / s.h).T, order=1, mode="nearest")
    def mesh(s, f):
        """Surface nets → V, F with outward winding."""
        f = np.pad(f, 1, constant_values=-1.); inside = f > 0; nx, ny, nz = f.shape; S = np.zeros((nx - 1, ny - 1, nz - 1, 3)); C = np.zeros((nx - 1, ny - 1, nz - 1)); cor = [(a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1)]; sl = lambda o: f[o[0]:nx - 1 + o[0], o[1]:ny - 1 + o[1], o[2]:nz - 1 + o[2]]
        for p in cor:
            for a in range(3):
                if p[a]: continue
                q = tuple(p[j] + (j == a) for j in range(3)); x, y = sl(p), sl(q); m = (x > 0) != (y > 0); t = np.where(m, x / np.where(m, x - y, 1), 0); C += m
                for j in range(3): S[..., j] += m * (p[j] + (t if j == a else 0))
        act = C > 0; ix = np.full(C.shape, -1); ix[act] = np.arange(act.sum()); V = np.argwhere(act) + S[act] / C[act][:, None]; F = []
        for a in range(3):
            b, c = (a + 1) % 3, (a + 2) % 3; g = np.moveaxis(inside, (a, b, c), (0, 1, 2)); d = np.moveaxis(ix, (a, b, c), (0, 1, 2)); g0, g1 = g[:-1, 1:-1, 1:-1], g[1:, 1:-1, 1:-1]
            q = np.stack([d[:, :-1, :-1], d[:, 1:, :-1], d[:, 1:, 1:], d[:, :-1, 1:]], -1); p1, p2 = q[g0 & ~g1], q[~g0 & g1][:, ::-1]; Q = np.concatenate([p1, p2]); F += [Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]]
        F = np.concatenate(F); return s.lo + (V - 1) * s.h, F
def smooth(V, F, it=6, a=.5, b=-.52):
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); W = sparse.coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (len(V),) * 2).tocsr(); W = sparse.diags(1 / np.maximum(1, np.asarray(W.sum(1)).ravel())) @ W
    for i in range(it): V = V + a * (W @ V - V); V = V + b * (W @ V - V)
    return V
def largest(V, F, keep=.02):
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]]]); n, l = sparse.csgraph.connected_components(sparse.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(V),) * 2)); c = np.bincount(l[F[:, 0]], minlength=n); m = c[l[F[:, 0]]] >= keep * c.max(); V, F, _ = compact(V, F[m], np.zeros(len(V))); return V, F
def body(G, f, it=6, keep=.02): V, F = largest(*G.mesh(f), keep=keep); return smooth(V, F, it), F

# ---------------------------------------------------------------- heart
C4 = dict(LV="C:left_ventricle", RV="C:right_ventricle", LA="C:left_atrium", RA="C:right_atrium")
HEART = {}
def heart():
    """Myocardium as one solid with walls; labels for the four chambers and the septum; blood cavities."""
    if HEART: return HEART
    G = Grid((-5, 120.5, .5), (9.7, 141.2, 14.8), .1); g = {k: geom(n) for k, n in C4.items()}; X = G.solid(join(*g.values())); w = (X - .5) * .3; D = {k: G.dist(q) for k, q in g.items()}
    one = {k: G.solid(q) for k, q in g.items()}; cav = {k: ndi.binary_opening(one[k] < -.22, iterations=2) & (X < .4) for k in one}
    HEART.update(G=G, w=w, D=D, cav=cav, one=one); return HEART
def heart_hull(H):
    full = H["w"] > 0
    for k in H["cav"]: full = full | H["cav"][k]
    full = ndi.binary_closing(full, iterations=3); return full, np.maximum(H["w"], (ndi.gaussian_filter(full.astype(float), .8) - .5) * .25)
@scene
def heart_anterior(s):
    H = heart(); full, hull = heart_hull(H); G = H["G"]; names = dict(LV="leftVentricle", RV="rightVentricle", LA="leftAtrium", RA="rightAtrium"); keys = list(names); lab = np.argmin([H["D"][k] for k in keys], 0)
    for i, k in enumerate(keys): sel = (ndi.gaussian_filter((lab == i).astype(float), 1.) - .46) * .3; s.add(names[k], body(G, np.minimum(hull, sel)), kind="myocardium", target=.1, maxf=15000 if k[1] == "V" else 9000)
    s.add("aorta", ["C:ascending_aorta", "C:aortic_arch", "C:brachiocephalic_trunk", "C:left_common_carotid_artery", "C:left_subclavian_artery", "C:thoracic_aorta"], kind="artery", keep=lambda q: q[:, 1] < 141.4, axis=(v(1.2, 131, 8), v(1.8, 122, 2.5)), target=.13, maxf=10000)
    s.add("pulmonaryTrunk", cut(geom("C:pulmonary_trunk", "C:bifurcation_of_pulmonary_trunk", "C:left_pulmonary_artery", "C:right_pulmonary_artery"), (v(-1, .5, 0), v(6.6, 134, 0)), (v(1, 0, 0), v(-3.6, 0, 0))), kind="vein", axis=(v(2.8, 132.4, 10), v(3, 135, 5)), target=.13)
    s.add("superiorVenaCava", ["C:superior_vena_cava", "C:left_brachiocephalic_vein", "C:right_brachiocephalic_vein"], kind="vein", axis=(v(-1.6, 140, 7.5), v(-1.6, 134, 7.2)), keep=lambda q: q[:, 1] < 140.6, target=.13); s.add("inferiorVenaCava", "C:inferior_vena_cava_thoracic_part", kind="vein", keep=lambda q: q[:, 1] > 121.5, target=.13)
    near = lambda p: np.array(p)
    s.add("leftAnteriorDescending", ["C:anterior_interventricular_artery", "C:left_coronary_artery"], kind="artery", axis=(v(2.2, 133, 7.6), v(6, 124.4, 12)), target=.06, maxf=12000, thick=.055); s.add("circumflexArtery", "C:circumflex_artery_of_heart", kind="artery", axis=(v(3.6, 132.6, 8), v(7.6, 126, 6)), target=.06, thick=.05); s.add("rightCoronaryArtery", "C:right_coronary_artery", kind="artery", axis=(v(.2, 132.5, 9.4), v(5.5, 124.3, 11)), target=.06, thick=.055, maxf=12000)
    sac = ndi.gaussian_filter(np.clip(.75 - G.edt(full), -1, 1), 3); s.add("pericardium", body(G, sac), kind="membrane", target=.25, maxf=8000, ghost=0.); s.add("sternum", ["S:manubrium_of_sternum", "S:body_of_sternum", "S:xiphoid_process"], ghost=0.)
    # the breastbone after it has been divided: two halves that part sideways (x holds the way, ±SPL cm), its closing wires, and a bypass graft from the aorta to the LAD beyond the narrowing
    B = s.V("sternum"); Gs = Grid(B.min(0) - .6, B.max(0) + .6, .11); sol = (Gs.solid(geom("S:manubrium_of_sternum", "S:body_of_sternum", "S:xiphoid_process")) - .5) * .25; hv = [body(Gs, np.minimum(sol, e * (Gs.X - B[:, 0].mean()) - .015)) for e in (1, -1)]
    s.add("dividedSternum", stack([(*h, np.zeros((len(h[0]), 3))) for h in hv])[0], kind="bone", target=.13, maxf=14000, ghost=0.); q0 = s.st["dividedSternum"]; q0["x"] = np.full((len(q0["V"]), 3), .5); q0["x"][:, 0] = (q0["V"][:, 0] > B[:, 0].mean()); q0["mo"] = SPL
    x0 = B[:, 0].mean(); wires = []
    for y in (138.4, 136.6, 134.2, 132., 129.8, 127.6, 125.6):
        L_ = B[np.abs(B[:, 1] - y) < .35]; hw = 1.25; X_ = np.linspace(-hw, hw, 9); face = lambda x, sg: (lambda z: z.max() + .09 if sg > 0 else z.min() - .09)(L_[np.abs(L_[:, 0] - x0 - x) < .45][:, 2])
        lp = [v(x0 + x, y + .03 * np.sin(4 * x), face(x, 1)) for x in X_] + [v(x0 + x, y, face(x, -1)) for x in X_[::-1]]; lp.append(lp[0]); tw = [v(x0 + .02, y, face(0, 1) + .02), v(x0 + .12, y - .22, face(0, 1) + .12), v(x0 + .04, y - .45, face(0, 1) + .06)]
        wires += [(*band(lp, .10, .10, flare=0, n=90, m=8), np.zeros((1, 3))), (*band(tw, .17, .17, flare=0, n=14, m=8), np.zeros((1, 3)))]
    s.add("sternalWires", stack(wires)[0], kind="metal", target=.05, maxf=16000, ghost=0.)
    top = np.concatenate([s.V(i) for i in ("leftVentricle", "rightVentricle", "rightAtrium", "leftAtrium", "aorta", "pulmonaryTrunk", "leftAnteriorDescending")]); lad = s.V("leftAnteriorDescending"); zt = lambda x, y, r=.45: top[np.hypot(top[:, 0] - x, top[:, 1] - y) < r][:, 2].max()
    jn = lad[(np.abs(lad[:, 1] - 128.9) < .25)]; jn = jn[np.argmax(jn[:, 2])]; ao = s.V("aorta"); a0 = ao[(np.abs(ao[:, 1] - 135.2) < .2) & (np.abs(ao[:, 0] - .5) < .3)]; a0 = a0[np.argmax(a0[:, 2])]
    way = [(1.3, 135.9), (2.4, 135.8), (3.6, 135.0), (4.6, 133.6), (5.1, 132.), (5.35, 130.4)]; gp = [a0 - v(0, 0, .12), a0 + v(.25, .3, .30)] + [v(x, y, zt(x, y) + .28) for x, y in way] + [jn + v(0, .45, .24), jn + v(0, 0, -.02)]
    s.add("bypassGraft", band(gp, .46, .46, flare=0, n=110, m=16), kind="artery", axis=(gp[0], gp[-1]), target=.06, maxf=9000, ghost=0.)
    f = lambda i, p: s.on(i, v(*p)); lv = s.V("leftVentricle"); st = s.V("sternum"); front = lambda i, x, y: (lambda q: q[np.argmax(q[:, 2] - 4 * np.hypot(q[:, 0] - x, q[:, 1] - y))])(s.V(i))
    s.write(OUT, (.12, .04, 1), v(2.2, 131.4, 8), 31, dict(graftJoin=jn, graftMid=s.on("bypassGraft", v(4.6, 133.6, zt(4.6, 133.6) + .6)), proximalLAD=(lambda q: (lambda w: w[np.argmax(w[:, 2])])(q[(np.abs(q[:, 1] - 130.45) < .3) & (q[:, 0] > 5)]))(s.V("leftAnteriorDescending")), midRCA=front("rightCoronaryArtery", -.6, 128.6), proximalCircumflex=f("circumflexArtery", (4.2, 131.9, 7.8)), anteriorWall=front("leftVentricle", 5.9, 128.3), apex=s.ext("leftVentricle", unit(v(.55, -.6, .55))), inferiorWall=s.ext("leftVentricle", In), sinoatrialNode=front("rightAtrium", -2.2, 133.6), leftAtrialAppendage=s.ext("leftAtrium", unit(v(.5, .1, 1))),
        aorticRoot=v(1.1, 131.6, 9.2), ascendingAorta=front("aorta", .3, 134), aorticArch=front("aorta", 1.7, 138.8), rightVentricleApex=front("rightVentricle", 4.4, 125.2), sternumMid=front("sternum", 0, 130.5)))

CUT = [(-4, 136.6, 7.4), (-4, 131, 8), (-4, 125, 8), (-1.8, 136.6, 7.4), (-1.6, 133, 8), (-1.4, 129, 8.4), (-1.2, 125, 8.8), (.4, 133.6, 7.8), (.8, 131.4, 8.1), (.9, 129, 10), (1.2, 125, 10.8), (2.6, 134, 9.8), (2.7, 131.6, 10.3), (2.8, 128.6, 10.8), (3.6, 125.5, 10.4), (4.8, 131.8, 4.4), (5.6, 133.2, 4.6), (3.7, 134.2, 6.6), (5, 135.6, 6), (5, 129.9, 6.2), (5.3, 127.5, 8.6), (6, 125, 9), (7, 128, 8), (6.6, 131, 5.6), (9, 128, 7.4), (9, 134, 6), (1.2, 136.6, 7.4), (4, 137, 7), (-2, 139, 12), (1.5, 139, 12), (4, 139.5, 12), (0, 122, 9), (7, 122, 9)]
@scene
def heart_chambers(s):
    H = heart(); G, w, cav, one = H["G"], H["w"], H["cav"], H["one"]; q = np.array(CUT, float); rb = RBFInterpolator(q[:, :2], q[:, 2], smoothing=.6, kernel="thin_plate_spline"); f = lambda p, o=0.: rb(np.asarray(p)[:, :2]) + o - np.asarray(p)[:, 2]
    X, Y = np.broadcast_arrays(G.X[:, :, 0], G.Y[:, :, 0]); fz = rb(np.stack([X.ravel(), Y.ravel()], 1)).reshape(X.shape)[:, :, None] - G.Z; dl, dr = G.edt(cav["LV"]), G.edt(cav["RV"]); D = {k: d.copy() for k, d in H["D"].items()}
    pap = {"LV": ["C:inferior_papillary_muscle_of_left_ventricle"], "RV": ["C:anterior_papillary_muscle_of_right_ventricle", "C:inferior_papillary_muscle_of_right_ventricle", "C:septal_papillary_muscle_of_right_ventricle"]}; pf = {k: (G.solid(join(*[geom(n) for n in q])) - .5) * .3 for k, q in pap.items()}
    sep = (dl < 1.35) & (dr < 1.35) & (G.Y < 131.2); keys = ["LV", "RV", "LA", "RA"]; lab = np.argmin([D[k] for k in keys], 0); lab[sep] = 4; soft = lambda m: (ndi.gaussian_filter(m.astype(float), 1.1) - .48) * .4
    for i, (k, n) in enumerate(dict(LV="leftVentricleWall", RV="rightVentricleWall", LA="leftAtrium", RA="rightAtrium", SE="septum").items()):
        x = np.minimum(w, soft(lab == i)); x = np.maximum(x, pf[k]) if k in pf else x; s.add(n, body(G, np.minimum(x, fz)), kind="myocardium", target=.1, maxf=11500 if i < 2 else 7500)
    # right ventricle: way of each inner-surface vertex towards the cavity when the free wall thickens (read by closeup3d.js as aX for hypertrophy, ±MO_RV cm)
    q0 = s.st["rightVentricleWall"]; ix = lambda A_, V: ndi.map_coordinates(A_, ((V - G.lo) / G.h).T, order=1, mode="nearest"); oc = ndi.gaussian_filter(cav["RV"].astype(float), .45 / G.h); gr = np.stack([ix(g_, q0["V"]) for g_ in np.gradient(oc)], 1); gr[ix(fz, q0["V"]) < .12, 2] = 0
    q0["x"] = np.clip(.5 + gr / (np.linalg.norm(gr, axis=1, keepdims=True) + 1e-3) * (MO_RV * np.clip(1 - ix(dr, q0["V"]) / .40, 0, 1) ** .7 * np.clip(ix(G.edt((lab != 1) & (w > 0)), q0["V"]) / .7 - .15, 0, 1))[:, None] / (2 * MO_RV), 0, 1); q0["mo"] = MO_RV
    shell = lambda g, t=.12: body(G, np.minimum(t - G.dist(g), fz), it=4)
    s.add("aorta", shell(cut(geom("C:ascending_aorta", "C:aortic_arch", "C:brachiocephalic_trunk", "C:left_common_carotid_artery", "C:left_subclavian_artery", "C:thoracic_aorta"), (Su, (0, 121.2, 0)))), kind="artery", axis=(v(1.2, 131, 8), v(1.8, 122, 2.5)), target=.1, maxf=11000)
    s.add("pulmonaryTrunk", shell(cut(geom("C:pulmonary_trunk", "C:bifurcation_of_pulmonary_trunk", "C:left_pulmonary_artery", "C:right_pulmonary_artery"), (v(-1, .35, 0), v(4.4, 134, 0)), (v(1, 0, 0), v(-3.6, 0, 0)))), kind="vein", axis=(v(2.8, 132.4, 10), v(3, 135, 5)), target=.1)
    s.add("venaCava", shell(join(cut(geom("C:superior_vena_cava", "C:left_brachiocephalic_vein", "C:right_brachiocephalic_vein"), (Su, (0, 134.3, 0)), (In, (0, 140.8, 0))), cut(geom("C:inferior_vena_cava_thoracic_part"), (In, (0, 124.7, 0))))), kind="vein", axis=(v(-1.6, 138, 7), v(-1.4, 121, 7)), target=.1); s.add("pulmonaryVeins", ["C:left_superior_pulmonary_vein", "C:left_inferior_pulmonary_vein", "C:right_superior_pulmonary_vein", "C:right_inferior_pulmonary_vein"], kind="artery", target=.1)
    leaf = lambda i, names, o=.35, **k: s.add(i, cut(geom(*names), (lambda V: f(V, o), None)), kind="valve", target=.06, maxf=6000, **k)
    leaf("aorticValve", ["C:left_coronary_leaflet", "C:right_coronary_leaflet", "C:non_coronary_leaflet"], .5); leaf("pulmonaryValve", ["C:left_semilunar_leaflet_of_pulmonary_valve", "C:anterior_semilunar_leaflet_of_pulmonary_valve", "C:right_semilunar_leaflet_of_pulmonary_valve"], .5); raw, disp, mv, f2 = mitral([v(4.94, 128.05, 6.35), v(5.5, 126.6, 7.6)], whole=True); morph(s, "mitralValve", raw, disp); To, Tx = v(-.55, 129.3, 8.6), v(.87, -.38, .32)
    raw, disp = cusps3(To, Tx, v(0, .55, .83), 1.55, 1.25, 1.5, [v(1.93, 127.0, 11.05), v(1.41, 128.4, 8.76), v(1.6, 125.65, 9.23)]); morph(s, "tricuspidValve", raw, disp); O = v(2.2, 131.2, 7); lr = LAX["n"]; lr = unit(np.cross(Su, lr)); lu = np.cross(LAX["n"], lr); mx = f2[0] * lr + f2[1] * lu; mc = mv(-.34, .75, 0)
    for k, n in (("LV", "leftVentricleCavity"), ("RV", "rightVentricleCavity")): s.add(n, body(G, np.minimum((ndi.gaussian_filter(cav[k].astype(float), 1.5) - .5) * .4, fz - .1)), kind="fluid", target=.2, maxf=6000, ghost=0.)
    zf = lambda x, y, o=0.: v(x, y, float(rb([[x, y]])[0]) + o); lead = [v(-1.8, 138, 7), v(-1.7, 135, 7.1), v(-1.5, 131.5, 7.4), v(-.7, 128.9, 8.2), v(.9, 127.4, 9.6), v(2.4, 126.2, 10.6), v(4.1, 125.2, 11.0)]
    s.add("pacingLead", band(lead, .16, .16, flare=0, n=90), kind="metal", axis=(lead[0], lead[-1]), target=.06, ghost=0.); c = lambda i: s.V(i).mean(0); cc = lambda k: G.lo + np.argwhere(cav[k]).mean(0) * G.h
    s.write(OUT, (.05, .03, 1), v(2.2, 131.2, 7), 32.5, dict(pulmonaryTrunkMid=s.on("pulmonaryTrunk", v(3.1, 134.5, 11)), rightVentricleFreeWall=s.on("rightVentricleWall", zf(1.0, 126.0)), leftVentricleCentre=cc("LV"), rightVentricleCentre=cc("RV"), septumMid=s.on("septum", c("septum") + An), atrialSeptum=zf(.1, 130.3, -.4), ventricularSeptum=zf(1.9, 130.2, -.2), sinoatrialNode=zf(-2.6, 133.8), atrioventricularNode=zf(.1, 128.3, -.4), aorticValveCentre=c("aorticValve"), mitralValveCentre=mv(0, .4, 0), leftAtrialAppendage=s.on("leftAtrium", v(5.1, 132, 6)), outflowTract=v(2.1, 129.9, 7.6)), extra=dict(vf=dict(mitralValve=[*(mc - O).round(3).tolist(), *mx.round(4).tolist(), 1.25], tricuspidValve=[*(To + unit(Tx) * .6 - O).round(3).tolist(), *unit(Tx).round(4).tolist(), 1.3])))

SPL = 1.5
MO_RV = .85
LAX = dict(n=unit(v(-.774, -.5517, .3107)), c=v(3.8, 129, 7.5))
def leaflet(path0, path1, nu=26, ns=12, t=.085):
    """Closed thin leaflet between a hinge (s 0) and a free edge (s 1). path(tau, s) → point; path0 = closed, path1 = open. → V, F, displacement"""
    ta, S = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, ns), indexing="ij"); out = []
    for f in (path0, path1):
        P = np.array([[f(a, b) for b in S[0]] for a in ta[:, 0]]); du, ds = np.gradient(P, axis=0), np.gradient(P, axis=1); N = np.cross(du, ds); N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-9; h = t * (.62 + .5 * np.exp(-((S - .93) / .10) ** 2)) * np.minimum(1, (1.04 - S) / .06) ** .5
        out.append(np.concatenate([(P + N * (h / 2)[..., None]).reshape(-1, 3), (P - N * (h / 2)[..., None]).reshape(-1, 3)]))
    n = nu * ns; q = lambda a, b, c, d: [[a, b, c], [a, c, d]]; F = []; i = lambda a, b: a * ns + b
    for a in range(nu - 1):
        for b in range(ns - 1): F += q(i(a, b), i(a + 1, b), i(a + 1, b + 1), i(a, b + 1)) + q(n + i(a, b), n + i(a, b + 1), n + i(a + 1, b + 1), n + i(a + 1, b))
        for b, s in ((0, 0), (ns - 1, 1)): F += q(i(a, b), i(a + 1, b), n + i(a + 1, b), n + i(a, b))[::1 if s == 0 else -1]
    for b in range(ns - 1):
        for a in (0, nu - 1): F += q(i(a, b), i(a, b + 1), n + i(a, b + 1), n + i(a, b))
    F = np.array(F); V = out[0]; F = outward(V, F) if False else F; return V, F, out[1] - out[0]
MO = 2.4
def morph(s, i, raw, disp):
    """Add a valve whose vertices store the way from the closed to the open shape (read by closeup3d.js as aX, ±MO cm)."""
    s.add(i, raw, kind="valve", target=9, maxf=99999); q = s.st[i]; q["x"] = np.clip(.5 + disp[cKDTree(raw[0]).query(q["V"])[1]] / (2 * MO), 0, 1); q["mo"] = MO
def stack(parts):
    o = np.cumsum([0] + [len(p[0]) for p in parts]); return (np.concatenate([p[0] for p in parts]), np.concatenate([p[1] + k for p, k in zip(parts, o)])), np.concatenate([p[2] for p in parts])
def cord(a, b, tip, r=.055):
    """Tendinous cord: fixed at the papillary tip, its other end follows the leaflet edge from a (closed) to b (open)."""
    q = np.linspace(0, 1, 9)[:, None]; V, F = band(a * (1 - q) + tip * q, r, r, flare=0, n=14, m=6); k = np.clip(((V - tip) @ (a - tip)) / ((a - tip) @ (a - tip)), 0, 1); return V, F, k[:, None] * (b - a)
def mitral(tips, whole=False):
    """Anterior leaflet hangs from the aortic side, posterior leaflet from the free wall; annulus in the coordinates of LAX. whole: also the half in front of the cut."""
    n, c = LAX["n"], LAX["c"]; R = unit(np.cross(Su, n)); U = np.cross(n, R); pt = lambda a, b, d=0.: c + a * R + b * U - d * n
    A0, P0 = np.array([-2.0, 1.0]), np.array([-3.25, -1.35]); M = (A0 + P0) / 2; ra = np.linalg.norm(A0 - P0) / 2; e2 = (A0 - P0) / (2 * ra); f2 = np.array([e2[1], -e2[0]]); rb_ = 1.35; mv = lambda e, f, d: pt(*(M + e2 * e + f2 * f), d); hh = np.pi * .56
    hinge = lambda ph: (ra * np.cos(ph), rb_ * np.sin(ph)); kx = -.34; ce, cd = hinge(hh)
    def lf(ant, op, m=1):
        def f(tau, x):
            ph = tau * hh if ant else np.pi - tau * (np.pi - hh); e, d = hinge(ph); sg = 1 if ant else -1; ln = (1.95 if ant else 1.45) * (1 - tau) ** .6 + .25; th = tau * np.pi / 2
            if op: E = (e * .80 - sg * .06, ln * .97, d * .84); C = (e * .97, ln * .45, d * .98)
            else: g = np.sin(th); E = (kx * (1 - g) + ce * g * .97, .25 + .85 * np.cos(th), d * (1 - .05 * np.cos(th))); C = (E[0] + sg * .10 + (e - E[0]) * .12, E[1] - .62 * np.cos(th) - .05, d)
            q = [(1 - x) ** 2 * o + 2 * x * (1 - x) * a + x * x * b for o, a, b in zip((e * 1.06, 0., d * 1.06), C, E)]; return mv(q[0], q[1], q[2] * m)
        return f
    parts = []
    for m in ((1, -1) if whole else (1,)):
        for ant in (1, 0):
            parts.append(leaflet(lf(ant, 0, m), lf(ant, 1, m)))
            for j, tau in enumerate((.03, .16, .32, .5, .7)): parts.append(cord(lf(ant, 0, m)(tau, .97), lf(ant, 1, m)(tau, .97), tips[0 if tau < .4 else 1] + (R * (.10 if ant else -.10) + n * .06 * (j % 3 - 1))))
    return *stack(parts), mv, f2
def cusps3(o, ax, e1, ra, rb_, L, tips, first=20):
    """Three-leaflet inlet valve (tricuspid): the free edges meet along a Y and hang on cords. ax points into the ventricle."""
    ax = unit(ax); e1 = unit(e1 - ax * (e1 @ ax)); e3 = np.cross(ax, e1); at = lambda e, f, d: o + e1 * e + ax * f + e3 * d; parts = []
    for k in range(3):
        q0 = first + 120 * k
        def cu(op, q0=q0, tip=tips[k]):
            def f(tau, x):
                ph = np.radians(q0 - 60 + 120 * tau); e, d = ra * np.cos(ph), rb_ * np.sin(ph); cm = np.radians(q0 + (60 if tau > .5 else -60)); y = abs(2 * tau - 1); ln = L * (1 - y ** 2 * .75)
                if op: E = (e * .82, ln, d * .82); C = (e * .98, ln * .5, d * .98)
                else: rr = .06 + .93 * y; E = (ra * rr * np.cos(cm), .25 + .75 * (1 - y), rb_ * rr * np.sin(cm)); C = (E[0] * .8 + e * .2, E[1] - .5 * (1 - y), E[2] * .8 + d * .2)
                return at(*[(1 - x) ** 2 * a + 2 * x * (1 - x) * b + x * x * g for a, b, g in zip((e * 1.05, 0., d * 1.05), C, E)])
            return f
        parts.append(leaflet(cu(0), cu(1), nu=30)); parts += [cord(cu(0)(x, .97), cu(1)(x, .97), tips[k], .05) for x in (.2, .4, .6, .8)]
    return stack(parts)
@scene
def heart_long_axis(s):
    """Lengthwise cut (parasternal long axis): left atrium → two mitral leaflets → left ventricle → aortic valve → aorta, right ventricle in front."""
    H = heart(); G, w, cav = H["G"], H["w"], H["cav"]; n, c = LAX["n"], LAX["c"]; R = unit(np.cross(Su, n)); U = np.cross(n, R); pt = lambda a, b, d=0.: c + a * R + b * U - d * n
    fz = -((G.X - c[0]) * n[0] + (G.Y - c[1]) * n[1] + (G.Z - c[2]) * n[2]); D = {k: d.copy() for k, d in H["D"].items()}; dl, dr = G.edt(cav["LV"]), G.edt(cav["RV"])
    # papillary muscles: cones that grow out of the free wall
    P = np.stack(np.broadcast_arrays(G.X, G.Y, G.Z), -1); tips = [pt(.95, -1.55, .55), pt(1.35, -1.35, 2.1)]; base = [pt(2.0, -4.0, .75), pt(3.3, -3.5, 2.5)]; pap = np.full(G.n, -9.)
    for a, b in zip(tips, base):
        e = b - a; L = np.linalg.norm(e); u = np.clip(((P - a) @ e) / L ** 2, 0, 1); pap = np.maximum(pap, .30 + .30 * u - np.linalg.norm(P - a - u[..., None] * e, axis=-1))
    w = np.maximum(w, np.where((dl < 6) & (H["one"]["LV"] < 5), pap, -9.))
    sep = (dl < 1.35) & (dr < 1.35) & (G.Y < 131.2); keys = ["LV", "RV", "LA", "RA"]; lab = np.argmin([D[k] for k in keys], 0); lab[sep] = 4; lab[pap > -.15] = 0; qa, qb = (P - c) @ R, (P - c) @ U; lab[(lab == 0) & (qa < -.7) & (qb > -.2) & (fz < 1.1)] = 2; lab[(lab == 0) & (qa > .1) & (qb > .9) & (fz < 1.3)] = 4; soft = lambda m: (ndi.gaussian_filter(m.astype(float), 1.1) - .42) * .4
    for i, (k, nm) in enumerate(dict(LV="leftVentricleWall", RV="rightVentricleWall", LA="leftAtrium", RA=None, SE="septum").items()):
        if nm: s.add(nm, body(G, np.minimum(np.minimum(w, soft(lab == i)), fz)), kind="myocardium", target=.1, maxf=15000 if i == 0 else 8500)
    s.add("aorta", body(G, np.minimum(.12 - G.dist(cut(geom("C:ascending_aorta", "C:aortic_arch", "C:brachiocephalic_trunk", "C:left_common_carotid_artery", "C:left_subclavian_artery", "C:thoracic_aorta"), (Su, (0, 121.2, 0)))), fz), it=4), kind="artery", axis=(v(1.2, 131, 8), v(1.8, 122, 2.5)), target=.1, maxf=9000)
    s.add("pulmonaryVeins", cut(geom("C:left_superior_pulmonary_vein", "C:left_inferior_pulmonary_vein"), (-n, c)), kind="artery", target=.1)
    raw, disp, mv, f2 = mitral(tips); valve = lambda i, g, d: morph(s, i, g, d); valve("mitralValve", raw, disp); kx = -.34; VV, FF, XX = [], [], []; o = 0
    def put(V, F, X):
        nonlocal o; VV.append(V); FF.append(F + o); XX.append(X); o += len(V)
    # aortic valve: three cusps; the half behind the cut is kept
    Ao = np.array([-.86, 2.62]); ax2 = unit(np.array([.10, 1.])); ex = np.array([ax2[1], -ax2[0]]); ar = 1.16; av = lambda e, f, d: pt(*(Ao + ex * e + ax2 * f), d - .12); VV, FF, XX, o = [], [], [], 0
    for q0 in (20, 140):
        def cu(op):
            def f(tau, x):
                ph = np.radians(q0 - 60 + 120 * tau); r = ar * 1.03; h0 = .08 + 1.0 * abs(2 * tau - 1) ** 2; e, d = r * np.cos(ph), r * np.sin(ph); cm = np.radians(q0 + (60 if tau > .5 else -60)); y = abs(2 * tau - 1)
                if op: E = (e * .86, 1.14 + .10 * (1 - y), d * .86); C = (e * .97, .75, d * .97)
                else: rr = .05 + .98 * ar * y; E = (rr * np.cos(cm), 1.08 - .16 * (1 - y), rr * np.sin(cm)); C = (E[0] * .72 + e * .28, h0 * .85 + .02, E[2] * .72 + d * .28)
                return av(*[(1 - x) ** 2 * o_ + 2 * x * (1 - x) * a + x * x * b for o_, a, b in zip((e, h0, d), C, E)])
            return f
        V, F, X = leaflet(cu(0), cu(1), nu=40, ns=12, t=.08); V2, F2 = cut((V, F), (-n, c + n * .02))[:2]; put(V2, F2, X[cKDTree(V).query(V2)[1]])
    valve("aorticValve", (np.concatenate(VV), np.concatenate(FF)), np.concatenate(XX))
    cc = lambda k: G.lo + np.argwhere(cav[k] & (fz > 0) & (fz < 1)).mean(0) * G.h
    s.write(OUT, n, pt(-.3, 1.0, 1), 21, dict(leftVentricleCentre=pt(.6, -1.3), rightVentricleCentre=pt(2.6, 1.7, .5), leftAtriumCentre=pt(-3.6, .6, .5), septumMid=pt(2.2, .35), mitralValveCentre=mv(0, .35, 0), aorticValveCentre=av(0, .6, .1), outflowTract=pt(-.6, 1.7), apex=pt(3.6, -3.4), posteriorWall=pt(-.8, -4.0)), extra=dict(vf=dict(mitralValve=[*(mv(kx, .75, 0) - pt(-.3, 1.0, 1)).round(3).tolist(), *(f2[0] * R + f2[1] * U).round(4).tolist(), 1.25], aorticValve=[*(av(0, .75, .1) - pt(-.3, 1.0, 1)).round(3).tolist(), *(ax2[0] * R + ax2[1] * U).round(4).tolist(), 1.15])))

# ---------------------------------------------------------------- lungs
def names(sy, *words, no=()): return [sy + ":" + k.split(".")[1] for k in sorted(A.S) if k.startswith(SYS[sy] + ".") and any(w in k for w in words) and not any(w in k for w in no)]
def both(*n): return [x + t for x in n for t in ("_r", "_l")]
ORD = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"]
def ribs(a=0, b=12, sides=("_r", "_l"), cc=True): return [f"S:{o}_rib{t}" for o in ORD[a:b] for t in sides] + [f"S:costal_cartilage_of_{o}_rib{t}" for i, o in enumerate(ORD[:10]) if a <= i < b and cc for t in sides]
LOBES = dict(rightUpperLobe="superior_lobe_of_right_lung", rightMiddleLobe="middle_lobe_of_right_lung", rightLowerLobe="inferior_lobe_of_right_lung", leftUpperLobe="superior_lobe_of_left_lung", leftLowerLobe="inferior_lobe_of_left_lung")
@scene
def lungs_anterior(s):
    for i, n in LOBES.items(): s.add(i, "V:" + n, kind="lung", target=.4, maxf=6400, ghost=.5)
    s.add("trachea", "V:trachea", kind="airway", axis=(v(0, 146, 7), v(0, 136, 4)), target=.15, maxf=7000); s.add("mainBronchi", ["V:right_main_bronchus", "V:left_main_bronchus", "V:intermediate_bronchus_r"], kind="airway", axis=(v(0, 137, 4), v(4.6, 132, 3)), target=.12)
    s.add("bronchialTree", names("V", "bronchus", no=("main", "intermediate")), kind="airway", axis=(v(0, 135, 4), v(-6, 119, 0)), target=.14, maxf=13000)
    arts = ["C:pulmonary_trunk", "C:bifurcation_of_pulmonary_trunk", "C:left_pulmonary_artery", "C:right_pulmonary_artery"] + names("C", "artery_of_left_lung", "artery_of_right_lung"); s.add("pulmonaryArteries", arts, kind="vein", axis=(v(2.8, 132, 10), v(-7, 120, 0)), target=.14, maxf=12000)
    s.add("pulmonaryVeins", names("C", "vein_of_left_lung", "vein_of_right_lung", "pulmonary_vein"), kind="artery", axis=(v(1, 131, 4), v(-7, 120, 0)), target=.14, maxf=8000, ghost=0.)
    H = heart(); s.add("heart", body(H["G"], heart_hull(H)[1]), kind="myocardium", target=.2, maxf=9000, ghost=.55)
    for sd, i, t in (("right", "rightPleuralSpace", -1), ("left", "leftPleuralSpace", 1)):
        G = Grid((-15 if t < 0 else -.5, 114.5, -5), (.5 if t < 0 else 15, 145.5, 17.5), .3); full = np.max([G.solid(geom("V:" + n)) for k, n in LOBES.items() if k.startswith(sd)], 0) > .5; full = ndi.binary_closing(np.pad(full, 6), iterations=5)[6:-6, 6:-6, 6:-6]
        s.add(i, body(G, ndi.gaussian_filter(np.clip(.4 - G.edt(full), -1, 1), 1.2)), kind="fluid", target=.4, maxf=7000, ghost=0.)
    s.add("diaphragm", "M:diaphragm", kind="muscle", axis=(v(0, 125, 5), v(-12, 112, 2)), target=.4, maxf=7500); s.add("ribs", ribs(), target=.3, maxf=16000, ghost=0.)
    s.add("intercostals", both("M:external_intercostal_muscles", "M:internal_intercostal_muscles"), kind="muscle", axis=(v(0, 143, 0), v(0, 112, 0)), target=.4, maxf=9000, ghost=0.)
    ap = lambda i: s.ext(i, Su); br = lambda n: A.get("V:" + n)[0].mean(0); D = s.V("diaphragm"); dome = D[D[:, 0] < -4]; dome = dome[np.argmax(dome[:, 1])]; cp = lambda i, t: s.ext(i, unit(v(t, -1.1, .1)), (v(t * 12, 118, 4), 6)); up = s.V("rightUpperLobe"); rb = A.get("S:sixth_rib")[0]
    # which lobe each branch belongs to (x = index in LOBES + 1, 0 = shared trunk): branches follow a lobe that shrinks, collapses or is removed
    def lobe(n):
        n = n.split(":")[1]; r = "right" in n or n.endswith("_r")
        if any(w in n for w in ("main", "intermediate", "trunk", "pulmonary", "bifurcation")): return 0
        if "basal" in n or "inferior_lobar" in n or "superior_segmental" in n: return 3 if r else 5
        if r and ("middle" in n or "lateral" in n or "medial" in n): return 2
        return 1 if r else 4
    for i, src in (("bronchialTree", names("V", "bronchus", no=("main", "intermediate"))), ("pulmonaryArteries", arts), ("pulmonaryVeins", names("C", "vein_of_left_lung", "vein_of_right_lung", "pulmonary_vein"))):
        Q = [A.get(n)[0] for n in src]; ix = np.concatenate([np.full(len(q), lobe(n)) for q, n in zip(Q, src)]); q = s.st[i]; q["x"] = np.stack([ix[cKDTree(np.concatenate(Q)).query(q["V"])[1]] / 255.] + [np.zeros(len(q["V"]))] * 2, 1)
    s.write(OUT, (0, 0, 1), v(0, 130.6, 5), 56, dict(carina=v(0, 136.4, 3.9), rightLowerBronchus=br("right_inferior_lobar_bronchus"), leftLowerBronchus=br("left_inferior_lobar_bronchus"), rightBase=v(-7.5, 120.5, 4), leftBase=v(7.5, 120, 4), rightApex=ap("rightUpperLobe"), leftApex=ap("leftUpperLobe"), rightHilum=v(-3.2, 132.5, 4), leftHilum=v(4.2, 132.6, 4),
        rightPulmonaryArtery=A.get("C:right_pulmonary_artery")[0].mean(0), leftPulmonaryArtery=v(4.6, 134.8, 5), saddle=v(2.4, 134.8, 7), rightCostophrenicAngle=cp("rightLowerLobe", -1), leftCostophrenicAngle=cp("leftLowerLobe", 1), rightDome=dome, peripheralNodule=v(-9.3, 136, 7), ribFractureSite=rb[np.argmin(rb[:, 0])]), budget=70000, extra=dict(lobes=list(LOBES)))

# ---------------------------------------------------------------- throat
NOSKIN = ("hair", "eyelash", "nail", "perionyx", "pubic", "eyebrow")
def skin(keep, no=()): V, F = geom(*[n for n in names("R", "", no=NOSKIN + tuple(no))]); return keep(V, F)
def inpoly(P, y, z):
    P = np.array(P, float); r = np.zeros(np.broadcast_shapes(y.shape, z.shape), bool)
    for (z0, y0), (z1, y1) in zip(P, np.roll(P, -1, 0)):
        if y0 != y1: r ^= ((y0 > y) != (y1 > y)) & (z < (z1 - z0) * (y - y0) / (y1 - y0) + z0)
    return r
@scene
def upper_airway(s):
    """Midline section seen from the patient's right (he faces the viewer's right): everything with x > 0 is kept."""
    G = Grid((-.4, 134.5, -7), (6.2, 161, 17.6), .1); half = np.broadcast_to(G.X, G.n) - 0.; S = lambda *n: (G.solid(geom(*n)) - .5) * .3; g = lambda m, k=.9, a=.4: (ndi.gaussian_filter(m.astype(float), k) - .5) * a
    # air space of the throat: midline outline (z, y) with a half-width that depends on height
    air = [(14.6, 156.4), (13.2, 158.6), (10.6, 159.6), (6.9, 158.4), (6.45, 157), (6.35, 154), (6.1, 152), (5.8, 150), (5.65, 148.7), (5.95, 148.35), (6.3, 148.2), (6.25, 147.3), (5.95, 146.3), (5.6, 145.5), (6.9, 145.5), (7.2, 146.4), (7.75, 147.35), (7.95, 147.9), (8.15, 148.8), (8.2, 149.8), (7.95, 150.4), (7.62, 151.2), (7.55, 152.4), (7.35, 153.4), (7.0, 154.1), (6.72, 154.0), (6.72, 154.9), (7.1, 155.45), (9, 155.75), (14.4, 155.75)]
    hw = np.interp(G.Y, [145.5, 146.4, 147.2, 147.5, 147.9, 148.6, 150, 152, 156, 158.5], [.8, .75, .42, .3, .5, .9, 1.35, 1.4, 1.25, .8]); prof = np.broadcast_to(inpoly(air, G.Y, G.Z), G.n); lum = g(prof & (G.X < hw), 1.1)
    tr = S("V:trachea"); ti = -G.edt(tr <= 0) + .22; ti = np.where(tr > 0, G.edt(~(tr > 0)) * 0 + ndi.distance_transform_edt(tr > 0) * G.h - .2, -.2); ti = ndi.gaussian_filter(ti, .8)
    q = A.get("V:oesophagus")[0]; ys = np.arange(134, 148, 1.); zc = np.interp(G.Y, ys, ndi.gaussian_filter1d([q[np.abs(q[:, 1] - y) < .8][:, 2].mean() if (np.abs(q[:, 1] - y) < .8).any() else np.nan for y in ys[:-1]] + [6.0], 1)); rr = np.hypot(G.X / 1.05, (G.Z - zc) / .56); oe = np.minimum((1 - rr) * .56, 147.6 - G.Y); oi = np.broadcast_to((.42 - rr) * .4, G.n)
    lum = np.maximum(lum, np.where(G.Y < 145.9, ti, -.2)); wall = ndi.gaussian_filter(np.clip(.2 - G.edt(lum > 0), -.5, .5), .7); cutx = lambda f, o=0.: np.minimum(f, half - o); out = lambda f: np.minimum(f, -lum)
    F = {}; F["tongue"] = out(np.maximum(S("V:tongue"), (G.solid(join(geom("M:genioglossus_muscle_l"), geom("M:genioglossus_muscle_r"))) - .5) * .3)); F["tongue"] = np.maximum(F["tongue"], out(g(np.broadcast_to(inpoly([(8.2, 150.2), (10.5, 149.9), (11.9, 150.9), (12.4, 152.2), (13.1, 153.4), (12.9, 154.1), (11.8, 154.75), (10.2, 154.95), (8.9, 154.6), (8.0, 153.8), (7.6, 152.4), (7.65, 151)], G.Y, G.Z), G.n) & (G.X < 1.2))))
    F["softPalate"] = np.maximum(ndi.gaussian_filter(np.clip(.17 - G.dist(geom("V:soft_palate")), -.5, .5), .6), g(np.broadcast_to(inpoly([(10.8, 155.75), (8.6, 155.65), (7.2, 155.35), (6.72, 154.7), (6.62, 153.75), (6.95, 153.7), (7.2, 154.5), (8, 154.95), (9.4, 155.2), (10.8, 155.3)], G.Y, G.Z), G.n) & (G.X < 1.5)))
    F["epiglottis"] = ndi.gaussian_filter(np.clip(.13 - G.dist(geom("V:epiglottis")), -.5, .5), .5); F["larynx"] = np.maximum(S("S:thyroid_cartilage", "S:cricoid_cartilage", "S:hyoid_bone"), S("S:arytenoid_cartilage_l"))
    P = np.stack(np.broadcast_arrays(G.X, G.Y, G.Z), -1); a, b = v(.08, 147.55, 7.85), v(.42, 147.5, 6.35); t = np.clip(((P - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); d = P - (a + t[..., None] * (b - a)); F["vocalFolds"] = .20 - np.sqrt((d[..., 1] * 1.0) ** 2 + (np.minimum(d[..., 0], 0) * 1.1 + np.maximum(d[..., 0], 0) * .35) ** 2 + d[..., 2] ** 2 * .7)
    F["mandible"] = S("S:mandible"); F["cervicalSpine"] = S("S:atlas_c1", "S:axis_c2", *[f"S:vertebra_{i}" for i in ("c3", "c4", "c5", "c6", "c7", "t1", "t2")]); disc = names("J", "intervertebral_disc_c", "intervertebral_disc_t1_"); F["trachea"] = np.minimum(np.minimum(tr + .02, -ti), 146.6 - G.Y); F["oesophagus"] = np.minimum(np.minimum(oe, -oi), -tr); F["pharynx"] = np.minimum(np.minimum(wall, -lum), np.minimum(G.Y - 147.2, .6 + .0 * G.Y))
    F["pharynx"] = np.minimum(F["pharynx"], np.maximum(6.9 - G.Z - np.clip(150 - G.Y, 0, 3) * .3, G.Y - 155.6))
    kind = dict(tongue="muscle", softPalate="muscle", epiglottis="cartilage", larynx="cartilage", vocalFolds="ligament", mandible="bone", cervicalSpine="bone", trachea="airway", oesophagus="bowel", pharynx="bowel"); ax = dict(trachea=(v(0, 146, 7), v(0, 134, 4)), oesophagus=(v(0, 147, 6), v(0, 134, 3)), pharynx=(v(0, 158, 7), v(0, 147, 6)), tongue=(v(0, 150, 8), v(0, 153, 13)), softPalate=(v(0, 155.5, 11), v(0, 154, 6.7)))
    for i, f in F.items(): s.add(i, body(G, cutx(f), it=4), kind=kind[i], axis=ax.get(i), target=.1, maxf=14000 if i == "cervicalSpine" else 8000)
    s.add("cervicalDiscs", body(G, cutx(S(*disc), .02)), kind="annulus", target=.12, maxf=4000); up = names("S", "maxilla", "palatine_bone", no=("_r",)); s.add("hardPalate", body(G, cutx(S("S:maxilla_l", "S:palatine_bone_l", *[n for n in names("S", "incisor", "canine", "molar") if n.endswith("_l")]))), kind="bone", target=.12, maxf=8000)
    sk = skin(lambda V, Fc: cut((V, Fc), (Su, (0, 128, 0)), (v(-1, 0, 0), (13, 0, 0)), (v(1, 0, 0), (-13, 0, 0))))
    G2 = Grid((-13, 128, -9), (13, 172, 18), .25); m = G2.dist(sk) < .3; m = ndi.binary_closing(np.pad(m, 6), iterations=4)[6:-6, 6:-6, 6:-6]; m = m & (G2.dist(sk) < .3); full = np.logical_or.accumulate(m, 2) & np.logical_or.accumulate(m[:, :, ::-1], 2)[:, :, ::-1]; ins = ndi.binary_opening(full & ~m, iterations=1); m = full & ~ins; o = ndi.gaussian_filter(np.where(m, G2.edt(~m), -G2.edt(m)), 1) - .15; flesh = ndi.map_coordinates(o, ((G.pts() - G2.lo) / G2.h).T, order=1).reshape(G.n); solid = np.max([F[k] for k in F], 0)
    flesh = np.minimum(np.minimum(flesh, -lum), -ti); flesh = np.minimum(flesh, half - .06); flesh = np.minimum(flesh, 3.5 - G.X); i2 = ndi.map_coordinates(ndi.gaussian_filter(np.where(ins, G2.edt(~ins), -G2.edt(ins)), 1) + .12, ((G.pts() - G2.lo) / G2.h).T, order=1).reshape(G.n); i2 = np.min(np.broadcast_arrays(i2, -lum, -ti, half - .1, 2.6 - G.X, .03 - solid), 0); mouth = g(np.broadcast_to(inpoly([(7, 153.9), (8.4, 154.8), (10.8, 155.3), (13.4, 154.6), (13.6, 153.6), (12.4, 152.2), (9, 152)], G.Y, G.Z), G.n) & (G.X < 2)); i2 = np.minimum(i2, -mouth); s.add("deepTissue", body(G, i2, it=3, keep=.05), kind="dermis", target=.2, maxf=14000); s.add("softTissue", body(G, flesh, it=4, keep=.2), kind="skin", target=.2, maxf=14000)
    fz = lambda y: float(G.Z.ravel()[np.nonzero(flesh[int((.6 - G.lo[0]) / G.h), int((y - G.lo[1]) / G.h)] > 0)[0].max()]); tc = lambda y: (lambda q: q[np.abs(q[:, 1] - y) < .6].mean(0) * v(0, 1, 1))(A.get("V:trachea")[0]); zs = fz(144.4); c3, c0 = tc(141.8), tc(139.2)
    pts = [v(0, 144.5, zs + .9), v(0, 144.45, zs + .2), v(0, 144.1, tc(144)[2] + .75), tc(143.1) + v(0, 0, .1), c3, c0]; tb = band(pts, .95, .95, flare=0, n=70, m=24); fl = band([v(-2.2, 144.6, zs + .15), v(0, 144.5, zs + .3), v(2.2, 144.6, zs + .15)], 1.5, .16, flat=An, flare=0); cf = blob(tc(140.4), (.92, .85, .85)); s.add("tracheostomyTube", join(tb, fl, cf), kind="plastic", axis=(pts[0], pts[-1]), target=.08, maxf=9000, ghost=0.)
    s.write(OUT, (-1, .02, 0), v(0, 148.6, 5.2), 35, dict(retropalatal=v(.1, 154.6, 6.5), tongueBase=v(.1, 151.6, 6.9), glottis=v(.1, 147.45, 7.1), laryngealInlet=v(.1, 149, 6.9), tracheostomySite=v(0, 144.3, tc(144.3)[2] + 1.0), upperOesophagus=(lambda q: q[np.abs(q[:, 1] - 145) < .7].mean(0) * v(0, 1, 1))(A.get("V:oesophagus")[0])))

# ---------------------------------------------------------------- abdomen
LIMB = ("arm", "hand", "elbow", "wrist", "digit", "foot", "leg_", "ankle", "knee", "palm", "auric", "helix")
def skin_solid(G, keep, no=LIMB, r=.35):
    """Seam-free solid inside the skin patches: rows are filled front to back, then smoothed."""
    m = G.dist(skin(keep, no=no)) < r; m = np.logical_or.accumulate(m, 2) & np.logical_or.accumulate(m[:, :, ::-1], 2)[:, :, ::-1]; m = ndi.binary_opening(ndi.binary_closing(np.pad(m, 8, mode="edge"), iterations=3)[8:-8, 8:-8, 8:-8], iterations=2); return ndi.gaussian_filter(np.where(m, G.edt(~m), -G.edt(m)), 1.6) - r * .6
def trunk_skin(a, b, h=.4):
    G = Grid((a[0], a[1], -14), (b[0], b[1], 22), h); f = skin_solid(G, lambda V, F: cut((V, F), (Su, (0, a[1] - 2, 0)), (In, (0, b[1] + 2, 0)))); return body(G, f, it=8)
@scene
def abdomen_anterior(s):
    s.add("liver", ["V:liver"], kind="liver", target=.35, maxf=11000); s.add("stomach", "V:stomach", kind="bowel", target=.3, maxf=8000); s.add("spleen", "L:spleen", kind="liver", target=.3, maxf=4000); s.add("pancreas", "V:pancreas", kind="liver", target=.2, maxf=5000)
    s.add("smallBowel", ["V:duodenum", "V:jejunum"], kind="bowel", target=.3, maxf=14000); s.add("largeBowel", ["V:ascending_colon", "V:transverse_colon", "V:descending_colon", "V:sigmoid_colon", "V:vermiform_appendix"], kind="bowel", target=.3, maxf=12000)
    for i, t in (("rightKidney", "_r"), ("leftKidney", "_l")): s.add(i, "V:fibrous_capsule_of_kidney" + t, kind="liver", target=.25, maxf=4000)
    s.add("bladder", "V:urinary_bladder", kind="bowel", target=.3, maxf=3000); s.add("abdominalAorta", ["C:abdominal_aorta", "C:left_renal_artery", "C:right_renal_artery"], kind="artery", axis=(v(0, 121, 4), v(1, 103, 9)), target=.2, maxf=5000); s.add("inferiorVenaCava", ["C:inferior_vena_cava_abdominal_part", "C:left_renal_vein", "C:right_renal_vein", *both("C:common_iliac_vein", "C:external_iliac_vein")], kind="vein", axis=(v(-1, 90, 7), v(-1, 117, 7)), target=.2, maxf=5000)
    s.add("iliacArteries", both("C:common_iliac_artery", "C:external_iliac_artery", "C:internal_iliac_artery"), kind="artery", axis=(v(.6, 103.3, 9), v(-5.5, 89, 6)), target=.2, maxf=5000); s.add("diaphragm", "M:diaphragm", kind="muscle", target=.4, maxf=7000, ghost=.22)
    s.add("abdominalWall", both("M:rectus_abdominis_muscle", "M:external_abdominal_oblique_muscle") + ["M:linea_alba"], target=.4, maxf=16000, ghost=0.); s.add("skin", trunk_skin((-17, 82), (17, 131)), kind="skin", target=.5, maxf=10000, ghost=0.)
    s.add("lungBases", cut(geom(*["V:" + n for n in LOBES.values()]), (In, (0, 128.5, 0))), kind="lung", target=.5, maxf=8000, ghost=.4); s.add("ribs", ribs(5, 12), target=.35, maxf=12000, ghost=0.)
    G = Grid((-15, 78, -6), (15, 128, 18), .4); m = np.max([G.solid((s.V(i), s.st[i]["F"])) for i in ("liver", "stomach", "spleen", "smallBowel", "largeBowel")], 0) > .5; m = ndi.binary_closing(np.pad(m, 8), iterations=7)[8:-8, 8:-8, 8:-8]
    s.add("peritonealSpace", body(G, ndi.gaussian_filter(np.where(m, G.edt(~m), -G.edt(m)), 1.2) + .5), kind="fluid", target=.5, maxf=7000, ghost=0.)
    D = s.V("diaphragm"); d = D[D[:, 0] < -4]; w = s.V("skin"); front = lambda x, y: (lambda q: q[np.argmax(q[:, 2])])(w[np.hypot(w[:, 0] - x, w[:, 1] - y) < 1.5]); lo = s.V("lungBases"); base = lambda t: (lambda q: q.mean(0))(lo[(lo[:, 0] * t > 5) & (lo[:, 1] < 124)])
    s.write(OUT, (0, .03, 1), v(0, 105.2, 6), 84, dict(infrarenalAorta=v(.8, 106, 8.6), midlineUpper=front(0, 119) * v(0, 1, 1), midlineLower=front(0, 90) * v(0, 1, 1), liverCentre=s.c("liver"), rightKidneyCentre=s.c("rightKidney"), leftKidneyCentre=s.c("leftKidney"), pancreasMid=s.at("pancreas", .5), bowelCentre=s.c("smallBowel"), diaphragmRight=d[np.argmax(d[:, 1])], lungBaseLeft=base(1), lungBaseRight=base(-1)), budget=80000)

# ---------------------------------------------------------------- lymph
def nodes(centres, r=.5, seed=2):
    """Bean-shaped lymph nodes."""
    rg = np.random.default_rng(seed); out = []
    for c in centres: a = unit(rg.normal(size=3) + v(0, 2, 0)); b = unit(np.cross(a, rg.normal(size=3))); k = r * rg.uniform(.75, 1.25); V, F = blob(v(0, 0, 0), (1, 1, 1), sub=3); V = V * (1 - .28 * np.exp(-((V - v(1, 0, 0)) ** 2).sum(1) / .35))[:, None] * v(.62, 1, .6) * k; out.append((V @ np.array([np.cross(a, b), a, b]) + c, F))
    return join(*out)
def tubes(paths, r=.09): return join(*[band(p, 2 * r, 2 * r, flare=0, n=max(24, len(p) * 14), m=8) for p in paths])
def cc(*n):
    """Centres of the separate small bodies (nodes) in atlas structures."""
    out = []
    for i in n:
        V, F, _ = A.get(i); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]]]); k, l = sparse.csgraph.connected_components(sparse.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(V),) * 2)); out += [V[l == j].mean(0) for j in range(k)]
    return out
@scene
def axilla_lymph(s):
    top = lambda q: q[:, 1] > 110; s.add("ribs", ribs(0, 9, sides=("_r",)) + ["S:manubrium_of_sternum", "S:body_of_sternum"], target=.3, maxf=15000, axis=(v(0, 140, 0), v(-12, 112, 5))); s.add("clavicle", "S:clavicle", target=.2, maxf=4000); s.add("humerus", "S:humerus", target=.25, maxf=5000); s.add("scapula", "S:scapula", target=.25, maxf=7000)
    pm = [f"M:{x}_of_pectoralis_major_muscle_r" for x in ("clavicular_head", "sternocostal_head", "abdominal_part")]; s.add("pectoralisMajor", pm, kind="muscle", axis=(v(-1, 131, 13), v(-16.5, 135, 5)), target=.3, maxf=8000, ghost=.32); s.add("pectoralisMinor", "M:pectoralis_minor_muscle", kind="muscle", target=.25, maxf=5000)
    s.add("serratusAnterior", "M:serratus_anterior_muscle", kind="muscle", target=.3, maxf=8000, axis=(v(-13, 126, 8), v(-9, 130, -5))); s.add("latissimusDorsi", cut(geom("M:latissimus_dorsi_muscle_r"), (Su, (0, 108, 0)), (v(-1, 0, 0), (-6, 0, 0))), kind="muscle", axis=(v(-8, 110, -5), v(-16, 134, 3)), target=.35, maxf=6000, ghost=.7)
    s.add("axillaryArtery", ["C:axillary_artery", "C:brachial_artery", "C:right_subclavian_artery"], kind="artery", axis=(v(-3, 141, 5), v(-22, 110, 4)), keep=top, target=.15, maxf=5000, thick=.06); s.add("axillaryVein", ["C:axillary_vein", "C:basilic_vein", "C:right_subclavian_vein"], kind="vein", axis=(v(-3, 141, 6), v(-22, 110, 4)), keep=top, target=.15, maxf=6000, thick=.05)
    s.add("longThoracicNerve", "N:long_thoracic_nerve", kind="nerve", axis=(v(-3, 147, 1), v(-14, 120, 3)), target=.1, maxf=4000, thick=.07); ic = [v(-11.6, 134.2, 4.6), v(-13.2, 132.6, 5.0), v(-15, 130.4, 4.6), v(-16.9, 126.5, 4.3), v(-18.6, 121.5, 4.2)]; tube(s, "intercostobrachialNerve", ic, .13, kind="nerve", target=.1)
    # breast: soft dome on pectoralis major with an axillary tail (procedural; no breast tissue in the atlas)
    G = Grid((-20, 117, 3), (-1, 140, 22), .3); C = v(-9.3, 126.4, 12.3); d = np.stack(np.broadcast_arrays(G.X, G.Y, G.Z), -1) - C; e = lambda q, R: 1 - np.linalg.norm(q / np.array(R), axis=-1); up = np.maximum(d[..., 1:2], 0) * v(0, .12, 0); f = e(d + up * 0 + v(0, 0, 1) * np.maximum(d[..., 1:2], 0) * .32, (6.4, 7.0, 6.6)) * 5
    tl = v(-14.2, 131.6, 9.8); f2 = e(d - (tl - C), (2.6, 3.4, 2.6)) * 2.4; f = np.logaddexp(f * 2.2, f2 * 2.2) / 2.2; pv = np.concatenate([geom(*pm)[0], s.V("ribs"), s.V("serratusAnterior")]); pv = pv[(pv[:, 0] < 1) & (pv[:, 1] > 115)]; T = cKDTree(pv[:, :2]); dd, ii = T.query(np.stack([a.ravel() for a in np.broadcast_arrays(G.X[:, :, 0], G.Y[:, :, 0])], 1), k=25); sf = np.sort(pv[ii, 2], 1)[:, -4:].mean(1).reshape(G.n[:2]); sf = ndi.gaussian_filter(sf, 3); f = np.minimum(f, G.Z - sf[:, :, None] - .15)
    s.add("breast", body(G, ndi.gaussian_filter(f, 1.2), it=10), kind="gland", target=.3, maxf=9000, ghost=.62); bv = s.V("breast"); nip = bv[np.argmax(bv[:, 2])]
    N = cc("L:central_axillary_nodes", "L:anterior_axillary_nodes", "L:lateral_axillary_nodes", "L:interpectoral_nodes", "L:brachial_nodes", "L:infraclavicular_nodes") + [v(-13.4, 131.8, 6.3), v(-14.2, 133.2, 5.6), v(-13.9, 130.0, 6.0), v(-12.8, 134.9, 6.2), v(-14.7, 134.6, 5.4), v(-11.9, 137.2, 6.2)]
    K = []
    for c in N:
        if all(np.linalg.norm(c - q) > 1.05 for q in K): K.append(c)
    s.add("axillaryNodes", nodes(K, .56), kind="gland", target=.12, maxf=12000); cl = v(-13.6, 131.6, 6.4); ap = v(-9.4, 140, 5.9); near = lambda p: K[int(np.argmin([np.linalg.norm(q - p) for q in K]))]
    pth = [[nip + v(*o), nip + v(*o) + (cl - nip) * .45 + v(-.6, 0, .9 + j * .15), near(cl + v(0, j * 1.1 - 1, 0))] for j, o in enumerate([(-1.5, .5, -1.6), (-1, 2, -1.8), (-2, -1, -1.9), (.5, 1.5, -1.6)])] + [[nip + v(1.5, 0, -1.8), nip + v(4, 2, -2.6), v(-2.2, 131, 14.2)]]
    pth += [[near(cl), (near(cl) + ap) / 2 + v(-.6, .2, .5), near(ap)], [near(v(-13, 134, 6)), v(-11.6, 137, 6.4), near(ap)], [near(ap), v(-6.5, 141.3, 6.2), v(-3.2, 141.2, 6.4)]] + [[v(-23.2 + k * .5, 111, 4 + k * .5), v(-20.8 + k * .4, 118, 4.6 + k * .4), v(-17.8 + k * .3, 125.5, 4.9 + k * .3), near(v(-15, 131 + k, 4))] for k in range(4)]
    s.add("lymphVessels", tubes(pth, .1), kind="gland", axis=(v(-22, 111, 4), v(-9, 140, 6)), target=.12, maxf=9000)
    G2 = Grid((-32, 106, -9), (-9, 146, 14), .35); f = skin_solid(G2, lambda V, F: cut((V, F), (Su, (0, 104, 0))), no=tuple(x for x in LIMB if x not in ("arm", "elbow"))); f = np.minimum(f, np.minimum((-15.2 - G2.X) + (G2.Y - 128) * .12, 143 - G2.Y)); s.add("armSoftTissue", body(G2, f, it=8, keep=.3), kind="skin", axis=(v(-17, 138, 3), v(-24, 108, 4)), target=.4, maxf=8000, ghost=.3)
    pick = lambda x, y, i: (lambda q: q[np.argmax(q[:, 2] - 3 * np.hypot(q[:, 0] - x, q[:, 1] - y))])(s.V(i)); H = s.V("humerus")
    s.write(OUT, (-.22, .04, 1), v(-12.4, 128.6, 6), 54, dict(tumourSite=nip + v(-3.2, 3.0, -2.6), nodeCluster=near(cl), axilla=v(-14.6, 131.2, 5.6), mastectomyScar=pick(-9.5, 126.5, "pectoralisMajor"), cordingSite=v(-17.2, 126.4, 5.6), upperArm=v(-20.4, 122, 5.5), shoulderJoint=H[H[:, 1] > H[:, 1].max() - 3.5].mean(0), portSite=v(-8.2, 136.6, 11)), budget=80000)

# ---------------------------------------------------------------- leg
@scene
def leg_vessels(s):
    s.add("femur", "S:femur", target=.4, maxf=8000, ghost=.5); s.add("tibia", "S:tibia", target=.35, maxf=6000, ghost=.5); s.add("fibula", "S:fibula", target=.3, maxf=4000)
    s.add("footBones", [n for n in names("S", "talus", "calcaneus", "navicular", "cuneiform", "cuboid", "metatarsal", "of_foot") if n.endswith("_r")], target=.25, maxf=14000)
    ve = lambda i, n, k, a, b, t=.1, m=5000, **q: s.add(i, n if isinstance(n, tuple) else ["C:" + x for x in n], kind=k, axis=(a, b), target=.25, maxf=m, thick=t, **q)
    ve("femoralArtery", ["femoral_artery", "deep_femoral_artery"], "artery", v(-4.8, 90, 9), v(-6, 56, 4), .22); ve("poplitealArtery", ["popliteal_artery"], "artery", v(-6, 57, 4), v(-9, 37, 0), .2); ve("tibialArteries", ["anterior_tibial_artery", "posterior_tibial_artery", "fibular_artery", "dorsalis_pedis_artery", "medial_plantar_artery", "lateral_plantar_artery"], "artery", v(-9, 38, 0), v(-7, 3, 2), .18, 9000)
    ve("femoralVein", ["femoral_vein", "deep_femoral_vein"], "vein", v(-6, 56, 4), v(-4.5, 88, 9), .22); ve("poplitealVein", ["popliteal_vein"], "vein", v(-9, 40, 0), v(-7, 57, 4), .2); ve("greatSaphenousVein", ["great_saphenous_vein", "dorsal_venous_arch_of_foot"], "vein", v(-4, 6, 3), v(-5, 85, 10), .2, 9000)
    cv = geom("C:anterior_tibial_veins", "C:posterior_tibial_veins", "C:fibular_veins"); sol = A.get("M:soleus_muscle")[0]; mid = lambda y: sol[np.abs(sol[:, 1] - y) < 1.5].mean(0); sin = [band([mid(y - 5) + v(x, 0, .3), mid(y) + v(x * 1.2, 0, .1), mid(y + 5) + v(x * .5, 0, .5), v(-8.6, 38.5, -.4)], .75, .6, flare=0) for x, y in ((-1.4, 27), (.2, 29), (1.6, 26))]; V, F = join(cv, *sin); s.add("calfVeins", (V, F), kind="vein", axis=(v(-7, 5, 0), v(-8.6, 39, 0)), target=.25, maxf=12000, thick=.12)
    s.add("calfMuscles", ["M:lateral_head_of_gastrocnemius", "M:medial_head_of_gastrocnemius", "M:soleus_muscle"], kind=None, axis=(v(-9, 46, -1), v(-8, 6, -2)), target=.4, maxf=10000, ghost=.3)
    N = cc("L:superomedial_superficial_inguinal_nodes", "L:superolateral_superficial_inguinal_nodes", "L:inferior_superficial_inguinal_nodes", "L:proximal_deep_inguinal_node", "L:intermediate_deep_inguinal_node"); K = []
    for c in N:
        if all(np.linalg.norm(c - q) > 1.3 for q in K): K.append(c)
    s.add("inguinalNodes", nodes(K, .75), kind="gland", target=.15, maxf=8000); g = A.get("C:great_saphenous_vein")[0]; gp = lambda y: g[np.argsort(np.abs(g[:, 1] - y))[:8]].mean(0); ys = [7, 16, 26, 36, 46, 56, 66, 75]; low = sorted(K, key=lambda c: c[1])
    pth = [[gp(y) + v(dx * (1 + .25 * np.sin(y * .5 + dx)), 0, .35 + .1 * np.cos(y + dx)) for y in ys] + [low[i % len(low)]] for i, dx in enumerate((-1.5, -.7, .7, 1.4))]; s.add("lymphatics", tubes(pth, .13), kind="gland", axis=(gp(7), low[-1]), target=.25, maxf=9000)
    keep = lambda V, F: cut((V, F), (In, (0, 97, 0)), (v(-1, 0, 0), (-.4, 0, 0))); G = Grid((-19, -1.5, -13), (-.4, 95, 22), .45); f = skin_solid(G, keep, no=("hand", "elbow", "wrist", "forearm", "palm", "auric", "helix", "urogen"), r=.45); f = np.minimum(f, 92 - G.Y); s.add("skin", body(G, f, it=8, keep=.3), kind="skin", axis=(v(-8, 92, 3), v(-8, 0, 3)), target=.6, maxf=10000, ghost=.2)
    near = lambda i, y: (lambda q: q[np.argsort(np.abs(q[:, 1] - y))[:12]].mean(0))(s.A.get(i)[0]); ft = s.V("footBones"); T = s.V("tibia"); mm = T[T[:, 1] < 12]; mm = mm[np.argmax(mm[:, 0])]
    s.write(OUT, (.22, .04, 1), v(-7.6, 45.5, 3), 172, dict(superficialFemoral=near("C:femoral_artery", 62), popliteal=near("C:popliteal_artery", 47), calfVeinSinus=mid(28) + v(0, 0, .2), femoralVeinMid=near("C:femoral_vein", 72), saphenofemoral=near("C:great_saphenous_vein", 85), medialMalleolus=mm + v(.4, 4, 0), toes=s.ext("footBones", An, n=40), heel=s.ext("footBones", Po, n=20), groin=near("C:femoral_artery", 86), midCalf=mid(30)), budget=80000)

for n, f in B.items():
    if ONLY and n not in ONLY: continue
    try: s = Scene(A, n, CAT[n]); f(s); miss = [i for i in CAT[n]["structures"] if i not in s.st]; print("   MISSING structures", miss) if miss else None
    except Exception as e: print("FAIL", n, type(e).__name__, e, "@", [x.lineno for x in traceback.extract_tb(e.__traceback__)][:4], flush=True)
