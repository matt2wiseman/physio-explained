#!/usr/bin/env python3
# NB: Z-Anatomy swaps the names of the upper and lower trapezius: "ascending_part" is the one that reaches the skull.
"""Bake assets/3d/scene-<id>.bin for every close-up scene from Z-Anatomy (CC BY-SA 4.0) + procedural extras.
usage: build_scenes.py <atlas prefix> <scenes.json> <out dir> [scene ids]"""
import sys, json, traceback, numpy as np
from scene_engine import *
A = Atlas(sys.argv[1]); CAT = json.load(open(sys.argv[2])); OUT = sys.argv[3]; ONLY = sys.argv[4:]
B = {}
def scene(f): B[f.__name__.replace("_", "-")] = f; return f
v = lambda *a: np.array(a, float)
lat = lambda p, d: p + Lt * d
def tube(s, i, pts, r, **k): s.add(i, band(pts, r * 2, r * 2, flare=0), axis=(pts[0], pts[-1]), **k)

# ---------------------------------------------------------------- upper limb
@scene
def shoulder_anterior(s):
    HC = A.get("S:humerus@cartilage")[0]; HC = HC[HC[:, 1] > HC[:, 1].max() - 8]; h = (HC.max(0) + HC.min(0)) / 2
    top = lambda q: q[:, 1] > h[1] - 14
    s.add("humerus", "S:humerus", keep=top, maxf=12000); s.add("scapula", "S:scapula", maxf=14000); s.add("clavicle", "S:clavicle")
    s.add("humeralCartilage", "S:humerus@cartilage", thick=.06, keep=top); s.add("glenoidCartilage", "S:scapula@cartilage", thick=.05); lb = A.get("J:glenoid_labrum")[0]; s.add("labrum", "J:glenoid_labrum", axis=(lb[np.argmax(lb[:, 1])], lb[np.argmin(lb[:, 1])]))
    gl = s.c("glenoidCartilage"); GT = s.ext("humerus", unit(Lt + Su * .6), (h, 5)); LT = s.ext("humerus", unit(An + Lt * .25), (h, 3.6)); 
    sm = s.A.get("M:supraspinatus_muscle")[0]; a, b = sm[np.argmax(sm[:, 0])], sm[np.argmin(sm[:, 0])]
    s.add("supraspinatus", "M:supraspinatus_muscle", axis=(a, b), part=(0, .74)); s.add("supraspinatusTendon", "M:supraspinatus_muscle", axis=(a, b), part=(.70, 1), target=.12)
    m = A.get("M:infraspinatus_muscle")[0]; s.add("infraspinatus", "M:infraspinatus_muscle", kind="muscle", axis=(m[np.argmax(m[:, 0])], m[np.argmin(m[:, 0])]))
    m = A.get("M:subscapularis_muscle")[0]; a, b = m[np.argmax(m[:, 0])], m[np.argmin(m[:, 0])]
    s.add("subscapularis", "M:subscapularis_muscle", axis=(a, b), part=(0, .74), ghost=.0); s.add("subscapularisTendon", "M:subscapularis_muscle", axis=(a, b), part=(.72, 1))
    m = A.get("M:long_head_of_biceps_brachii")[0]; a, b = m[np.argmax(m[:, 1])], m[np.argmin(m[:, 1])]
    s.add("longHeadBicepsTendon", "M:long_head_of_biceps_brachii", axis=(a, b), keep=lambda q: q[:, 1] > h[1] - 9.5, target=.1); s.add("biceps", ["M:long_head_of_biceps_brachii", "M:short_head_of_biceps_brachii"], axis=(a, b), keep=lambda q: q[:, 1] < h[1] - 8, ghost=.0, kind="muscle")
    s.add("deltoid", ["M:acromial_part_of_deltoid_muscle", "M:clavicular_part_of_deltoid_muscle", "M:scapular_spinal_part_of_deltoid_muscle"], ghost=0.)
    pm = ["M:clavicular_head_of_pectoralis_major_muscle", "M:sternocostal_head_of_pectoralis_major_muscle"]; m = np.concatenate([A.get(x)[0] for x in pm]); b = m[np.argmin(m[:, 0])]; a = m[np.argmax(m[:, 0])]
    s.add("pectoralisMajor", pm, axis=(a, b), keep=lambda q: q[:, 0] > b[0] + 4, ghost=0., kind="muscle"); s.add("pectoralisMajorTendon", pm, axis=(a, b), keep=lambda q: q[:, 0] < b[0] + 4.4, ghost=0., kind="tendon")
    s.add("capsule", "J:articular_capsule_of_glenohumeral_joint", axis=(gl, h), ghost=.0); s.add("ighl", "J:inferior_glenohumeral_ligament", axis=(gl, h)); s.add("coracoacromialLigament", "J:coraco_acromial_ligament")
    s.add("subacromialBursa", ["M:subacromial_bursa", "M:subdeltoid_bursa"], ghost=.0); s.add("axillaryNerve", "N:axillary_nerve"); s.add("radialNerve", "N:radial_nerve", ghost=.0)
    s.add("jointSpace", blob((h + gl) / 2 + v(0, -.5, .2), (2.3, 2.7, 2.2), rough=.12), ghost=0.)
    hr = np.abs(HC - h).max(); 
    s.write(OUT, (-.22, .10, 1), h + v(1.6, -.4, 0), 23, dict(greaterTuberosity=GT, lesserTuberosity=LT, bicipitalGroove=s.near("longHeadBicepsTendon", "humerus"), superiorLabrum=s.ext("labrum", Su), anteroinferiorLabrum=s.ext("labrum", unit(An + In)), posteriorLabrum=s.ext("labrum", Po),
        posterolateralHumeralHead=h + unit(v(-.55, .75, -.35)) * hr, anteromedialHumeralHead=h + unit(v(.5, .35, .8)) * hr, subcoracoidPosition=h + v(3.3, -2.6, 2.2), posteriorDislocationPosition=h + v(2.2, .2, -3.2), supraspinatusFootprint=GT + v(.5, .5, 0), criticalZone=s.at("supraspinatusTendon", .55), surgicalNeck=h + v(-1.0, -4.8, 0),
        pecMajorInsertion=s.ext("pectoralisMajorTendon", Lt), glenohumeralJointCentre=(h + gl) / 2, acromionUndersurface=s.near("subacromialBursa", "scapula"), coracoid=s.ext("scapula", An)))
@scene
def shoulder_girdle(s):
    s.add("sternum", ["S:manubrium_of_sternum", "S:body_of_sternum"]); s.add("clavicle", "S:clavicle", axis=(s.A.get("S:clavicle")[0][np.argmax(A.get("S:clavicle")[0][:, 0])], A.get("S:clavicle")[0][np.argmin(A.get("S:clavicle")[0][:, 0])]), target=.12, maxf=14000); s.add("firstRib", ["S:firstib" if "skeletal.firstib_r" in A.S else "S:first_rib", "S:second_rib", "S:costal_cartilage_of_first_rib", "S:costal_cartilage_of_second_rib"]); s.add("scapula", "S:scapula", maxf=12000)
    cl = s.V("clavicle"); le, me = cl[np.argmin(cl[:, 0])], cl[np.argmax(cl[:, 0])]; hum = A.get("S:humerus")[0]; hy = hum[:, 1].max()
    s.add("humerus", "S:humerus", keep=lambda q: q[:, 1] > hy - 9); s.add("acJointCapsule", "J:articular_capsule_of_acromioclavicular_joint", ghost=.0); s.add("acLigament", "J:acromioclavicular_ligament"); s.add("conoidLigament", "J:conoid_ligament"); s.add("trapezoidLigament", "J:trapezoid_ligament"); s.add("scjLigaments", ["J:anterior_sternoclavicular_ligament", "J:interclavicular_ligament"]); s.add("costoclavicularLigament", "J:costoclavicular_ligament")
    s.add("deltoid", ["M:acromial_part_of_deltoid_muscle", "M:clavicular_part_of_deltoid_muscle"], ghost=0.); s.add("trapezius", "M:ascending_part_of_trapezius_muscle", ghost=.0); s.add("sternocleidomastoid", "M:sternocleidomastoid_muscle", ghost=.35)
    s.add("subclavianVessels", ["C:right_subclavian_artery", "C:axillary_artery"], kind="artery"); s.add("brachialPlexus", ["N:superior_trunk_of_brachial_plexus", "N:middle_trunk_of_brachial_plexus", "N:inferior_trunk_of_brachial_plexus", "N:roots_of_brachial_plexus", "N:posterior_cord_of_brachial_plexus", *["N:" + k.split(".")[1][:-2] for k in A.S if k.startswith("nervous") and k.endswith("_r") and "cord" in k and "brachial" in k and "posterior" not in k]])
    s.write(OUT, (-.12, .22, 1), (le + me) / 2 + v(.6, -1.6, 0), 27, dict(acJoint=s.near("clavicle", "acLigament"), scJoint=me, distalClavicle=le + v(1.5, 0, 0), midshaftClavicle=s.at("clavicle", .52), medialClavicle=me + v(-2, 0, 0), coracoid=s.near("conoidLigament", "scapula"), acromion=le + v(-1.2, -.3, 0), shoulderTip=s.ext("scapula", Lt), retrosternal=me + Po * 2))
def elbow(s):
    s.add("humerus", "S:humerus", keep=lambda q: q[:, 1] < E[1] + 16, maxf=12000, target=.13)
@scene
def elbow_lateral(s):
    hv = A.get("S:humerus")[0]; y0 = hv[:, 1].min(); d = hv[hv[:, 1] < y0 + 5]; le, me = d[np.argmin(d[:, 0])], d[np.argmax(d[:, 0])]; E = (le + me) / 2 + v(0, -1, 0)
    for n in ("humerus", "ulna", "radius"): s.add(n, "S:" + n, maxf=12000, target=.13)
    rv = s.V("radius"); rh = rv[rv[:, 1] > rv[:, 1].max() - 1.2].mean(0)
    for n, m in dict(ecrb="extensor_carpi_radialis_brevis", ecrl="extensor_carpi_radialis_longus", extensorDigitorum="extensor_digitorum", anconeus="anconeus_muscle", supinator="supinator", brachioradialis="brachioradialis_muscle").items(): s.add(n, "M:" + m, ghost=.0 if n != "ecrb" else .9, kind="muscle", keep=lambda q: q[:, 1] > E[1] - 15)
    s.add("triceps", ["M:lateral_head_of_triceps_brachii", "M:long_head_of_triceps_brachii", "M:medial_head_of_triceps_brachii"], ghost=.0)
    s.add("commonExtensorTendon", band([le, le + v(-.35, -1.5, .5), rh + v(-1.5, -2.2, .9)], .95, .28, flat=Lt, flare=.1), axis=(le, rh), ghost=0.); s.add("radialCollateralLigament", "J:radial_collateral_ligament", axis=(le, rh)); s.add("annularLigament", "J:annular_ligament_ofadius" if "joints.annular_ligament_ofadius_r" in A.S else "J:annular_ligament_of_radius")
    uv = s.V("ulna"); cr = uv[np.argmin(np.linalg.norm(uv - (rh + v(.6, -2.6, -1.0)), axis=1))]; s.add("lucl", band([le + v(0, -.2, -.2), rh + v(-1.25, -.4, -1.0), cr], .6, .22, flat=Lt), axis=(le, cr))
    ol = uv[np.argmax(uv[:, 1] - uv[:, 2] * .6)]; olp = uv[uv[:, 1] > uv[:, 1].max() - 2.5]; olp = olp[np.argmin(olp[:, 2])]
    s.add("tricepsTendon", band([olp + v(0, 6, .4), olp + v(0, 2.5, .1), olp + v(0, -.2, .1)], 2., .4, flat=Po), axis=(olp + Su * 6, olp)); s.add("radialNerve", "N:radial_nerve", ghost=.0); s.add("posteriorInterosseousNerve", ["N:deep_branch_of_radial_nerve", "N:posterior_interosseous_nerve_of_forearm"], ghost=.0)
    s.add("olecranonBursa", blob(olp + v(0, -1.0, -.55), (1.0, 1.8, .5), rough=.08), ghost=.0); cap = s.near("humerus", rh[None] + v(0, .8, 0)); s.add("capitellarCartilage", "S:humerus@cartilage", thick=.05, keep=lambda q: q[:, 0] < rh[0] + 1.1); s.add("jointSpace", blob(E + v(0, .1, 0), (2.9, 1.9, 1.5), rough=.15), ghost=0.)
    s.write(OUT, (-1, .06, .22), E + v(0, -.4, .2), 21, dict(lateralEpicondyle=le, ecrbOrigin=le + v(0, -.3, .3), capitellum=cap, radialHead=rh, radialNeck=rh + In * 1.8, olecranon=olp, olecranonTip=olp, radiocapitellarJoint=rh + Su * .8, radialHeadDislocatedPosition=rh + v(-.2, -1.3, .5), olecranonFossa=E + v(0, 2.6, -1.0), supracondylarRegion=E + Su * 3.4))
