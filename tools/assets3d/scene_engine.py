"""Geometry engine for build_scenes.py: selection from the decoded Z-Anatomy atlas, splitting, fibre parameters, AO, packing.
Patient axes (right side): x = patient's left (+ = medial for the right limb), y = up, z = anterior. Centimetres."""
import json, struct, sys, os
import numpy as np, trimesh, fast_simplification
from scipy import sparse
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree
Lt, Md, An, Po, Su, In = map(np.array, ([-1., 0, 0], [1., 0, 0], [0, 0, 1.], [0, 0, -1.], [0, 1., 0], [0, -1., 0]))
KIND = {"bone": 0, "cartilage": 1, "ligament": 2, "tendon": 3, "muscle": 4, "nerve": 5, "artery": 6, "vein": 7, "annulus": 8, "nucleus": 9, "fat": 10, "membrane": 11, "bursa": 12, "fluid": 13, "brain": 14, "skin": 15, "physis": 16, "crystal": 17,
        "myocardium": 18, "lung": 19, "airway": 20, "valve": 21, "liver": 22, "bowel": 23, "metal": 24, "plastic": 25, "gland": 26, "epidermis": 27, "dermis": 28, "white-matter": 29, "grey-matter": 30, "cancellous": 31, "disc-section": 32}
SYS = {"S": "skeletal", "J": "joints", "M": "muscular", "N": "nervous", "C": "cardiovascular", "R": "regions", "I": "insertions", "V": "visceral", "L": "lymphoid"}
unit = lambda a: np.asarray(a, float) / (np.linalg.norm(a) + 1e-12)

class Atlas:
    def __init__(s, pre):
        s.P = np.fromfile(pre + ".pos.f32", "<f4").reshape(-1, 3).astype(float) * 100; s.ID = np.fromfile(pre + ".id.u16", "<u2").reshape(-1, 2); s.F = np.fromfile(pre + ".idx.u32", "<u4").reshape(-1, 3).astype(np.int64)
        J = json.load(open(pre + ".json")); s.S = dict(J["structures"]); s.mat = J["materials"]
        s.fm = s.ID[s.F[:, 0], 0]; o = np.argsort(s.fm, kind="stable"); s.fo = o; s.fs = s.fm[o]
        s.mk = np.array([{"bone": 0, "tooth": 0, "cartilage": 1, "ligament": 2, "tendon": 3, "muscle": 4, "fascia": 11, "nerve": 5, "artery": 6, "vein": 7}.get(m["kind"], 99) for m in s.mat]); s.mkey = np.array([m["key"] for m in s.mat])
    def find(s, name):
        sy, n = name.split(":"); base = f"{SYS[sy]}.{n}"
        for c in (base + "_r", base):
            if c in s.S: return s.S[c]
        raise KeyError(name)
    def get(s, name):
        """'M:muscle@tendon' → V, F, kind-per-vertex"""
        n, _, flt = name.partition("@"); fs = np.concatenate([s.fo[np.searchsorted(s.fs, i, "left"):np.searchsorted(s.fs, i, "right")] for i in s.find(n)])
        F = s.F[fs]; ids, inv = np.unique(F, return_inverse=True); F = inv.reshape(-1, 3); V = s.P[ids]; k = s.mk[s.ID[ids, 1]]
        if flt:
            w = {"tendon": [3], "muscle": [4], "cartilage": [1], "bone": [0]}[flt]; m = np.isin(k[F], w).sum(1) >= 2
            if not m.any(): raise ValueError(f"{name}: no faces with material {flt}; has {set(k)}")
            F = F[m]
        # weld by position
        q, inv = np.unique(np.round(V, 4), axis=0, return_inverse=True); kk = np.zeros(len(q), int); kk[inv.ravel()] = k; F = inv.ravel()[F]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
        return compact(q, F, kk)

def compact(V, F, k):
    ids, inv = np.unique(F, return_inverse=True); return V[ids], inv.reshape(-1, 3), k[ids]
