/**
 * gl/body.js — skinned human figure. Mesh: MakeHuman (CC0), baked by tools/assets3d/build_body.py.
 * The pose comes from rig.js: every rig segment frame (origin, long axis, anterior axis) becomes one bone.
 */
import { getGL, program, mesh, fetchBin, V, NOISE, TONEMAP, SHADOW, lin } from "./core.js";

const cache = new Map();
/** Which body stands in for which kit. `sex` picks the athlete. */
export function shapeFor(kit, sex = "m", person) {
  const who = personFor(kit, sex, person); if (who) return who.body;
  return { athlete: sex === "f" ? "athlete-f" : "athlete-m", opponent: "athlete-m", worker: "worker", "older-adult": "older", "patient-older": "older", patient: sex === "f" ? "athlete-f" : "athlete-m", child: "child", infant: "infant" }[kit] || "athlete-m";
}
/**
 * Who the patient is on one page: chosen from the condition id, so a page always shows the same person and pages differ.
 * An author's sex: "f" is respected. Returns null for other kits or when no id is known.
 */
export function personFor(kit, sex, id) {
  if (!id || !/^patient(-older)?$/.test(kit)) return null;
  let h = 2166136261; for (const c of String(id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const pick = (n, salt) => { let x = Math.imul(h ^ salt, 2654435761); x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13; return (x >>> 0) % n; };
  const old = kit === "patient-older", f = sex === "f" || pick(2, 11) === 0, tone = pick(4, 23), cloth = WEAR[pick(3, 37)];
  const hair = old ? ["#a5a29e", "#5f5b57", "#7d6f62"][pick(3, 53)] : (tone > 1 ? ["#120d0b", "#1b1310", "#6f6a66"] : ["#4a2d1b", "#17100d", "#7c7772"])[pick(3, 53)];
  return { body: f ? (old ? "older" : "athlete-f") : "athlete-m", look: { ...LOOKS[old ? "patient-older" : "patient"], ...cloth, skin: ["#d6b19c", "#c0967a", "#94694f", "#684634"][tone], hair, beard: f ? 0 : [0, .35, .8][pick(3, 71)], seed: 30 + pick(40, 97) } };
}
const WEAR = [{ shirt: "#8fb3c6", shirt2: "#dfeaf0", pants: "#7d9fb4" }, { shirt: "#94b59c", shirt2: "#e4eee4", pants: "#7f9f88" }, { shirt: "#ab9dbd", shirt2: "#ece6f1", pants: "#9285a5" }];
export function loadBody(name) {
  if (!cache.has(name)) {
    const e = { ready: false, data: null };
    e.promise = fetchBin(new URL(`../../../assets/3d/body-${name}.bin`, import.meta.url)).then((ab) => { e.data = parse(ab); e.ready = true; return e.data; });
    cache.set(name, e);
  }
  return cache.get(name);
}
export const getBody = (name) => cache.get(name)?.data || null;

function parse(ab) {
  const { gl } = getGL();
  const n = new DataView(ab).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, n)));
  const vb = new Uint8Array(ab, 4 + n, H.nv * H.stride), ib = new Uint16Array(ab.slice(4 + n + H.nv * H.stride, 4 + n + H.nv * H.stride + H.ni * 2));
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, vb, gl.STATIC_DRAW);
  const s = H.stride;
  const m = mesh([
    { loc: 0, buf, size: 3, type: gl.SHORT, stride: s, offset: 0 }, { loc: 1, buf, size: 2, type: gl.UNSIGNED_BYTE, stride: s, offset: 6 },
    { loc: 2, buf, size: 4, type: gl.BYTE, norm: true, stride: s, offset: 8 }, { loc: 3, buf, size: 4, type: gl.SHORT, stride: s, offset: 12 },
    { loc: 4, buf, size: 4, type: gl.UNSIGNED_BYTE, int: true, stride: s, offset: 20 }, { loc: 5, buf, size: 4, type: gl.UNSIGNED_BYTE, norm: true, stride: s, offset: 24 }
  ], ib);
  // rest frames
  const rest = {};
  const FWD = [1, 0, 0], UP = [0, 1, 0];
  const orth = (u, ref) => V.norm(V.sub(ref, V.mul(u, V.dot(ref, u))));
  if (!H.static) for (const b of H.bones) {
    const { o, u } = H.rest[b]; let a, l;
    const trunk = ["pelvis", "lumbar", "thorax", "neck", "head"].includes(b);
    if (/^(foot|toe)/.test(b)) { a = UP; l = [0, 0, 1]; }
    else if (/^hand/.test(b)) { const S = b.slice(-1); a = orth(u, V.sub(H.rest["index1" + S].o, H.rest["pinky1" + S].o)); l = V.cross(u, a); }
    else { a = orth(u, FWD); l = trunk ? V.cross(a, u) : V.cross(u, a); }
    rest[b] = { o, u, a, l };
  }
  return { H, m, rest };
}

