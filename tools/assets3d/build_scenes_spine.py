#!/usr/bin/env python3
"""Bake assets/3d/scene-thoracic-sagittal.bin: T6–T10 cut in the midline (left half kept), seen from the patient's right, with everything the
vertebral wedge collapse of T8 needs stored per vertex.   usage: build_scenes_spine.py <atlas prefix> <scenes.json> <out dir>
Per-vertex weights x = (follow, dip, buckle): follow = share of the forward tilt about the posterior-superior corner of T8 (0 below, 1 above),
dip = depression of the upper endplate, buckle = outward bulge of the front cortex. Header W = { id, hinge, up, ant, H, D } (cm, scene-centred)."""
import sys, json, numpy as np
from scene_engine import *
import build_scenes_neuro as N
from build_scenes_neuro import clipf, wind2, grid2, join, seg, smooth_sub, v
A = N.A = Atlas(sys.argv[1]); CAT = json.load(open(sys.argv[2])); OUT = sys.argv[3]; K = KIND
LV, BAD, X0 = (6, 7, 8, 9, 10), 8, .02
sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def half(names, kind, cap, it=1, d=.075, grow=.004, x0=X0):
    """Left half of a closed mesh with a flat, filled midline section (grow: cm the section is widened, to close hairline gaps)."""
    V, F = N.G(names); 
    if it: V, F = smooth_sub((V, F), it=it)
    f = wind2(V, F, v(X0, 0, 0), An, Su); g, gf = grid2(V[:, 2].min() - .1, V[:, 2].max() + .1, V[:, 1].min() - .1, V[:, 1].max() + .1, d); d2 = f(g)
    C = np.stack([np.full(len(g), x0), g[:, 1], g[:, 0]], 1); CV, CF = clipf(C, gf, d2 + grow); O = clipf(V, F, V[:, 0] - X0); n = np.cross(CV[CF[:, 1]] - CV[CF[:, 0]], CV[CF[:, 2]] - CV[CF[:, 0]])[:, 0].sum(); CF = CF[:, ::-1] if n > 0 else CF
    return join((O[0], O[1], kind), (CV, CF, cap)), f

s = Scene(A, "thoracic-sagittal", CAT["thoracic-sagittal"]); sec = {}
for i in LV:
    M, sec[i] = half(f"S:vertebra_t{i}", K["bone"], K["cancellous"]); seg(s, f"vertebraT{i}", M, M[2], axis=(s.A.get(f"S:vertebra_t{i}")[0].mean(0) + Su, s.A.get(f"S:vertebra_t{i}")[0].mean(0) + In))
for i in LV[:-1]:
    M, _ = half(f"J:intervertebral_disc_t{i}_t{i + 1}", K["annulus"], K["disc-section"], grow=.13, x0=X0 + .015); seg(s, f"discT{i}T{i + 1}", M, M[2])
box = lambda q: (q[:, 1] < 136.5) & (q[:, 1] > 114.5)
def lig(sid, n, **k):
    V, F, kk = A.get("J:" + n); V, F, _ = compact(V, F[box(V[F].mean(1))], kk)
    for _ in range(2): V, F = trimesh.remesh.subdivide(V, F)
    V, F = clipf(V, F, V[:, 0] - X0 + (.0 if n[0] != "i" else 9)); seg(s, sid, (V, F), axis=(V[np.argmax(V[:, 1])], V[np.argmin(V[:, 1])]), **k)
lig("anteriorLongitudinalLigament", "anterior_longitudinal_ligament"); lig("posteriorLongitudinalLigament", "posterior_longitudinal_ligament"); lig("ligamentumFlavum", "ligamenta_flava"); lig("supraspinousLigament", "supraspinous_ligament")
V, F, k = A.get("J:interspinous_ligaments"); V, F, _ = compact(V, F[box(V[F].mean(1))], k)
for _ in range(3): V, F = trimesh.remesh.subdivide(V, F)
seg(s, "interspinousLigament", (np.concatenate([V + v(.20, 0, 0), V + v(.26, 0, 0)]), np.concatenate([F, F[:, ::-1] + len(V)])), ufn=lambda V, F: (136 - V[:, 1]) / 22)
c = lambda i: (lambda q: (q.max(0) + q.min(0)) / 2)(A.get(f"J:intervertebral_disc_t{i}_t{i + 1}")[0])
CV = A.get("N:white_matter_of_spinal_cord_2")[0]; ys = np.linspace(137.5, 113.5, 17); mid = [CV[np.argsort(np.abs(CV[:, 1] - y))[:16]].mean(0) * v(0, 0, 1) + v(0, y, 0) for y in ys]
seg(s, "spinalCord", band(mid, .92, .74, flat=An, flare=0, n=90, m=28), K["nerve"], axis=(mid[0], mid[-1]))
s.add("erectorSpinae", ["M:longissimus_thoracis_muscle_l", "M:spinalis_thoracis_muscle_l"] if any("longissimus_thoracis_muscle_l" in k for k in A.S) else ["M:longissimus_thoracis_muscle"], kind="muscle", keep=box, ghost=0., target=.3)

