#!/usr/bin/env python3
"""Bake the infant (kit "infant"): a young baby lying on the back, limbs flexed, in a nappy. Real infant proportions, so it is NOT refitted to the adult rig.
Source: MakeHuman hm08 base mesh and `baby` macro targets (CC0), as packaged in the `anny` wheel (data/mpfb2).
Usage: python3 build_infant.py <path to .../anny/data/mpfb2> <out dir>      → body-infant.bin
Axes out: x front of the body, y towards the head, z patient's left; pelvis at the origin; units = cm / 0.30 (the rig scale of the kit)."""
import os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "build_body.py")).read(); exec(_src.split("def build(name, parts):")[0])
SCALE, LENGTH = .30, 57.
parts = [(r, (a + b) / 2) for (r, a), (_, b) in zip(macro("male", "baby", .5, .62), macro("male", "baby", .5, .62))]
CL = "expression/units/caucasian/"
v0 = mix(parts); v0 = v0 + .80 * (target(CL + "eye-left-closure") + target(CL + "eye-right-closure"))
v = v0[:, [2, 1, 0]] * 10.; F = shape_frames(v); pel = F["pelvis"][0].copy(); v = v - pel; J = {b: f[0] - pel for b, f in F.items()}; Udir = {b: (None if f[1] is None else unit(f[1])) for b, f in F.items()}
used = W / np.maximum(W.sum(1, keepdims=True), 1e-9); vis = np.unique(bodyT)
# ---- younger than the source figure: larger head, shorter legs and trunk
def about(o, w, s): global v; v = v + w[:, None] * (s - 1) * (v - o)
hw = used[:, BI["head"]] + .5 * used[:, BI["neck"]]; about(J["head"], hw, 1.10)
def moved(b, s, o): J[b] = o + (J[b] - o) * s
for S_ in "RL":
    leg = used[:, [BI[x + S_] for x in ("thigh", "shank", "foot", "toe")]].sum(1); o = J["thigh" + S_]; v = v + leg[:, None] * (np.array([.97, .86, 1.]) - 1) * (v - o)
    for b in ("shank", "foot", "toe"): J[b + S_] = o + (J[b + S_] - o) * np.array([.97, .86, 1.])
    Udir["shank" + S_] = unit(J["foot" + S_] - J["shank" + S_]); Udir["thigh" + S_] = unit(J["shank" + S_] - J["thigh" + S_])
nrm = lambda p, T: (lambda N: N if (N[np.unique(T)] * (p[np.unique(T)] - p[vis].mean(0))).sum() > 0 else -N)(normals(p, T))
# ---- nappy: a smoothed shell in the straight pose, carried by the same weights
N0 = nrm(v, bodyT); y, legc = v[:, 1], np.zeros(len(v))
for S_ in "RL": u = Udir["thigh" + S_]; L = np.linalg.norm(J["shank" + S_] - J["thigh" + S_]); m = used[:, [BI["thigh" + S_], BI["shank" + S_], BI["foot" + S_]]].sum(1) > .02; legc[m] = np.maximum(legc[m], ((v[m] - J["thigh" + S_]) @ u) / L)
armw = used[:, [i for b, i in BI.items() if b[:3] in ("arm", "for", "han", "thu", "ind", "mid", "rin", "pin")]].sum(1)
sel = (y < 3.6) & (legc < .40) & (armw < .02); nT = bodyT[sel[bodyT].all(1)]; ids = np.unique(nT); re = -np.ones(len(v), int); re[ids] = np.arange(len(ids)); T2 = re[nT]; Lp = laplace(T2, len(ids)); base = v[ids]; nb = N0[ids]; q = base + nb * .75
for _ in range(45): q = q + .6 * (Lp @ q - q); d = ((q - base) * nb).sum(1); q += nb * np.maximum(0, .55 - d)[:, None]
edge = np.zeros(len(ids)); e = np.sort(np.concatenate([T2[:, [0, 1]], T2[:, [1, 2]], T2[:, [2, 0]]]), 1); ue, ct = np.unique(e, axis=0, return_counts=True); edge[ue[ct == 1].ravel()] = 1; near = edge.copy()
for _ in range(2): near = np.maximum(near, .72 * (abs(laplace(T2, len(ids))) @ (near > .3)) .clip(0, 1) ** .4)
q = q - nb * (edge * .42)[:, None]
inner = np.zeros(len(v), bool); inner[ids[near < .25]] = True   # skin well under the nappy is not needed
# ---- pose
def rot(a, b):
    a, b = unit(a), unit(b); c = np.cross(a, b); d = a @ b; K = np.array([[0, -c[2], c[1]], [c[2], 0, -c[0]], [-c[1], c[0], 0]]); return np.eye(3) + K + K @ K / (1 + d + 1e-9)