/* ---- rigid transforms as 3×3 (columns of the rotated basis) + t */
const basis = (f) => [f.u, f.a, f.l];
/** R maps rest basis → world basis. Returns {R (row-major 9), t}. */
function rigid(r, w, S) {
  const A = basis(r), B = basis(w), R = new Array(9).fill(0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i * 3 + j] = B[0][i] * A[0][j] + B[1][i] * A[1][j] + B[2][i] * A[2][j];
  const o = V.mul(r.o, S), q = app(R, o);
  return { R, t: V.sub(w.o, q) };
}
const app = (R, v) => [R[0] * v[0] + R[1] * v[1] + R[2] * v[2], R[3] * v[0] + R[4] * v[1] + R[5] * v[2], R[6] * v[0] + R[7] * v[1] + R[8] * v[2]];
function quat(R) {
  const [a, b, c, d, e, f, g, h, i] = R, tr = a + e + i; let q;
  if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [(h - f) / s, (c - g) / s, (d - b) / s, s / 4]; }
  else if (a > e && a > i) { const s = Math.sqrt(1 + a - e - i) * 2; q = [s / 4, (b + d) / s, (c + g) / s, (h - f) / s]; }
  else if (e > i) { const s = Math.sqrt(1 + e - a - i) * 2; q = [(b + d) / s, s / 4, (f + h) / s, (c - g) / s]; }
  else { const s = Math.sqrt(1 + i - a - e) * 2; q = [(c + g) / s, (f + h) / s, s / 4, (d - b) / s]; }
  const l = Math.hypot(...q) || 1; return q.map((x) => x / l);
}
function rotAxis(v, k, ang) { const c = Math.cos(ang), s = Math.sin(ang), kv = V.cross(k, v), kd = V.dot(k, v) * (1 - c); return [v[0] * c + kv[0] * s + k[0] * kd, v[1] * c + kv[1] * s + k[1] * kd, v[2] * c + kv[2] * s + k[2] * kd]; }
const orthTo = (u, ref) => { const p = V.sub(ref, V.mul(u, V.dot(ref, u))), n = V.len(p); return n < 1e-5 ? null : V.mul(p, 1 / n); };
/** Carry axis `a` (perpendicular to u) along the smallest rotation u → u2. */
function transport(a, u, u2) { const c = V.cross(u, u2), s = V.len(c), d = V.dot(u, u2); if (s < 1e-6) return a; return V.norm(rotAxis(a, V.mul(c, 1 / s), Math.atan2(s, d))); }
const smooth = (e0, e1, x) => { const u = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return u * u * (3 - 2 * u); };