def merge(parts):
    V, F, K, o = [], [], [], 0
    for v, f, k in parts: V.append(v); F.append(f + o); K.append(k); o += len(v)
    return np.concatenate(V), np.concatenate(F), np.concatenate(K)

def refine(V, F, k, target, maxf):
    """Loop-subdivide coarse meshes until edges are about `target` cm, then simplify to the budget."""
    for _ in range(3):
        e = np.linalg.norm(V[F[:, 0]] - V[F[:, 1]], axis=1); 
        if np.median(e) <= target * 1.35 or len(F) * 4 > maxf * 5: break
        try: v2, f2 = trimesh.remesh.subdivide_loop(V, F, iterations=1)
        except Exception: v2, f2 = trimesh.remesh.subdivide(V, F)
        t = cKDTree(V); k = k[t.query(v2)[1]]; V, F = v2, f2
    if len(F) > maxf:
        v2, f2 = fast_simplification.simplify(V.astype(np.float32), F.astype(np.int32), 1 - maxf / len(F)); k = k[cKDTree(V).query(v2)[1]]; V, F = v2.astype(float), f2.astype(np.int64)
    return compact(V, F, k)
def normals(V, F):
    n = np.zeros_like(V); fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    for i in range(3): np.add.at(n, F[:, i], fn)
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)

