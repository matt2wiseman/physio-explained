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
    f = lambda i, p: s.on(i, v(*p)); lv = s.V("leftVentricle"); st = s.V("sternum"); front = lambda i, x, y: (lambda q: q[np.argmax(q[:, 2] - 4 * np.hypot(q[:, 0] - x, q[:, 1] - y))])(s.V(i))
    s.write(OUT, (.12, .04, 1), v(2.2, 131.4, 8), 31, dict(proximalLAD=front("leftAnteriorDescending", 4.3, 130.6), midRCA=front("rightCoronaryArtery", -.6, 128.6), proximalCircumflex=f("circumflexArtery", (4.2, 131.9, 7.8)), anteriorWall=front("leftVentricle", 5.9, 128.3), apex=s.ext("leftVentricle", unit(v(.55, -.6, .55))), inferiorWall=s.ext("leftVentricle", In), sinoatrialNode=front("rightAtrium", -2.2, 133.6), leftAtrialAppendage=s.ext("leftAtrium", unit(v(.5, .1, 1))),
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
    shell = lambda g, t=.12: body(G, np.minimum(t - G.dist(g), fz), it=4)
    s.add("aorta", shell(cut(geom("C:ascending_aorta", "C:aortic_arch", "C:brachiocephalic_trunk", "C:left_common_carotid_artery", "C:left_subclavian_artery", "C:thoracic_aorta"), (Su, (0, 121.2, 0)))), kind="artery", axis=(v(1.2, 131, 8), v(1.8, 122, 2.5)), target=.1, maxf=11000)
    s.add("pulmonaryTrunk", shell(cut(geom("C:pulmonary_trunk", "C:bifurcation_of_pulmonary_trunk", "C:left_pulmonary_artery", "C:right_pulmonary_artery"), (v(-1, .35, 0), v(4.4, 134, 0)), (v(1, 0, 0), v(-3.6, 0, 0)))), kind="vein", axis=(v(2.8, 132.4, 10), v(3, 135, 5)), target=.1)
    s.add("venaCava", shell(join(cut(geom("C:superior_vena_cava", "C:left_brachiocephalic_vein", "C:right_brachiocephalic_vein"), (Su, (0, 134.3, 0)), (In, (0, 140.8, 0))), cut(geom("C:inferior_vena_cava_thoracic_part"), (In, (0, 124.7, 0))))), kind="vein", axis=(v(-1.6, 138, 7), v(-1.4, 121, 7)), target=.1); s.add("pulmonaryVeins", ["C:left_superior_pulmonary_vein", "C:left_inferior_pulmonary_vein", "C:right_superior_pulmonary_vein", "C:right_inferior_pulmonary_vein"], kind="artery", target=.1)
    leaf = lambda i, names, o=.35, **k: s.add(i, cut(geom(*names), (lambda V: f(V, o), None)), kind="valve", target=.06, maxf=6000, **k)
    leaf("aorticValve", ["C:left_coronary_leaflet", "C:right_coronary_leaflet", "C:non_coronary_leaflet"], .5); leaf("pulmonaryValve", ["C:left_semilunar_leaflet_of_pulmonary_valve", "C:anterior_semilunar_leaflet_of_pulmonary_valve", "C:right_semilunar_leaflet_of_pulmonary_valve"], .5); leaf("mitralValve", ["C:posterior_leaflet_of_left_atrioventricular_valve"], 3.); leaf("tricuspidValve", ["C:inferior_leaflet_of_right_atrioventricular_valve", "C:septal_leaflet_of_right_atrioventricular_valve"], 3.)
    for k, n in (("LV", "leftVentricleCavity"), ("RV", "rightVentricleCavity")): s.add(n, body(G, np.minimum((ndi.gaussian_filter(cav[k].astype(float), 1.5) - .5) * .4, fz - .1)), kind="fluid", target=.2, maxf=6000, ghost=0.)
    zf = lambda x, y, o=0.: v(x, y, float(rb([[x, y]])[0]) + o); lead = [v(-1.8, 138, 7), v(-1.7, 135, 7.1), v(-1.5, 131.5, 7.4), v(-.7, 128.9, 8.2), v(.9, 127.4, 9.6), v(2.4, 126.2, 10.6), v(4.1, 125.2, 11.0)]
    s.add("pacingLead", band(lead, .16, .16, flare=0, n=90), kind="metal", axis=(lead[0], lead[-1]), target=.06, ghost=0.); c = lambda i: s.V(i).mean(0); cc = lambda k: G.lo + np.argwhere(cav[k]).mean(0) * G.h
    s.write(OUT, (.05, .03, 1), v(2.2, 131.2, 7), 32.5, dict(leftVentricleCentre=cc("LV"), rightVentricleCentre=cc("RV"), septumMid=s.on("septum", c("septum") + An), atrialSeptum=zf(.1, 130.3, -.4), ventricularSeptum=zf(1.9, 130.2, -.2), sinoatrialNode=zf(-2.6, 133.8), atrioventricularNode=zf(.1, 128.3, -.4), aorticValveCentre=c("aorticValve"), mitralValveCentre=c("mitralValve"), leftAtrialAppendage=s.on("leftAtrium", v(5.1, 132, 6)), outflowTract=v(2.1, 129.9, 7.6)))

# ---------------------------------------------------------------- lungs
def names(sy, *words, no=()): return [sy + ":" + k.split(".")[1] for k in sorted(A.S) if k.startswith(SYS[sy] + ".") and any(w in k for w in words) and not any(w in k for w in no)]
def both(*n): return [x + t for x in n for t in ("_r", "_l")]
ORD = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"]
def ribs(a=0, b=12, sides=("_r", "_l"), cc=True): return [f"S:{o}_rib{t}" for o in ORD[a:b] for t in sides] + [f"S:costal_cartilage_of_{o}_rib{t}" for i, o in enumerate(ORD[:10]) if a <= i < b and cc for t in sides]
LOBES = dict(rightUpperLobe="superior_lobe_of_right_lung", rightMiddleLobe="middle_lobe_of_right_lung", rightLowerLobe="inferior_lobe_of_right_lung", leftUpperLobe="superior_lobe_of_left_lung", leftLowerLobe="inferior_lobe_of_left_lung")
@scene
def lungs_anterior(s):
    for i, n in LOBES.items(): s.add(i, "V:" + n, kind="lung", target=.4, maxf=8500, ghost=.5)
    s.add("trachea", "V:trachea", kind="airway", axis=(v(0, 146, 7), v(0, 136, 4)), target=.15, maxf=7000); s.add("mainBronchi", ["V:right_main_bronchus", "V:left_main_bronchus", "V:intermediate_bronchus_r"], kind="airway", axis=(v(0, 137, 4), v(4.6, 132, 3)), target=.12)
    s.add("bronchialTree", names("V", "bronchus", no=("main", "intermediate")), kind="airway", axis=(v(0, 135, 4), v(-6, 119, 0)), target=.14, maxf=17000)
    arts = ["C:pulmonary_trunk", "C:bifurcation_of_pulmonary_trunk", "C:left_pulmonary_artery", "C:right_pulmonary_artery"] + names("C", "artery_of_left_lung", "artery_of_right_lung"); s.add("pulmonaryArteries", arts, kind="vein", axis=(v(2.8, 132, 10), v(-7, 120, 0)), target=.14, maxf=15000)
    s.add("pulmonaryVeins", names("C", "vein_of_left_lung", "vein_of_right_lung", "pulmonary_vein"), kind="artery", axis=(v(1, 131, 4), v(-7, 120, 0)), target=.14, maxf=12000, ghost=0.)
    H = heart(); s.add("heart", body(H["G"], heart_hull(H)[1]), kind="myocardium", target=.2, maxf=9000, ghost=.55)
    for sd, i, t in (("right", "rightPleuralSpace", -1), ("left", "leftPleuralSpace", 1)):
        G = Grid((-15 if t < 0 else -.5, 114.5, -5), (.5 if t < 0 else 15, 145.5, 17.5), .3); full = np.max([G.solid(geom("V:" + n)) for k, n in LOBES.items() if k.startswith(sd)], 0) > .5; full = ndi.binary_closing(np.pad(full, 6), iterations=5)[6:-6, 6:-6, 6:-6]
        s.add(i, body(G, ndi.gaussian_filter(np.clip(.4 - G.edt(full), -1, 1), 1.2)), kind="fluid", target=.4, maxf=7000, ghost=0.)
    s.add("diaphragm", "M:diaphragm", kind="muscle", axis=(v(0, 125, 5), v(-12, 112, 2)), target=.4, maxf=10000); s.add("ribs", ribs(), target=.3, maxf=26000, ghost=0.)
    s.add("intercostals", both("M:external_intercostal_muscles", "M:internal_intercostal_muscles"), kind="muscle", axis=(v(0, 143, 0), v(0, 112, 0)), target=.4, maxf=14000, ghost=0.)
    ap = lambda i: s.ext(i, Su); br = lambda n: A.get("V:" + n)[0].mean(0); D = s.V("diaphragm"); dome = D[D[:, 0] < -4]; dome = dome[np.argmax(dome[:, 1])]; cp = lambda i, t: s.ext(i, unit(v(t, -1.1, .1)), (v(t * 12, 118, 4), 6)); up = s.V("rightUpperLobe"); rb = A.get("S:sixth_rib")[0]
    s.write(OUT, (0, 0, 1), v(0, 130.6, 5), 56, dict(carina=v(0, 136.4, 3.9), rightLowerBronchus=br("right_inferior_lobar_bronchus"), leftLowerBronchus=br("left_inferior_lobar_bronchus"), rightBase=v(-7.5, 120.5, 4), leftBase=v(7.5, 120, 4), rightApex=ap("rightUpperLobe"), leftApex=ap("leftUpperLobe"), rightHilum=v(-3.2, 132.5, 4), leftHilum=v(4.2, 132.6, 4),
        rightPulmonaryArtery=A.get("C:right_pulmonary_artery")[0].mean(0), leftPulmonaryArtery=v(4.6, 134.8, 5), saddle=v(2.4, 134.8, 7), rightCostophrenicAngle=cp("rightLowerLobe", -1), leftCostophrenicAngle=cp("leftLowerLobe", 1), rightDome=dome, peripheralNodule=v(-9.3, 136, 7), ribFractureSite=rb[np.argmin(rb[:, 0])]), budget=70000)

for n, f in B.items():
    if ONLY and n not in ONLY: continue
    try: s = Scene(A, n, CAT[n]); f(s); miss = [i for i in CAT[n]["structures"] if i not in s.st]; print("   MISSING structures", miss) if miss else None
    except Exception as e: print("FAIL", n, type(e).__name__, e, "@", [x.lineno for x in traceback.extract_tb(e.__traceback__)][:4], flush=True)