/** Bone world frames from a rig body (body-space, unmirrored). */
export function boneFrames(body, D) {
  const F = body.frames, P = body.pts, S = body.scale, W = {};
  const up = (o, u, a) => { a = orthTo(u, a) || [1, 0, 0]; return { o, u, a, l: V.cross(a, u) }; };
  const limb = (o, u, a) => { a = orthTo(u, a) || [1, 0, 0]; return { o, u, a, l: V.cross(u, a) }; };
  W.pelvis = up(F.pelvis.o, F.pelvis.u, F.pelvis.a); W.lumbar = up(F.lumbar.o, F.lumbar.u, F.lumbar.a); W.thorax = up(F.thorax.o, F.thorax.u, F.thorax.a);
  const nu = V.norm(V.sub(P.headBase, P.neckBase)); W.neck = up(P.neckBase, nu, F.thorax.a); W.head = up(F.head.o, F.head.u, F.head.a);
  const X = body.pose.x || {};
  for (const s of ["R", "L"]) {
    // arm: the elbow only bends forward, so the forearm direction sets humeral rotation
    const au = F["arm" + s].u, fu = F["forearm" + s].u;
    const bend = Math.acos(Math.max(-1, Math.min(1, V.dot(au, fu)))) * 57.3;
    const pf = orthTo(au, fu); let aa = F["arm" + s].a;
    const k = smooth(8, 32, bend);
    if (pf && k > 0) { const m = V.add(V.mul(aa, 1 - k), V.mul(pf, k)); aa = orthTo(au, V.len(m) < 0.05 ? pf : m) || pf; }
    W["arm" + s] = limb(F["arm" + s].o, au, aa);
    const fa = transport(W["arm" + s].a, au, fu);
    const H = F["hand" + s], sup = Number(X["sup" + s]) || 0;
    let ha = orthTo(H.u, H.a) || fa; if (sup > 90) ha = V.mul(ha, -1);
    // spread pronation/supination along the forearm
    let haF = transport(ha, H.u, fu); if (V.dot(haF, fa) < -0.9) haF = V.norm(V.add(V.mul(haF, 1), V.mul(V.cross(fu, fa), 0.5)));
    const tw = V.norm(V.add(fa, V.mul(haF, 0.9)));
    W["forearm" + s] = limb(F["forearm" + s].o, fu, tw); W["hand" + s] = limb(F["hand" + s].o, H.u, ha);
    // thigh: knee only bends backward
    const tu = F["thigh" + s].u, su = F["shank" + s].u, kb = Math.acos(Math.max(-1, Math.min(1, V.dot(tu, su)))) * 57.3;
    const pk = orthTo(tu, su); let ta = F["thigh" + s].a; const kk = smooth(25, 60, kb) * 0.85;
    if (pk && kk > 0) { const back = V.mul(pk, -1); if (V.dot(back, ta) > -0.3) ta = orthTo(tu, V.add(V.mul(ta, 1 - kk), V.mul(back, kk))) || ta; }
    W["thigh" + s] = limb(F["thigh" + s].o, tu, ta); W["shank" + s] = limb(F["shank" + s].o, su, transport(W["thigh" + s].a, tu, su));
    const f = F["foot" + s]; W["foot" + s] = { o: f.o, u: f.u, a: f.a, l: V.cross(f.u, f.a) };
    const tf = F["toes" + s] || f; W["toe" + s] = { o: P["mtp" + s], u: tf.u, a: tf.a, l: V.cross(tf.u, tf.a) };
  }
  const T = {};
  for (const b in W) T[b] = rigid(D.rest[b], W[b], S);
  // toe pivots on the mesh's own joint, not the rig's
  for (const s of ["R", "L"]) {
    const ft = T["foot" + s], ro = V.mul(D.rest["toe" + s].o, S), o = V.add(app(ft.R, ro), ft.t);
    T["toe" + s].t = V.sub(o, app(T["toe" + s].R, ro));
    T["clav" + s] = T.thorax;
    // fingers curl about each knuckle toward the palm
    const g = Math.max(0, Math.min(1, X["grip" + s] ?? 0.15)), R = D.rest["hand" + s], sg = s === "R" ? 1 : -1;
    const palm = V.mul(R.l, sg);
    for (const f of ["thumb", "index", "middle", "ring", "pinky"]) {
      let prev = T["hand" + s];
      const ang = f === "thumb" ? [8 + 16 * g, 6 + 22 * g, 4 + 34 * g] : [4 + 66 * g, 6 + 84 * g, 4 + 48 * g];
      for (let k = 0; k < 3; k++) {
        const r = D.rest[`${f}${k + 1}${s}`], ax = V.norm(f === "thumb" ? V.add(V.cross(r.u, palm), V.mul(R.u, -0.35 * sg)) : V.cross(r.u, palm)), an = (ang[k] - (f === "thumb" ? 6 : 10)) * Math.PI / 180;
        const E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => rotAxis(e, ax, an));   // columns
        const sp = k === 0 ? { index: 7, middle: 1, ring: -5, pinky: -11 }[f] || 0 : 0;      // rest hand is splayed: bring the fingers together
        if (sp) for (let e = 0; e < 3; e++) E[e] = rotAxis(E[e], palm, sp * sg * -1 * Math.PI / 180);
        const L = [E[0][0], E[1][0], E[2][0], E[0][1], E[1][1], E[2][1], E[0][2], E[1][2], E[2][2]];
        const o3 = V.mul(r.o, S), pre = V.sub(o3, app(L, o3));
        const RR = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) RR[i * 3 + j] = prev.R[i * 3] * L[j] + prev.R[i * 3 + 1] * L[3 + j] + prev.R[i * 3 + 2] * L[6 + j];
        prev = T[`${f}${k + 1}${s}`] = { R: RR, t: V.add(app(prev.R, pre), prev.t) };
      }
    }
  }
  return T;
}
function dualQuats(T, bones) {
  const out = new Float32Array(bones.length * 8);
  bones.forEach((b, i) => {
    const q = quat(T[b].R), t = T[b].t, d = [0.5 * (t[0] * q[3] + t[1] * q[2] - t[2] * q[1]), 0.5 * (-t[0] * q[2] + t[1] * q[3] + t[2] * q[0]), 0.5 * (t[0] * q[1] - t[1] * q[0] + t[2] * q[3]), -0.5 * (t[0] * q[0] + t[1] * q[1] + t[2] * q[2])];
    out.set(q, i * 8); out.set(d, i * 8 + 4);
  });
  return out;
}

