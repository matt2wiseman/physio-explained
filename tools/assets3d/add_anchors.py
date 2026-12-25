#!/usr/bin/env python3
"""Add catalogue anchors to baked scenes: finds each point on the scene's own geometry and writes it into the header of
assets/3d/scene-<id>.bin. Geometry bytes are copied unchanged. Run it again after rebaking one of these scenes.
Usage: python3 -I tools/assets3d/add_anchors.py [assets/3d]      (axes: x patient's left, y up, z front, cm)"""
import json, os, sys
import numpy as np

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../assets/3d")
v = lambda *a: np.array(a, float)
top = lambda q, d: q[np.argmax(q @ np.array(d, float))]                              # furthest vertex in a direction
near = lambda q, p: q[np.argmin(((q - p) ** 2).sum(1))]
band = lambda q, y, h=.6: q[np.abs(q[:, 1] - y) < h]
midy = lambda q: (q[:, 1].max() + q[:, 1].min()) / 2


def thigh_anterior(S, A):
    p, f, k, r = S("pelvis"), S("femur"), S("patella"), S("rectusFemoris")
    asis = top(p[p[:, 1] > midy(p)], (-.35, 0, 1)); sp = top(k, (0, 1, 0)); y = midy(f)
    return dict(asis=asis, aiis=top(band(p, asis[1] - 4, 1), (-.35, 0, 1)), midThighAnterior=top(band(r, y), (0, 0, 1)), femurShaftMid=top(band(f, y), (0, 0, 1)), superiorPolePatella=sp, quadricepsTendonInsertion=sp + v(0, .2, .3))


def lower_leg_anterior(S, A):
    f = S("fibula"); return dict(fibularHead=top(f, (0, 1, 0)), distalFibula=top(f[f[:, 1] < f[:, 1].min() + 2.5], (-1, 0, 0)), midShaftFibula=top(band(f, midy(f)), (-1, 0, 1)))


def knee_sagittal(S, A):
    t, m = S("patellarTendon"), S("meniscus"); m = m[m[:, 0] < A["jointCentre"][0] - 1]                    # the lateral meniscus faces the viewer
    return dict(patellarTendonMid=top(band(t, midy(t), .3), (0, 0, 1)), anteriorHornMeniscus=top(m, (0, 0, 1)), posteriorHornMeniscus=top(m, (0, 0, -1)))


def lumbar_sagittal(S, A):
    a, b, l3, sa = S("vertebraL4"), S("vertebraL5"), S("vertebraL3"), S("sacrum"); c4 = a[a[:, 2] > A["canalL4L5"][2] + 1.2]; c = (c4.max(0) + c4.min(0)) / 2
    return dict(parsL4=near(a, v(*A["parsL5"]) + a.mean(0) - b.mean(0)), l3BodyAnterior=top(l3, (0, 0, 1)), l4SuperiorEndplate=near(c4, v(c[0], c4[:, 1].max(), c[2])), spinousProcessL4=top(a, (0, 0, -1)), sacralPromontory=top(sa[sa[:, 1] > sa[:, 1].max() - 4], (0, .4, 1)))


def lumbar_axial(S, A):
    o = {}; e = S("posteriorElements")
    for side, g in (("Left", 1), ("Right", -1)):
        n = S("nerveRoot" + side); o["foraminal" + side] = n[np.abs(n[:, 0] * g - 2.1) < .25].mean(0)
        o["pars" + side] = near(e, v(1.75 * g, .3, -.9))
    return o


def cervical_sagittal(S, A):
    c, l, y = S("spinalCord"), S("anteriorLongitudinalLigament"), A["posteriorDiscC5C6"][1]; a, b = top(S("vertebraC7"), (0, 0, 1)), top(S("vertebraT1"), (0, 0, 1))
    return dict(dens=top(S("axis"), (0, 1, 0)), cervicothoracicJunction=(a + b) / 2 - v(0, 0, .5), cordC5C6=band(c, y, .3).mean(0), anteriorC5C6=top(band(l, y, .3), (0, 0, 1)))


def thorax_ribs(S, A):
    r, s, c = S("rib7"), S("sternum"), S("costalCartilage"); e = [top(S(f"rib{i}"), (0, 0, 1)) for i in (6, 7)]; b = r[r[:, 2] < np.median(r[:, 2])]
    return dict(rib7Angle=top(r, (0, 0, -1)), rib7Anterior=e[1], costochondralJunctions=near(c, e[0]), costovertebralJunction=top(b, (1, 0, .3)), sternalBorder=top(band(s, midy(s), 1), (-1, 0, 0)))


def brain_deep(S, A):
    c, n = S("cerebellum"), S("caudate"); o = {}
    for side, g in (("Left", 1), ("Right", -1)):
        q = c[c[:, 0] * g > 1.5]; o["cerebellum" + side] = near(q, v(3.6 * g, midy(q) - .3, q[:, 2].max()))
        o["caudate" + side] = (lambda m: near(m, v(*(m.mean(0)[:2]), m[:, 2].max())))(n[n[:, 0] * g > 0])
    return o


def head_trigeminal(S, A):
    n, t = S("greaterOccipitalNerve"), S("upperTrapezius"); d = np.array([((t - p) ** 2).sum(1).min() for p in n]); q = n[d < .35 ** 2]    # last contact with the muscle on the way up
    e = q[np.argmin(q[:, 2])]; return dict(greaterOccipitalExit=n[((n - e) ** 2).sum(1) < .35 ** 2].mean(0))


for fn in (head_trigeminal, brain_deep, thigh_anterior, lower_leg_anterior, knee_sagittal, lumbar_sagittal, lumbar_axial, cervical_sagittal, thorax_ribs):
    sid = fn.__name__.replace("_", "-"); path = os.path.join(OUT, f"scene-{sid}.bin")
    if len(sys.argv) > 2 and sid not in sys.argv[2:]: continue                                                # optional: only these scenes
    raw = open(path, "rb").read(); n = int.from_bytes(raw[:4], "little"); H = json.loads(raw[4:4 + n]); body = raw[4 + n:]
    P = np.ndarray((H["nv"], 3), "<i2", body, 0, (20, 2)) * H["scale"]; I = np.frombuffer(body, "<u4" if H["i32"] else "<u2", H["ni"], H["nv"] * 20)
    S = lambda i: P[np.unique(I[H["S"][i]["s"]:H["S"][i]["s"] + H["S"][i]["n"]])]
    new = {k: [round(float(x), 3) for x in p] for k, p in fn(S, H["A"]).items()}; H["A"].update(new); h = json.dumps(H, separators=(",", ":")).encode(); h += b" " * (-len(h) % 4)
    with open(path + ".tmp", "wb") as f: f.write(len(h).to_bytes(4, "little") + h + body)
    os.replace(path + ".tmp", path); print(sid, new)