@scene
def elbow_medial(s):
    hv = A.get("S:humerus")[0]; y0 = hv[:, 1].min(); d = hv[hv[:, 1] < y0 + 5]; le, me = d[np.argmin(d[:, 0])], d[np.argmax(d[:, 0])]; E = (le + me) / 2 + v(0, -1, 0)
    for n in ("humerus", "ulna", "radius"): s.add(n, "S:" + n, maxf=12000, target=.13)
    uv = s.V("ulna"); rv = s.V("radius"); olp = uv[uv[:, 1] > uv[:, 1].max() - 2.5]; olp = olp[np.argmin(olp[:, 2])]; sub = uv[np.argmin(np.linalg.norm(uv - (me + v(-.7, -3.0, .6)), axis=1))]
    s.add("uclAnterior", band([me + v(-.2, -.4, .1), (me + sub) / 2 + v(.25, 0, .1), sub], .85, .28, flat=Md), axis=(me, sub)); s.add("uclPosterior", band([me + v(-.2, -.4, -.2), me + v(-.2, -1.5, -1.0), sub + v(-.1, .5, -1.2)], .8, .2, flat=Md)); s.add("ulnarNerve", "N:ulnar_nerve"); s.add("medianNerve", "N:median_nerve", ghost=.0)
    un = s.V("ulnarNerve"); un = un[np.argmin(np.linalg.norm(un - (me + v(-.3, -.6, -1.)), axis=1))]
    s.add("osborneLigament", band([me + v(0, -.4, -.4), un + v(.35, 0, -.35), olp + v(.3, -.8, .3)], 1.1, .14, flat=unit(Md + Po)), axis=(me, olp))
    fl = ["M:superficial_head_of_pronator_teres", "M:flexor_carpi_radialis", "M:palmaris_longus_muscle", "M:humero_ulnar_head_of_flexor_digitorum_superficialis", "M:humeral_head_of_flexor_carpi_ulnaris"]
    s.add("commonFlexorTendon", band([me, me + v(.15, -1.6, .5), me + v(-.4, -4., 1.4)], 1.1, .32, flat=Md, flare=.1), axis=(me, me + In * 4), ghost=0.); s.add("flexorPronatorMass", fl, kind="muscle", ghost=.0, keep=lambda q: q[:, 1] < me[1] - 2.2); s.add("pronatorTeres", fl[0], kind="muscle", ghost=0.); s.add("flexorCarpiUlnaris", ["M:humeral_head_of_flexor_carpi_ulnaris", "M:ulnar_head_of_flexor_carpi_ulnaris"], kind="muscle", ghost=0.)
    m = A.get("M:long_head_of_biceps_brachii")[0]; b = m[np.argmin(m[:, 1])]; rt = rv[np.argmin(np.linalg.norm(rv - b, axis=1))]
    s.add("biceps", ["M:long_head_of_biceps_brachii", "M:short_head_of_biceps_brachii"], kind="muscle", axis=(m[np.argmax(m[:, 1])], b), keep=lambda q: q[:, 1] > rt[1] + 6.5, ghost=0.); s.add("distalBicepsTendon", ["M:long_head_of_biceps_brachii", "M:short_head_of_biceps_brachii"], kind="tendon", axis=(b + Su * 7, b), keep=lambda q: q[:, 1] < rt[1] + 7, ghost=0.); s.add("brachialis", "M:brachialis_muscle", kind="muscle", ghost=0.); s.add("triceps", ["M:medial_head_of_triceps_brachii", "M:long_head_of_triceps_brachii"], ghost=0.)
    s.add("jointSpace", blob(E, (2.9, 1.8, 1.5), rough=.15), ghost=0.)
    s.write(OUT, (1, .06, .25), E + v(0, -.6, .2), 21, dict(medialEpicondyle=me, sublimeTubercle=sub, olecranon=olp, cubitalTunnel=un, radialTuberosity=rt, commonFlexorOrigin=me + v(0, -.4, .3), medialJointLine=me + In * 2, uclMid=s.at("uclAnterior", .5), posteriorDislocationPosition=s.c("ulna") * 0 + olp + v(0, 2.6, -2.8), coronoid=sub + An))
@scene
def wrist_hand(s):
    for a, b in dict(radius="S:radius", ulna="S:ulna", scaphoid="S:scaphoid_bone", lunate="S:lunate_bone", triquetrum="S:triquetrum_bone", pisiform="S:pisiform_bone", trapezium="S:trapezium_bone", trapezoid="S:trapezoid_bone", capitate="S:capitate_bone", hamate="S:hamate_bone").items(): s.add(a, b, target=.09, maxf=7000)
    for i, o in enumerate(["first", "second", "third", "fourth", "fifth"]): s.add(f"metacarpal{i+1}", f"S:{o}_metacarpal_bone", target=.12, maxf=4000)
    s.add("phalanges", [f"S:{p}_phalanx_of_{f}_finger_of_hand" for f in ("first", "second", "third", "fourth", "fifth") for p in ("proximal", "middle", "distal") if not (f == "first" and p == "middle")], target=.14, maxf=9000)
    ca = s.c("capitate"); up = unit(s.V("radius")[np.argmax(s.V("radius")[:, 1])] - ca); mc = s.c("metacarpal3"); pal = unit(s.c("pisiform") - s.c("triquetrum")); rad = unit(np.cross(up, pal)); rad = rad * (1 if rad @ (s.c("trapezium") - s.c("hamate")) > 0 else -1); pal = unit(np.cross(rad, up)) * (1 if np.cross(rad, up) @ pal > 0 else -1)
    wr = lambda q: ((q - ca) @ up) < 9
    s.add("tfcc", "J:articular_disc_of_distaladio_ulnar_joint" if any("distaladio" in k for k in A.S) else "J:articular_disc_of_distal_radio_ulnar_joint", kind="cartilage", target=.07); s.add("scapholunateLigament", "J:scapholunate_interosseous_ligament", target=.07); s.add("lunotriquetralLigament", "J:lunotriquetral_interosseous_ligament", target=.07)
    ra = (s.ext("trapezium", pal) + s.ext("scaphoid", unit(pal - up * .4))) / 2; ub = (s.ext("hamate", pal) + s.ext("pisiform", unit(pal + rad * .5))) / 2; md = (ra + ub) / 2 + pal * .75; s.add("flexorRetinaculum", band([ra, ra * .6 + md * .4 + pal * .25, md, ub * .6 + md * .4 + pal * .25, ub], 2.5, .22, flat=pal, flare=.05, n=64, m=28), kind="ligament", axis=(ra, ub), ghost=.0, target=.07); s.add("medianNerve", ["N:median_nerve", "N:common_palmar_digital_branches_of_median_nerve"], keep=wr); s.add("ulnarNerve", ["N:ulnar_nerve", "N:superficial_branch_of_ulnar_nerve"], keep=wr, ghost=.0); s.add("radialArtery", "C:radial_artery", keep=wr, kind="artery", ghost=.0); s.add("ulnarArtery", "C:ulnar_artery", keep=wr, kind="artery", ghost=0.)
    s.add("flexorTendons", ["M:flexor_digitorum_profundus", "M:humero_ulnar_head_of_flexor_digitorum_superficialis"], kind="tendon", keep=lambda q: ((q - ca) @ up) < 10, ghost=.0, maxf=14000)
    R = s.V("radius"); dr = R[((R - ca) @ up) < 5]; rs = dr[np.argmin(dr @ up - (dr @ rad) * .7)]; U = s.V("ulna"); us = U[np.argmin(U @ up)]; w2 = lambda q: (((q - ca) @ up) < 6.5)
    s.add("aplTendon", "M:abductor_pollicis_longus", kind="tendon", keep=w2, ghost=0.); s.add("epbTendon", "M:extensor_pollicis_brevis", kind="tendon", keep=w2, ghost=0.); s.add("firstDorsalCompartment", "M:tendon_sheath_abd_pollicis_longus_ext_pollicis_brevis", ghost=0.); s.add("ecuTendon", ["M:humeral_head_of_extensor_carpi_ulnaris", "M:ulnar_head_of_extensor_carpi_ulnaris"], kind="tendon", keep=w2, ghost=0.); s.add("ecuSubsheath", "M:tendon_sheath_of_extensor_carpi_ulnaris", ghost=0.); s.add("fcrTendon", "M:flexor_carpi_radialis", kind="tendon", keep=w2, ghost=0.)
    s.add("thenarMuscles", ["M:abductor_pollicis_brevis", "M:opponens_pollicis_muscle", "M:superficial_head_of_flexor_pollicis_brevis"], ghost=.0); s.add("hypothenarMuscles", ["M:abductor_digiti_minimi_of_hand", "M:flexor_digiti_minimi_of_hand"], ghost=0.)
    ct = md - pal * .9; s.add("carpalTunnel", blob(ct, (1.35, .75, 2.3), ax=[rad, pal, up], rough=.05), ghost=0.); s.add("guyonsCanal", blob(s.c("pisiform") + rad * .9, (.5, .4, 1.2), ax=[rad, pal, up]), ghost=0.)
    sc = s.V("scaphoid"); scd = unit(s.c("trapezium") - s.c("lunate")); sp = sc[np.argmin(sc @ scd)]; sd = sc[np.argmax(sc @ scd)]; m5 = s.V("metacarpal5"); 
    s.write(OUT, pal + rad * .12, ca + up * .9, 22, dict(distalRadiusMetaphysis=s.on("radius", rs + up * 3.2 - rad * 1.0 + pal), radialStyloid=rs, ulnarStyloid=us, scaphoidWaist=(sp + sd) / 2, scaphoidProximalPole=sp, scaphoidDistalPole=sd, anatomicalSnuffbox=(rs + s.c("trapezium")) / 2 + rad * .5, scapholunateInterval=s.near("scaphoid", "lunate"), hookOfHamate=s.c("hamate") + pal * 1, fifthMetacarpalNeck=m5[np.argsort(m5 @ up)[:60]].mean(0) + up * 1.0,
        firstMetacarpalBase=s.near("metacarpal1", "trapezium"), carpalTunnelEntrance=ct, lunate=s.c("lunate"), foveaUlnar=us + rad * .6, dorsalRadiusTilt=rs + up * 1.5 - pal * 1.2 - rad * 1, firstDorsalCompartmentRegion=rs + up * 1.2 + rad * .3), up=up, dirs=dict(proximal=up, distal=-up, palmar=pal, volar=pal, dorsal=-pal, radial=rad, ulnar=-rad, lateral=rad, medial=-rad, anterior=pal, posterior=-pal, superior=up, inferior=-up))
def fingerframe(f):
    P = [A.get(f"S:{p}")[0] for p in (f"{f}_metacarpal_bone", f"proximal_phalanx_of_{f}_finger_of_hand", f"middle_phalanx_of_{f}_finger_of_hand", f"distal_phalanx_of_{f}_finger_of_hand")]
    return P
@scene
def finger_lateral(s):
    mc, pp, mp, dp = fingerframe("third"); s.add("metacarpal", "S:third_metacarpal_bone", target=.07); 
    for a, b in (("proximalPhalanx", "proximal"), ("middlePhalanx", "middle"), ("distalPhalanx", "distal")): s.add(a, f"S:{b}_phalanx_of_third_finger_of_hand", target=.05, maxf=9000)
    J1, J2, J3 = s.near("metacarpal", "proximalPhalanx"), s.near("proximalPhalanx", "middlePhalanx"), s.near("middlePhalanx", "distalPhalanx"); d = unit(J3 - J1); tip = s.ext("distalPhalanx", d)
    other = A.get("S:second_metacarpal_bone")[0].mean(0) - A.get("S:fourth_metacarpal_bone")[0].mean(0); sd = unit(other - d * (other @ d)); pal = unit(np.cross(d, sd)); pi = A.get("S:pisiform_bone")[0].mean(0) - A.get("S:capitate_bone")[0].mean(0); pal = pal * (1 if pal @ pi > 0 else -1); dor = -pal
    r = lambda j, k: np.percentile((s.V(k) - j) @ pal, 98)
    q = lambda p, h: p + dor * h; w = lambda p, h: p + pal * h
    mid1, mid2 = (J1 + J2) / 2, (J2 + J3) / 2
    s.add("extensorHood", band([q(J1 - d * 2.2, .75), q(J1, .95), q(mid1, .62), q(J2 - d * .8, .68)], .95, .13, flat=dor, flare=0), axis=(J1 - d * 2.2, J2)); s.add("centralSlip", band([q(J2 - d * .9, .70), q(J2, .72), q(J2 + d * .45, .55)], .5, .13, flat=dor), axis=(J2 - d, J2 + d)); s.add("lateralBands", band([q(J2 - d * 1.0, .55) + sd * .35, q(J2, .40) + sd * .62, q(mid2, .45) + sd * .38, q(J3 - d * .7, .47)], .26, .1, flat=sd, flare=0), axis=(J2 - d, J3)); s.add("terminalExtensorTendon", band([q(J3 - d * 1.0, .47), q(J3, .52), q(J3 + d * .3, .42)], .42, .11, flat=dor), axis=(J3 - d, J3 + d))
    s.add("fdpTendon", band([w(J1 - d * 4.5, 1.0), w(J1 - d * 1.5, 1.05), w(J1, 1.0), w(mid1, .80), w(J2, .85), w(mid2, .62), w(J3, .62), w(J3 + d * .55, .30)], .42, .26, flat=pal, flare=.1), axis=(J1 - d * 4.5, J3 + d)); s.add("fdsTendon", band([w(J1 - d * 4.5, 1.32), w(J1 - d * 1.5, 1.37), w(J1, 1.30), w(mid1, 1.02), w(J2 - d * .3, 1.0) + sd * .1, w(J2 + d * .9, .5) + sd * .22], .46, .18, flat=pal, flare=0), axis=(J1 - d * 4.5, J2 + d))
    s.add("volarPlate", band([w(J2 - d * .55, .55), w(J2, .62), w(J2 + d * .3, .5)], .75, .18, flat=pal), axis=(J2 - d, J2 + d)); s.add("collateralLigament", band([J2 - d * .35 + dor * .1 + sd * .55, J2 + d * .4 + pal * .25 + sd * .55], .4, .13, flat=sd), axis=(J2 - d, J2 + d))
    def ring(i, p, h, wd, **k): a = np.linspace(-2.05, 2.05, 13); s.add(i, band([p + pal * (h * np.cos(x)) + sd * (.46 * np.sin(x)) for x in a], wd, .10, flat=lambda c: c - p - d * ((c - p) @ d), flare=0), axis=(p + sd, p - sd), **k)
    ring("a1Pulley", J1, 1.52, .9); ring("a2Pulley", mid1 - d * .3, 1.24, 1.5); ring("a4Pulley", mid2, .84, .65); s.add("flexorSheath", band([w(J1 - d * 1.2, 1.18), w(J1, 1.14), w(mid1, .9), w(J2, .92), w(mid2, .64), w(J3 + d * .1, .6)], 1.0, .72, flat=pal, flare=0), kind="membrane", ghost=.0, axis=(J1 - d * 2, J3)); s.add("digitalNerve", band([w(J1 - d * 4, 1.0) + sd * .75, w(J1, .75) + sd * .8, w(mid1, .5) + sd * .72, w(J2, .45) + sd * .74, w(J3, .35) + sd * .6, tip + pal * .2 + sd * .3], .14, .14, flare=0), axis=(J1 - d * 4, tip))
    s.write(OUT, sd * 1 + dor * .22, (J1 + tip) / 2 + pal * .1 - d * .3, 13.5, dict(dipJoint=J3, pipJoint=J2, mcpJoint=J1, distalPhalanxBaseDorsal=q(J3 + d * .3, .4), distalPhalanxBaseVolar=w(J3 + d * .45, .35), a2PulleyRegion=w(mid1, 1), a1PulleyRegion=w(J1, 1.4), fdpRetractedPosition=w(J1 - d * 1.6, 1.1), middlePhalanxBaseDorsal=q(J2 + d * .4, .5), middlePhalanxBaseVolar=w(J2 + d * .4, .5), proximalPhalanxShaft=mid1), up=dor, dirs=dict(dorsal=dor, volar=pal, palmar=pal, proximal=-d, distal=d, posterior=dor, anterior=pal, superior=dor, inferior=pal, lateral=sd, medial=-sd))