def fr(u, b): u = unit(u); b = unit(b - u * (b @ u)); return np.stack([u, b, np.cross(u, b)], 1)
def axis(ax, an): ax = unit(ax); K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); return np.eye(3) + np.sin(an) * K + (1 - np.cos(an)) * K @ K
R, P = {}, {}; I3 = np.eye(3); R["pelvis"] = axis([0, 0, 1], np.radians(6)); P["pelvis"] = np.zeros(3)
def child(b, par, Rb): R[b] = Rb; P[b] = P[par] + R[par] @ (J[b] - J[par])
child("lumbar", "pelvis", I3); child("thorax", "lumbar", I3); child("neck", "thorax", axis([0, 0, 1], np.radians(4))); child("head", "neck", axis([0, 1, 0], np.radians(-24)) @ axis([0, 0, 1], np.radians(3)))
for S_, s in (("R", -1), ("L", 1)):
    w = lambda x, y, z: np.array([x, y, z * s], float); k = 0 if s < 0 else 1
    up, fo = (w(-.05, .10, 1), w(.42, .86, .18)) if k == 0 else (w(.12, -.22, 1), w(.62, .62, -.30))
    child("clav" + S_, "thorax", I3); child("arm" + S_, "clav" + S_, fr(up, fo) @ fr(Udir["arm" + S_], Udir["forearm" + S_]).T); RA = R["arm" + S_]; R0 = rot(RA @ Udir["forearm" + S_], fo) @ RA; child("forearm" + S_, "arm" + S_, axis(fo, s * np.radians(-35)) @ R0)
    child("hand" + S_, "forearm" + S_, axis(np.cross(fo, w(0, 0, 1)), np.radians(12)) @ R["forearm" + S_]); Rh = R["hand" + S_]
    pal = np.cross(J["index1" + S_] - J["hand" + S_], J["pinky1" + S_] - J["hand" + S_]) * -s
    for f, c in (("index", 48), ("middle", 54), ("ring", 58), ("pinky", 60), ("thumb", 22)):
        par, Rf = "hand" + S_, Rh
        for j in (1, 2, 3): b = f"{f}{j}{S_}"; ax_ = np.cross(Udir[b], pal); Rf = Rf @ axis(ax_, np.radians(c)); child(b, par, Rf); par = b
    th, sh = (w(.52, -.52, .66), w(-.52, -.80, -.40)) if k == 0 else (w(.66, -.56, .52), w(-.62, -.66, -.42))
    child("thigh" + S_, "pelvis", fr(th, sh) @ fr(Udir["thigh" + S_], np.array([-1., -.05, 0])).T); RT = R["thigh" + S_]; child("shank" + S_, "thigh" + S_, rot(RT @ Udir["shank" + S_], sh) @ RT); child("foot" + S_, "shank" + S_, axis(np.cross(sh, th), np.radians(-14)) @ R["shank" + S_]); child("toe" + S_, "foot" + S_, R["foot" + S_])
def quat(M):
    K = np.array([[M[0, 0] - M[1, 1] - M[2, 2], M[1, 0] + M[0, 1], M[2, 0] + M[0, 2], M[2, 1] - M[1, 2]], [M[1, 0] + M[0, 1], M[1, 1] - M[0, 0] - M[2, 2], M[2, 1] + M[1, 2], M[0, 2] - M[2, 0]], [M[2, 0] + M[0, 2], M[2, 1] + M[1, 2], M[2, 2] - M[0, 0] - M[1, 1], M[1, 0] - M[0, 1]], [M[2, 1] - M[1, 2], M[0, 2] - M[2, 0], M[1, 0] - M[0, 1], M[0, 0] + M[1, 1] + M[2, 2]]]) / 3; return np.linalg.eigh(K)[1][:, -1]
Q = np.zeros((len(BONES), 8))
for b, i in BI.items():
    r = quat(R[b]); t = P[b] - R[b] @ J[b]; Q[i, :4] = r; Q[i, 4:] = .5 * np.array([t[0] * r[3] + t[1] * r[2] - t[2] * r[1], -t[0] * r[2] + t[1] * r[3] + t[2] * r[0], t[0] * r[1] - t[1] * r[0] + t[2] * r[3], -t @ r[:3]])
def skin(p, w):
    ref = Q[w.argmax(1)][:, :4]; sg = np.sign(ref @ Q[:, :4].T); sg[sg == 0] = 1; D = (w * sg) @ Q; l = np.linalg.norm(D[:, :4], axis=1, keepdims=True); D /= np.maximum(l, 1e-9); r, d = D[:, :4], D[:, 4:]; c = np.cross
    o = p + 2 * c(r[:, :3], c(r[:, :3], p) + r[:, 3:] * p); return o + 2 * (r[:, 3:] * d[:, :3] - d[:, 3:] * r[:, :3] + c(r[:, :3], d[:, :3]))