const VS = `
layout(location=0) in vec3 aP; layout(location=1) in vec2 aM; layout(location=2) in vec4 aN; layout(location=3) in vec4 aC; layout(location=4) in uvec4 aB; layout(location=5) in vec4 aW;
uniform vec4 uDQ[128]; uniform float uS; uniform mat4 uVP; uniform vec3 uMir; uniform vec3 uOff; uniform vec4 uInf;
out vec3 vW; out vec3 vN; out vec3 vR; out vec4 vC; flat out int vMat; out float vMask; out float vHead; out vec4 vQ;
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){ vec3 p=aP/250.;
 if(uInf.x>.5){ float y=p.y-uInf.w, y1=(y+16.)/13., y2=(y-1.)/7., f=smoothstep(-6.,10.,p.x-uInf.z); p.x+=f*(1.5*exp(-y1*y1)-1.0*exp(-y2*y2))*uInf.y*smoothstep(26.,12.,abs(p.z)); } /* belly rises while the lower chest draws in */ vMat=int(aM.x+.5); vMask=aM.y/255.; vHead=aN.w; vC=aC/250.; vR=p;
 vec4 r0=uDQ[aB.x*2u],r=vec4(0),d=vec4(0);
 for(int i=0;i<4;i++){ uint b=aB[i]; float w=aW[i]; if(w<=0.) continue; vec4 q=uDQ[b*2u],e=uDQ[b*2u+1u]; float s=dot(q,r0)<0.?-1.:1.; r+=w*s*q; d+=w*s*e; }
 float l=length(r); r/=l; d/=l;
 vec3 v=p*uS; vec3 w=rot(r,v)+2.*(r.w*d.xyz-d.w*r.xyz+cross(r.xyz,d.xyz)); vec3 n=rot(r,normalize(aN.xyz));
 w=w*uMir+uOff; n=n*uMir;
 vW=w; vN=n; vQ=r; gl_Position=uVP*vec4(w,1.); }`;