@scene
def thumb(s):
    for a, b in dict(trapezium="S:trapezium_bone", metacarpal1="S:first_metacarpal_bone", proximalPhalanx1="S:proximal_phalanx_of_first_finger_of_hand", distalPhalanx1="S:distal_phalanx_of_first_finger_of_hand").items(): s.add(a, b, target=.07, maxf=9000)
    J0, J1, J2 = s.near("trapezium", "metacarpal1"), s.near("metacarpal1", "proximalPhalanx1"), s.near("proximalPhalanx1", "distalPhalanx1"); d = unit(J2 - J0); ix = A.get("S:second_metacarpal_bone")[0].mean(0) - J1; ul = unit(ix - d * (ix @ d)); e = A.get("M:extensor_pollicis_brevis")[0]; e = e[np.argsort(np.linalg.norm(e - J1, axis=1))[:30]].mean(0) - J1; dor = unit(e - d * (e @ d) - ul * (e @ ul)); 
    s.add("uclThumb", band([J1 - d * .75 + ul * .75 + dor * .15, J1 + ul * .98, J1 + d * .55 + ul * .78 - dor * .25], .62, .2, flat=ul), axis=(J1 - d, J1 + d)); s.add("rclThumb", band([J1 - d * .75 - ul * .75 + dor * .15, J1 - ul * .95, J1 + d * .55 - ul * .75 - dor * .25], .6, .2, flat=ul), axis=(J1 - d, J1 + d)); s.add("volarPlateThumb", band([J1 - d * .6 - dor * .7, J1 - dor * .78, J1 + d * .4 - dor * .6], .9, .2, flat=dor))
    s.add("adductorAponeurosis", band([J1 + d * .9 + ul * 1.05 - dor * .9, J1 + d * .75 + ul * 1.12, J1 + d * .8 + ul * .5 + dor * .72], 1.5, .1, flat=ul, flare=0), axis=(J1 + ul - dor, J1 + dor)); s.add("anteriorObliqueLigament", band([J0 - d * .5 - dor * .6 + ul * .5, J0 + d * .6 - dor * .7 + ul * .6], .7, .22, flat=dor), axis=(J0 - d, J0 + d)); s.add("cmcCapsule", band([J0 - d * .6, J0, J0 + d * .6], 1.9, 1.7, flat=dor, flare=-.12), kind="membrane", axis=(J0 - d, J0 + d), ghost=.25)
    K = lambda q: (np.abs((q - J1) @ d) < 9); s.add("aplTendon", "M:abductor_pollicis_longus", kind="tendon", keep=K); s.add("eplTendon", "M:extensor_pollicis_longus", kind="tendon", keep=K); s.add("epbTendon", "M:extensor_pollicis_brevis", kind="tendon", keep=K)
    s.write(OUT, unit(ul * .8 + dor * .6), (J0 + J2) / 2 + d * .3, 13.5, dict(mcpJointUlnar=J1 + ul * .95, proximalPhalanxBaseUlnar=J1 + d * .55 + ul * .75, metacarpalHeadUlnar=J1 - d * .6 + ul * .8, cmcJoint=J0, stenerPosition=J1 - d * .7 + ul * 1.5 + dor * .3, firstMetacarpalBaseVolarUlnar=J0 + d * .4 - dor * .6 + ul * .5), up=unit(-np.cross(d, unit(ul * .8 + dor * .6))) * 1., dirs=dict(proximal=-d, distal=d, ulnar=ul, radial=-ul, medial=ul, lateral=-ul, dorsal=dor, volar=-dor, palmar=-dor))

# ---------------------------------------------------------------- hip & thigh
def hipbase(s, f=1):
    fv = A.get("S:femur")[0]; hc = A.get("S:femur@cartilage")[0]; hc = hc[hc[:, 1] > fv[:, 1].max() - 8]; h = (hc.max(0) + hc.min(0)) / 2; return fv, h
@scene
def hip_anterior(s):
    fv, h = hipbase(s); s.add("pelvis", ["S:hip_bone"], maxf=16000, target=.2); s.add("femur", "S:femur", keep=lambda q: q[:, 1] > h[1] - 17, maxf=12000, target=.18); s.add("femoralHead", "S:femur@cartilage", keep=lambda q: q[:, 1] > h[1] - 5, thick=.05, target=.14); s.add("labrum", "J:acetabular_labrum", target=.12, axis=(h + unit(An + Su * .8 + Lt * .5) * 2.8, h - unit(An + Su * .8) * 2.8)); s.add("hipCartilage", "S:hip_bone@cartilage", keep=lambda q: np.linalg.norm(q - h, axis=1) < 4.5, thick=.05)
    s.add("capsule", ["J:articular_capsule_of_hip_joint"], ghost=0., axis=(h, h + v(-3, -3, 0))); s.add("pubicSymphysis", "J:interpubic_disc", kind="cartilage"); s.add("jointSpace", blob(h + v(-1., -.6, .3), (3.4, 3.2, 3.1), rough=.08), ghost=0.)
    gt = s.ext("femur", unit(Lt + Su * .25)); lt = fv[(fv[:, 1] < h[1] - 4) & (fv[:, 1] > h[1] - 9)]; lt = lt[np.argmax(lt[:, 0] - lt[:, 2] * .3)]
    ip = ["M:iliacus_muscle", "M:psoas_major"]; s.add("iliopsoas", ip, kind="muscle", axis=(h + Su * 20, lt), keep=lambda q: q[:, 1] > h[1] - .5, ghost=0.); s.add("iliopsoasTendon", ip, kind="tendon", axis=(h + Su * 3, lt), keep=lambda q: q[:, 1] < h[1] + .5, ghost=.0); s.add("iliopsoasBursa", "M:iliopectineal_bursa", ghost=0.)
    m = A.get("M:adductor_longus")[0]; o = m[np.argmax(m[:, 1])]; s.add("adductorLongus", "M:adductor_longus", axis=(o, m[np.argmin(m[:, 1])]), kind="muscle", keep=lambda q: np.linalg.norm(q - o, axis=1) > 2.6, ghost=0.); s.add("adductorLongusTendon", "M:adductor_longus", kind="tendon", axis=(o, o + In * 4), keep=lambda q: np.linalg.norm(q - o, axis=1) < 3.1, ghost=0., target=.1)
    s.add("gracilis", "M:gracilis_muscle", ghost=0.); s.add("pectineus", "M:pectineus_muscle", ghost=0.); s.add("rectusFemoris", "M:rectus_femoris_muscle", ghost=0.); s.add("sartorius", "M:sartorius_muscle", ghost=0.); s.add("rectusAbdominis", "M:rectus_abdominis_muscle", ghost=0.); s.add("inguinalLigament", "M:inguinal_ligament", ghost=.0); s.add("femoralNerve", "N:femoral_nerve", ghost=0.); s.add("obturatorNerve", "N:obturator_nerve", ghost=0.)
    iv = A.get("M:inguinal_ligament")[0]; a, b = iv[np.argmin(iv[:, 0])], iv[np.argmax(iv[:, 0])]; dr, sr = a * .5 + b * .5 + v(0, .9, .1), b + v(-.7, .9, .4); s.add("inguinalCanal", band([dr, (dr + sr) / 2 + v(0, .1, .3), sr], 1.3, .9, flare=0), kind="fluid", ghost=0.)
    nx = unit(v(-.76, -.62, -.15)); nk = h + nx * 3.2; e1 = unit(np.cross(nx, An)); s.add("proximalFemoralPhysis", blob(h + nx * 1.35, (2.12, .16, 2.12), ax=[e1, nx, np.cross(e1, nx)], rough=.1), kind="physis", ghost=0.)
    s.write(OUT, (-.12, .06, 1), h + v(1.8, .2, 0), 27, dict(adductorLongusMTJ=o + v(-.8, -3.4, .0), adductorLongusOrigin=o, pubicBody=o + v(.7, .8, .2), headNeckJunction=h + unit(v(-.7, .45, .6)) * 2.4, anterosuperiorLabrum=s.ext("labrum", unit(An + Su * .8)), femoralNeckInferior=nk + v(.9, -1.1, 0), femoralNeckSuperior=nk + v(-.9, 1.1, 0), greaterTrochanter=gt, subcapital=h + nx * 2.3, iliopectinealEminence=s.ext("pelvis", unit(An * 1 + Su * .2), (h + v(1.5, 3, 2), 3)), superficialInguinalRing=sr, posteriorDislocationPosition=h + v(-1.0, 3.6, -3.4), acetabularRim=s.ext("labrum", unit(Lt + Su))))
@scene
def hip_lateral(s):
    fv, h = hipbase(s); s.add("pelvis", "S:hip_bone", maxf=14000, target=.2); s.add("femur", "S:femur", keep=lambda q: q[:, 1] > h[1] - 18, maxf=12000, target=.18); gt = fv[fv[:, 1] > h[1] - 8]; gt = gt[np.argmin(gt[:, 0])]
    ins = {}
    for n, mm in dict(gluteusMedius="gluteus_medius_muscle", gluteusMinimus="gluteus_minimus_muscle").items():
        m = A.get("M:" + mm)[0]; i = ins[n] = m[np.argsort(np.linalg.norm(m - (gt + v(.2, 1.4, 0)), axis=1))[:8]].mean(0); s.add(n, "M:" + mm, kind="muscle", axis=(i + Su * 14, i), keep=lambda q: np.linalg.norm(q - i, axis=1) > 4.6, ghost=.92 if n == "gluteusMedius" else 0.); s.add(n + "Tendon", "M:" + mm, kind="tendon", axis=(i + Su * 5, i), keep=lambda q: np.linalg.norm(q - i, axis=1) < 5.0, target=.12, ghost=None if n == "gluteusMedius" else 0.)
    s.add("gluteusMaximus", "M:gluteus_maximus_muscle", ghost=.0); s.add("tensorFasciaeLatae", "M:tensor_fasciae_latae", ghost=.0); s.add("itBand", "M:iliotibial_tract", ghost=.18); s.add("trochantericBursa", blob(gt + v(-.45, -.4, -.5), (.55, 2.0, 1.5), rough=.08), ghost=0.); s.add("subgluteusMediusBursa", "M:trochanteric_bursa_of_gluteus_medius_muscle", ghost=0.)
    s.write(OUT, (-1, .08, .25), gt + v(0, 3.2, 0), 32, dict(itbOverTrochanter=gt + v(-.8, 0, 0), greaterTrochanter=gt, lateralFacet=ins["gluteusMedius"] + v(-.2, .9, 0)))
@scene
def hip_posterior(s):
    fv, h = hipbase(s); s.add("pelvis", "S:hip_bone", maxf=14000, target=.2); s.add("sacrum", "S:sacrum", maxf=9000, target=.2); s.add("femur", "S:femur", keep=lambda q: q[:, 1] > h[1] - 18, maxf=10000, target=.18)
    for n, m, g in (("piriformis", "piriformis_muscle", None), ("obturatorInternus", "obturator_internus", None), ("quadratusFemoris", "quadratus_femoris_muscle", None), ("gluteusMaximus", "gluteus_maximus_muscle", 0.)): s.add(n, "M:" + m, ghost=g)
    s.add("gemelli", ["M:superior_gemellus_muscle", "M:inferior_gemellus_muscle"]); s.add("sacrotuberousLigament", "J:sacrotuberous_ligament"); s.add("sacrospinousLigament", "J:sacrospinous_ligament"); s.add("sciaticNerve", ["N:sciatic_nerve"], axis=(h + Su * 6, h + In * 30)); s.add("posteriorSIJLigaments", "J:posterior_sacro_iliac_ligament"); s.add("sacroiliacJoint", "J:interosseous_sacro_iliac_ligament", kind="membrane")
    m = A.get("M:semimembranosus_muscle")[0]; it = m[np.argmax(m[:, 1])]; s.add("proximalHamstringTendon", ["M:semimembranosus_muscle", "M:long_head_of_biceps_femoris"], kind="tendon", keep=lambda q: q[:, 1] > it[1] - 9)
    s.write(OUT, (-.18, .06, -1), h + v(3.6, 1.2, 0), 33, dict(ischiofemoralSpace=(it + h) / 2 + v(-1.5, -2, -1), piriformisSciaticCrossing=s.near("piriformis", "sciaticNerve"), ischialTuberosity=it, greaterTrochanter=fv[np.argmin(fv[:, 0])]))
