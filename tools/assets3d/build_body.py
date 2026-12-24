#!/usr/bin/env python3
"""Bake the skinned figure used by js/anim/gl/body.js.
Source: MakeHuman hm08 base mesh, targets and game_engine weights (CC0), as packaged in the `anny` wheel (data/mpfb2).
Usage: python3 build_body.py <path to .../anny/data/mpfb2> <out dir>
Every shape is refitted to the segment lengths of js/anim/rig.js, so the pose tables drive it unchanged.
Axes out: x forward, y up, z patient's left; centimetres; pelvis (hip-joint level) at the origin."""
import sys, json, gzip, struct, os
import numpy as np
from scipy import sparse
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

# ---- obj
V, UV, faces, groups = [], [], [], {}
g = None
for ln in open(f"{SRC}/3dobjs/base.obj"):
    t = ln.split()
    if not t: continue
    if t[0] == "v": V.append([float(x) for x in t[1:4]])
    elif t[0] == "vt": UV.append([float(x) for x in t[1:3]])
    elif t[0] == "g": g = " ".join(t[1:])
    elif t[0] == "f":
        f = [(int(q.split("/")[0]) - 1, int(q.split("/")[1]) - 1 if "/" in q and q.split("/")[1] else 0) for q in t[1:]]
        groups.setdefault(g, []).append(f)
V = np.array(V); UV = np.array(UV)

def target(rel):
    d = np.zeros_like(V)
    with gzip.open(f"{SRC}/targets/{rel}.target.gz", "rt") as fh:
        for ln in fh:
            if ln.startswith("#") or not ln.strip(): continue
            i, x, y, z = ln.split()[:4]; d[int(i)] = [float(x), float(y), float(z)]
    return d

def mix(parts):
    v = V.copy()
    for rel, w in parts: v += w * target(rel)
    return v
M = "macrodetails/"
def macro(sex, age, muscle, weight, race=(("caucasian", .5), ("african", .25), ("asian", .25))):
    """muscle/weight: 0..1 (0.5 = average); trilinear as in MakeHuman."""
    def tri(x, lo, mid, hi): return [(lo, max(0, 1 - 2 * x)), (mid, 1 - abs(2 * x - 1)), (hi, max(0, 2 * x - 1))]
    out = [(f"{M}{r}-{sex}-{age}", w) for r, w in race]
    for mn, mw in tri(muscle, "minmuscle", "averagemuscle", "maxmuscle"):
        for wn, ww in tri(weight, "minweight", "averageweight", "maxweight"):
            if mw * ww > 0: out.append((f"{M}universal-{sex}-{age}-{mn}-{wn}", mw * ww))
    return out

SHAPES = {
    "athlete-m": macro("male", "young", .86, .46),
    "athlete-f": macro("female", "young", .74, .44),
    "worker": macro("male", "young", .62, .60),
    "older": macro("female", "old", .38, .52),
    "child": macro("male", "child", .55, .48),
}

# ---- bones: rig frames
def jc(v, name): idx = sorted({i for f in groups[name] for i, _ in f}); return v[idx].mean(0)
SEG = dict(pelvisUp=9, lumbar=17, thorax=30.5, neck=8.5, thigh=42.5, shank=42.5, arm=31, fore=26, shW=17.5, shUp=25.5, hipW=8.5)
BONES = ["pelvis", "lumbar", "thorax", "neck", "head"]
for s in "RL":
    BONES += [b + s for b in ["clav", "arm", "forearm", "hand"]] + [f"{f}{k}{s}" for f in ["thumb", "index", "middle", "ring", "pinky"] for k in (1, 2, 3)] + [b + s for b in ["thigh", "shank", "foot", "toe"]]
BI = {b: i for i, b in enumerate(BONES)}
SRCW = {"pelvis": "pelvis", "spine_01": "lumbar", "spine_02": "lumbar", "spine_03": "thorax", "neck_01": "neck", "head": "head"}
for s, S in (("l", "L"), ("r", "R")):
    SRCW.update({f"clavicle_{s}": "clav" + S, f"upperarm_{s}": "arm" + S, f"lowerarm_{s}": "forearm" + S, f"hand_{s}": "hand" + S, f"thigh_{s}": "thigh" + S, f"calf_{s}": "shank" + S, f"foot_{s}": "foot" + S, f"ball_{s}": "toe" + S})
    for f in ["thumb", "index", "middle", "ring", "pinky"]:
        for k in (1, 2, 3): SRCW[f"{f}_0{k}_{s}"] = f"{f}{k}{S}"