def geo(V, F, a):
    """Geodesic distance from the vertices nearest to point a, normalised 0..1; islands fall back to projection."""
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); w = np.linalg.norm(V[e[:, 0]] - V[e[:, 1]], axis=1) + 1e-6
    G = sparse.coo_matrix((w, (e[:, 0], e[:, 1])), (len(V), len(V))).tocsr(); G = G.maximum(G.T)
    d0 = np.linalg.norm(V - a, axis=1); src = np.argsort(d0)[:max(1, len(V) // 200)]
    d = dijkstra(G, indices=src, min_only=True); bad = ~np.isfinite(d)
    if bad.any(): d[bad] = d0[bad] * 1.05
    return d
def spline(P, n):
    P = np.array(P, float); 
    if len(P) == 2: return P[0] + np.linspace(0, 1, n)[:, None] * (P[1] - P[0])
    t = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); from scipy.interpolate import CubicSpline
    return CubicSpline(t / t[-1], P, bc_type="natural")(np.linspace(0, 1, n))
def band(P, w, t, flat=None, n=48, m=18, flare=.25, taper=0.):
    """Swept strap (ligament/tendon/nerve). w, t full width / thickness (cm); flat = direction of its thin axis."""
    C = spline(P, n); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); V, F = [], []
    ref = np.array(flat if flat is not None and not callable(flat) else (An if abs(T[n // 2] @ An) < .9 else Lt), float)
    for i in range(n):
        if callable(flat): ref = np.array(flat(C[i]), float)
        th = unit(ref - T[i] * (ref @ T[i])); wd = np.cross(T[i], th); s = i / (n - 1); fl = 1 + flare * (np.exp(-(s / .08) ** 2) + np.exp(-((1 - s) / .08) ** 2)) - taper * np.sin(np.pi * s); cap = min(1, .35 + 6 * min(s, 1 - s))
        for j in range(m): a = 2 * np.pi * j / m; V.append(C[i] + (wd * np.cos(a) * w / 2 * fl + th * np.sin(a) * t / 2) * cap)
    for i in range(n - 1):
        for j in range(m): a, b = i * m + j, i * m + (j + 1) % m; F += [[a, b, a + m], [b, b + m, a + m]]
    V += [C[0], C[-1]]; e = len(V) - 2
    for j in range(m): F += [[e, (j + 1) % m, j], [e + 1, (n - 1) * m + j, (n - 1) * m + (j + 1) % m]]
    return np.array(V), np.array(F)
def blob(c, r, seed=1, rough=.0, sub=4, ax=None):
    s = trimesh.creation.icosphere(subdivisions=sub); v = np.array(s.vertices); rg = np.random.default_rng(seed)
    if rough:
        for _ in range(9): d = unit(rg.normal(size=3)); v *= (1 + rough * .45 * np.sin(3 * (v @ d) + rg.uniform(0, 6)))[:, None]
    v = v * np.array(r); 
    if ax is not None: v = v @ np.array(ax)
    return v + c, np.array(s.faces)

class Scene:
    def __init__(s, A, name, cat): s.A, s.name, s.cat = A, name, cat; s.st = {}; s.order = []
    # ---- structure construction
    def add(s, sid, src, kind=None, axis=None, part=None, target=.16, maxf=9000, ghost=None, keep=None, thick=None, ufn=None, nrm=None):
        """src: name | list of names | (V, F) procedural. axis: (from, to) points. part: (lo, hi) along the axis (geodesic)."""
        if isinstance(src, tuple) and not isinstance(src[0], str): V, F = src; k = np.full(len(V), KIND.get(kind, 2))
        else: V, F, k = merge([s.A.get(x) for x in ([src] if isinstance(src, str) else src)])
        if keep is not None:   # keep only faces whose centre satisfies keep(points)
            m = keep(V[F].mean(1)); V, F, k = compact(V, F[m], k)
        ty = s.cat["structures"][sid][0] if sid in s.cat["structures"] else "bone"
        if axis is None:
            c = V.mean(0); u = np.linalg.svd(V - c, full_matrices=False)[2][0]; u = u * (1 if u @ In > 0 else -1); q = (V - c) @ u; axis = (c + u * q.min(), c + u * q.max())
        a, b = map(np.array, axis)
        if part is not None:
            d = geo(V, F, a); d /= np.percentile(d, 99.5); m = (d[F].mean(1) >= part[0]) & (d[F].mean(1) <= part[1]); V, F, k = compact(V, F[m], k)
        V, F, k = refine(V, F, k, target, maxf)
        dk = {"bone": 0, "ligament": 2, "tendon": 3, "muscle": 4, "cartilage": 1, "nerve": 5, "vessel": 6, "bursa": 12, "disc": 8, "capsule": 11, "fatpad": 10, "fascia": 11, "space": 13, "physis": 16, "brain": 14, "particles": 17, "organ": 18, "airway": 20, "valve": 21, "implant": 25, "skin": 15}.get(ty, 2)
        if kind: k[:] = KIND[kind]
        elif ty != "bone" and not (ty == "muscle"): k[:] = dk
        else: k = np.where(np.isin(k, [0, 1, 3, 4]), k, dk); k = np.where((ty == "muscle") & np.isin(k, [0, 1]), 4, k)
        if thick: V = V + normals(V, F) * thick
        if ty in ("bone", "space", "bursa", "fatpad", "brain", "disc", "physis", "organ", "skin"): d = (V - a) @ unit(b - a); d = (d - d.min()) / (np.ptp(d) + 1e-9)
        else: d = geo(V, F, a); d = np.clip(d / (np.percentile(d, 99.7) + 1e-9), 0, 1)
        if ufn is not None: d = np.clip(ufn(V, F), 0, 1)   # author-supplied position along the structure (e.g. left/right pairs)
        N = 24; C = np.zeros((N, 3)); w = np.zeros(N); ib = np.clip((d * N).astype(int), 0, N - 1)
        for i in range(3): C[:, i] = np.bincount(ib, V[:, i], N)
        w = np.bincount(ib, minlength=N); ok = w > 0; C[ok] /= w[ok][:, None]; x = np.arange(N); C = np.stack([np.interp(x, x[ok], C[ok, i]) for i in range(3)], 1)
        for _ in range(3): C[1:-1] = .25 * C[:-2] + .5 * C[1:-1] + .25 * C[2:]
        T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9
        X = np.zeros_like(T); X[0] = unit(np.cross(T[0], [.31, .2, .93])); 
        for i in range(1, N): X[i] = unit(X[i - 1] - T[i] * (X[i - 1] @ T[i]))
        Y = np.cross(T, X); f = np.clip(d * N - .5, 0, N - 1); i0 = np.clip(f.astype(int), 0, N - 2); t = (f - i0)[:, None]; cc = C[i0] * (1 - t) + C[i0 + 1] * t; r = V - cc; xx = X[i0] * (1 - t) + X[i0 + 1] * t; yy = Y[i0] * (1 - t) + Y[i0 + 1] * t
        s.st[sid] = dict(V=V, F=F, k=k, u=d, q=np.stack([(r * xx).sum(1), (r * yy).sum(1)], 1), C=C, L=float(np.linalg.norm(np.diff(C, axis=0), axis=1).sum()), type=ty, ghost=ghost, a=a, b=b, **({} if nrm is None else dict(N0=np.asarray(nrm(V))))); s.order.append(sid); return s
    # ---- point helpers
    def V(s, i): return s.st[i]["V"] if isinstance(i, str) and i in s.st else s.A.get(i)[0]
    def c(s, i): v = s.V(i); return (v.max(0) + v.min(0)) / 2
    def m(s, i): return s.V(i).mean(0)
    def ext(s, i, d, near=None, n=6):
        v = s.V(i); 
        if near is not None: v = v[np.linalg.norm(v - near[0], axis=1) < near[1]]
        q = v @ np.asarray(d, float); return v[np.argsort(-q)[:n]].mean(0)
    def near(s, a, b, n=20):
        va = s.V(a) if isinstance(a, str) else np.atleast_2d(a); vb = s.V(b) if isinstance(b, str) else np.atleast_2d(b); d, j = cKDTree(vb).query(va); o = np.argsort(d)[:n]; return (va[o].mean(0) + vb[j[o]].mean(0)) / 2
    def on(s, i, p): v = s.V(i); return v[np.argmin(np.linalg.norm(v - p, axis=1))]
    def at(s, i, u): C = s.st[i]["C"]; x = np.clip(u * 23, 0, 23); j = min(22, int(x)); return C[j] + (C[j + 1] - C[j]) * (x - j)
    # ---- output
    def write(s, out, view, centre, width, anchors, up=Su, ctx=None, dirs=None, extra=None, budget=60000, ao_len=3.5, clip=1., occ_types=("bone", "cartilage", "ligament", "disc", "tendon")):
        toward = unit(view); right = unit(np.cross(up, toward)); upv = np.cross(toward, right); hw = width / 2; hh = hw * 9 / 16; centre = np.array(centre, float)
        # clip far-away geometry
        for i in list(s.order):
            q = s.st[i]; r = q["V"] - centre; ins = (np.abs(r @ right) < hw * 1.5 * clip + 1) & (np.abs(r @ upv) < hh * 1.7 * clip + 1); m = ins[q["F"]].any(1)
            if not m.any(): print("   ! outside frame:", i); s.order.remove(i); del s.st[i]; continue
            ids, inv = np.unique(q["F"][m], return_inverse=True); q["F"] = inv.reshape(-1, 3); 
            for k in ("V", "k", "u", "q", *(x for x in ("N0", "x") if x in q)): q[k] = q[k][ids]
        for i in s.order: s.st[i]["N"] = s.st[i]["N0"] if "N0" in s.st[i] else np.nan_to_num(normals(s.st[i]["V"], s.st[i]["F"]))
        # outward normals for closed-ish shapes (atlas winding is outward already; procedural bands checked here)
        occ = [i for i in s.order if s.st[i]["type"] in ("bone", "cartilage", "ligament", "disc", "tendon", "organ", "airway", "valve", "implant", "brain") and not s.st[i]["ghost"] == 0]
        AO = {}
        try:
            VV, FF, o = [], [], 0
            for i in occ: VV.append(s.st[i]["V"]); FF.append(s.st[i]["F"] + o); o += len(s.st[i]["V"])
            M = trimesh.Trimesh(np.concatenate(VV), np.concatenate(FF), process=False); rg = np.random.default_rng(3); D = rg.normal(size=(40, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
            for i in s.order:
                q = s.st[i]; 
                if q["type"] in ("space", "particles"): AO[i] = np.ones(len(q["V"])); continue
                acc = np.zeros(len(q["V"])); wt = np.zeros(len(q["V"])); O0 = q["V"] + q["N"] * .06
                for d in D:
                    dd = np.where((q["N"] @ d)[:, None] < 0, -d, d); w = np.abs(q["N"] @ d); loc, ri, _ = M.ray.intersects_location(O0, dd, multiple_hits=False); h = np.zeros(len(O0)); 
                    if len(ri): h[ri] = np.clip(1 - np.linalg.norm(loc - O0[ri], axis=1) / ao_len, 0, 1) ** .8
                    acc += w * h; wt += w
                AO[i] = 1 - np.clip(np.nan_to_num(acc / np.maximum(wt, 1e-6)), 0, 1) * .92 ; AO[i] = AO[i] * q.get("tone", 1.)   # tone < 1: a naturally darker structure
        except Exception as e: print("   ao failed", e); AO = {i: np.ones(len(s.st[i]["V"])) for i in s.order}
        dt = np.dtype([("p", "<i2", 3), ("u", "<u2"), ("n", "i1", 3), ("k", "u1"), ("q", "<i2", 2), ("ao", "u1"), ("x", "u1", 3)]); allV = np.concatenate([s.st[i]["V"] for i in s.order]) - centre; sc = np.abs(allV).max() * 1.001 / 32767
        nv = sum(len(s.st[i]["V"]) for i in s.order); arr = np.zeros(nv, dt); I = []; o = 0; info = {}; io = 0
        for i in s.order:
            q = s.st[i]; n = len(q["V"]); sl = slice(o, o + n); v = q["V"] - centre; arr["p"][sl] = np.round(v / sc); arr["u"][sl] = np.round(q["u"] * 65535); arr["n"][sl] = np.round(q["N"] * 127); arr["k"][sl] = q["k"]; arr["q"][sl] = np.clip(np.round(q["q"] * 500), -32767, 32767); arr["ao"][sl] = np.round(AO[i] * 255)
            if "x" in q: arr["x"][sl] = np.round(np.clip(q["x"], 0, 1) * 255)   # per-vertex weights of the vertebral wedge collapse
            I.append(q["F"] + o); r = np.linalg.norm(v - v.mean(0), axis=1)
            info[i] = dict(t=q["type"], s=io, n=int(q["F"].size), c=np.round(v.mean(0), 3).tolist(), r=round(float(np.percentile(r, 95)), 3), L=round(q["L"], 3), C=np.round(q["C"] - centre, 3).ravel().tolist(), w=round(float(np.percentile(np.linalg.norm(q["q"], axis=1), 80)), 3)); 
            if q["ghost"] is not None: info[i]["g"] = q["ghost"]
            if "mo" in q: info[i]["mo"] = q["mo"]   # x holds a displacement (closed → open), ±mo cm
            io += q["F"].size; o += n
        I = np.concatenate(I).ravel(); I = I.astype("<u4" if nv > 65535 else "<u2")
        H = dict(v=1, id=s.name, view=dict(right=right.round(5).tolist(), up=upv.round(5).tolist(), toward=toward.round(5).tolist()), width=width, scale=sc, nv=nv, ni=int(I.size), i32=bool(nv > 65535), S=info, A={k: np.round(np.asarray(p) - centre, 3).tolist() for k, p in anchors.items()}, dirs={k: np.asarray(v).tolist() for k, v in (dirs or {}).items()}, **(extra or {}))
        h = json.dumps(H, separators=(",", ":")).encode(); h += b" " * ((4 - (len(h) + 4) % 4) % 4); raw = struct.pack("<I", len(h)) + h + arr.tobytes() + I.tobytes(); open(f"{out}/scene-{s.name}.bin", "wb").write(raw)
        for i in s.order:
            u = [k for k, p in anchors.items() if not np.isfinite(p).all()]
            if u: print("   bad anchors", u); break
        off = [k for k, p in anchors.items() if abs((p - centre) @ right) > hw or abs((p - centre) @ upv) > hh]
        print(f"{s.name}: {len(s.order)} structures {nv} verts {I.size//3} tris {len(raw)//1024} KB", ("| anchors off-frame: " + " ".join(off)) if off else "", flush=True)