@scene
def thigh_posterior(s):
    fv, h = hipbase(s); s.add("pelvis", "S:hip_bone", maxf=10000, target=.25); s.add("femur", "S:femur", maxf=9000, target=.25); s.add("tibia", "S:tibia", maxf=6000, target=.25); s.add("fibula", "S:fibula", maxf=4000, target=.25)
    m = A.get("M:long_head_of_biceps_femoris")[0]; it = m[np.argmax(m[:, 1])]; ins = m[np.argmin(m[:, 1])]; hh = it[1] - ins[1]
    s.add("bicepsFemorisLong", "M:long_head_of_biceps_femoris", kind="muscle", axis=(it, ins), keep=lambda q: (q[:, 1] < it[1] - 6) & (q[:, 1] > ins[1] + 7), maxf=12000); s.add("bicepsFemorisTendon", "M:long_head_of_biceps_femoris", kind="tendon", axis=(ins + Su * 8, ins), keep=lambda q: q[:, 1] < ins[1] + 7.6); s.add("bicepsFemorisShort", "M:short_head_of_biceps_femoris", kind="muscle"); s.add("semimembranosus", "M:semimembranosus_muscle", kind="muscle", keep=lambda q: q[:, 1] < it[1] - 6); s.add("semitendinosus", "M:semitendinosus_muscle", kind="muscle", keep=lambda q: q[:, 1] < it[1] - 6)
    s.add("proximalHamstringTendon", ["M:long_head_of_biceps_femoris", "M:semimembranosus_muscle", "M:semitendinosus_muscle"], kind="tendon", axis=(it, it + In * 9), keep=lambda q: q[:, 1] > it[1] - 6.6, target=.16); c = lambda f: s.at("bicepsFemorisLong", f); s.add("bflhCentralTendon", band([it + In * 6, c(.12) + Po * 1.15, c(.32) + Po * 1.5, c(.52) + Po * 1.35], .75, .3, flat=Po, flare=0, taper=-.1), axis=(it, c(.55)))
    s.add("adductorMagnus", "M:adductor_magnus", kind="muscle", ghost=.0); s.add("gluteusMaximus", "M:gluteus_maximus_muscle", ghost=.0); s.add("sciaticNerve", ["N:sciatic_nerve", "N:tibial_nerve", "N:common_fibular_nerve"], axis=(it + Su * 6, ins)); s.add("ischialBursa", "M:sciatic_bursa_of_gluteus_maximus_muscle", ghost=0.)
    s.write(OUT, (-.18, .05, -1), it + v(-2.5, -11, 0), 52, dict(bflhProximalMTJ=c(.18) + Po * 1.2, proximalTendonInsertion=it, ischialTuberosity=it))
@scene
def thigh_anterior(s):
    fv, h = hipbase(s); s.add("pelvis", "S:hip_bone", maxf=10000, target=.25); s.add("femur", "S:femur", maxf=9000, target=.25); s.add("patella", "S:patella"); p = s.c("patella")
    m = A.get("M:rectus_femoris_muscle")[0]; o = m[np.argmax(m[:, 1])]; s.add("rectusFemoris", "M:rectus_femoris_muscle", kind="muscle", axis=(o, p), keep=lambda q: (q[:, 1] < o[1] - 6) & (q[:, 1] > p[1] + 7.5), maxf=12000); s.add("rectusFemorisProximalTendon", "M:rectus_femoris_muscle", kind="tendon", axis=(o, o + In * 7), keep=lambda q: q[:, 1] > o[1] - 6.6)
    for n, mm in dict(vastusLateralis="vastus_lateralis_muscle", vastusMedialis="vastus_medialis_muscle", vastusIntermedius="vastus_intermedius_muscle").items(): s.add(n, "M:" + mm, kind="muscle", keep=lambda q: q[:, 1] > p[1] + 3.5, maxf=10000)
    c = lambda f: s.at("rectusFemoris", f); s.add("rfCentralTendon", band([o + In * 5, c(.1) + An * .9, c(.35) + An * 1.35, c(.62) + An * 1.1], .6, .25, flat=An, flare=0), axis=(o, c(.65))); s.add("quadricepsTendon", band([p + v(0, 9, .6), p + v(0, 5, .8), p + v(0, 2, .9)], 3., .7, flat=An, flare=.1), axis=(p + Su * 9, p))
    for n, mm in dict(sartorius="sartorius_muscle", adductorLongus="adductor_longus", tensorFasciaeLatae="tensor_fasciae_latae", itBand="iliotibial_tract").items(): s.add(n, "M:" + mm, ghost=0.)
    s.add("femoralNerve", "N:femoral_nerve", ghost=0.); s.add("femoralArtery", "C:femoral_artery", kind="artery", ghost=0.)
    s.write(OUT, (-.22, .05, 1), (o + p) / 2 + v(1, 4, 0), 58, dict(anterolateralThigh=s.ext("vastusLateralis", unit(Lt + An), (s.c("vastusLateralis"), 9)), rfMTJ=c(.2) + An * 1.1))
@scene
def pelvis_anterior(s):
    s.add("iliumRight", "S:hip_bone", maxf=14000, target=.25); s.add("iliumLeft", ("x",) if False else mirror(A.get("S:hip_bone")), maxf=12000, target=.25); s.add("sacrum", "S:sacrum", maxf=9000, target=.25); s.add("coccyx", "S:coccyx")
    s.add("pubicSymphysis", "J:interpubic_disc", kind="cartilage"); iv = A.get("M:inguinal_ligament")[0]; asis, pt = iv[np.argmin(iv[:, 0])], iv[np.argmax(iv[:, 0])]
    s.add("anteriorSIJLigaments", "J:anterior_sacro_iliac_ligament", ghost=.9); s.add("sijRight", "J:interosseous_sacro_iliac_ligament", kind="membrane"); s.add("iliolumbarLigament", "J:iliolumbar_ligament"); s.add("inguinalLigament", "M:inguinal_ligament", kind="ligament")
    for n, m in dict(rectusAbdominis="rectus_abdominis_muscle", externalOblique="external_abdominal_oblique_muscle", internalOblique="internal_abdominal_oblique_muscle", transversusAbdominis="transversus_abdominis_muscle").items(): s.add(n, "M:" + m, kind="muscle", ghost=0., target=.3)
    rm = A.get("M:rectus_abdominis_muscle")[0]; um = v(0, asis[1] + 5.5, rm[(abs(rm[:, 1] - asis[1] - 5.5) < 1) & (abs(rm[:, 0]) < 3)][:, 2].max()); zz = lambda y: rm[(abs(rm[:, 1] - y) < 1.2) & (abs(rm[:, 0]) < 3)][:, 2].max() - .75
    m = mirror(A.get("M:rectus_abdominis_muscle")); s.add("rectusAbdominisLeft", (m[0], m[1]), kind="muscle", ghost=0., target=.3, axis=(v(3, rm[:, 1].max(), rm[np.argmax(rm[:, 1])][2]), v(1, pt[1], pt[2])))
    s.add("lineaAlba", band([v(0, y, zz(y)) for y in np.linspace(pt[1] + 1.5, rm[:, 1].max() - 5, 7)], 5.4, .22, flat=An, flare=0, n=90, m=22), kind="ligament", ghost=0.); s.add("herniaSac", blob(um + v(0, 0, -2.4), (1.7, 1.55, 1.35), rough=.14), kind="fat", ghost=0.)
    dr, sr = asis * .5 + pt * .5 + v(0, 1.0, .1), pt + v(-.7, 1.0, .4); s.add("inguinalCanal", band([dr, (dr + sr) / 2 + v(0, .1, .35), sr], 1.4, 1.0, flare=0), kind="fluid", ghost=0.); s.add("conjointTendon", band([pt + v(-3.2, 2.6, 0), pt + v(-1.4, 1.6, 0), pt + v(-.2, .1, 0)], 1.4, .2, flat=An, flare=0), ghost=0.)
    s.add("ilioinguinalNerve", "N:ilio_inguinal_nerve", ghost=0.); s.add("genitofemoralNerve", ["N:genitofemoral_nerve"], ghost=0.); s.add("lateralFemoralCutaneousNerve", "N:lateral_femoral_cutaneous_nerve", ghost=0.); s.add("adductorLongus", "M:adductor_longus", ghost=0.)
    sj = s.c("sijRight"); s.write(OUT, (-.08, .12, 1), v(-3.2, (asis[1] + pt[1]) / 2 + 2.2, 0), 36, dict(asisRight=asis, pubicTubercleRight=pt, rectusInsertion=pt + v(1.2, .4, 0), deepInguinalRing=dr, superficialInguinalRing=sr, lfcnExit=asis + v(1.2, -.8, .1), sacralAla=sj + v(2.2, 1.2, 1), sijRightLine=s.ext("anteriorSIJLigaments", An), pubicSymphysisCentre=s.c("pubicSymphysis"), umbilicus=um), clip=2.3)
def mirror(t): V, F, k = t; V = V.copy(); V[:, 0] *= -1; return V, F[:, ::-1]

# ---------------------------------------------------------------- knee & leg
def knee(s, y=9, extra=0):
    tv = A.get("S:tibia")[0]; ty = tv[:, 1].max(); K = v(0, ty, 0); c = tv[tv[:, 1] > ty - 2]; K[[0, 2]] = ((c.max(0) + c.min(0)) / 2)[[0, 2]]; return K
@scene
def knee_anterior(s):
    K = knee(s); s.add("femur", "S:femur", keep=lambda q: q[:, 1] < K[1] + 13, maxf=14000, target=.14); s.add("tibia", "S:tibia", keep=lambda q: q[:, 1] > K[1] - 13, maxf=12000, target=.14); s.add("fibula", "S:fibula", keep=lambda q: q[:, 1] > K[1] - 13); s.add("patella", "S:patella", ghost=.0)
    s.add("femoralCartilage", "S:femur@cartilage", keep=lambda q: q[:, 1] < K[1] + 8, thick=.05, target=.14); s.add("tibialCartilage", "S:tibia@cartilage", keep=lambda q: q[:, 1] > K[1] - 4, thick=.05, target=.14)
    n = K + v(0, 1.4, 0); s.add("acl", "J:anterior_cruciate_ligament", axis=(n + v(-.9, 1.2, -.8), n + v(.3, -1.6, 1.2)), target=.07); s.add("pcl", "J:posterior_cruciate_ligament", axis=(n + v(.8, 1, .4), n + v(0, -2, -2.)), target=.08); s.add("mcl", ["J:superficial_part_of_tibial_collateral_ligament"], target=.1); s.add("lcl", "J:fibular_collateral_ligament", target=.08); s.add("lateralMeniscus", "J:lateral_meniscus", target=.08); s.add("medialMeniscus", "J:medial_meniscus", target=.08)
    s.add("itBand", "M:iliotibial_tract", kind="tendon", keep=lambda q: q[:, 1] < K[1] + 13, ghost=0.); s.add("pesAnserine", ["M:sartorius_muscle", "M:gracilis_muscle", "M:semitendinosus_muscle"], kind="tendon", keep=lambda q: (q[:, 1] < K[1] + 6), ghost=0.); s.add("popliteusTendon", "M:popliteus_muscle", kind="tendon", ghost=0.); s.add("capsule", "J:articular_capsule_of_knee_joint", ghost=0.); s.add("jointSpace", blob(K + v(0, .9, .6), (3.9, 2.4, 2.7), rough=.14), ghost=0.)
    fv = s.V("femur"); lo = fv[fv[:, 1] < K[1] + 4]; le, me = lo[np.argmin(lo[:, 0])], lo[np.argmax(lo[:, 0])]; fw = me[0] - le[0]; ph = K[1] + 3.6
    s.add("distalFemoralPhysis", blob(v(K[0], ph + .6, K[2] + .2), (fw * .455, .16, 2.4), rough=.1), ghost=0.); s.add("proximalTibialPhysis", blob(K + v(0, -2, 0), (3.5, .15, 2.2)), ghost=0.)
    pa = s.V("pesAnserine"); pa = pa[np.argmin(pa[:, 1])]; b = lambda i, p: s.on(i, p)
    s.write(OUT, (-.14, .16, 1), K + v(0, .1, 0), 21, dict(lateralTibialPlateau=b("tibia", K + v(-2.4, -.4, 2)), posterolateralTibialPlateau=b("tibia", K + v(-2.6, -.5, -1.2)), jointLineLateral=K + v(-3.9, .3, .6), jointLineMedial=K + v(3.9, .3, .6), jointCentre=K + v(0, .7, .5), lateralFemoralCondyle=b("femur", K + v(-2.6, 2.0, 2.6)), medialFemoralCondyle=b("femur", K + v(2.6, 2.0, 2.6)), medialFemoralCondyleLateralAspect=b("femur", K + v(1.0, 1.4, 1.6)), aclTibialAttachment=s.at("acl", 1), lateralEpicondyle=le, mclFemoralAttachment=s.at("mcl", 0), tibialSpine=b("tibia", K + v(0, .6, .2)), pesAnserineInsertion=pa, fibularHead=s.ext("fibula", Su)))