WJ = json.load(open(f"{SRC}/rigs/standard/weights.game_engine.json"))["weights"]
W = np.zeros((len(V), len(BONES)))
for k, lst in WJ.items():
    if k in SRCW:
        for i, w in lst: W[int(i), BI[SRCW[k]]] += w

unit = lambda a: a / np.linalg.norm(a)
def frame(o, u, aref):
    u = unit(u); a = unit(aref - u * np.dot(aref, u)); l = np.cross(a, u)  # rig convention is left-handed: l = a x u in (fwd, up, left) numbers
    return o, u, a, l
FWD = np.array([1., 0, 0])

def shape_frames(v):
    """MakeHuman joint frames -> dict bone: (origin, u axis, anterior, length)."""
    J = lambda n: jc(v, "joint-" + n)
    F = {}
    pel = (J("l-upper-leg") + J("r-upper-leg")) / 2
    F["pelvis"] = (pel, J("spine-4") - pel, None)
    F["lumbar"] = (J("spine-4"), J("spine-2") - J("spine-4"), None)
    F["thorax"] = (J("spine-2"), J("neck") - J("spine-2"), None)
    F["neck"] = (J("neck"), J("head") - J("neck"), None)
    F["head"] = (J("head"), np.array([0., 1, 0]), None)
    for s, S in (("l", "L"), ("r", "R")):
        F["clav" + S] = (J(f"{s}-clavicle"), J(f"{s}-shoulder") - J(f"{s}-clavicle"), None)
        F["arm" + S] = (J(f"{s}-shoulder"), J(f"{s}-elbow") - J(f"{s}-shoulder"), None)
        F["forearm" + S] = (J(f"{s}-elbow"), J(f"{s}-hand") - J(f"{s}-elbow"), None)
        F["hand" + S] = (J(f"{s}-hand"), J(f"{s}-finger-3-1") - J(f"{s}-hand"), None)
        for fi, f in enumerate(["thumb", "index", "middle", "ring", "pinky"]):
            for k in (1, 2, 3): F[f"{f}{k}{S}"] = (J(f"{s}-finger-{fi+1}-{k}"), J(f"{s}-finger-{fi+1}-{k+1}") - J(f"{s}-finger-{fi+1}-{k}"), None)
        F["thigh" + S] = (J(f"{s}-upper-leg"), J(f"{s}-knee") - J(f"{s}-upper-leg"), None)
        F["shank" + S] = (J(f"{s}-knee"), J(f"{s}-ankle") - J(f"{s}-knee"), None)
        F["foot" + S] = (J(f"{s}-ankle"), None, None)
        F["toe" + S] = (J(f"{s}-foot-1"), None, None)
    return F

body_faces = [f for f in groups["body"]]
eye_faces = [f for k in ("helper-l-eye", "helper-r-eye") for f in groups[k]]
def tri(fs):
    out = []
    for f in fs:
        for k in range(1, len(f) - 1): out.append([f[0], f[k], f[k + 1]])
    return out
def normals(p, T):
    n = np.zeros_like(p); a, b, c = p[T[:, 0]], p[T[:, 1]], p[T[:, 2]]
    fn = np.cross(b - a, c - a)
    for k in range(3): np.add.at(n, T[:, k], fn)
    l = np.linalg.norm(n, axis=1, keepdims=True); return n / np.where(l > 1e-12, l, 1)
def laplace(T, n):
    e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
    A = sparse.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); A.data[:] = 1
    d = np.asarray(A.sum(1)).ravel(); return sparse.diags(1 / np.maximum(d, 1)) @ A
lip = np.asarray(Image.open(f"{SRC}/textures/mpfb_lips.jpg").convert("L")) / 255.
def sample(img, uv): h, w = img.shape; x = np.clip((uv[:, 0] * w).astype(int), 0, w - 1); y = np.clip(((1 - uv[:, 1]) * h).astype(int), 0, h - 1); return img[y, x]

bodyT = np.array([[q[0] for q in t] for t in tri(body_faces)])
vuv = np.zeros((len(V), 2))
for f in body_faces:
    for i, j in f: vuv[i] = UV[j]