const CUT = `
uniform float uSleeve; uniform float uLeg; uniform float uSock; uniform float uHairy; uniform vec3 uHB; uniform vec3 uEye; uniform float uAmp; uniform float uBare;
// garment outlines are cut per pixel so hems stay crisp
bool cutAway(){
 if(uAmp>.5 && vR.z<-1. && vR.y<-59.5) return true; // right below-knee limb loss; moi3d draws the sock or the prosthesis
 if(vMat==1){ if(vC.x>uSleeve) return true; if(vC.z<-6.5+.6*sin(vR.z*.9)) return true; float col=7.4+1.6*smoothstep(-2.,5.,vR.x); if(vC.z>50. && vC.w<col) return true; if(vC.z>62.) return true; }
 if(vMat==2){ if(vC.y>uLeg) return true; if(vC.z>10.5) return true; }
 if(vMat==3){ if(uBare>.5) return true; if(vC.z>2.4+.06*vC.w) return true; }
 if(vMat==4){ vec3 vC=vR-uHB-vec3(uEye.xy,0.); if(length(vec2(vC.x+8.6,(vC.y+1.2)*.8))<3.1&&abs(vC.z)>5.) return true; float side=abs(vC.z); float line=vC.x>-3.? mix(4.6,3.4,smoothstep(0.,5.,side)) : mix(3.4,-6.2,smoothstep(-3.,-11.5,vC.x));  line+=.7*(vnoise(vR*vec3(3.,1.,3.))-.5); if(vC.y<line*uHairy+ (1.-uHairy)*(vC.x>-6.?9.:1.)) return true; }
 if(vMat==0){ if(vHead<.5){ bool inShirt=vC.x<uSleeve-.12 && vC.z>-3. && vC.z<47. ; bool inPants=vC.y<uLeg-.1 && vC.z<5. && vC.x<.6; if(inShirt||inPants) return true; if(vC.y>1.975&&uBare<.5) return true; } }
 return false; }
`;
const FS = `

in vec3 vW; in vec3 vN; in vec3 vR; in vec4 vC; flat in int vMat; in float vMask; in float vHead; in vec4 vQ; out vec4 o; uniform vec3 uMir;
vec3 rotq(vec3 v){vec4 q=normalize(vQ);return (v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v))*uMir;}
uniform vec3 uView; uniform vec3 uKey; uniform vec3 uKeyC; uniform vec3 uSky; uniform vec3 uGnd; uniform vec3 uRim; uniform vec3 uRimDir;
uniform vec3 uSkin; uniform vec3 uShirt; uniform vec3 uShirt2; uniform vec3 uPants; uniform vec3 uShoe; uniform vec3 uHair; uniform float uAge; uniform float uBeard; uniform float uVest;
uniform vec4 uSpot[3]; uniform vec4 uSpotC[3]; uniform float uSeed;
${NOISE}${TONEMAP}${SHADOW}${CUT}
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
void main(){
 if(cutAway()) discard;
 vec3 n=normalize(vN), v=uView; bool back=dot(n,v)<0.; if(back && vMat!=0) n=-n;
 vec3 alb; float rough=.5,spec=.04,sss=0.,ao=1.; vec3 emis=vec3(0);
 if(vMat==0){
  sss=1.; float blot=fbm(vR*.35+uSeed)*.6+fbm(vR*1.7)*.4; alb=uSkin*(.90+.20*blot);
  alb*=mix(vec3(1.),vec3(1.10,.90,.86),smoothstep(.45,.75,fbm(vR*.22+3.)));
   rough=.46+.12*blot; spec=.035;
  if(vHead>.5){ // head-local: x fwd from eyes, y up from eyes, z left
   vec4 vC=vec4(vR-uHB-vec3(uEye.xy,0.),-abs(uEye.z));
   float zz=abs(vC.z); float ez=-vC.w; float jaw=smoothstep(-3.,-6.,vC.y)*smoothstep(-9.,-2.,vC.x);
   float brow=smoothstep(.62,.18,abs(vC.y-1.75-.35*smoothstep(1.,4.,zz)+.5*smoothstep(4.,5.6,zz)))*smoothstep(1.,1.7,zz)*smoothstep(6.,4.9,zz)*step(-3.2,vC.x);
   brow*=.55+.45*vnoise(vec3(vC.z*9.,vC.y*4.,1.)); alb=mix(alb,uHair*.7,brow*.85);
   float lid=smoothstep(1.5,.2,length(vec2((zz-ez)*.55,vC.y+.1)))*step(-3.5,vC.x); alb*=1.-.28*lid; alb=mix(alb,uHair*.4,.75*smoothstep(.20,.02,abs(vC.y-.52+.10*(zz-ez)*(zz-ez)))*smoothstep(1.7,1.2,abs(zz-ez))*step(-3.5,vC.x));
   alb=mix(alb,alb*vec3(1.12,.74,.72),vMask*.8); rough=mix(rough,.34,vMask);
   alb=mix(alb,alb*vec3(1.1,.88,.84),smoothstep(3.6,1.,length(vec2(zz-4.6,vC.y+3.6)))*.5+smoothstep(1.8,.4,length(vec2(zz,vC.y+3.4)))*.35);
   float st=jaw*uBeard*(1.-vMask); st*=smoothstep(.25,.75,vnoise(vR*16.))*.5+.5; alb=mix(alb,alb*vec3(.60,.58,.60),st*.55);
   if(uAge>.5){ float wr=sin(vC.y*5.+vnoise(vR*1.2)*4.)*smoothstep(3.,5.,vC.y)+sin((zz+vC.y*.7)*6.+vnoise(vR)*3.)*smoothstep(4.4,6.2,zz)*smoothstep(3.,0.,abs(vC.y)); n=bump(n,vW,wr,.03); }
  } else { alb=mix(alb,alb*vec3(1.08,.86,.82),.5*smoothstep(.06,.0,abs(vC.y-1.))+.45*smoothstep(.05,0.,abs(vC.x-1.))+.35*smoothstep(1.95,2.4,vC.x));
   if(vC.y>uSock){ alb=(uBare>.5?uShoe:vec3(.80))*(.92+.08*sin(vC.y*900.)); sss=0.; rough=.9;} }
 } else if(vMat==6){ // infant skin; aC = face coordinates (cm x3) from between the closed eyes
  sss=1.; float blot=fbm(vR*.16+uSeed)*.6+fbm(vR*.8)*.4; alb=uSkin*(.92+.16*blot); alb*=mix(vec3(1.),vec3(1.12,.86,.82),smoothstep(.45,.75,fbm(vR*.11+3.))*.8); rough=.5; spec=.03; vec3 q=vC.xyz/3.; float hd=vC.w, zz=abs(q.z);
  if(hd>.5){ alb=mix(alb,alb*vec3(1.14,.72,.70),vMask*.9); rough=mix(rough,.36,vMask); alb=mix(alb,alb*vec3(1.10,.84,.80),.7*smoothstep(1.9,.4,length(vec2(zz-2.1,q.y+1.9)))*step(0.,q.x+2.));
   float ez=1.62; alb=mix(alb,uHair*.35,.8*smoothstep(.10,.02,abs(q.y+.16-.13*(zz-ez)*(zz-ez)))*smoothstep(.85,.6,abs(zz-ez))*step(-1.6,q.x)); alb=mix(alb,uHair,.25*smoothstep(.22,.05,abs(q.y-1.0+.12*(zz-1.7)*(zz-1.7)))*smoothstep(1.2,.7,abs(zz-1.8))*step(-1.6,q.x));
   float line=q.x>-1.5?3.0:mix(3.0,-1.2,smoothstep(-1.5,-5.5,q.x)); float hr=smoothstep(line-.5,line+1.6,q.y+.6*(vnoise(vR*.7)-.5))*(1.-smoothstep(4.0,4.9,zz)*step(q.y,.8)); alb=mix(alb,uHair*(.6+.8*vnoise(vec3(vR.x*1.2,vR.y*1.2,vR.z*5.))),hr*.55); rough=mix(rough,.75,hr); }
 } else if(vMat==7){ alb=uShirt; rough=.85; spec=.03; float w=vMask; alb*=.93+.07*sin(vR.y*2.2)*smoothstep(.1,.4,w); alb=mix(alb,uShirt2,.75*smoothstep(1.1,.7,abs(vC.y-4.1))*step(0.,vC.x)); vec3 g=GRADBUMP(fold2,vR*.09+2.,.12); n=normalize(n-rotq(g)*.5);
 } else if(vMat==1||vMat==2){
  bool top=vMat==1; alb=top?uShirt:uPants; rough=.82; spec=.03;
  vec3 q=vR; vec3 fq=top? vec3(q.x*.10+q.y*.045,q.y*.15,q.z*.10+q.y*.04)+uSeed : vec3(q.x*.20,q.y*.085,q.z*.20)+uSeed;
  float f1=fold2(fq); vec3 gr=GRADBUMP(fold2,fq,.12)*(top?vec3(.10,.15,.10):vec3(.20,.085,.20)); float loose=top?mix(.7,1.5,smoothstep(40.,2.,q.y)):.8;
  n=normalize(n-rotq(gr)*2.5*loose); alb*=.84+.30*smoothstep(.30,.72,f1);
  float px=length(fwidth(q)); float weave=sin(q.y*16.)*sin((q.z+q.x)*16.); alb*=1.+.05*weave*smoothstep(.16,.05,px);
  if(top){ alb=mix(alb,alb*.42,smoothstep(3.2,1.4,abs(q.x+1.4))*step(8.,abs(q.z))*step(vC.x,.08)*(1.-uVest)*step(uSleeve,1.));
   float cuff=smoothstep(.055,.045,abs(uSleeve-vC.x-.0))*step(uSleeve,1.); alb=mix(alb,uShirt2,cuff*(1.-uVest)); float coll=smoothstep(1.0,.8,abs(vC.w-(7.4+1.6*smoothstep(-2.,5.,vR.x))-.5))*step(50.,vC.z); alb=mix(alb,uShirt2,coll*(1.-uVest));
   if(uVest>.5 && vC.x<.12){ alb=vec3(.95,.36,.03)*(.8+.3*smoothstep(.3,.72,f1)); float r1=smoothstep(2.6,2.2,abs(q.y-20.))+smoothstep(2.6,2.2,abs(abs(q.z)-9.))*step(20.,q.y); r1=clamp(r1,0.,1.); alb=mix(alb,vec3(.82),r1); rough=mix(rough,.35,r1);} }
  else { float hem=smoothstep(.022,.016,abs(uLeg-vC.y-.03)); alb*=1.-.25*hem; if(uLeg<1.){float sp=smoothstep(1.3,1.,abs(q.x+1.))*step(4.,abs(q.z))*step(q.y,2.); alb=mix(alb,uShirt2,sp*.9);} }
 } else if(vMat==3){
  alb=uShoe; rough=.55; float sole=smoothstep(-5.75,-6.05,vC.z-.11*max(0.,vC.w-9.)); 
  float swoop=smoothstep(.35,.2,abs(vC.z+3.8+.25*(vC.w-4.)))*step(-2.,vC.w)*step(vC.w,10.); alb=mix(alb,uShirt2,swoop);
  float lace=step(abs(vC.x),1.5)*step(3.5,vC.w)*step(vC.w,10.)*smoothstep(.2,.5,sin(vC.w*4.6)); alb=mix(alb,vec3(.85),lace*(1.-sole));
  alb=mix(alb,vec3(.86,.86,.84)*(.85+.15*step(.0,sin(vC.w*5.))),sole); 
 } else if(vMat==4){
  alb=uHair; rough=.62; spec=.03; float st=vnoise(vec3(vR.x*1.1,vR.y*1.1,vR.z*4.5))*.55+vnoise(vec3(vR.x*2.6,vR.y*2.6,vR.z*11.))*.45; alb*=.45+1.0*st; n=normalize(n+(st-.5)*.55*rotq(vec3(.2,0,1.)));
 } else { // eye: aC.xyz holds the outward direction
  vec3 d=normalize(vC.xyz); float r=length(d.yz); alb=vec3(.80,.77,.74); float ir=smoothstep(.50,.46,r); vec3 irisC=mix(vec3(.10,.055,.03),vec3(.22,.14,.08),vnoise(vec3(atan(d.y,d.z)*9.,r*6.,1.)));
  alb=mix(alb,irisC,ir*step(0.,d.x)); alb=mix(alb,vec3(.005),smoothstep(.20,.17,r)*step(0.,d.x)); rough=.08; spec=.05; ao=.62;
 }
 vec3 L=uKey; float sh=shadowAt(vW,n); float nl=dot(n,L), nv=max(dot(n,v),1e-3);
 vec3 h=normalize(L+v); float nh=max(dot(n,h),0.); float fr=pow(1.-max(dot(h,v),0.),5.);
 vec3 diff; if(sss>.5){ vec3 w=vec3(.30,.16,.12); vec3 wr=clamp((nl+w)/(1.+w),0.,1.); vec3 shc=pow(vec3(clamp(sh,0.,1.)),vec3(.72,1.,1.12)); diff=wr*wr*mix(vec3(1.),vec3(1.06,.98,.95),1.)*shc; } else diff=vec3(max(nl,0.))*sh;
 float up=n.y*.5+.5; vec3 amb=mix(uGnd,uSky,up); float lowAO=mix(.55,1.,smoothstep(0.,26.,vW.y)); amb*=lowAO*ao;
 vec3 c=alb*(diff*uKeyC+amb);
 float a=rough*rough; float s=ggx(nh,a)*(spec+(1.-spec)*fr)*.25/max(nv,.25); if(vMat==0) s=.55*s+.45*ggx(nh,a*.45)*spec*.25; c+=uKeyC*s*max(nl,0.)*sh;
 float rim=pow(1.-nv,3.)*max(dot(n,uRimDir)*.6+.4,0.); c+=uRim*rim*(.35+.65*lowAO)*(sss>.5?.8:.25);
 if(vMat==1||vMat==2) c+=alb*pow(1.-nv,2.5)*uSky*.6;
 for(int i=0;i<3;i++){ float dd=length(vW-uSpot[i].xyz)/max(uSpot[i].w,.01); float g=exp(-dd*dd*1.6)*uSpotC[i].a; c=mix(c,uSpotC[i].rgb*(.35+.9*dot(c,vec3(.4))+.5*pow(1.-nv,2.)),clamp(g,0.,.8)); }
 o=vec4(toSRGB(c),1.); }`;