@scene
def knee_sagittal(s):
    K = knee(s); s.add("femur", "S:femur", keep=lambda q: (q[:, 1] < K[1] + 14), maxf=14000, target=.14); s.add("tibia", "S:tibia", keep=lambda q: q[:, 1] > K[1] - 13, maxf=12000, target=.14); s.add("fibula", "S:fibula", keep=lambda q: q[:, 1] > K[1] - 13, ghost=.25); s.add("patella", "S:patella", target=.1)
    p = s.c("patella"); pv = s.V("patella"); sp, ip = pv[np.argmax(pv[:, 1])], pv[np.argmin(pv[:, 1])]; tv = s.V("tibia"); tt = tv[(tv[:, 1] < K[1] - 3) & (tv[:, 1] > K[1] - 8)]; tt = tt[np.argmax(tt[:, 2])]
    s.add("patellarTendon", band([ip + v(0, .4, .35), (ip + tt) / 2 + v(0, 0, .55), tt + v(0, -.1, .1)], 2.6, .42, flat=An, flare=.10), axis=(ip, tt), target=.1); s.add("quadricepsTendon", band([sp + v(0, 6.5, .2), sp + v(0, 3, .35), sp + v(0, -.3, .2)], 3.0, .7, flat=An, flare=.1), axis=(sp + Su * 6, sp), target=.1); s.add("quadriceps", ["M:rectus_femoris_muscle", "M:vastus_intermedius_muscle"], kind="muscle", keep=lambda q: q[:, 1] > sp[1] + 4.5, ghost=.9)
    n = K + v(0, 1.4, 0); s.add("acl", "J:anterior_cruciate_ligament", axis=(n + v(-.9, 1.2, -.8), n + v(.3, -1.6, 1.2)), target=.07); s.add("pcl", "J:posterior_cruciate_ligament", axis=(n + v(.8, 1, .4), n + v(0, -2, -2.)), target=.08); s.add("meniscus", ["J:lateral_meniscus", "J:medial_meniscus"], target=.08)
    s.add("femoralCartilage", "S:femur@cartilage", keep=lambda q: q[:, 1] < K[1] + 8, thick=.05, target=.14); s.add("tibialCartilage", "S:tibia@cartilage", keep=lambda q: q[:, 1] > K[1] - 4, thick=.05, target=.14); s.add("patellarCartilage", "S:patella@cartilage", thick=.05, target=.1)
    s.add("infrapatellarFatPad", "J:infrapatellar_fat_pad", target=.12); s.add("suprapatellarPouch", "M:suprapatellar_bursa", kind="fluid", ghost=0.); s.add("prepatellarBursa", blob(p + v(0, -.2, 1.45), (1.7, 1.9, .32), rough=.06), ghost=0.); s.add("infrapatellarBursa", "M:deep_infrapatellar_bursa", ghost=0.); s.add("capsule", "J:articular_capsule_of_knee_joint", ghost=0.); s.add("jointSpace", blob(K + v(.6, 1.2, .8), (2.6, 2.4, 2.9), rough=.14), ghost=0.)
    s.add("hamstrings", ["M:semimembranosus_muscle", "M:long_head_of_biceps_femoris"], ghost=0.); s.add("gastrocnemius", ["M:lateral_head_of_gastrocnemius", "M:medial_head_of_gastrocnemius"], ghost=.0); s.add("tibialApophysis", "S:tibia", kind="physis", thick=.10, ghost=0., keep=lambda q: (((q - tt - v(0, .7, 0)) / np.array([1.25, 2.0, 1.1])) ** 2).sum(1) < 1); s.add("proximalTibialPhysis", blob(K + v(0, -2, 0), (3.5, .15, 2.2)), ghost=0.); s.add("distalFemoralPhysis", blob(K + v(0, 4.2, 0), (3.6, .16, 2.4)), ghost=0.)
    b = lambda i, q: s.on(i, q)
    s.write(OUT, (-1, .10, .42), K + v(0, .9, .9), 23, dict(femoralCondyleWeightBearing=b("femur", K + v(-2.6, .6, .3)), inferiorPolePatella=ip, superiorPolePatella=sp, tibialPlateauAnterior=b("tibia", K + v(-1.5, 0, 2.2)), tibialPlateauPosterior=b("tibia", K + v(-1.8, 0, -1.8)), jointCentre=K + v(0, .7, 0), poplitealFossa=K + v(-1, 1.5, -4), quadricepsTendonInsertion=sp + v(0, .2, .3), tibialTuberosity=tt, prepatellar=p + v(0, 0, 1.4), patellaCentre=p, patellarTendonProximal=ip + v(0, -.5, .4), trochlea=b("femur", K + v(-.5, 4.5, 4))))
@scene
def patellofemoral_axial(s):
    K = knee(s); s.add("patella", "S:patella", target=.09); p = s.c("patella"); s.add("femur", "S:femur", keep=lambda q: q[:, 1] < K[1] + 9, maxf=16000, target=.12); s.add("patellarCartilage", "S:patella@cartilage", thick=.05, target=.09); s.add("trochlearCartilage", "S:femur@cartilage", keep=lambda q: (q[:, 1] < K[1] + 8), thick=.05, target=.12)
    pv = s.V("patella"); pm, pl = pv[np.argmax(pv[:, 0])], pv[np.argmin(pv[:, 0])]; fv = s.V("femur"); f = fv[fv[:, 1] < K[1] + 5]; me, le = f[np.argmax(f[:, 0])], f[np.argmin(f[:, 0])]
    s.add("mpfl", band([me + v(.15, 1, .2), (me + pm) / 2 + v(1.7, .5, 1.3), pm + v(-.2, .3, .1)], 1.5, .22, flat=unit(Md + An)), axis=(me, pm)); s.add("lateralRetinaculum", band([le + v(0, 1, .8), (le + pl) / 2 + v(-.9, .5, .6), pl + v(.2, .2, .1)], 1.8, .22, flat=unit(Lt + An)), axis=(le, pl)); s.add("vmo", "M:vastus_medialis_muscle", kind="muscle", ghost=0., keep=lambda q: q[:, 1] < K[1] + 14); s.add("vastusLateralis", "M:vastus_lateralis_muscle", kind="muscle", ghost=0., keep=lambda q: q[:, 1] < K[1] + 14); s.add("jointSpace", blob(p + v(0, 0, -1.6), (3.0, 1.6, .9), rough=.14), ghost=0.)
    s.write(OUT, (.0, -1, .42), p + v(0, 0, -2.4), 16.5, dict(medialPatellarBorder=pm, dislocatedPosition=p + v(-4.4, 0, -1.2), lateralFemoralCondyle=s.on("femur", v(le[0] + 1.6, p[1], p[2])), patellaCentre=p, lateralFacet=(p + pl) / 2 + v(0, 0, -.6)), up=An)
@scene
def lower_leg_anterior(s):
    K = knee(s); s.add("tibia", "S:tibia", maxf=14000, target=.2); s.add("fibula", "S:fibula", maxf=9000, target=.18); tv = s.V("tibia"); y0, y1 = tv[:, 1].min(), tv[:, 1].max(); L = y1 - y0
    for n, m, g in (("tibialisAnterior", "tibialis_anterior_muscle", .0), ("extensorDigitorumLongus", "extensor_digitorum_longus", 0.), ("extensorHallucisLongus", "extensor_hallucis_longus", 0.), ("peroneusLongus", "fibularis_longus_muscle", 0.), ("peroneusBrevis", "fibularis_brevis_muscle", 0.), ("soleusMedial", "soleus_muscle", 0.), ("flexorDigitorumLongus", "flexor_digitorum_longus", 0.)): s.add(n, "M:" + m, ghost=g, keep=lambda q: q[:, 1] > y0 - 2)
    s.add("interosseousMembrane", "J:interosseous_membrane_of_leg", kind="membrane", ghost=.5); s.add("deepCruralFascia", "M:crural_fascia", kind="membrane", ghost=0.); ac = ["M:tibialis_anterior_muscle", "M:extensor_digitorum_longus", "M:extensor_hallucis_longus"]; s.add("anteriorCompartment", ac, kind="muscle", ghost=0., keep=lambda q: q[:, 1] > y0 + 5); s.add("lateralCompartment", ["M:fibularis_longus_muscle", "M:fibularis_brevis_muscle"], kind="muscle", ghost=0., keep=lambda q: q[:, 1] > y0 + 5); s.add("deepPosteriorCompartment", ["M:tibialis_posterior_muscle", "M:flexor_digitorum_longus", "M:flexor_hallucis_longus"], kind="muscle", ghost=0., keep=lambda q: q[:, 1] > y0 + 3)
    s.add("anteriorTibialArtery", "C:anterior_tibial_artery", kind="artery"); s.add("commonPeronealNerve", "N:common_fibular_nerve"); s.add("deepPeronealNerve", "N:deep_fibular_nerve"); s.add("superficialPeronealNerve", "N:superficial_fibular_nerve", ghost=0.); s.add("tibialPeriosteum", "S:tibia", kind="membrane", thick=.09, ghost=0., keep=lambda q: (q[:, 1] < y0 + L * .55) & (q[:, 1] > y0 + L * .1))
    fh = s.ext("fibula", Su); b = lambda f, x, z: s.on("tibia", v(K[0] + x, y0 + L * f, z)); mid = tv[np.abs(tv[:, 1] - (y0 + L * .5)) < 1.5]; ant = mid[np.argmax(mid[:, 2])]; dm = tv[np.abs(tv[:, 1] - (y0 + L * .28)) < 1.5]; pm = dm[np.argmax(dm[:, 0] - dm[:, 2])]
    s.write(OUT, (.12, .03, 1), v(K[0] - .4, y0 + L * .55, 0), 58, dict(midShaftTibia=ant, anteriorTibialCortexMid=ant, posteromedialTibiaDistalThird=pm, fibularNeck=fh + In * 2.2))
@scene
def lower_leg_posterior(s):
    K = knee(s); s.add("femur", "S:femur", keep=lambda q: q[:, 1] < K[1] + 14, maxf=8000, target=.2); s.add("tibia", "S:tibia", maxf=9000, target=.2); s.add("fibula", "S:fibula", maxf=6000, target=.2); s.add("calcaneus", "S:calcaneus", target=.12); a = A.get("M:calcaneal_tendon")[0]; i = a[np.argmin(a[:, 1])]; t = a[np.argmax(a[:, 1])]
    s.add("achillesTendon", "M:calcaneal_tendon", axis=(t, i), target=.12, maxf=12000); s.add("gastrocMedial", "M:medial_head_of_gastrocnemius", axis=(K + v(3, 5, -3), t), kind="muscle", maxf=11000); s.add("gastrocLateral", "M:lateral_head_of_gastrocnemius", axis=(K + v(-3, 5, -3), t), kind="muscle", maxf=11000); s.add("soleus", "M:soleus_muscle", kind="muscle", maxf=9000); s.add("plantaris", "M:plantaris_muscle", ghost=.6)
    s.add("retrocalcanealBursa", "M:subtendinous_calcaneal_bursa", ghost=.7); s.add("kagersFatPad", blob(i + v(0, 5.4, 1.6), (1.1, 3.0, .8), rough=.12), ghost=.5); s.add("tibialNerve", "N:tibial_nerve", ghost=.0); s.add("poplitealArtery", "C:popliteal_artery", kind="artery", ghost=.0); s.add("calcanealApophysis", blob(s.ext("calcaneus", Po) + v(0, 0, .5), (1.3, 1.7, .4)), ghost=0.)
    gm = s.V("gastrocMedial"); mt = gm[np.argsort(gm[:, 1])[:20]].mean(0); s.write(OUT, (.16, .04, -1), v(K[0], i[1] + 14.5, 0), 62, dict(soleusAponeurosis=s.at("soleus", .75) + Po, achillesRuptureZone=i + v(0, 4.4, .1), achillesMidportion=i + v(0, 4.4, .1), achillesInsertion=i + v(0, .4, 0), medialGastrocMTJ=mt, posterosuperiorCalcaneus=s.ext("calcaneus", unit(Po + Su))))

# ---------------------------------------------------------------- ankle & foot
FT = [("talus", "talus"), ("calcaneus", "calcaneus"), ("navicular", "navicular_bone"), ("cuboid", "cuboid_bone")]
def footbase(s, legs=True, t=.1):
    for a, b in FT: s.add(a, "S:" + b, target=t, maxf=8000) if a in s.cat["structures"] else None
    ta = A.get("S:talus")[0]; T = (ta.max(0) + ta.min(0)) / 2; ty = ta[:, 1].max()
    if legs:
        for b in ("tibia", "fibula"): s.add(b, "S:" + b, keep=lambda q: q[:, 1] < ty + 16, target=t * 1.3, maxf=9000) if b in s.cat["structures"] else None
    return T, ty
def forefoot(s, m, toes=5, cun=True):
    """Bones the storyline never names, so the foot is not drawn with holes in it."""
    O = ["first", "second", "third", "fourth", "fifth"]; have = set(s.st)
    n = [f"S:{O[i-1]}_metatarsal_bone" for i in m] + [f"S:{p}_phalanx_of_{O[i]}_finger_of_foot" for i in range(toes) for p in ("proximal", "middle", "distal") if not (i == 0 and p == "middle")]
    if cun: n += [f"S:{c}_cuneiform_bone" for c in ("medial", "intermediate", "lateral") if c + "Cuneiform" not in have]
    if "navicular" not in have: n.append("S:navicular_bone")
    if "cuboid" not in have: n.append("S:cuboid_bone")
    s.add("_foot", n, target=.16, maxf=16000)
def mets(s, names, t=.12):
    O = ["first", "second", "third", "fourth", "fifth"]
    for k, i in names.items(): s.add(k, f"S:{O[i-1]}_metatarsal_bone", target=t, maxf=5000)