# broaden the weights at hips and shoulders: a soft fold instead of a hard one
wS = used.copy(); LB = laplace(bodyT, len(v))
soft = 1 - np.clip(used[:, [i for b, i in BI.items() if b == "head" or b[-2:-1].isdigit() or b[:4] in ("hand", "foot", "toeR", "toeL")]].sum(1), 0, 1)
for _ in range(4): wS = wS + .5 * soft[:, None] * (LB @ wS - wS) * (np.arange(len(v)) < 13380)[:, None]
wS /= np.maximum(wS.sum(1, keepdims=True), 1e-9); p = skin(v, wS); q = skin(q, wS[ids])
for _ in range(5): p = p + (soft * .35)[:, None] * (LB @ p - p) * (np.arange(len(v)) < 13380)[:, None]
for _ in range(3): q = q + .4 * (Lp @ q - q)
# lying on a mattress: the lowest points of trunk, limbs and head settle onto one plane
fl = np.percentile(p[vis][wS[vis][:, [BI["thorax"], BI["lumbar"]]].sum(1) > .8][:, 0], 3)
def settle(a):
    a = a.copy(); x = a[:, 0] - fl; a[:, 0] = fl + np.where(x < .5, .5 * np.exp((x - .5) / .9) , x); return a
p, q = settle(p), settle(q)
# ---- groups that move a little in the player
GRP = ["trunk", "head", "armR", "foreR", "armL", "foreL", "thighR", "shankR", "thighL", "shankL"]
def grp(b):
    if b in ("head", "neck"): return "head"
    s = b[-1]; return "arm" + s if b[:3] == "arm" else "thigh" + s if b[:5] == "thigh" else "shank" + s if b[:4] in ("shan", "foot") or b[:3] == "toe" else "trunk" if b in ("pelvis", "lumbar", "thorax") or b[:4] == "clav" else "fore" + s
G = np.zeros((len(v), len(GRP)))
for b, i in BI.items(): G[:, GRP.index(grp(b))] += wS[:, i]
piv = {g: P[{"trunk": "pelvis", "head": "neck"}.get(g, g.replace("fore", "forearm"))] for g in GRP}
k = LENGTH / np.ptp(v[vis][:, 1]) / SCALE; outp = []
def add(mat, T, x, w, mask, cut): n_ = normals(x, T); outp.append((mat, T, x, n_ if ((n_ * (x - x.mean(0))).sum() > 0) else -n_, w, mask, cut))
keepT = bodyT[~inner[bodyT].any(1)]; use = np.unique(keepT); r2 = -np.ones(len(v), int); r2[use] = np.arange(len(use)); nfull = nrm(p, bodyT)
hd = v - J["head"]; lipm = lipmask * (used[:, BI["head"]] > .5); eyeC = np.stack([(v[np.unique([a for f in groups[g] for a, _ in f])]).mean(0) for g in ("helper-l-eye", "helper-r-eye")]) - J["head"]
cut4 = np.concatenate([(hd - eyeC.mean(0) * np.array([1, 1, 0])) * 3, (used[:, [BI["head"]]] > .5) * 1.], 1)   # face coordinates from between the eyes, ×3 for precision
outp.append((6, r2[keepT], p[use], nfull[use], G[use], lipm[use], cut4[use])); add(7, T2, q, G[ids], near.clip(0, 1), np.concatenate([v[ids], edge[:, None]], 1))
nv = sum(len(o[2]) for o in outp); dt = np.dtype([("p", "<i2", 3), ("mat", "u1"), ("mask", "u1"), ("n", "i1", 3), ("hd", "i1"), ("cut", "<i2", 4), ("b", "u1", 4), ("w", "u1", 4)]); arr = np.zeros(nv, dt); off = 0; idx = []
for mat, T, x, n_, w, mask, cut in outp:
    sl = slice(off, off + len(x)); arr["p"][sl] = np.round(np.clip(x * k, -130, 130) * 250); arr["n"][sl] = np.round(n_ * 127); arr["mat"][sl] = mat; arr["mask"][sl] = np.round(mask * 255); arr["cut"][sl] = np.round(np.clip(cut, -130, 130) * 250)
    t4 = np.argsort(-w, 1)[:, :4]; w4 = np.take_along_axis(w, t4, 1); w4 /= w4.sum(1, keepdims=True); wi = np.round(w4 * 255).astype(int); wi[:, 0] += 255 - wi.sum(1); arr["b"][sl] = t4; arr["w"][sl] = wi; idx.append(T + off); off += len(x)
I = np.concatenate(idx).astype("<u2").ravel(); chest = P["thorax"] + R["thorax"] @ (J["neck"] - J["thorax"]) * .45
H = dict(v=1, name="infant", static=1, nv=nv, ni=int(I.size), stride=dt.itemsize, bones=GRP, piv={g: (piv[g] * k).round(3).tolist() for g in GRP}, back=round(float(fl * k), 3), ez=round(float(abs(eyeC[:, 2]).mean() * 3), 3), eye=[0, 0, 0], rest={}, chest=(chest * k).round(2).tolist())
hj = json.dumps(H, separators=(",", ":")).encode(); hj += b" " * ((4 - (len(hj) + 4) % 4) % 4); open(f"{OUT}/body-infant.bin", "wb").write(struct.pack("<I", len(hj)) + hj + arr.tobytes() + I.tobytes())
print("infant", nv, I.size // 3, "k", round(k, 3), "extent cm", np.round(np.ptp(p[vis], 0) * k * SCALE, 1), "chest", H["chest"], "back", H["back"])