# ---- frame of the vertebral body that gives way
up = unit((c(BAD - 1) - c(BAD)) * v(0, 1, 1)); ant = unit(np.cross(Lt * -1, up)); ant = ant if ant[2] > 0 else -ant; o = (c(BAD - 1) + c(BAD)) / 2 * v(0, 1, 1)
f = sec[BAD]; inside = lambda a, h: f(np.stack([(o + ant * x + up * y)[[2, 1]] for x, y in zip(np.ravel(a), np.ravel(h))])) > 0
aa = np.linspace(-3, 3, 241); r = aa[inside(aa, 0 * aa)]; run = r[np.abs(r - r[np.argmin(np.abs(r))]) < 9]; j = np.split(run, np.where(np.diff(run) > .06)[0] + 1); body = next(q for q in j if q[0] <= .05 and q[-1] >= -.05); a0, a1 = body[0], body[-1]; D = a1 - a0
hh = np.linspace(-2, 2, 201); ag = np.linspace(a0 + .12, a1 - .12, 25)
def ends(a): q = hh[inside(np.full(len(hh), a), hh)]; j = next(x for x in np.split(q, np.where(np.diff(q) > .05)[0] + 1) if x[0] <= .05 and x[-1] >= -.05); return j[0], j[-1]
E_ = np.array([ends(a) for a in ag]); bot = lambda a: np.interp(a, ag, E_[:, 0]); top = lambda a: np.interp(a, ag, E_[:, 1]); H = float((E_[:, 1] - E_[:, 0]).mean()); hinge = o + ant * a0 + up * top(a0)
print(f"T{BAD}: body depth {D:.2f}, height back {E_[0, 1] - E_[0, 0]:.2f} mid {E_[12, 1] - E_[12, 0]:.2f} front {E_[-1, 1] - E_[-1, 0]:.2f}")
P = {i: s.V(i) for i in s.order}; low = cKDTree(np.concatenate([P[f"vertebraT{i}"] for i in LV if i >= BAD])); high = cKDTree(np.concatenate([P[f"vertebraT{i}"] for i in LV if i < BAD]))
for i in s.order:
    V = P[i]; d = V - o; a, h = d @ ant, d @ up; w = np.clip((h - bot(a)) / (top(a) - bot(a)), 0, 1); t = (a - a0) / D; dip = np.exp(-((t - .52) / .26) ** 2); x = np.zeros((len(V), 3))
    if i == f"vertebraT{BAD}": b = sm(a, a0 - .05, a0 + .35); x[:, 0] = w * b; x[:, 1] = w ** 2.2 * dip * b; x[:, 2] = np.exp(-((w - .66) / .17) ** 2) * sm(t, .72, 1.)
    elif i.startswith("vertebra"): x[:, 0] = int(i[9:]) < BAD
    elif i.startswith("disc"):
        n = int(i[5:].split("T")[0]); x[:, 0] = n < BAD
        if n == BAD - 1: g = h - top(a); x[:, 1] = np.clip(1 - g / .42, 0, 1) * dip
    elif i == "anteriorLongitudinalLigament": x[:, 0] = w; x[:, 2] = np.exp(-((w - .66) / .17) ** 2)
    elif i == "posteriorLongitudinalLigament": x[:, 0] = w
    elif i == "spinalCord": x[:, 0] = sm(h, bot(a0) - 1.2, top(a0) + 1.2)
    else: dl, dh = low.query(V)[0], high.query(V)[0]; x[:, 0] = dl / (dl + dh + 1e-6)
    s.st[i]["x"] = x
pt = lambda a, h: o + ant * a + up * h
ctr = (c(7) + c(8)) / 2 * v(0, 1, 1) + v(0, -.2, -.6); f8 = lambda t: a0 + D * t; T8 = lambda t, q: pt(f8(t), bot(f8(t)) + (top(f8(t)) - bot(f8(t))) * q) + v(X0, 0, 0)
sp = P["vertebraT8"]; cord = lambda y: np.array([np.interp(y, ys[::-1], np.array(mid)[::-1, j]) for j in range(3)])
s.write(OUT, (-1, .07, .30), ctr, 21, dict(t8Body=T8(.5, .5), t8Anterior=T8(.97, .6), t8SuperiorEndplate=T8(.55, .98), t8PosteriorWall=T8(.03, .5), t8SpinousProcess=s.ext("vertebraT8", Po), t7Body=c(7) + up * 1.35 + v(X0, 0, 0), t9Body=c(8) - up * 1.35, cordT8=cord(o[1]) + v(-.4, 0, 0), t7T8Disc=c(7) * v(0, 1, 1), t8T9Disc=c(8) * v(0, 1, 1)),
    extra=dict(W=dict(id=f"vertebraT{BAD}", hinge=np.round(hinge - ctr, 3).tolist(), up=up.round(5).tolist(), ant=ant.round(5).tolist(), H=round(H, 3), D=round(D, 3))), occ_types=("bone", "disc", "nerve"), ao_len=1.6)