@scene
def ankle_lateral(s):
    T, ty = footbase(s); mets(s, {"fifthMetatarsal": 5}); O = ["first", "second", "third", "fourth"]
    mall = s.ext("fibula", In); 
    for n, j in dict(atfl="anterior_talofibular_ligament", cfl="calcaneofibular_ligament", ptfl="posterior_talofibular_ligament", aitfl="anterior_tibiofibular_ligament").items(): s.add(n, "J:" + j, target=.06, axis=(mall + Su, mall + v(1, -1, 2 if n == "atfl" else -.5)) if n != "aitfl" else None)
    low = lambda q: q[:, 1] < ty + 14; s.add("peronealLongusTendon", "M:fibularis_longus_muscle", kind="tendon", keep=low, ghost=.95); s.add("peronealBrevisTendon", "M:fibularis_brevis_muscle", kind="tendon", keep=low); cl = s.V("calcaneus"); cp = cl[np.argmin(np.linalg.norm(cl - (mall + v(-.1, -1.0, -2.4)), axis=1))]; s.add("superiorPeronealRetinaculum", band([mall + v(-.25, 1.3, -.2), mall + v(-.75, .6, -1.1), cp + v(-.15, .1, 0)], 1.3, .1, flat=Lt, flare=0), kind="ligament", ghost=.6); forefoot(s, (1, 2, 3, 4), 5); a = A.get("M:calcaneal_tendon")[0]; s.add("achillesTendon", "M:calcaneal_tendon", keep=low, axis=(a[np.argmax(a[:, 1])], a[np.argmin(a[:, 1])]))
    tv = s.V("talus"); post = tv[np.argmin(tv[:, 2])]; s.add("osTrigonum", blob(post + v(0, .1, -.55), (.75, .5, .55), rough=.12), kind="bone", ghost=0.); s.add("tibiotalarCartilage", "S:talus@cartilage", thick=.05, keep=lambda q: q[:, 1] > T[1] + .2); jl = v(T[0], ty + .1, T[2]); s.add("jointSpace", blob(jl + v(-.2, -.2, 0), (2.1, .9, 2.4), rough=.15), ghost=0.); s.add("anteriorJointRecess", blob(jl + v(-.2, .1, 2.1), (1.6, .8, .7), rough=.12), ghost=0.); s.add("sinusTarsi", blob(T + v(-1.2, -1.2, 1.4), (.7, .6, .7)), ghost=0.); s.add("distalFibularPhysis", blob(mall + v(.4, 2.4, 0), (.85, .12, .95)), ghost=0.)
    m5 = s.V("fifthMetatarsal"); b5 = m5[np.argmin(m5[:, 2])]; tib = s.V("tibia"); al = tib[tib[:, 1] < ty + 1.2]; al = al[np.argmax(al[:, 2])]
    s.write(OUT, (-1, .14, .30), T + v(0, .6, .6), 21, dict(anteriorTibialLip=al, ankleJointLine=jl + Lt * 1.5, anteriorTalarNeck=s.ext("talus", unit(Su + An), (T + v(0, .5, 1.6), 1.6)), sinusTarsiOpening=T + v(-1.6, -1.2, 1.4), atflMid=s.c("atfl"), baseFifthMetatarsal=b5, jonesZone=b5 + v(.2, .3, 1.9), fibularGroove=mall + v(.2, 1.4, -.7), posteriorTalarProcess=post, lateralMalleolus=mall))
@scene
def ankle_anterior(s):
    T, ty = footbase(s); mall = s.ext("fibula", In); tq, fq = s.V("tibia"), s.V("fibula"); tl, fr = tq[abs(tq[:, 1] - ty - 2.4) < .6][:, 0].min(), fq[abs(fq[:, 1] - ty - 2.4) < .6][:, 0].max(); sx = (tl + fr) / 2; s.add("aitfl", "J:anterior_tibiofibular_ligament", target=.06); s.add("interosseousLigament", band([v(fr - .25, ty + 2.5, T[2] - .1), v(tl + .3, ty + 3.0, T[2] - .1)], 2.2, .5, flat=An, flare=0), target=.05); s.add("interosseousMembrane", "J:interosseous_membrane_of_leg", kind="membrane", ghost=.8, keep=lambda q: q[:, 1] < ty + 16)
    s.add("deltoidLigament", ["J:posterior_tibiotalar_ligament", "J:tibiocalcaneal_ligament", "J:tibionavicular_ligament"], target=.07); s.add("lateralLigaments", ["J:anterior_talofibular_ligament", "J:calcaneofibular_ligament"], target=.07); s.add("talarDomeCartilage", "S:talus@cartilage", thick=.05, keep=lambda q: q[:, 1] > T[1] + .2); s.add("plafondCartilage", "S:tibia@cartilage", thick=.05, keep=lambda q: q[:, 1] < ty + 3)
    s.add("jointSpace", blob(v(T[0], ty - .1, T[2] + .4), (2.0, .8, 2.0), rough=.15), ghost=0.); tf = s.near("tibia", "fibula", 60); s.add("tibiofibularClearSpace", blob(v(sx, ty + 1.9, T[2] + .2), (.4, 1.4, .9)), ghost=0.)
    forefoot(s, (1, 2, 3, 4, 5)); s.write(OUT, (-.14, .10, 1), T + v(-.2, 2.6, 0), 21, dict(lateralMalleolus=mall + Su * .6, syndesmosisLevel=v(sx, ty + 2.2, T[2] + .9), medialClearSpace=T + v(1.7, .4, .5)))
@scene
def ankle_medial(s):
    T, ty = footbase(s); s.add("medialCuneiform", "S:medial_cuneiform_bone", target=.1); mets(s, {"firstMetatarsal": 1}); forefoot(s, (2, 3)); mm = s.V("tibia"); mm = mm[np.argmin(mm[:, 1])]
    s.add("deltoidLigament", ["J:posterior_tibiotalar_ligament", "J:tibiocalcaneal_ligament", "J:tibionavicular_ligament"], target=.07); s.add("springLigament", "J:plantar_calcaneonavicular_ligament", target=.07); s.add("flexorRetinaculum", "M:flexor_retinaculum_of_ankle", kind="ligament", ghost=.0); low = lambda q: q[:, 1] < ty + 14; nv = s.V("navicular"); nt = nv[np.argmax(nv[:, 0] - nv[:, 1] * .4)]
    s.add("tibialisPosteriorTendon", "M:tibialis_posterior_muscle", kind="tendon", keep=low, axis=(mm + Su * 14, nt)); s.add("flexorDigitorumLongusTendon", "M:flexor_digitorum_longus", kind="tendon", keep=low, ghost=.8); s.add("flexorHallucisLongusTendon", "M:flexor_hallucis_longus", kind="tendon", keep=low, ghost=.6); s.add("tibialNerve", "N:tibial_nerve", keep=low); s.add("medialPlantarNerve", "N:medial_plantar_nerve"); s.add("lateralPlantarNerve", "N:lateral_plantar_nerve"); s.add("posteriorTibialArtery", "C:posterior_tibial_artery", kind="artery", keep=low); s.add("plantarFascia", "M:plantar_aponeurosis", kind="ligament"); s.add("abductorHallucis", "M:abductor_hallucis", ghost=0.); s.add("tarsalTunnel", blob(mm + v(-.2, -1, -1.6), (.8, 1.6, 1.1)), ghost=0.)
    s.write(OUT, (1, .10, .22), T + v(0, .4, 2.4), 27, dict(medialMalleolus=mm, navicularTuberosity=nt, medialArchApex=nt + In * .8, tibialisPosteriorRetromalleolar=s.on("tibialisPosteriorTendon", mm + v(0, .3, -1))))
@scene
def foot_dorsal(s):
    T, ty = footbase(s, False); mets(s, {f"metatarsal{i}": i for i in range(1, 6)}, .1)
    for a, b in dict(medialCuneiform="medial", intermediateCuneiform="intermediate", lateralCuneiform="lateral").items(): s.add(a, f"S:{b}_cuneiform_bone", target=.09, maxf=4000)
    s.add("proximalPhalanx1", "S:proximal_phalanx_of_first_finger_of_foot", target=.1); s.add("distalPhalanx1", "S:distal_phalanx_of_first_finger_of_foot", target=.1); s.add("lesserToes", [f"S:{p}_phalanx_of_{f}_finger_of_foot" for f in ("second", "third", "fourth", "fifth") for p in ("proximal", "middle", "distal")], target=.12)
    mc, m2 = s.V("medialCuneiform"), s.V("metatarsal2"); base2 = m2[np.argsort(m2[:, 2])[:40]].mean(0); lc = s.near("medialCuneiform", "metatarsal2"); s.add("lisfrancLigament", band([lc + v(.9, .15, -.7), lc + v(.2, .35, -.1), lc + v(-.75, .15, .75)], .65, .3, flat=Su), axis=(lc + Md, lc + An)); s.add("dorsalTMTLigaments", "J:dorsal_tarsometatarsal_ligaments", target=.08); s.add("intermetatarsalLigament", "J:deep_transverse_metatarsal_ligament", target=.09)
    hd = lambda i: s.V(f"metatarsal{i}")[np.argsort(-s.V(f"metatarsal{i}")[:, 2])[:40]].mean(0); w3 = (hd(3) + hd(4)) / 2
    for n, i in (("interdigitalNerve3", 3), ("interdigitalNerve2", 2)): a = (hd(i) + hd(i + 1)) / 2; s.add(n, band([a + v(.2, .1, -5), a + v(0, -.1, -2), a + v(0, -.2, .6), a + v(.1, 0, 2.4)], .24, .24, flare=0), axis=(a + Po * 5, a + An * 3), ghost=None if i == 3 else .6)
    s.add("extensorTendons", ["M:tendon_of_extensor_digitorum_longus", "M:extensor_hallucis_longus"], kind="tendon", ghost=0., keep=lambda q: q[:, 1] < ty); s.write(OUT, (-.05, 1, .42), (T + hd(3)) / 2 + v(.2, 0, 1.6), 29, dict(lisfrancJoint=s.near("metatarsal2", "intermediateCuneiform"), medialCuneiformM2Base=lc, secondMetatarsalBase=base2, secondMetatarsalNeck=hd(2) + v(0, .1, -1.4), thirdMetatarsalNeck=hd(3) + v(0, .1, -1.4), thirdWebSpace=w3 + An * .8, navicularDorsalCentral=s.ext("navicular", Su)), up=An)
@scene
def foot_sagittal(s):
    T, ty = footbase(s); s.add("medialCuneiform", "S:medial_cuneiform_bone", target=.1); mets(s, {"firstMetatarsal": 1}, .09); s.add("proximalPhalanx1", "S:proximal_phalanx_of_first_finger_of_foot", target=.08); s.add("distalPhalanx1", "S:distal_phalanx_of_first_finger_of_foot", target=.08); s.add("sesamoid", "S:sesamoid_bones_of_foot", target=.05)
    cv = s.V("calcaneus"); pl = cv[(cv[:, 1] < cv[:, 1].min() + .9)]; o = pl[np.argsort(-pl[:, 2] - pl[:, 0] * .5)[:20]].mean(0); post = cv[np.argmin(cv[:, 2])]; mj = s.near("firstMetatarsal", "proximalPhalanx1"); se = s.c("sesamoid")
    pf = A.get("M:plantar_aponeurosis"); pb = pf[0][np.argsort(pf[0][:, 2])[:60]].mean(0); bv, bf = band([o + v(0, .15, -.2), (o + pb) / 2 + v(0, -.1, 0), pb + v(0, 0, 1.6)], 2.0, .38, flat=Su, flare=0); s.add("plantarFascia", (np.concatenate([pf[0], bv]), np.concatenate([pf[1], bf + len(pf[0])])), kind="ligament", axis=(o, mj), target=.14, maxf=12000); s.add("plantarPlate", band([se + v(0, .1, -.7), se + v(0, -.0, .4), mj + v(0, -.95, .9)], 1.5, .3, flat=Su), axis=(se + Po, mj + An)); s.add("springLigament", "J:plantar_calcaneonavicular_ligament", target=.07); low = lambda q: q[:, 1] < ty + 14
    s.add("flexorHallucisLongusTendon", "M:flexor_hallucis_longus", kind="tendon", keep=low, ghost=.0); s.add("tibialisPosteriorTendon", "M:tibialis_posterior_muscle", kind="tendon", keep=low, ghost=.0); a = A.get("M:calcaneal_tendon")[0]; i = a[np.argmin(a[:, 1])]; s.add("achillesTendon", "M:calcaneal_tendon", keep=low, axis=(a[np.argmax(a[:, 1])], i)); s.add("flexorHallucisBrevis", ["M:medial_head_of_flexor_hallucis_brevis", "M:lateral_head_of_flexor_hallucis_brevis"], ghost=0.); s.add("abductorHallucis", "M:abductor_hallucis", ghost=0.); s.add("flexorDigitorumBrevis", "M:flexor_digitorum_brevis", ghost=0.)
    s.add("heelFatPad", blob(o + v(-.2, -.85, -1.6), (2.5, 1.15, 3.1), rough=.05), ghost=.45); s.add("calcanealApophysis", "S:calcaneus", kind="physis", keep=lambda q: q[:, 2] < post[2] + 1.0, thick=.05, ghost=0.); s.add("inferiorCalcanealNerve", band([o + v(1.2, 3.2, -.6), o + v(.8, 1.2, .2), o + v(-.2, .45, .5), o + v(-1.4, .4, .6)], .16, .16, flare=0), ghost=0.); s.add("firstMTPJointSpace", blob(mj, (1.0, .9, .5)), ghost=0.)
    nv = s.V("navicular"); s.write(OUT, (1, .06, .24), v(T[0], T[1] - 1.0, (post[2] + mj[2]) / 2 + 1.6), 31, dict(achillesInsertion=i + Su * .5, heelPadCentre=o + v(0, -.8, -1.6), calcanealTuberosity=post, plantarFasciaMid=s.at("plantarFascia", .5), plantarFasciaOrigin=o, sesamoidRegion=se, firstMTPJoint=mj, medialArchApex=nv[np.argmin(nv[:, 1])], navicularTuberosity=nv[np.argmax(nv[:, 0])]))