lipmask = sample(lip, vuv)

def build(name, parts):
    v = mix(parts)[:, [2, 1, 0]] * 10.0  # (fwd, up, left) cm
    global jc_v
    F = {}
    for b, (o, u, _) in shape_frames(v).items(): F[b] = [o, u]
    # canonical joints with the rig's lengths, original directions
    fitted, scale = {}, {}
    O = np.zeros(3)
    def seg(b, o, length):
        u = unit(F[b][1]); fitted[b] = o; scale[b] = length / np.linalg.norm(F[b][1]); return o + u * length
    leg = 0.93 if name == "child" else 1.0
    head = 1.0
    B = O + np.array([-1., 9, 0]); T12 = B + np.array([0, 17., 0]); NB = T12 + np.array([0, 30.5, 0])
    # trunk is straightened to the rig's rest axis
    AX = {"pelvis": (O, B), "lumbar": (B, T12), "thorax": (T12, NB)}
    neckdir = unit(np.array([.18, 1, 0])); HB = NB + 8.5 * np.array([0, 1., 0])
    AX["neck"] = (NB, HB); AX["head"] = (HB, HB + np.array([0, 1., 0]))
    rest = {}
    for b, (p, q) in AX.items(): rest[b] = (p, unit(q - p))
    A = {}  # affine per bone: x' = R S (x - o) + o'
    girth = {"child": 1 / 0.7, }.get(name, 1.0)
    H = v[np.unique(bodyT)][:, 1].max() - v[np.unique(bodyT)][:, 1].min()
    k = 176.0 / H                                   # whole-body scale so girths stay in proportion
    if name == "child": k *= 1.0
    def affine(b, o, u, o2, u2, along):
        # rotation taking u -> u2 (minimal), scale `along` on u and k elsewhere
        u, u2 = unit(u), unit(u2); c = np.cross(u, u2); d = np.dot(u, u2)
        K = np.array([[0, -c[2], c[1]], [c[2], 0, -c[0]], [-c[1], c[0], 0]]); R = np.eye(3) + K + K @ K / (1 + d)
        S = k * np.eye(3) + (along - k) * np.outer(u, u)
        A[b] = (R @ S, o, o2)
    for b, L in (("pelvis", 9), ("lumbar", 17), ("thorax", 30.5), ("neck", 8.5)):
        o, u = F[b]; affine(b, o, u, rest[b][0], rest[b][1], L / np.linalg.norm(u))
    affine("head", F["head"][0], np.array([0, 1., 0]), HB, np.array([0, 1., 0]), k)
    for s, sg in (("R", -1), ("L", 1)):
        Sh = T12 + np.array([.4, 25.5, sg * 17.5]); Cl = T12 + np.array([1.5, 26.5, sg * 2.5])
        rest["clav" + s] = (Cl, unit(Sh - Cl)); o, u = F["clav" + s]; affine("clav" + s, o, u, Cl, Sh - Cl, np.linalg.norm(Sh - Cl) / np.linalg.norm(u))
        o, u = F["arm" + s]; u = unit(u); E = Sh + 31 * u; rest["arm" + s] = (Sh, u); affine("arm" + s, o, u, Sh, u, 31 / np.linalg.norm(F["arm" + s][1]))
        o, u = F["forearm" + s]; u = unit(u); Wr = E + 26 * u; rest["forearm" + s] = (E, u); affine("forearm" + s, o, u, E, u, 26 / np.linalg.norm(F["forearm" + s][1]))
        o, u = F["hand" + s]; u = unit(u); rest["hand" + s] = (Wr, u); affine("hand" + s, o, u, Wr, u, k)
        for f in ["thumb", "index", "middle", "ring", "pinky"]:
            for kk in (1, 2, 3):
                b = f"{f}{kk}{s}"; oo, uu = F[b]; no = Wr + k * (oo - o); rest[b] = (no, unit(uu)); affine(b, oo, uu, no, uu, k)
        Hp = np.array([0, 0, sg * 8.5]); o, u = F["thigh" + s]; u0 = unit(u)
        u2 = unit(np.array([0, -1., sg * .035])); Kn = Hp + 42.5 * leg * u2; rest["thigh" + s] = (Hp, u2); affine("thigh" + s, o, u, Hp, u2, 42.5 * leg / np.linalg.norm(u))
        o, u = F["shank" + s]; u3 = unit(np.array([0, -1., sg * .01])); An = Kn + 42.5 * leg * u3; rest["shank" + s] = (Kn, u3); affine("shank" + s, o, u, Kn, u3, 42.5 * leg / np.linalg.norm(u))
        # foot: turn to point straight ahead; rig foot length: heel -7.4, toe tip +18.5 from the ankle
        oA = F["foot" + s][0]; oT = F["toe" + s][0]; d = oT - oA; yaw = np.arctan2(d[2], d[0]); c_, s_ = np.cos(-yaw), np.sin(-yaw)
        Ry = np.array([[c_, 0, -s_], [0, 1, 0], [s_, 0, c_]]); fw = 1.0
        A["foot" + s] = (Ry * k * fw, oA, An); To = An + Ry @ d * k * fw; A["toe" + s] = (Ry * k * fw, oT, To)
        rest["foot" + s] = (An, FWD); rest["toe" + s] = (To, FWD)
    used = W / np.maximum(W.sum(1, keepdims=True), 1e-9)
    p = np.zeros_like(v)
    for b, (Mx, o, o2) in A.items(): p += used[:, [BI[b]]] * ((v - o) @ Mx.T + o2)
    # soften the refit seams a little at the joints, not the face or hands
    Lp = laplace(bodyT, len(V))
    seam = 1 - used.max(1); seam *= 1 - used[:, BI["head"]]
    for _ in range(3): p += (seam[:, None] * .5) * (Lp @ p - p) * (np.arange(len(p)) < 13380)[:, None]
    N = -normals(p, bodyT)  # axis swap flips handedness
    if ((p[bodyT].mean(1) - np.array([0, 30, 0])) * 1).size and (N[bodyT[:, 0]] * (p[bodyT[:, 0]] - p[:13380].mean(0))).sum() < 0: N = -N
    # ---- cut coordinates
    n = len(p); arm = np.zeros(n); legc = np.zeros(n); h = p[:, 1].copy()
    armW = sum(used[:, BI[b]] for b in BONES if b[:-1].rstrip("123") in ("arm", "forearm", "hand", "thumb", "index", "middle", "ring", "pinky"))
    legW = sum(used[:, BI[b]] for b in BONES if b[:-1] in ("thigh", "shank", "foot", "toe"))
    for s, sg in (("R", -1), ("L", 1)):
        side = p[:, 2] * sg > 0
        o, u = rest["arm" + s]; a1 = ((p - o) @ u) / 31; o, u = rest["forearm" + s]; a2 = ((p - o) @ u) / 26
        wh = used[:, [BI[b] for b in BONES if b.endswith(s) and b[:-1].rstrip("123") in ("forearm", "hand", "thumb", "index", "middle", "ring", "pinky")]].sum(1)
        a = np.where(wh > .5, 1 + np.maximum(a2, 0), np.minimum(a1, 1)); m = side & (armW + used[:, BI["clav" + s]] > .02); arm[m] = a[m]
        o, u = rest["thigh" + s]; l1 = ((p - o) @ u) / (42.5 * leg); o, u = rest["shank" + s]; l2 = ((p - o) @ u) / (42.5 * leg)
        wl = used[:, [BI["shank" + s], BI["foot" + s], BI["toe" + s]]].sum(1)
        l = np.where(wl > .5, 1 + np.maximum(l2, 0), np.minimum(l1, 1)); m = side & (h < 6); legc[m] = l[m]
    arm[armW < 1e-3] = np.minimum(arm[armW < 1e-3], .15)
    nb = rest["neck"][0]; hp = p - rest["head"][0]
    out = []  # (pos, nor, uv-ish cut4, bones, weights, mat, mask)
    top4 = np.argsort(-used, 1)[:, :4]; w4 = np.take_along_axis(used, top4, 1); w4 /= np.maximum(w4.sum(1, keepdims=True), 1e-9)
    def shell(sel, off, iters, relax=.6, floor=None, post=None, offf=None):
        """Smoothed garment surface around the selected vertices, never closer than `off` to the skin."""
        T = bodyT[sel[bodyT].all(1)]; ids = np.unique(T); re = -np.ones(n, int); re[ids] = np.arange(len(ids)); T2 = re[T]
        L = laplace(T2, len(ids)); q = p[ids] + N[ids] * off; base = p[ids]; nb_ = N[ids]
        o_ = off if offf is None else offf[ids]
        for _ in range(iters):
            q = q + relax * (L @ q - q); d = ((q - base) * nb_).sum(1); q += nb_ * np.maximum(0, o_ - d)[:, None]
        if post is not None: q = post(q, ids)
        nn = -normals(q, T2); 
        if (nn * nb_).sum() < 0: nn = -nn
        return ids, T2, q, nn
    parts_out = []
    def add(mat, ids, T, q, nn, cut, mask=None):
        parts_out.append(dict(mat=mat, T=T, p=q, n=nn, cut=cut, b=top4[ids], w=w4[ids], mask=np.zeros(len(ids)) if mask is None else mask))
    neckd = np.hypot(p[:, 0] - nb[0] - 1.0, p[:, 2]) + 0
    cut = np.stack([arm, legc, h, neckd], 1)
    hd = np.stack([hp[:, 0], hp[:, 1], hp[:, 2], used[:, BI["head"]] * 10], 1)
    allv = np.arange(13380); re = np.arange(len(V))
    isHead = used[:, BI["head"]] > .5
    c0 = cut.copy()
    ids = np.unique(bodyT); rr = -np.ones(n, int); rr[ids] = np.arange(len(ids))
    add(0, ids, rr[bodyT], p[ids], N[ids], c0[ids], lipmask[ids] * isHead[ids])
    # head-local coordinates drive brows, stubble and hairline: a second copy of the head triangles is not needed; send them in `loc`
    # eyes
    eT = np.array([[q[0] for q in t] for t in tri(eye_faces)]); ei = np.unique(eT); r2 = -np.ones(len(V), int); r2[ei] = np.arange(len(ei))
    ep = p[ei] if used[ei].sum() > 0 else (v[ei] - F["head"][0]) * k + HB
    ep = (v[ei] - F["head"][0]) * k + HB
    en = np.zeros_like(ep); ctr = {}
    for sg in (1, -1):
        m = (ep[:, 2] * sg) > 0; c = ep[m].mean(0); c = (ep[m].max(0) + ep[m].min(0)) / 2; en[m] = [unit(x - c) for x in ep[m]]; ctr[sg] = c
    eyes = dict(mat=5, T=r2[eT], p=ep, n=en, cut=np.concatenate([en, np.zeros((len(ep), 1))], 1), b=np.tile([BI["head"], 0, 0, 0], (len(ep), 1)), w=np.tile([1., 0, 0, 0], (len(ep), 1)), mask=np.zeros(len(ep)))
    parts_out.append(eyes)
    torso = used[:, [BI["pelvis"], BI["lumbar"], BI["thorax"], BI["clavR"], BI["clavL"]]].sum(1)
    shirt = ((torso > .02) | (arm > 0)) & (arm < 2.02) & (h > -12) & (p[:, 1] < nb[1] + 5) & (legc < .35)
    of = np.where(arm > .3, 1.0, .9) + .9 * np.clip((14 - h) / 14, 0, 1); add(1, *(lambda r: (r[0], r[1], r[2], r[3], cut[r[0]]))(shell(shirt, .9, 40, offf=of)))
    pants = (h < 16) & (legc < 2.02) & (used[:, [BI["pelvis"], BI["lumbar"]] + [BI[x + s] for x in ("thigh", "shank", "foot") for s in "RL"]].sum(1) > .5) & (arm < .9)
    add(2, *(lambda r: (r[0], r[1], r[2], r[3], cut[r[0]]))(shell(pants, 1.0, 26, offf=np.where(legc > 1, 1.25, np.where(h > -4, .5, .75) + .7 * np.clip(legc * 2, 0, 1)))))
    # shoes
    shoe = (legc > 1.80)
    def flat(q, ids):
        q = q.copy()
        for s, sg in (("R", -1), ("L", 1)):
            m = p[ids][:, 2] * sg > 0; ank = rest["foot" + s][0]; loc = q[m] - ank
            sole = -8.4; y = loc[:, 1]
            low = np.clip((-4.6 - y) / 2.2, 0, 1)
            loc[:, 2] = loc[:, 2] * (1 + .05 * low); t = np.clip((y + 6.4) / -1.0, 0, 1)
            loc[:, 1] = np.where(y < -5.9, sole + np.maximum(0, (loc[:, 0] - 9) * .11) * 1.0 + (y + 8.0) * .02, y)
            loc[:, 0] += np.where(loc[:, 0] > 9, .6, 0) - np.where(loc[:, 0] < -3, .3, 0)
            q[m] = loc + ank
        return q
    r = shell(shoe, .55, 60, .7, post=flat); cs = cut[r[0]].copy()
    for s, sg in (("R", -1), ("L", 1)):
        m = r[2][:, 2] * sg > 0; cs[m, 2] = r[2][m][:, 1] - rest["foot" + s][0][1]; cs[m, 3] = r[2][m][:, 0] - rest["foot" + s][0][0]; cs[m, 0] = r[2][m][:, 2] - rest["foot" + s][0][2]
    add(3, r[0], r[1], r[2], r[3], cs)
    # hair cap
    eye = ctr[1] - HB
    scalp = isHead & (hp[:, 1] > eye[1] - 7) & ~((hp[:, 0] > eye[0] - 1.2) & (hp[:, 1] < eye[1] + 3.0))
    r = shell(scalp, .35, 40, .5); q = r[2]; loc = q - HB; up = np.clip((loc[:, 1] - eye[1]) / 7, 0, 1)
    q = q + r[3] * (0.15 + (.75 if name in ('athlete-m', 'worker') else 1.5) * up)[:, None]
    add(4, r[0], r[1], q, r[3], np.stack([loc[:, 0] - eye[0], loc[:, 1] - eye[1], loc[:, 2], np.ones(len(loc))], 1))
    parts_out[0]['ishead'] = isHead[ids].astype(float)
    # ---- pack
    nv = sum(len(q["p"]) for q in parts_out); buf = bytearray(); idx = []; ranges = []; off = 0
    dt = np.dtype([("p", "<i2", 3), ("mat", "u1"), ("mask", "u1"), ("n", "i1", 3), ("hd", "i1"), ("cut", "<i2", 4), ("b", "u1", 4), ("w", "u1", 4)]); arr = np.zeros(nv, dt)
    for q in parts_out:
        m = len(q["p"]); sl = slice(off, off + m)
        arr["p"][sl] = np.round(np.clip(q["p"], -130, 130) * 250); arr["n"][sl] = np.round(q["n"] * 127); arr["mat"][sl] = q["mat"]; arr["mask"][sl] = np.round(np.clip(q["mask"], 0, 1) * 255)
        arr["hd"][sl] = np.round(q.get("ishead", np.zeros(m)) * 127); arr["cut"][sl] = np.round(np.clip(q["cut"], -130, 130) * 250); arr["b"][sl] = q["b"]
        w = np.round(q["w"] * 255).astype(int); w[:, 0] += 255 - w.sum(1); arr["w"][sl] = w
        T = q["T"] + off; idx.append(T); ranges.append(dict(mat=q["mat"], start=sum(len(x) for x in idx[:-1]) * 3, count=len(T) * 3)); off += m
    I = np.concatenate(idx).astype("<u2"); assert nv < 65536
    hdr = dict(v=1, name=name, nv=nv, ni=int(I.size), stride=dt.itemsize, bones=BONES, ranges=ranges, eye=[round(float(x), 2) for x in ctr[1] - HB],
               rest={b: dict(o=[round(float(x), 3) for x in rest[b][0]], u=[round(float(x), 5) for x in rest[b][1]]) for b in BONES})
    hj = json.dumps(hdr, separators=(",", ":")).encode(); hj += b" " * ((4 - (len(hj) + 4) % 4) % 4)
    raw = struct.pack("<I", len(hj)) + hj + arr.tobytes() + I.tobytes()
    open(f"{OUT}/body-{name}.bin", "wb").write(raw)
    print(name, nv, I.size // 3, len(raw) // 1024, "KB; height", round(float(p[ids][:, 1].max() - p[ids][:, 1].min()), 1), "foot", np.round(p[ids][legc[ids] > 1.9].min(0) - rest["footL"][0], 1), np.round(p[ids][legc[ids] > 1.9].max(0) - rest["footL"][0], 1), "eye", hdr["eye"])
for nme, prt in SHAPES.items(): build(nme, prt)
