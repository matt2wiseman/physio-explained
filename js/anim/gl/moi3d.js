/**
 * gl/moi3d.js — draws one mechanism-of-injury frame: people, props, floor and room, lit and shadowed.
 * Input is the `scene3d` record returned by moi.js; the camera is the stage's 2-D camera (cm → stage px).
 */
import { getGL, program, mesh, V, orthoMatrix, lightMatrix, shadowPass, bindShadow, beginFrame, NOISE, TONEMAP, SHADOW, lin } from "./core.js";
import { getBody, prepareBody, drawBodyGL, drawBodyDepth, LOOKS, shapeFor } from "./body.js";
import { viewBasis } from "../rig.js";

/* --------------------------------------------------------------- primitives */
let PR = null;
function prims() {
  if (PR) return PR;
  const build = (fn, nu, nv) => {
    const p = [], n = [], u = [], ix = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [a, b] = fn(i / nu, j / nv); p.push(...a); n.push(...b); u.push(i / nu, j / nv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; ix.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
    return mk(p, n, ix);
  };
  const mk = (p, n, ix) => mesh([{ loc: 0, size: 3, data: new Float32Array(p) }, { loc: 1, size: 3, data: new Float32Array(n) }], new Uint16Array(ix));
  const T = Math.PI * 2;
  const sph = build((u, v) => { const a = u * T, b = v * Math.PI, q = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; return [q, q]; }, 48, 32);
  const cyl = (() => { // y from −1 to 1, capped
    const p = [], n = [], ix = [], N = 40;
    for (let i = 0; i <= N; i++) { const a = (i / N) * T, c = Math.cos(a), s = Math.sin(a); p.push(c, -1, s, c, 1, s); n.push(c, 0, s, c, 0, s); if (i < N) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    for (const y of [-1, 1]) { const b = p.length / 3; p.push(0, y, 0); n.push(0, y, 0); for (let i = 0; i <= N; i++) { const a = (i / N) * T; p.push(Math.cos(a), y, Math.sin(a)); n.push(0, y, 0); if (i < N) ix.push(b, b + 1 + i, b + 2 + i); } }
    return mk(p, n, ix);
  })();
  const box = (() => { // slightly bevelled
    const p = [], n = [], ix = [], b = 0.94;
    const face = (a, u, v) => { const k = p.length / 3; for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(...[0, 1, 2].map((i) => a[i] + b * (s * u[i] + t * v[i]))); const m = [0, 1, 2].map((i) => a[i] * 1 + 0.12 * (s * u[i] + t * v[i])); const l = Math.hypot(...m); n.push(...m.map((x) => x / l)); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); return k; };
    const A = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let i = 0; i < 3; i++) for (const s of [1, -1]) face(A[i].map((x) => x * s), A[(i + 1) % 3], A[(i + 2) % 3]);
    // bevel strips
    for (let i = 0; i < 3; i++) for (const s of [1, -1]) for (const t of [1, -1]) { const a = A[i].map((x) => x * s), c = A[(i + 1) % 3].map((x) => x * t), w = A[(i + 2) % 3], k = p.length / 3, nn = V.norm(V.add(a, c)); for (const [q, r] of [[0, -1], [0, 1], [1, 1], [1, -1]]) { const e = q ? V.add(V.mul(a, b), c) : V.add(a, V.mul(c, b)); p.push(...V.add(e, V.mul(w, r * b))); n.push(...nn); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }
    return mk(p, n, ix);
  })();
  const torus = build((u, v) => { const a = u * T, b = v * T, r = 0.055; const c = [Math.cos(a), 0, Math.sin(a)], q = [Math.cos(b) * c[0], Math.sin(b), Math.cos(b) * c[2]]; return [[c[0] + r * q[0], r * q[1], c[2] + r * q[2]], q]; }, 64, 12);
  return (PR = { sph, cyl, box, torus });
}
const PVS = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat3 uB; uniform vec3 uO; uniform mat4 uVP; out vec3 vW; out vec3 vN; out vec3 vL; out vec3 vS;
void main(){ vL=aP; vW=uB*aP+uO; vec3 s=vec3(length(uB[0]),length(uB[1]),length(uB[2])); vS=s; vN=normalize(uB[0]/s.x*aN.x/s.x+uB[1]/s.y*aN.y/s.y+uB[2]/s.z*aN.z/s.z); gl_Position=uVP*vec4(vW,1.); }`;
const PFS = `in vec3 vW; in vec3 vN; in vec3 vL; in vec3 vS; out vec4 o; uniform vec3 uC; uniform vec3 uC2; uniform float uRough; uniform float uMetal; uniform int uTex; uniform float uA;
uniform vec3 uView,uKey,uKeyC,uSky,uGnd,uRim,uRimDir;
${NOISE}${TONEMAP}${SHADOW}
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
void main(){ vec3 n=normalize(vN),v=uView; if(dot(n,v)<0.) n=-n; vec3 c=uC; float r=uRough; vec3 d=normalize(vL);
 if(uTex==1){ vec3 q=vL*vS; float g=fbm(vec3(q.x*.06,q.y*.9,q.z*.9)); float ln=sin((g*9.+q.z*.3)*6.); c*=.72+.34*g+.06*ln; }
 else if(uTex==2){ float a=abs(d.x),b=abs(d.y); float s=min(min(a,b),abs(length(vec2(d.x*1.0-sign(d.x)*1.28,d.z*.0+d.y))-.86)); float l=smoothstep(.028,.012,s); n=bump(n,vW,vnoise(vL*70.),.05*vS.x*.1); c*=.86+.2*vnoise(vL*7.); c=mix(c,vec3(.012),l); }
 else if(uTex==3){ // soccer: 12 dark patches at icosahedron vertices
  float g=1.618034; vec3 e=abs(d); float m=0.; vec3 k1=normalize(vec3(0,1,g)),k2=normalize(vec3(1,g,0)),k3=normalize(vec3(g,0,1)); m=max(dot(e,k1),max(dot(e,k2),dot(e,k3))); c=mix(uC,uC2,smoothstep(.925,.932,m)); float seam=smoothstep(.012,.0,abs(m-.93)); c*=1.-.3*seam; }
 else if(uTex==4){ vec3 e=abs(d); float mx=max(e.x,max(e.y,e.z)); vec2 q=e.x==mx?d.yz/d.x:(e.y==mx?d.zx/d.y:d.xy/d.z); float st=smoothstep(.03,.0,abs(fract((q.x+1.)*1.5)-.5)-.47); c=mix(uC,uC2,step(.5,fract((q.x+1.)*.75))); c*=1.-.5*smoothstep(.46,.5,abs(fract((q.x+1.)*1.5)-.5)); }
 else if(uTex==5){ c*=.8+.3*fbm(vL*vS*.5); float weave=sin(vL.x*vS.x*9.)*sin(vL.z*vS.z*9.); n=bump(n,vW,weave,.02); }
 else if(uTex==6){ float s=smoothstep(.05,.03,abs(d.y))*step(.5,fract(atan(d.z,d.x)*14.)); c=mix(c,vec3(.75),s*.8); }
 else if(uTex==9){ vec2 q=vL.xz; float g=min(abs(fract(q.x*8.)-.5),abs(fract(q.y*8.)-.5)); if(g>.06||length(q)>.98) discard; }
 float sh=shadowAt(vW,n); float nl=max(dot(n,uKey),0.),nv=max(dot(n,v),1e-3); vec3 h=normalize(uKey+v); float fr=pow(1.-max(dot(h,v),0.),5.);
 vec3 amb=mix(uGnd,uSky,n.y*.5+.5)*mix(.5,1.,smoothstep(0.,22.,vW.y)); vec3 F0=mix(vec3(.04),c,uMetal);
 vec3 col=c*(1.-uMetal*.85)*(nl*sh*uKeyC+amb)+uKeyC*nl*sh*ggx(max(dot(n,h),0.),r*r)*(F0+(1.-F0)*fr)*.25/max(nv,.25)+F0*amb*(1.-r)*1.6;
 col+=uRim*pow(1.-nv,3.)*max(dot(n,uRimDir)*.6+.4,0.)*.5; o=vec4(toSRGB(col)*uA,uA); }`;

/* ------------------------------------------------------------- environment */
const EVS = `layout(location=0) in vec2 aP; out vec2 vP; void main(){ vP=aP; gl_Position=vec4(aP,.9999,1.); }`;
const EFS = `in vec2 vP; out vec4 o; uniform vec4 uScr; uniform vec3 uRight,uUp,uTo,uAxis,uBack; uniform float uDist; uniform int uEnv; uniform vec3 uKey,uKeyC,uSky; uniform float uCx; uniform float uGlow;
${NOISE}${TONEMAP}${SHADOW}
float grid(float x,float w,float p){ float f=abs(fract(x/p+.5)-.5)*p; float a=fwidth(x)*1.; return 1.-smoothstep(w,w+a+.15,f); }
vec3 planks(vec2 q,float w,float len,vec3 a,vec3 b){ float r=floor(q.y/w); float off=h11(r)*len; float k=floor((q.x+off)/len); float id=h31(vec3(r,k,3.)); float g=fbm(vec3(q.x*.03+id*40.,q.y*.35,id*9.)); vec3 c=mix(a,b,id*.55+g*.55); float py=fwidth(q.y),px=fwidth(q.x); float l=1.-clamp(.35/max(py,.35),0.,1.)*(1.-smoothstep(0.,max(py,.35),(0.5-abs(fract(q.y/w)-.5))*w)); l*=1.-clamp(.35/max(px,.35),0.,1.)*(1.-smoothstep(0.,max(px,.35),(.5-abs(fract((q.x+off)/len)-.5))*len)); return c*mix(.55,1.,l); }
void main(){
 vec2 s=vec2(vP.x*uScr.x+uScr.z,vP.y*uScr.y+uScr.w); vec3 ro=uRight*s.x+uUp*s.y+uTo*900., rd=-uTo;
 float tf=rd.y<-1e-4? -ro.y/rd.y : 1e9; float dw=dot(ro,uBack)-uDist; float tw=dw/max(-dot(rd,uBack),1e-4); tw=-dw/dot(rd,uBack);
 bool wall=tw<tf; vec3 p=ro+rd*min(tf,tw); vec2 q=vec2(dot(p,uAxis),-dot(p,uBack)); // x along the action, y toward viewer
 vec3 c; float gloss=0.; float px=max(fwidth(q.x),fwidth(q.y)); float det=smoothstep(1.1,.25,px); float x=q.x-uCx, y=q.y; float far=smoothstep(60.,-uDist,y);
 if(!wall){
  if(uEnv==1){ float n=fbm(vec3(q*.05,1.)),b=mix(.5,vnoise(vec3(q.x*.9,q.y*1.3,2.)),det); c=mix(vec3(.022,.060,.014),vec3(.060,.130,.030),n*.7+b*.45); c*=.88+.2*step(.5,fract(q.x/190.)); float ln=smoothstep(5.,4.4,abs(y+62.+.6*b)); c=mix(c,vec3(.50),ln*(.55+.45*b)); }
  else if(uEnv==2){ c=planks(q,7.,130.,vec3(.21,.115,.050),vec3(.31,.185,.085)); gloss=.5; float ln=smoothstep(2.6,2.3,abs(y+48.)); c=mix(c,vec3(.72),ln); float key=smoothstep(.0,.4,-(y+48.)); c=mix(c,vec3(.030,.090,.13)*(.8+.3*fbm(vec3(q*.05,1.))),key*.8); }
  else if(uEnv==3){ float g=mix(.5,vnoise(vec3(q*1.2,1.)),det); c=vec3(.30,.062,.032)*(.6+.75*g); float ln=0.; for(int i=0;i<4;i++) ln=max(ln,smoothstep(2.4,2.,abs(y-52.+float(i)*61.))); c=mix(c,vec3(.62),ln*.85); }
  else if(uEnv==4){ float g=mix(.5,vnoise(vec3(q*.8,1.)),det); c=vec3(.028,.030,.034)*(.7+.6*g); float fl=step(.86,h31(vec3(floor(q*.45),4.)))*det; c=mix(c,vec3(.10,.17,.20),fl*.5); c*=mix(.55,1.,(1.-max(grid(q.x+50.,.25,100.),grid(q.y+50.,.25,100.)))); gloss=.12; }
  else if(uEnv==5){ float g=mix(.5,vnoise(vec3(q*.9,1.)),det); c=vec3(.062,.064,.068)*(.5+1.*g); float ln=smoothstep(5.5,5.,abs(y+74.))*step(.42,fract(q.x/230.)); c=mix(c,vec3(.55)*(.7+.4*g),ln*.8); c*=.86+.2*fbm(vec3(q*.02,3.)); }
  else if(uEnv==6||uEnv==12){ c=planks(q,13.,170.,vec3(.17,.093,.045),vec3(.30,.18,.095)); gloss=.28; if(uEnv==6){ float rug=smoothstep(150.,148.,abs(x))*smoothstep(-86.,-84.,y); } else c=planks(q,6.,150.,vec3(.24,.165,.10),vec3(.32,.23,.145)); }
  else if(uEnv==7){ float g=mix(.5,vnoise(vec3(q*.8,1.)),det); vec2 k=floor(q/50.); c=vec3(.060,.072,.086)*(.6+.7*g)*(.9+.2*h31(vec3(k,1.))); }
  else if(uEnv==8){ float g=fbm(vec3(q*.05,1.)); c=vec3(.62,.70,.80)*(.55+.5*g); }
  else if(uEnv==9||uEnv==10){ float g=mix(.5,vnoise(vec3(q*.7,1.)),det); c=vec3(.13,.135,.14)*(.7+.5*g); c*=mix(.6,1.,1.-max(grid(q.x,.3,60.),grid(q.y,.3,60.))); gloss=.2; }
  else { float g=fbm(vec3(q*.06,1.)); c=vec3(.050,.058,.066)*(.85+.3*g); gloss=.18; }
  float sh=shadowAt(p,vec3(0,1,0)); float pool=exp(-(x*x)/(2.*230.*230.)-(y*y)/(2.*190.*190.)); vec3 L=uKeyC*max(uKey.y,0.)*mix(.30,1.,pool);
  c=c*(L*mix(.10,1.,sh)+uSky*.9*mix(.4,1.,pool)); c+=gloss*vec3(.20,.24,.28)*far*pool*.12; c*=mix(1.,.42,far*.8);
 } else {
  float h=p.y; float x2=q.x; c=vec3(.03,.036,.042);
  if(uEnv==1||uEnv==3){ // floodlit stand, out of focus
   float cr=fold2(vec3(x2*.035,h*.05,1.)); vec2 cq=vec2(x2,h)/9.; vec2 ck=floor(cq); vec3 cid=vec3(ck,2.); float cd=length(fract(cq)-.5-.35*(vec2(h31(cid),h31(cid+3.))-.5)); float who=h31(cid+7.); c=mix(vec3(.008,.013,.019),vec3(.030,.040,.054),cr); c+=mix(vec3(.05,.06,.08),vec3(.10,.07,.05),who)*smoothstep(.62,.0,cd)*.28*step(.25,who); float bd=smoothstep(42.,38.,h); c=mix(c,vec3(.022,.060,.085)*(.6+.7*fbm(vec3(x2*.02,1.,1.))),bd); 
   for(int i=0;i<4;i++){ vec2 lp=vec2(-420.+float(i)*280.+uCx*.7,232.); float d=length(vec2(x2,h)-lp); c+=vec3(.75,.85,1.)*(.50*exp(-d*d/420.)+.055*exp(-d/70.)); } }
  else if(uEnv==2){ c=mix(vec3(.040,.034,.030),vec3(.016,.022,.030),smoothstep(0.,190.,h)); c*=.8+.4*vnoise(vec3(x2*.03,h*.02,2.)); for(int i=0;i<5;i++){ vec2 lp=vec2(-520.+float(i)*260.+uCx*.7,240.); float d=length((vec2(x2,h)-lp)*vec2(.5,1.)); c+=vec3(1.,.92,.8)*.40*exp(-d*d/300.); } }
  else if(uEnv==8){ c=mix(vec3(.42,.52,.66),vec3(.10,.17,.30),smoothstep(0.,260.,h)); float r=60.+70.*fbm(vec3(x2*.008,1.,1.)); c=mix(c,vec3(.30,.38,.50),smoothstep(6.,-6.,h-r)); float tr=30.+22.*vnoise(vec3(x2*.09,1.,3.)); c=mix(c,vec3(.03,.06,.06),smoothstep(7.,-7.,h-tr)); c*=.55; }
  else if(uEnv==5){ c=mix(vec3(.090,.075,.070),vec3(.018,.028,.046),smoothstep(0.,250.,h)); float b=60.+110.*h31(vec3(floor(x2/90.),2.,2.)); float m=smoothstep(8.,-8.,h-b); c=mix(c,vec3(.016,.019,.024),m); vec2 k=vec2(x2/22.,h/24.); float w=step(.72,h31(vec3(floor(k),5.)))*smoothstep(.45,.15,length(fract(k)-.5)); c+=vec3(.55,.38,.16)*w*m*.35; }
  else { // interiors
   vec3 wc=uEnv==6?vec3(.150,.138,.122):uEnv==7?vec3(.120,.130,.140):uEnv==4?vec3(.070,.075,.082):uEnv==12?vec3(.150,.140,.150):vec3(.060,.070,.080); c=wc*(.92+.12*fbm(vec3(x2*.01,h*.01,1.))); float wash=exp(-pow((x2-uCx+80.)/260.,2.)-pow((h-150.)/170.,2.)); c*=mix(.32,1.,wash);
   if(uEnv==6||uEnv==7||uEnv==12){ float sk=smoothstep(11.,10.,h); c=mix(c,vec3(.24)*mix(.4,1.,wash),sk); c*=1.-.35*smoothstep(14.,9.,h)*(1.-sk); }
   if(uEnv==6||uEnv==7){ vec2 wq=vec2(x2-uCx-190.,h-165.); float wn=smoothstep(64.,60.,abs(wq.x))*smoothstep(62.,58.,abs(wq.y)); vec3 day=mix(vec3(.20,.27,.34),vec3(.34,.42,.50),smoothstep(-60.,60.,wq.y)); day*=1.-.6*max(smoothstep(3.,2.,abs(wq.x)),smoothstep(3.,2.,abs(wq.y))); c=mix(c,day*.75,wn); }
   if(uEnv==4){ float mir=smoothstep(40.,44.,h)*smoothstep(225.,221.,h); c=mix(c,c*.7+vec3(.018,.026,.032)*(1.+.8*fbm(vec3(x2*.02+h*.012,h*.01,1.))),mir); c*=1.-.6*smoothstep(2.,1.,abs(fract(x2/160.)-.5)*160.)*mir; } }
  c*=uGlow;
 }
 float vg=1.-.42*dot(vP*vec2(.72,.62),vP*vec2(.72,.62)); o=vec4(toSRGB(c*vg)+(h31(vec3(gl_FragCoord.xy,1.))-.5)/255.,1.); }`;
const ENV = { plain: 0, pitch: 1, court: 2, track: 3, gym: 4, road: 5, home: 6, office: 7, snow: 8, stairs: 9, car: 10, "climbing-wall": 4, "dance-studio": 12, pool: 9 };

/* ------------------------------------------------------------------- props */
const M = {
  wood: { c: "#a5784a", rough: .5, tex: 1 }, woodDark: { c: "#5d3f28", rough: .5, tex: 1 }, metal: { c: "#b9c0c6", rough: .32, metal: 1 }, iron: { c: "#24272b", rough: .55, metal: .4 }, rubber: { c: "#1b1d20", rough: .8 },
  grip: { c: "#15171a", rough: .85 }, fabric: { c: "#39434d", rough: .9, tex: 5 }, pad: { c: "#1d2329", rough: .6 }, white: { c: "#e6e6e2", rough: .5 }, plastic: { c: "#2b3036", rough: .45 }, concrete: { c: "#8b8a86", rough: .95, tex: 5 }, band: { c: "#d0402c", rough: .55 }, ice: { c: "#9fc6d8", rough: .06 }, screen: { c: "#0d1a22", rough: .15 }, red: { c: "#a3301f", rough: .5 }
};
/** Build primitive draw list (world cm) for one placed prop. W(x, yUp, depth) maps the flat view plane to the world. */
function propPrims(pl, C) {
  const out = [], { W, RT, UP, TO } = C;   // RT/UP/TO: world unit vectors of the flat view plane
  const comb = (a, b, c) => V.add(V.add(V.mul(RT, a), V.mul(UP, b)), V.mul(TO, c));
  const box = (o, X, Y, Z, m) => out.push({ k: "box", o, b: [X, Y, Z], m });
  const cyl = (a, b, r, m, r2) => { const d = V.sub(b, a), l = V.len(d) || 1, y = V.mul(d, 1 / l); const x = V.norm(V.cross(Math.abs(y[1]) > .9 ? [1, 0, 0] : [0, 1, 0], y)), z = V.cross(x, y); out.push({ k: "cyl", o: V.mul(V.add(a, b), .5), b: [V.mul(x, r), V.mul(y, l / 2), V.mul(z, r2 ?? r)], m }); };
  const sph = (o, r, m, b) => out.push({ k: "sph", o, b: b || [V.mul(RT, r), V.mul(UP, r), V.mul(TO, r)], m });
  const y = -pl.y, m = pl.facing || 1, H = C.hand(pl.side || "R");
  const ang = (pl.ang || 0) + (pl.free ? (pl.spin || 0) * 220 : 0), ca = Math.cos(ang / 57.3), sa = Math.sin(ang / 57.3);
  const rx = comb(ca, -sa, 0), ry = V.norm(comb(sa * .94, ca * .94, .34)), rz = V.cross(rx, ry);
  const at = (d) => W(pl.x, y, d);
  const ballDepth = pl.free ? C.dBall : pl.attach || pl.type !== "ball-soccer" ? C.depthOf(pl.attach || "handR") : C.depthOf("footR");
  const ball = (r, mat, s = 1) => sph(at(ballDepth), r, mat, [V.mul(rx, r * s), V.mul(ry, r), V.mul(rz, r)]);
  switch (pl.type) {
    case "ball-soccer": ball(11, { c: "#ececE8", c2: "#17191b", rough: .4, tex: 3 }); break;
    case "ball-basketball": ball(12, { c: "#b4501d", rough: .7, tex: 2 }); break;
    case "ball-volleyball": ball(10.5, { c: "#e9e4d2", c2: "#2c5d8f", rough: .5, tex: 4 }); break;
    case "ball-rugby": ball(9.3, { c: "#e8e6df", rough: .5, tex: 6 }, 1.52); break;
    case "ball-cricket": ball(3.6, { c: "#8e1f1a", rough: .3, tex: 6 }); break;
    case "ball-tennis": ball(3.4, { c: "#c6d834", rough: .9 }); break;
    case "racquet": { const d = H.tool, o = H.p; cyl(V.add(o, V.mul(d, -5)), V.add(o, V.mul(d, 16)), 1.6, M.grip); const c = V.add(o, V.mul(d, 46)), w = H.side; cyl(V.add(o, V.mul(d, 16)), V.add(V.add(c, V.mul(d, -14)), V.mul(w, 6)), .8, M.red); cyl(V.add(o, V.mul(d, 16)), V.add(V.add(c, V.mul(d, -14)), V.mul(w, -6)), .8, M.red);
      const nn = V.cross(d, w); out.push({ k: "torus", o: c, b: [V.mul(d, 17), V.mul(nn, 17), V.mul(w, 13)], m: M.red }); out.push({ k: "cyl", o: c, b: [V.mul(d, 17), V.mul(nn, .06), V.mul(w, 13)], m: { c: "#e8e8e0", rough: .6, tex: 9 } }); break; }
    case "cricket-bat": { const d = H.tool, o = H.p, w = H.side, nn = V.cross(d, w); cyl(V.add(o, V.mul(d, -8)), V.add(o, V.mul(d, 24)), 1.7, M.grip); box(V.add(o, V.mul(d, 54)), V.mul(d, 29), V.mul(nn, 2.1), V.mul(w, 5.4), { c: "#d8b98a", rough: .5, tex: 1 }); break; }
    case "golf-club": { const d = H.tool, o = H.p, w = H.side; cyl(V.add(o, V.mul(d, -4)), V.add(o, V.mul(d, 22)), 1.25, M.grip); cyl(V.add(o, V.mul(d, 22)), V.add(o, V.mul(d, 101)), .55, M.metal); const e = V.add(o, V.mul(d, 102)); box(V.add(e, V.mul(w, 3.5)), V.mul(d, 2.6), V.mul(V.cross(d, w), 1.3), V.mul(w, 5), M.metal); break; }
    case "hammer": { const d = H.tool, o = H.p, w = H.side; cyl(V.add(o, V.mul(d, -6)), V.add(o, V.mul(d, 25)), 1.4, M.wood); const e = V.add(o, V.mul(d, 26)); cyl(V.add(e, V.mul(w, -6)), V.add(e, V.mul(w, 6)), 1.9, M.metal); break; }
    case "dumbbell": { const o = H.p, w = H.axis; cyl(V.add(o, V.mul(w, -9)), V.add(o, V.mul(w, 9)), 1.3, M.metal); for (const s of [-1, 1]) cyl(V.add(o, V.mul(w, s * 7.5)), V.add(o, V.mul(w, s * 13)), 6.6, M.iron); break; }
    case "kettlebell": { const o = H.p, w = H.axis, dn = [0, -1, 0]; cyl(V.add(o, V.mul(w, -5)), V.add(o, V.mul(w, 5)), 1.5, M.iron); for (const s of [-1, 1]) cyl(V.add(o, V.mul(w, s * 5)), V.add(V.add(o, V.mul(w, s * 6.5)), V.mul(dn, 10)), 1.5, M.iron); sph(V.add(o, V.mul(dn, 16)), 10, M.iron); break; }
    case "barbell": { const a = C.hand("R").p, b = C.hand("L").p, c = V.mul(V.add(a, b), .5), w = V.norm(V.len(V.sub(b, a)) > 8 ? V.sub(b, a) : TO); cyl(V.add(c, V.mul(w, -105)), V.add(c, V.mul(w, 105)), 1.4, M.metal); for (const s of [-1, 1]) for (const [q, r] of [[68, 22.5], [74, 22.5]]) cyl(V.add(c, V.mul(w, s * q)), V.add(c, V.mul(w, s * (q + 5))), r, q === 68 ? M.red : M.iron); break; }
    case "box": { // carried between the hands; rests on the floor in front of the feet when they are empty
      const a = C.hand("R").p, c = C.hand("L").p, hx = (V.dot(a, RT) + V.dot(c, RT)) / 2, hy = (a[1] + c[1]) / 2, held = Math.max(0, Math.min(1, ((hx - C.pelvisX) * m - 16) / 14));
      const bx = held * (hx + m * 4) + (1 - held) * (C.toeX + m * 25), by = Math.max(15, held * (hy - 4) + (1 - held) * 15); box(W(bx, by, C.mid), V.mul(RT, 19), V.mul(UP, 15), V.mul(TO, 21), { c: "#9a7349", rough: .85, tex: 5 });
      box(W(bx, by + 15.1, C.mid), V.mul(RT, 19.1), V.mul(UP, .15), V.mul(TO, 3), { c: "#c9b089", rough: .4 }); break; }
    case "plyo-box": { const h = pl.h / 2; box(W(pl.x, h, C.mid), V.mul(RT, pl.w / 2), V.mul(UP, h), V.mul(TO, 26), M.wood); break; }
    case "step": box(W(pl.x, pl.h / 2, C.mid), V.mul(RT, pl.w / 2), V.mul(UP, pl.h / 2), V.mul(TO, 34), M.woodDark); break;
    case "kerb": if (pl.free) { box(W(pl.x, 1.5, 0), V.mul(RT, 24), V.mul(UP, 1.5), V.mul(TO, 60), M.concrete); break; } box(W(pl.x + m * 40, pl.h / 2, 0), V.mul(RT, C.lat ? 70 : 220), V.mul(UP, pl.h / 2), V.mul(TO, C.lat ? 220 : 40), M.concrete); break;
    case "stairs": for (let i = 0; i < 7; i++) box(W(pl.x + m * i * 28, (i + 1) * 8.5, 0), V.mul(RT, 14), V.mul(UP, (i + 1) * 8.5), V.mul(TO, 60), M.concrete); break;
    case "chair": case "car-seat": { const car = pl.type === "car-seat", h = pl.h, w = 23, mm = car ? M.fabric : M.fabric, cx = pl.x - (C.lat ? m * 46 * (1 - C.seat) : 0), dz = C.lat && !car ? -70 * (1 - C.seat) : 0; const fw = C.lat ? V.mul(RT, m) : V.mul(TO, 1), sd = C.lat ? TO : RT; const o = C.lat ? W(cx, 0, C.mid + dz) : W(cx, 0, C.mid + 6 - 50 * (1 - C.seat));
      const q = (f, u, s) => V.add(V.add(o, V.mul(fw, f)), V.add(V.mul(UP, u), V.mul(sd, s))); box(q(0, h - 4, 0), V.mul(fw, 22), V.mul(UP, 4), V.mul(sd, w), mm);
      const lean = car ? .36 : .16, bk = V.norm(V.add(UP, V.mul(fw, -lean))), bn = V.norm(V.add(fw, V.mul(UP, lean))), bl = car ? 36 : 25; const b0 = q(car ? -14 : -22, h + (car ? 0 : 14), 0); box(V.add(b0, V.mul(bk, bl)), V.mul(bn, car ? 6 : 2.6), V.mul(bk, bl), V.mul(sd, car ? 24 : 20), mm);
      if (car) { box(V.add(b0, V.mul(bk, bl * 2 + 14)), V.mul(bn, 4.5), V.mul(bk, 10), V.mul(sd, 13), mm); box(q(0, (h - 8) / 2, 0), V.mul(fw, 20), V.mul(UP, Math.max(2, (h - 8) / 2)), V.mul(sd, 18), M.plastic);
        // steering wheel and dashboard, fixed to the car
        const wh = q(60, h + 55, 0), wn = V.norm(V.add(V.mul(fw, -.86), V.mul(UP, .5))), wu = V.cross(wn, sd); out.push({ k: "torus", o: wh, b: [V.mul(sd, 18), V.mul(wn, 18), V.mul(wu, 18)], m: M.rubber }); for (const g of [-1, 1]) cyl(wh, V.add(wh, V.mul(sd, 17 * g)), 1.4, M.plastic); cyl(wh, V.add(wh, V.mul(wn, -26)), 2.6, M.plastic);
        box(q(86, h + 26, 0), V.mul(fw, 13), V.mul(UP, 13), V.mul(sd, 58), M.plastic); box(q(97, h + 10, 0), V.mul(fw, 4), V.mul(UP, 12), V.mul(sd, 56), M.pad); }
      else { cyl(V.add(b0, V.mul(UP, -16)), V.add(b0, V.mul(bk, 8)), 1.6, M.plastic); cyl(q(0, 7, 0), q(0, h - 8, 0), 2.4, M.metal); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + .3, e = q(Math.cos(a) * 27, 5, Math.sin(a) * 27); cyl(q(0, 8, 0), e, 1.7, M.plastic); sph(V.add(e, [0, -2.2, 0]), 2.8, M.rubber); } } break; }
    case "bench": if (pl.free && (pl.h || 0) > 47) { // treatment plinth
      const L = 98, H0 = pl.h, q = (a, u, s) => W(pl.x + a, u, C.mid + s); box(q(0, H0 - 4, 0), V.mul(RT, L), V.mul(UP, 4), V.mul(TO, 33), { c: "#2f5a68", rough: .55 }); box(q(0, H0 - 10, 0), V.mul(RT, L - 5), V.mul(UP, 2), V.mul(TO, 29), M.metal);
      for (const s of [-1, 1]) for (const f of [-1, 1]) cyl(q(f * (L - 16), 0, s * 26), q(f * (L - 16), H0 - 11, s * 26), 2.4, M.metal); break; }
      if (pl.free) { pl = { ...pl, w: pl.w || 122, h: pl.h || 44 }; } { const L = pl.w / 2, lx = C.lat ? RT : TO, sd = C.lat ? TO : RT, o = W(pl.x, 0, C.mid); const q = (a, u, s) => V.add(V.add(o, V.mul(lx, a)), V.add(V.mul(UP, u), V.mul(sd, s))); box(q(0, pl.h - 3.5, 0), V.mul(lx, L), V.mul(UP, 3.5), V.mul(sd, 14), M.pad); for (const s of [-1, 1]) { cyl(q(s * (L - 14), 2, 0), q(s * (L - 14), pl.h - 7, 0), 2.6, M.metal); box(q(s * (L - 14), 1.6, 0), V.mul(lx, 3), V.mul(UP, 1.6), V.mul(sd, 24), M.metal); } break; }
    case "mat": box(W((pl.x0 + pl.x1) / 2, .5, C.mid), V.mul(RT, (pl.x1 - pl.x0) / 2), V.mul(UP, .7), V.mul(TO, 34), { c: "#2b6470", rough: .8 }); break;
    case "foam-roller": cyl(W(pl.x, pl.r, C.mid - 28), W(pl.x, pl.r, C.mid + 28), pl.r, { c: "#1f2a33", rough: .8 }); break;
    case "wall": if (!pl.panel) box(W(pl.x + (pl.dirn || -1) * 10, 125, C.mid), V.mul(RT, 10), V.mul(UP, 125), V.mul(TO, 120), { c: "#8d8f8e", rough: .9, tex: 5 }); break;
    case "desk": { const fw = C.lat ? V.mul(RT, m) : TO, sd = C.lat ? TO : RT, o = C.lat ? W(pl.x, 0, C.mid) : W(pl.x, 0, C.depthOf("handR")), t = -pl.y; const q = (f, u, s) => V.add(V.add(o, V.mul(fw, f)), V.add(V.mul(UP, u), V.mul(sd, s))); box(q(26, t - 1.6, 0), V.mul(fw, 42), V.mul(UP, 1.6), V.mul(sd, 72), M.wood);
      for (const s of [-1, 1]) for (const f of [-10, 62]) cyl(q(f, 0, s * 66), q(f, t - 3, s * 66), 2, M.metal); const sc = q(48, t + 26, 0); box(sc, V.mul(fw, 1.2), V.mul(UP, 17), V.mul(sd, 29), M.screen); cyl(q(49, t, 0), q(49, t + 12, 0), 1.6, M.plastic); box(q(48, t + .6, 0), V.mul(fw, 9), V.mul(UP, .6), V.mul(sd, 13), M.plastic); box(q(4, t + .9, 0), V.mul(fw, 7), V.mul(UP, .8), V.mul(sd, 22), M.plastic); break; }
    case "keyboard": { const fw = C.lat ? RT : TO, sd = C.lat ? TO : RT, o = W(pl.x, y - .4, C.lat ? C.mid : C.depthOf("handR")); box(o, V.mul(fw, 7), V.mul(UP, .8), V.mul(sd, 22), M.plastic); break; }
    case "resistance-band": { const a = C.hand(/L$/.test(pl.attach || "R") ? "L" : "R").p, b = W(pl.p2[0], -pl.p2[1], 0); cyl(a, b, .9, M.band); break; }
    case "ice-patch": out.push({ k: "cyl", o: W(pl.x, .1, 0), b: [V.mul(RT, pl.w / 2), V.mul(UP, .12), V.mul(TO, 44)], m: M.ice }); break;
    case "skis": { const f = C.foot(pl.side); box(V.add(V.add(f.p, V.mul(f.u, 12)), V.mul(f.a, -9.2)), V.mul(f.u, 84), V.mul(f.a, .7), V.mul(f.l, 4.4), { c: "#c7472c", rough: .3 }); const tip = V.add(V.add(f.p, V.mul(f.u, 99)), V.mul(f.a, -7)); box(tip, V.mul(V.norm(V.add(f.u, V.mul(f.a, .35))), 6), V.mul(f.a, .6), V.mul(f.l, 4.2), { c: "#c7472c", rough: .3 });
      const h = C.hand(pl.side).p; cyl(h, [h[0] - f.u[0] * 34, 0, h[2] - f.u[2] * 34], .8, M.metal); break; }
    case "bike": { const o = (x, u, d = 0) => W(x, u, C.mid + d), s = m, seat = -pl.seatY, bb0 = [pl.x + s * 12, 28], rw = [pl.x - s * 34, 34], fw = [pl.x + s * 68, 34], hb = [(pl.hands[0][0] + pl.hands[1][0]) / 2, -(pl.hands[0][1] + pl.hands[1][1]) / 2 - 3]; const L2 = (a, b, r, mm) => cyl(o(...a), o(...b), r, mm), fr = { c: "#134e63", rough: .25, metal: .3 }; const st = [pl.x - s * 2, seat - 3]; L2(bb0, st, 1.8, fr); L2(bb0, [hb[0] - s * 3, hb[1] - 14], 2.2, fr); L2(st, [hb[0] - s * 3, hb[1] - 8], 1.8, fr); L2(rw, bb0, 1.1, fr); L2(rw, [st[0], st[1] - 8], 1, fr); L2(fw, [hb[0] - s * 4, hb[1] - 8], 1.6, fr); L2([hb[0] - s * 4, hb[1] - 8], hb, 1.6, M.metal); cyl(o(hb[0], hb[1], -20), o(hb[0], hb[1], 20), 1.4, M.grip); sph(o(st[0], st[1] + 3), 8, M.rubber, [V.mul(RT, 13), V.mul(UP, 3), V.mul(TO, 6)]);
      for (const w of [rw, fw]) { out.push({ k: "torus", o: o(...w), b: [V.mul(RT, 32), V.mul(TO, 32), V.mul(UP, 32)], m: M.rubber }); for (let i = 0; i < 7; i++) { const a = i * .449; cyl(o(w[0] - 31 * Math.cos(a), w[1] - 31 * Math.sin(a)), o(w[0] + 31 * Math.cos(a), w[1] + 31 * Math.sin(a)), .13, M.metal); } } break; }
    case "hurdle": { const o = pl.x; for (const d of [-45, 45]) cyl(W(o, 0, d), W(o, 76, d), 1.4, M.metal); box(W(o, 76, 0), V.mul(RT, 1.3), V.mul(UP, 3.6), V.mul(TO, 52), M.white); break; }
  }
  return out;
}

/* ------------------------------------------------------------------- frame */
export function moiBodies(kits, sex) { return kits.map((k) => shapeFor(k, sex)); }

/**
 * Draw scene3d into the shared GL canvas. cam: stage camera { s, cx, cy, ox, oy } (cm, y down → 800 × 450 px).
 * @returns false when an asset is still loading.
 */
export function drawMoi(sc, cam, w, h, { sex = "m" } = {}) {
  const Ds = sc.kits.map((k) => getBody(shapeFor(k, sex)));
  if (Ds.some((d) => !d)) return false;
  const B = viewBasis(sc.view), F0 = viewBasis(sc.view, true), ax = B.axis;
  const RT = F0.right, UP = F0.up, TO = F0.toward, lat = sc.view !== "anterior";
  const sx = cam.s / 400, sy = cam.s / 225;
  const vp = orthoMatrix(B, sx, sy, (cam.ox - cam.s * cam.cx) / 400 - 1, 1 - (cam.oy - cam.s * cam.cy) / 225, -1400, 1400);
  const key = V.norm(V.add(V.add(V.mul(B.toward, .62), V.mul(B.right, -.55)), V.mul([0, 1, 0], .82))), rimDir = V.norm(V.add(V.add(V.mul(B.toward, -.75), V.mul(B.right, .6)), [0, .45, 0]));
  const b0 = sc.bodies[0], ctr = b0.place(b0.pts.pelvis);
  const U = { vp, view: B.toward, key, keyC: [2.62, 2.50, 2.36], sky: [.34, .39, .45], gnd: [.15, .14, .13], rim: [.80, 1.0, 1.2], rimDir, lightM: lightMatrix(key, [ctr[0], 70, ctr[2]], 210), shadowUnit: 0 };
  const figs = sc.bodies.map((b, i) => {
    const P = prepareBody(b, Ds[i]), mir = [1, 1, 1], off = [0, 0, 0]; mir[ax] = b.facing; off[ax] = b.rootX;
    const kit = sc.kits[i] === "athlete" && sex === "f" ? "athlete-f" : sc.kits[i];
    const spots = (sc.heat || []).filter((q) => q.actor === i).map((q) => ({ p: b.place(b.world[q.at]), r: 9.5 * b.scale, c: q.hot ? [1, .30, .12] : [.95, .10, .06], a: q.a }));
    return { ...P, mir, off, look: LOOKS[kit] || LOOKS.athlete, spots };
  });
  // prop placement helpers per actor
  const ctxs = sc.bodies.map((b) => {
    const place = (v) => b.place(v), dir = (v) => { const q = [...v]; q[ax] *= b.facing; return q; }, dep = (v) => V.dot(place(v), TO);
    const hand = (s) => { const f = b.frames["hand" + s], pd = V.mul(f.l, s === "R" ? 1 : -1), g = V.add(V.add(b.pts["wrist" + s], V.mul(f.u, 7.6 * b.scale)), V.mul(pd, 2.6 * b.scale)); const u = dir(f.u), a = dir(f.a); return { p: place(g), u, axis: a, tool: V.norm(V.add(V.mul(u, .8), V.mul(a, .6))), side: V.norm(V.cross(V.norm(V.add(V.mul(u, .8), V.mul(a, .6))), dir(pd))) }; };
    return { lat, RT, UP, TO, pelvisX: V.dot(place(b.pts.pelvis), RT), toeX: Math.max(V.dot(place(b.pts.toeR), RT) * b.facing, V.dot(place(b.pts.toeL), RT) * b.facing) * b.facing, seat: b.pose.seat ?? 1, W: (x, y, d) => V.add(V.add(V.mul(RT, x), V.mul(UP, y)), V.mul(TO, d || 0)), hand, foot: (s) => { const f = b.frames["foot" + s]; return { p: place(f.o), u: dir(f.u), a: dir(f.a), l: dir(f.l) }; }, depthOf: (id) => dep(b.world[id] || b.world.handR), mid: dep(b.pts.pelvis), dBall: dep(b.world.footR) * .5 };
  });
  const plist = (sc.props || []).flatMap((pl) => { try { return propPrims(pl, ctxs[pl.actor || 0]); } catch { return []; } });
  const G = prims(), { gl } = getGL();
  const drawP = (depth, vpM) => {
    const P = program(depth ? "prim-d" : "prim", PVS, depth ? "out vec4 o; void main(){o=vec4(1);}" : PFS).use();
    if (!depth) P.set({ uView: U.view, uKey: key, uKeyC: U.keyC, uSky: U.sky, uGnd: U.gnd, uRim: U.rim, uRimDir: rimDir, uShadow: 0, uLightM: U.lightM, uShadowOn: 1, uA: 1 });
    P.set({ uVP: vpM });
    for (const q of plist) {
      const [X, Y, Z] = q.b, g = G[q.k];
      P.set({ uB: new Float32Array([...X, ...Y, ...Z]), uO: q.o });
      if (!depth) P.set({ uC: lin(q.m.c), uC2: lin(q.m.c2 || "#000000"), uRough: q.m.rough ?? .5, uMetal: q.m.metal || 0, uTex: q.m.tex || 0 });
      gl.bindVertexArray(g.vao); gl.drawElements(gl.TRIANGLES, g.count, g.itype, 0);
    }
  };
  shadowPass(() => { figs.forEach((f) => drawBodyDepth(f, { ...U, vp: U.lightM })); drawP(true, U.lightM); });
  beginFrame(w, h); bindShadow(0);
  figs.forEach((f) => drawBodyGL(f, U));
  drawP(false, vp);
  // floor and backdrop fill whatever is left
  if (!G.quad) G.quad = mesh([{ loc: 0, size: 2, data: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]) }]);
  const E = program("env", EVS, EFS).use(), back = V.mul(TO, -1);
  E.set({ uScr: [1 / sx, 1 / sy, cam.cx + (400 - cam.ox) / cam.s, -(cam.cy + (225 - cam.oy) / cam.s)], uRight: B.right, uUp: B.up, uTo: B.toward, uAxis: RT, uBack: back, uDist: ({ 1: 420, 3: 460, 2: 420, 5: 420, 8: 700 })[ENV[sc.env] ?? 0] || 235, uEnv: ENV[sc.env] ?? 0, uKey: key, uKeyC: U.keyC, uSky: U.sky, uCx: V.dot(ctr, RT) * 0 + (sc.cx0 || 0), uGlow: 1, uShadow: 0, uLightM: U.lightM, uShadowOn: 1 });
  gl.bindVertexArray(G.quad.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
  return true;
}