# ---------------------------------------------------------------- spine, trunk, head
def disc(s, sid, a, b, name=None, **k):
    V1 = A.get(f"J:intervertebral_disc_{name}"); s.add(sid, f"J:intervertebral_disc_{name}", kind="annulus", target=.12, maxf=6000, **k)
@scene
def lumbar_sagittal(s):
    for a in ("l3", "l4", "l5"): s.add("vertebra" + a.upper(), "S:vertebra_" + a, target=.13, maxf=12000)
    s.add("sacrum", "S:sacrum", target=.16, maxf=11000)
    for sid, n in (("discL3L4", "l3_l4"), ("discL4L5", "l4_l5"), ("discL5S1", "l5_s1")): disc(s, sid, 0, 0, n)
    d4, d5 = s.c("discL4L5"), s.c("discL5S1"); box = lambda q: (q[:, 1] > d5[1] - 5) & (q[:, 1] < d4[1] + 9)
    for sid, n in dict(anteriorLongitudinalLigament="anterior_longitudinal_ligament", posteriorLongitudinalLigament="posterior_longitudinal_ligament", ligamentumFlavum="ligamenta_flava", interspinousLigament="interspinous_ligaments", supraspinousLigament="supraspinous_ligament").items(): s.add(sid, "J:" + n, keep=box, target=.14)
    f4, f5 = [s.near(a, b, 60) for a, b in (("vertebraL4", "vertebraL5"), ("vertebraL5", "sacrum"))]
    def facet(p, a, b): va, vb = s.V(a), s.V(b); d, j = cKDTree(vb).query(va); m = (d < .45) & (va[:, 2] < p[2] - 2.6) & (va[:, 0] < -.8); q = va[m] if m.any() else va[np.argsort(d)[:30]]; return q.mean(0)
    f4, f5 = facet(d4, "vertebraL4", "vertebraL5"), facet(d5, "vertebraL5", "sacrum"); s.add("facetL4L5", blob(f4, (.75, 1.0, .75), rough=.1), kind="membrane", ghost=.55); s.add("facetL5S1", blob(f5, (.8, 1.0, .8), rough=.1), kind="membrane", ghost=.55)
    can = lambda y, dz=-2.6: v(0, y, np.interp(y, [d5[1], d4[1], s.c("discL3L4")[1]], [d5[2], d4[2], s.c("discL3L4")[2]]) + dz); ys = np.linspace(d4[1] + 9, d5[1] - 4, 7); s.add("spinalCanal", band([can(y) for y in ys], 2.0, 1.4, flat=An, flare=0), kind="fluid", ghost=0.); V, F = [], []; o = 0
    for i in range(9): x, z = .55 * np.cos(i * .7), .35 * np.sin(i * 1.1); q, f = band([can(y) + v(x, .1 * np.sin(y), z) for y in ys], .2, .2, flare=0, m=8); V.append(q); F.append(f + o); o += len(q)
    s.add("caudaEquina", (np.concatenate(V), np.concatenate(F)), axis=(can(ys[0]), can(ys[-1])), kind="nerve", maxf=14000)
    for sid, d, dy in (("nerveRootL4", s.c("discL3L4"), -1.), ("nerveRootL5", d4, -1.), ("nerveRootS1", d5, -1.)): c0 = can(d[1] + 1.2); s.add(sid, band([c0 + v(-.5, .6, 0), c0 + v(-1.1, -.6, .1), c0 + v(-1.9, -2.2, .5), c0 + v(-3.0, -3.9, 1.6)], .42, .38, flare=0), axis=(c0, c0 + v(-3, -4, 1)))
    s.add("multifidus", "M:multifidus_lumborum_muscle", ghost=0., keep=box); s.add("erectorSpinae", ["M:longissimus_thoracis_muscle", "M:iliocostalis_lumborum_muscle"], ghost=0., keep=box); s.add("thoracolumbarFascia", "M:posterior_layer_of_thoracolumbar_fascia", kind="membrane", ghost=0., keep=box)
    l5 = s.c("vertebraL5"); pars = (f4 + f5) / 2 + v(.1, .0, .25); s.write(OUT, (-1, .10, -.42), (d4 + d5) / 2 + v(-.5, .9, -2.4), 24, dict(canalL4L5=can(d4[1]), parsL5=s.on("vertebraL5", pars), l5S1Foramen=can(d5[1] + .9) + v(-1.5, 0, .4), l4L5Foramen=can(d4[1] + .9) + v(-1.5, 0, .4), posteriorDiscL4L5=d4 + Po * 1.8, posteriorDiscL5S1=d5 + Po * 1.8, conusLevel=can(d4[1] + 3)))
@scene
def lumbar_axial(s):
    d4 = A.get("J:intervertebral_disc_l4_l5")[0]; d = (d4.max(0) + d4.min(0)) / 2; vb = A.get("S:vertebra_l5"); zc = d4[:, 2].min(); s.add("vertebralBody", "S:vertebra_l5", keep=lambda q: q[:, 2] > zc - .2, target=.12, maxf=9000); s.add("posteriorElements", "S:vertebra_l5", keep=lambda q: (q[:, 2] <= zc) & (q[:, 1] < d[1] - .1), target=.12, maxf=12000); s.add("disc", "J:intervertebral_disc_l4_l5", kind="annulus", target=.1, maxf=9000)
    cz = zc - 1.0; c = v(0, d[1], cz); top = d[1] - .3; s.add("thecalSac", band([c + v(0, 1.4, 0), c + v(0, -2, 0)], 1.8, 1.4, flat=An, flare=0), kind="fluid", ghost=.28); V, F, o = [], [], 0
    for i in range(14): a, r = i * 2.4, .16 * np.sqrt(i) + .08; q, f = band([c + v(r * np.cos(a) * 1.25, 1.5, r * np.sin(a) * .9), c + v(r * np.cos(a) * 1.25, -2, r * np.sin(a) * .9)], .2, .2, flare=0, m=10); V.append(q); F.append(f + o); o += len(q)
    s.add("caudaEquina", (np.concatenate(V), np.concatenate(F)), kind="nerve", maxf=14000)
    for sid, g in (("nerveRootLeft", 1), ("nerveRootRight", -1)): s.add(sid, band([c + v(.95 * g, 1.2, .25), c + v(1.15 * g, .2, .35), c + v(1.7 * g, -1.3, .5), c + v(3.4 * g, -2.4, 1.6)], .48, .42, flare=0), axis=(c + Su, c + v(3 * g, -2, 1)))
    s.add("ligamentumFlavum", "J:ligamenta_flava", keep=lambda q: abs(q[:, 1] - d[1]) < 1.4, target=.1); s.add("posteriorLongitudinalLigament", band([v(0, d[1] + 1.2, zc + .02), v(0, d[1] - 1.2, zc + .02)], 1.3, .1, flat=An, flare=0))
    pv = s.V("posteriorElements"); 
    for sid, g in (("facetJointLeft", 1), ("facetJointRight", -1)): q = pv[(pv[:, 0] * g > 1.2) & (pv[:, 1] > d[1] - 1.6)]; q = q[np.argsort(-q[:, 1])[:40]].mean(0); s.add(sid, blob(q, (.7, .6, .8), rough=.08), kind="membrane", ghost=.5)
    nr = lambda q: abs(q[:, 1] - d[1]) < 2.4
    for n, m in dict(multifidus=["M:multifidus_lumborum_muscle"], erectorSpinae=["M:longissimus_thoracis_muscle", "M:iliocostalis_lumborum_muscle"], psoas=["M:psoas_major"]).items():
        s.add(n + "Right", m, keep=nr, ghost=.0 if n != "multifidus" else .9); V_, F_, _k = merge([A.get(x) for x in m]); V_, F_ = mirror((V_, F_, _k)); s.add(n + "Left", (V_, F_), kind="muscle", keep=nr, ghost=.0 if n != "multifidus" else .9)
    s.write(OUT, (0, 1, -.28), v(0, d[1], zc - .8), 15.5, dict(nucleusCentre=d, central=v(0, d[1], zc), posterolateralLeft=v(1.3, d[1], zc + .25), posterolateralRight=v(-1.3, d[1], zc + .25), lateralRecessLeft=c + v(1.15, 0, .3), lateralRecessRight=c + v(-1.15, 0, .3), annulusPosterior=v(0, d[1], zc)), up=An)
@scene
def cervical_sagittal(s):
    s.add("occiput", "S:occipital_bone", target=.2, maxf=8000); s.add("atlas", "S:atlas_c1", target=.09, maxf=6000); s.add("axis", "S:axis_c2", target=.09, maxf=6000)
    for i in range(3, 8): s.add(f"vertebraC{i}", f"S:vertebra_c{i}", target=.09, maxf=6000)
    s.add("vertebraT1", "S:vertebra_t1", target=.12)
    for a, n in (("discC4C5", "c4_c5"), ("discC5C6", "c5_c6"), ("discC6C7", "c6_c7")): disc(s, a, 0, 0, n)
    d5, d6 = s.c("discC5C6"), s.c("discC6C7"); y0 = s.c("vertebraT1")[1] - 2; box = lambda q: q[:, 1] > y0
    def facet(a, b): va, vb = s.V(a), s.V(b); d, j = cKDTree(vb).query(va); m = (d < .3) & (va[:, 0] < -1.1); q = va[m] if m.sum() > 3 else va[np.argsort(d + (va[:, 0] > -1) * 9)[:20]]; return q.mean(0)
    f56, f23 = facet("vertebraC5", "vertebraC6"), facet("axis", "vertebraC3"); f67 = facet("vertebraC6", "vertebraC7"); s.add("facetC2C3", blob(f23, (.55, .5, .6), rough=.1), kind="membrane", ghost=.5); s.add("facetC5C6", blob(f56, (.55, .5, .6), rough=.1), kind="membrane", ghost=.5)
    s.add("spinalCord", ["N:white_matter_of_spinal_cord_2"], keep=box, kind="nerve", target=.14)
    for sid, d in (("nerveRootC6", d5), ("nerveRootC7", d6)): q = d + v(-.6, .2, -1.6); s.add(sid, band([q, q + v(-.7, -.1, .35), q + v(-1.5, -.7, 1.1), q + v(-2.6, -2.2, 2.0)], .32, .3, flare=0), axis=(q, q + v(-3, -2, 2)))
    for sid, n in dict(anteriorLongitudinalLigament="anterior_longitudinal_ligament", posteriorLongitudinalLigament="posterior_longitudinal_ligament", ligamentumNuchae="nuchal_ligament").items(): s.add(sid, "J:" + n, keep=box, ghost=None if sid != "ligamentumNuchae" else .35, target=.12)
    for sid, n, g in (("longusColli", ["longus_colli_muscle", "longus_capitis_muscle"], .0), ("semispinalis", ["semispinalis_colli_muscle"], 0.), ("splenius", ["splenius_capitis_muscle", "splenius_colli_muscle"], 0.), ("upperTrapezius", ["ascending_part_of_trapezius_muscle"], 0.), ("suboccipitals", ["obliquus_inferior_capitis_muscle", "obliquus_superior_capitis_muscle", "rectus_posterior_major_capitis_muscle", "rectus_posterior_minor_capitis_muscle"], 0.)): s.add(sid, ["M:" + x for x in n], ghost=g, target=.14)
    s.add("vertebralArtery", "C:vertebral_artery", kind="artery", target=.08); s.add("carotidArtery", "C:internal_carotid_artery", kind="artery", ghost=0.); at = s.c("axis"); s.add("greaterOccipitalNerve", band([at + v(-1.2, .3, -1.4), at + v(-1.4, .6, -3.4), at + v(-1.9, 3.0, -4.9), at + v(-2.6, 6.5, -6.6)], .22, .22, flare=0), ghost=.7)
    s.write(OUT, (-1, .06, -.34), (s.c("vertebraC4") + v(0, 1.2, -1.2)), 25, dict(c5c6Facet=f56, c2c3Facet=f23, c1c2=s.near("atlas", "axis"), posteriorDiscC6C7=d6 + Po * 1.0, posteriorDiscC5C6=d5 + Po * 1.0, c6c7Foramen=d6 + v(-1.2, .2, -1.3), c5c6Foramen=d5 + v(-1.2, .2, -1.3), occiputBase=s.ext("occiput", In), c7SpinousProcess=s.ext("vertebraC7", Po)))