const FS_DEPTH = `in vec3 vW; in vec3 vN; in vec3 vR; in vec4 vC; flat in int vMat; in float vMask; in float vHead; ${NOISE}${CUT} void main(){ if(vMat!=0&&cutAway()) discard; }`;

/* ------------------------------------------------------------------ looks */
export const LOOKS = {
  athlete: { skin: "#c29a80", shirt: "#0f6f86", shirt2: "#e8f3f4", pants: "#101c26", shoe: "#20333d", hair: "#1c1210", sleeve: .47, leg: .50, sock: 1.80, beard: .55, seed: 1 },
  "athlete-f": { skin: "#cda58c", shirt: "#0f6f86", shirt2: "#e8f3f4", pants: "#0f1a24", shoe: "#e3e7e8", hair: "#2a1a12", sleeve: .38, leg: .30, sock: 1.84, beard: 0, seed: 4 },
  opponent: { skin: "#7a5744", shirt: "#b5472a", shirt2: "#f3e7d8", pants: "#2a1713", shoe: "#d8d8d8", hair: "#0c0909", sleeve: .47, leg: .50, sock: 1.80, beard: .4, seed: 7 },
  worker: { skin: "#b58e76", shirt: "#33475a", shirt2: "#33475a", pants: "#2b3036", shoe: "#4a3322", hair: "#231a15", sleeve: 1.88, leg: 1.955, sock: 3, beard: .9, seed: 11, vest: 1 },
  "older-adult": { skin: "#d2b09b", shirt: "#7d5f74", shirt2: "#7d5f74", pants: "#4c545e", shoe: "#5c4a40", hair: "#b9b7b4", sleeve: 1.86, leg: 1.955, sock: 3, beard: 0, seed: 15, age: 1 },
  patient: { skin: "#c29a80", shirt: "#8fb3c6", shirt2: "#dfeaf0", pants: "#7d9fb4", shoe: "#8a939b", hair: "#1c1210", sleeve: .55, leg: 1.955, sock: 1.93, bare: 1, beard: .55, seed: 23 },
  "patient-f": { skin: "#cda58c", shirt: "#8fb3c6", shirt2: "#dfeaf0", pants: "#7d9fb4", shoe: "#8a939b", hair: "#2a1a12", sleeve: .55, leg: 1.955, sock: 1.93, bare: 1, beard: 0, seed: 24 },
  "patient-older": { skin: "#d2b09b", shirt: "#8fb3c6", shirt2: "#dfeaf0", pants: "#7d9fb4", shoe: "#8a939b", hair: "#b9b7b4", sleeve: .55, leg: 1.955, sock: 1.93, bare: 1, beard: 0, seed: 25, age: 1 },
  child: { skin: "#cba287", shirt: "#3f9a63", shirt2: "#f4f1de", pants: "#2c3b66", shoe: "#c74634", hair: "#2f1d12", sleeve: .52, leg: .62, sock: 1.80, beard: 0, seed: 19 },
  infant: { skin: "#d3a78f", shirt: "#e9eef0", shirt2: "#9fc3cf", pants: "#e9eef0", shoe: "#c98f7c", hair: "#5a3d2c", sleeve: .5, leg: .5, sock: 3, beard: 0, seed: 31 }
};