@scene
def thorax_ribs(s):
    O = {5: "fifth", 6: "sixth", 7: "seventh", 8: "eighth", 9: "ninth", 10: "tenth", 11: "eleventh"}; rib = lambda n: next(x for x in (f"S:{n}_rib", f"S:{n}ib") if any(f"skeletal.{x[2:]}{e}" in A.S for e in ("", "_r")))
    for i in (6, 7, 8): s.add(f"vertebraT{i}", f"S:vertebra_t{i}", target=.2, maxf=3500)
    for i, n in O.items(): s.add(f"rib{i}", rib(n), target=.13, maxf=6000)
    s.add("sternum", ["S:body_of_sternum", "S:xiphoid_process"], target=.2); cc = [k[9:] for k in A.S if "costal_cartilage" in k and k.endswith("_r") and any(o in k for o in ("fifth", "sixth", "seventh", "eighth", "ninth", "tenth"))]; s.add("costalCartilage", ["S:" + k.replace("l.", "").strip(".")[:-2] if False else "S:" + k.split(".")[-1][:-2] for k in cc], kind="cartilage", target=.15)
    s.add("intercostals", ["M:external_intercostal_muscles", "M:internal_intercostal_muscles"], kind="muscle", target=.25, maxf=14000, ghost=.96); rt = cKDTree(np.concatenate([s.V(f"rib{i}") for i in O])); s.add("intercostalNerve", "N:intercostal_nerves", ghost=.9, keep=lambda q: rt.query(q)[0] < 1.3); low = A.get("M:internal_abdominal_oblique_muscle")[0]; ic = low[np.argmin(low[:, 1] + low[:, 0])]; s.add("externalOblique", "M:external_abdominal_oblique_muscle", kind="muscle", ghost=0., target=.3, axis=(ic, ic + Su * 20)); s.add("internalOblique", "M:internal_abdominal_oblique_muscle", kind="muscle", ghost=0., target=.3, axis=(ic, ic + Su * 20)); s.add("serratusAnterior", "M:serratus_anterior_muscle", ghost=0.); s.add("latissimusDorsi", "M:latissimus_dorsi_muscle", ghost=0.)
    r = lambda i: s.V(f"rib{i}"); L = lambda i: r(i)[np.argmin(r(i)[:, 0])]; c8 = s.c("rib8"); s.add("costovertebralJoint", blob(r(7)[np.argmax(r(7)[:, 0])], (.9, .9, .9)), ghost=0.); s.add("pleura", blob(c8 + v(1.6, 1, .5), (8.2, 12, 8.6)), kind="membrane", ghost=.0)
    s.write(OUT, (-1, .06, .46), v(L(8)[0], L(8)[1] - 4.2, c8[2] + 1), 40, dict(rib7Lateral=(L(7) + L(8)) / 2, rowerSite=L(7) * .5 + r(7)[np.argmin(r(7)[:, 2])] * .5, rib10Inferior=s.ext("rib10", unit(In + Lt * .6 + An * .3))))
@scene
def head_brain(s):
    R = lambda n: [x for x in (f"S:{n}",)]; sk = ["occipital_bone", "parietal_bone", "temporal_bone", "sphenoid_bone", "frontal_bone", "ethmoid_bone", "maxilla", "nasal_bone", "zygomatic_bone", "palatine_bone", "vomer"]; inner = lambda q: q[:, 0] < .8
    s.add("skull", ["S:" + x for x in sk], keep=inner, target=.3, maxf=30000, ghost=None); bn = [k.split(".")[1] for k in A.S if k.startswith("nervous") and k.endswith("_r") and any(w in k for w in ("gyrus", "gyri", "lobule_r", "cuneus", "pole", "sulcus", "sulci", "lat_fis")) and not any(w in k for w in ("semilunar", "biventral", "quadrangular", "gracile", "cerebell"))]
    s.add("brain", ["N:" + b[:-2] for b in bn], kind="brain", target=.3, maxf=46000); cb = [k.split(".")[1] for k in A.S if k.startswith("nervous") and k.endswith("_r") and any(w in k for w in ("semilunar", "biventral", "quadrangular", "gracile_lob", "tonsil", "flocculus"))]; s.add("cerebellum", ["N:" + b[:-2] for b in cb], kind="brain", target=.25)
    s.add("brainstem", ["N:pons", "N:medulla_oblongata", "N:midbrain"], kind="brain", target=.2); s.add("corpusCallosum", "N:corpus_callosum", kind="brain", target=.2); s.add("cervicalSpine", ["S:atlas_c1", "S:axis_c2", "S:vertebra_c3"], target=.2); b = s.c("brain"); s.add("csf", blob(b, (6.6, 6.4, 8.6)), ghost=0.)
    bv = s.V("skull"); fr, oc = bv[np.argmax(bv[:, 2] - .15 * np.abs(bv[:, 1] - b[1] - 1))], bv[np.argmin(bv[:, 2])]; 
    s.write(OUT, (1, .10, .12), b + v(0, -2.0, .6), 34, dict(foreheadImpact=v(0, b[1] + 1.8, bv[bv[:, 1] > b[1] + 1][:, 2].max()), occiputImpact=v(0, b[1] - .5, oc[2]), corpusCallosumMid=s.c("corpusCallosum"), brainstemUpper=s.ext("brainstem", Su), centreOfMass=b), dirs=dict(anterior=An, posterior=Po))

# ---------------------------------------------------------------- generic scenes on real anatomy
@scene
def muscle_tendon_unit(s):
    K = knee(s); a = A.get("M:calcaneal_tendon")[0]; i = a[np.argmin(a[:, 1])]; t = a[np.argmax(a[:, 1])]; m = A.get("M:medial_head_of_gastrocnemius")[0]; o = m[np.argmax(m[:, 1])]; s.add("originBone", "S:femur", keep=lambda q: q[:, 1] < K[1] + 12, maxf=8000, target=.2); s.add("insertionBone", ["S:calcaneus", "S:tibia"], maxf=10000, target=.2, ghost=.55)
    s.add("muscleBelly", "M:medial_head_of_gastrocnemius", kind="muscle", axis=(o, t), maxf=14000, target=.13); s.add("distalTendon", "M:calcaneal_tendon", axis=(t, i), target=.12, maxf=11000); s.add("proximalTendon", band([o + v(0, .2, .2), o + v(.1, -2.2, -.7)], 1.4, .35, flat=Po, flare=.1), axis=(o, o + In * 2)); s.add("aponeurosis", "M:lateral_head_of_gastrocnemius", kind="muscle", ghost=.35); c = lambda f: s.at("muscleBelly", f); s.add("bloodVessel", band([c(.05) + v(-1.2, 2, .8), c(.3) + v(-1.3, 0, .6), c(.6) + v(-1.2, 0, .6), c(.9) + v(-1, 0, .6)], .3, .3, flare=0), kind="artery"); s.add("compartment", blob(c(.5), (3.4, 9.5, 2.4), rough=.05), kind="fluid", ghost=0.)
    mt = m[np.argsort(m[:, 1])[:20]].mean(0); s.write(OUT, (.5, .04, -1), v(K[0] + .6, (K[1] + mt[1]) / 2 - 2.0, -2), 46, dict(distalMTJ=mt, muscleBellyCentre=c(.45) + Po * 1.2))
@scene
def long_bone(s):
    rv = A.get("S:tibia")[0]; y0, y1 = rv[:, 1].min(), rv[:, 1].max(); L = y1 - y0; dp, pp = y0 + 3.0, y1 - 2.6
    s.add("diaphysis", "S:tibia", keep=lambda q: (q[:, 1] > dp) & (q[:, 1] < pp), maxf=16000, target=.16); s.add("distalEpiphysis", "S:tibia", keep=lambda q: q[:, 1] <= dp, target=.1); s.add("proximalEpiphysis", "S:tibia", keep=lambda q: q[:, 1] >= pp, target=.13)
    def ph(sid, y): q = rv[np.abs(rv[:, 1] - y) < .7]; c = (q.max(0) + q.min(0)) / 2; r = (q.max(0) - q.min(0)) / 2; c[1] = y; s.add(sid, blob(c, (r[0] * .97, .17, r[2] * .95), rough=.08), kind="physis"); return c
    c1, c0 = ph("distalPhysis", dp), ph("proximalPhysis", pp); s.add("periosteum", "S:tibia", kind="membrane", keep=lambda q: (q[:, 1] > dp) & (q[:, 1] < pp), thick=.09, ghost=0.); m = rv[np.abs(rv[:, 1] - (y0 + L * .5)) < 1.2]; cs = m[np.argmax(m[:, 2])]; s.add("medullaryCavity", blob(m.mean(0), (.6, L * .3, .6)), ghost=0.)
    dm = rv[np.abs(rv[:, 1] - (dp + 1.6)) < .8]; s.write(OUT, (.30, .02, 1), v(m.mean(0)[0], y0 + L * .5, 0), 45, up=unit(v(1, .0, -.30)), anchors=dict(distalMetaphysis=dm[np.argmax(dm[:, 2])], corticalStressSite=cs, distalEpiphysisCentre=c1 + In * 1.4, distalPhysisCentre=c1 + An * 1.4, proximalPhysisCentre=c0 + An * 1.8))
@scene
def peripheral_nerve(s):
    K = knee(s); s.add("bone", ["S:fibula", "S:tibia"], keep=lambda q: q[:, 1] > K[1] - 14, target=.14, maxf=16000); fh = A.get("S:fibula")[0]; fh = fh[np.argmax(fh[:, 1])]; s.add("nerve", ["N:common_fibular_nerve", "N:deep_fibular_nerve", "N:superficial_fibular_nerve"], axis=(fh + v(0, 10, -3), fh + In * 25), target=.07, maxf=14000, thick=.07); nv = s.V("nerve"); nk = nv[np.argsort(np.linalg.norm(nv - (fh + v(-.8, -2., .2)), axis=1))[:20]].mean(0)
    s.add("surroundingMuscle", ["M:fibularis_longus_muscle", "M:tibialis_anterior_muscle"], ghost=.0, keep=lambda q: q[:, 1] > K[1] - 16); s.add("retinaculum", band([nk + v(-.2, 1.1, -.9), nk + v(-.55, .3, 0), nk + v(-.1, -.7, 1.0)], 1.0, .14, flat=Lt, flare=0), kind="ligament", ghost=.5); s.add("vasaNervorum", band([nk + v(-.1, 4, -1.6), nk + v(-.35, 1.6, -.7), nk + v(-.35, 0, .1), nk + v(-.2, -2, .9)], .1, .1, flare=0), kind="artery"); s.add("tunnel", blob(nk, (.8, 1.2, 1.2)), kind="fluid", ghost=0.)
    s.write(OUT, (-1, .06, .42), nk + v(0, -.8, .5), 19, dict(tunnelCentre=nk, distalNerve=nk + v(0, -4.5, 1.2)))
@scene
def inner_ear(s):
    U = v(0, 0, 0); P = {}
    for k, (c, n, r) in {"posteriorCanal": (v(-.06, .02, -.46), (.75, .05, .66), .40), "anteriorCanal": (v(-.10, .44, .10), (-.60, .05, .80), .40), "lateralCanal": (v(-.38, .04, -.10), (.05, 1, -.28), .33)}.items():
        n = unit(np.array(n, float)); x = U - c; x = unit(x - n * (x @ n)); y = np.cross(n, x); arc = [c + r * (x * np.cos(a) + y * np.sin(a)) for a in np.linspace(.42, 2 * np.pi - .42, 26)]
        P[k] = [arc[0] * .35 + U * .65, *arc, arc[-1] * .35 + U * .65]; s.add(k, band(P[k], .115, .115, flare=.75, n=90, m=20), kind="nucleus", axis=(arc[0], arc[-1]), target=.022, maxf=11000, ghost=.55)
    s.add("utricle", blob(U, (.16, .15, .27), rough=.05), kind="nucleus", target=.03, ghost=.5); s.add("saccule", blob(v(.05, -.25, .20), (.12, .14, .13), rough=.06), kind="nucleus", target=.03, ghost=.6)
    co = [v(-.10 - .030 * a, -.34, .58) + (.29 - .0162 * a) * v(0, np.cos(a + 2.4), np.sin(a + 2.4)) for a in np.linspace(0, 15.6, 60)]
    s.add("cochlea", band([v(.02, -.26, .28), *co], .19, .19, flare=0, n=190, m=20), kind="nucleus", target=.025, maxf=16000, ghost=.8)
    rg = np.random.default_rng(4); V, F, o = [], [], 0
    for i in range(90):
        c = U + v(rg.normal() * .05, -.115 + abs(rg.normal()) * .012, rg.normal() * .085); ax = unit(rg.normal(size=3)); q = unit(np.cross(ax, [.3, .8, .5])); w = np.cross(ax, q); r = .011; h = .017
        pts = [c + ax * h * 1.5, *[c + ax * h * .6 + r * (q * np.cos(t) + w * np.sin(t)) for t in np.arange(6) * np.pi / 3], *[c - ax * h * .6 + r * (q * np.cos(t) + w * np.sin(t)) for t in np.arange(6) * np.pi / 3], c - ax * h * 1.5]
        f = [[0, 1 + j, 1 + (j + 1) % 6] for j in range(6)] + [[1 + j, 7 + j, 1 + (j + 1) % 6] for j in range(6)] + [[1 + (j + 1) % 6, 7 + j, 7 + (j + 1) % 6] for j in range(6)] + [[13, 7 + (j + 1) % 6, 7 + j] for j in range(6)]
        V += pts; F += [[a + o for a in t] for t in f]; o += 14
    s.add("otoconia", (np.array(V), np.array(F)), kind="crystal", target=.05); s.add("vestibularNerve", band([v(.12, -.04, -.02), v(.35, .0, .03), v(.62, .06, .02), v(1.0, .12, 0)], .10, .10, flare=.6), kind="nerve", target=.03); pc = P["posteriorCanal"]; low = min(pc, key=lambda q: q[1])
    e = [pc[2], pc[-3]]; amp = min(e, key=lambda q: q[1]); cr = max(e, key=lambda q: q[1])
    s.write(OUT, (-1, .20, .62), v(-.1, .08, .02), 2.75, dict(utricleMacula=U + v(0, -.10, 0), posteriorCanalLongArm=np.array(low), posteriorCanalAmpulla=np.array(amp), commonCrus=np.array(cr), lateralCanalArm=np.array(P["lateralCanal"][13])))

for n, f in B.items():
    if ONLY and n not in ONLY: continue
    try: s = Scene(A, n, CAT[n]); f(s)
    except Exception as e: print("FAIL", n, type(e).__name__, e, "@", traceback.extract_tb(e.__traceback__)[-1].lineno, [x.lineno for x in traceback.extract_tb(e.__traceback__)][:3], flush=True)