/**
 * Pose data for one frame. body: from rig.buildBody. mirror: { axis: "x"|"z", at } when the actor faces the other way.
 */
export function prepareBody(body, D, t = 0) {
  if (D.H.static) return infant(body, D, t);
  const T = boneFrames(body, D);
  return { dq: dualQuats(T, D.H.bones), S: body.scale, body, D };
}
/** The infant lies as baked (on the back, limbs flexed) on the mattress; it only breathes and stirs a little. */
function infant(body, D, t) {
  const F = body.frames.pelvis, S = body.scale, bed = body.pose.bed, H = D.H, a = F.a, u = F.u, l = V.cross(a, u), R0 = [a[0], u[0], l[0], a[1], u[1], l[1], a[2], u[2], l[2]], T = {};
  const o = body.pts.pelvis.slice(); if (bed) o[1] += bed.H - (body.place(body.pts.pelvis)[1] + app(R0, V.mul([H.back, 0, 0], S))[1]);
  const mul3 = (A, B) => { const C = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return C; };
  const part = (id, par, ax, deg, d = [0, 0, 0]) => { const p = V.mul(H.piv[id], S), P = T[par], E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((e) => rotAxis(e, ax, deg * Math.PI / 180)), L = [E[0][0], E[1][0], E[2][0], E[0][1], E[1][1], E[2][1], E[0][2], E[1][2], E[2][2]]; const R = mul3(P.R, L), q = V.add(V.sub(p, app(L, p)), d); T[id] = { R, t: V.add(app(P.R, q), P.t) }; };
  T.trunk = { R: R0, t: o }; const w = (f, p) => Math.sin(t * f + p), kick = Math.max(0, Math.sin(t * 1.3)) ** 3;
  part("head", "trunk", [0, 1, 0], 2.5 * w(0.7, 0)); for (const [s, g, p] of [["R", -1, 0], ["L", 1, 2]]) { part("arm" + s, "trunk", [0, 1, 0], g * (2.5 * w(1.1, p) - 2)); part("fore" + s, "arm" + s, [0, 0, 1], 5 * w(1.7, p + 1)); part("thigh" + s, "trunk", [0, 0, 1], s === "L" ? 5 * kick : 1.5 * w(0.9, 1)); part("shank" + s, "thigh" + s, [0, 0, 1], s === "L" ? 9 * kick : 2 * w(0.9, 2)); }
  return { dq: dualQuats(T, H.bones), S, body, D, br: 0.5 + 0.5 * Math.sin(t * 5.2) };
}
function common(P, B, U) {
  const lk = B.look;
  P.set({ uDQ: B.dq, uS: B.S, uVP: U.vp, uMir: B.mir, uOff: B.off, uSleeve: lk.sleeve, uLeg: lk.leg, uSock: lk.sock, uHairy: 1, uHB: B.D.H.rest.head?.o || [0, 0, 0], uEye: B.D.H.eye, uAmp: B.body.pose.amp || 0, uBare: lk.bare || 0, uInf: B.D.H.static ? [1, B.br, ...B.D.H.chest.slice(0, 2)] : [0, 0, 0, 0] });
}
export function drawBodyDepth(B, U) {
  const { gl } = getGL(), P = program("body-depth", VS, FS_DEPTH).use();
  common(P, B, U); gl.bindVertexArray(B.D.m.vao); gl.drawElements(gl.TRIANGLES, B.D.m.count, B.D.m.itype, 0);
}
export function drawBodyGL(B, U) {
  const { gl } = getGL(), P = program("body", VS, FS).use(), lk = B.look;
  common(P, B, U);
  const sp = new Float32Array(12), sc = new Float32Array(12);
  (B.spots || []).slice(0, 3).forEach((s, i) => { sp.set([...s.p, s.r], i * 4); sc.set([...s.c, s.a], i * 4); });
  P.set({ uView: U.view, uKey: U.key, uKeyC: U.keyC, uSky: U.sky, uGnd: U.gnd, uRim: U.rim, uRimDir: U.rimDir, uSkin: lin(lk.skin), uShirt: lin(lk.shirt), uShirt2: lin(lk.shirt2), uPants: lin(lk.pants), uShoe: lin(lk.shoe), uHair: lin(lk.hair),
    uAge: lk.age || 0, uBeard: lk.beard || 0, uVest: lk.vest || 0, uSeed: lk.seed || 0, uSpot: sp, uSpotC: sc, uShadow: U.shadowUnit, uLightM: U.lightM, uShadowOn: 1 });
  gl.bindVertexArray(B.D.m.vao); gl.drawElements(gl.TRIANGLES, B.D.m.count, B.D.m.itype, 0);
}
