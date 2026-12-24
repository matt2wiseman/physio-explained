/**
 * gl/cells3d.js — renderer for the microscopic views: lit, shadowed 3-D tissue built from three primitives.
 *   tube   collagen, muscle fibre, vessel, axon, myelin, fibrin   (instanced sweeps along a crimped, bent centre line)
 *   cell   every cell type, platelets, clot, fluid                (instanced spheres shaped per kind, nucleus seen through the cytoplasm)
 *   block  bone, cartilage, growth plate                          (ray-marched solids, so canals, cracks and cavities have real depth)
 * World space: the frame is 16 × 9 units at z = 0, +z toward the viewer. Everything is rebuilt per frame from plain numbers,
 * so a frame is a pure function of (stage, progress).
 */
import { getGL, program, mesh, V, lightMatrix, shadowPass, bindShadow, beginFrame, NOISE as NF, TONEMAP, SHADOW as SM } from "./core.js";
const NOISE = NF.replace(/vec3 bump\([\s\S]*?\n[^\n]*\n/, ""), SHADOW = SM.replace("n*.7", "n*.09");
export const T = { collagen: 0, vessel: 1, axon: 2, muscle: 3, fibrin: 4, membrane: 5, myelin: 6, filament: 7 };
export const C = { round: 0, macrophage: 1, spindle: 2, rbc: 3, platelet: 4, star: 5, chondrocyte: 6, osteoclast: 7, cuboid: 8, fat: 9, crystal: 10, clot: 11, disc: 12 };
const EYE = 20, TF = 24, CF = 20;

export class List {
  constructor() { this.t = []; this.c = []; this.b = []; this.m = {}; }
  /** a,b ends; r radius (r1 far end); bend mid offset; amp/waves/ph crimp; k kind; col linear rgb; x kind-specific; caps rounded 0–1 */
  tube(a, b, r, o = {}) { const d = o.bend || [0, 0, 0], c = o.col || [0.8, 0.8, 0.8]; this.t.push(a[0], a[1], a[2], r, b[0], b[1], b[2], o.r1 ?? r, d[0], d[1], d[2], o.seed ?? 0, o.amp ?? 0, o.waves ?? 0, o.ph ?? 0, o.k ?? 0, c[0], c[1], c[2], o.x ?? 0, o.capA ?? 1, o.capB ?? 1, o.wob ?? 0, o.op ?? 1); return this; }
  /** p centre; r radius; d long axis; asp length/width; col cytoplasm; nuc nucleus radius (share of r) */
  cell(k, p, r, o = {}) { if (!(r > 0.004) || (o.op ?? 1) < 0.02) return this; const d = o.d || [1, 0, 0], c = o.col || [0.7, 0.6, 0.6], n = o.nc || [0.10, 0.05, 0.22]; this.c.push([p[0], p[1], p[2], r, d[0], d[1], d[2], o.asp ?? 1, c[0], c[1], c[2], o.seed ?? 0, k, o.nuc ?? 0.45, o.op ?? 1, o.x ?? 0, n[0], n[1], n[2], o.gl ?? 0]); return this; }
  block(kind, o) { this.b.push({ kind, ...o }); return this; }
  mark(name, p) { this.m[name] = p; return p; }
  /** curved open surface: f(u, v) → point, u and v 0–1. k surface: 0 plain tissue, 1 paved cells (x share stripped), 2 smooth-muscle layers, 3 collagen, 4 alveolar wall (x oxygen, y perfusion), 5 fluid, 6 lipid core.
   *  us, vs texture units along u and v, or uv(u, v) → [s, t]; col, x, y, hole may be functions of (u, v); hole 0–1 eats the surface away; op < 1 is see-through (draw back to front) */
  sheet(nu, nv, f, o = {}) {
    const P = [], n = (nu + 1) * (nv + 1), d = new Float32Array(n * 18), ix = [], F = (q, u, v, e) => (typeof q === "function" ? q(u, v) : q ?? e), k = o.k ?? 0, op = o.op ?? 1; if (op < 0.02) return this;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(f(i / nu, j / nv));
    for (let j = 0, q = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, q++) {
      const u = i / nu, v = j / nv, p = P[q], a = P[i ? q - 1 : q], b = P[i < nu ? q + 1 : q], c = P[j ? q - nu - 1 : q], e = P[j < nv ? q + nu + 1 : q], ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], bx = e[0] - c[0], by = e[1] - c[1], bz = e[2] - c[2], nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, l = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1), C0 = F(o.col, u, v, [0.7, 0.5, 0.45]), w = q * 18;
      d[w] = p[0]; d[w + 1] = p[1]; d[w + 2] = p[2]; d[w + 3] = nx * l; d[w + 4] = ny * l; d[w + 5] = nz * l; d[w + 6] = C0[0]; d[w + 7] = C0[1]; d[w + 8] = C0[2]; d[w + 9] = F(o.hole, u, v, 0);
      if (o.uv) { const z = o.uv(u, v); d[w + 10] = z[0]; d[w + 11] = z[1]; } else { d[w + 10] = u * (o.us ?? 1); d[w + 11] = v * (o.vs ?? 1); } d[w + 12] = F(o.x, u, v, 0); d[w + 13] = F(o.y, u, v, 0); d[w + 14] = k; d[w + 15] = op; d[w + 16] = o.seed ?? 0; d[w + 17] = o.gl ?? 0;
      if (i < nu && j < nv) ix.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1);
    }
    (this.s ||= []).push({ d, ix, n, op }); return this;
  }
}

let G = null;
function geo() {
  if (G) return G; const { gl } = getGL();
  const tubeGrid = (nu, na) => { const d = [], i = []; for (let u = 0; u <= nu; u++) for (let a = 0; a <= na; a++) { d.push(u / nu, a / na); if (u < nu && a < na) { const k = u * (na + 1) + a; i.push(k, k + 1, k + na + 1, k + 1, k + na + 2, k + na + 1); } } return [new Float32Array(d), new Uint16Array(i)]; };
  const ico = (sub) => { const t = (1 + Math.sqrt(5)) / 2; let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(V.norm), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    for (let s = 0; s < sub; s++) { const m = new Map(), g = []; const mid = (a, b) => { const k = a < b ? a * 1e5 + b : b * 1e5 + a; if (!m.has(k)) { m.set(k, v.length); v.push(V.norm(V.add(v[a], v[b]))); } return m.get(k); }; for (const [a, b, c] of f) { const x = mid(a, b), y = mid(b, c), z = mid(c, a); g.push([a, x, z], [b, y, x], [c, z, y], [x, y, z]); } f = g; }
    return [new Float32Array(v.flat()), new Uint16Array(f.flat())]; };
  const inst = (first, n, strideF, base, idx, size) => { const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, 64, gl.DYNAMIC_DRAW); const at = [{ loc: 0, size, data: base }]; for (let i = 0; i < n; i++) at.push({ loc: first + i, buf, size: 4, stride: strideF * 4, offset: i * 16, div: 1 }); return { ...mesh(at, idx), buf }; };
  const B = [], I = []; for (const [n, u, v] of [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]]]) { const k = B.length / 3; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.push(n[0] + a * u[0] + b * v[0], n[1] + a * u[1] + b * v[1], n[2] + a * u[2] + b * v[2]); I.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  G = { hi: inst(1, 6, TF, ...tubeGrid(96, 12), 2), lo: inst(1, 6, TF, ...tubeGrid(14, 6), 2), c3: inst(1, 5, CF, ...ico(3), 3), c2: inst(1, 5, CF, ...ico(2), 3), box: mesh([{ loc: 0, size: 3, data: new Float32Array(B) }], new Uint16Array(I)), quad: mesh([{ loc: 0, size: 2, data: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]) }]) };
  return G;
}

/* ---------------------------------------------------------------- shading */
const LIGHT = `
uniform vec3 uEye,uKey,uFog,uRimC; uniform float uTime,uFogA; ${SHADOW}${TONEMAP}
vec3 shT=vec3(.55,.24,.18);
vec4 lit(vec3 alb,vec3 n,vec3 p,float gloss,float spec,float sss,float ao,float a){
 vec3 v=normalize(uEye-p); if(dot(n,v)<0.) n=-n; vec3 h=normalize(uKey+v); float sh=shadowAt(p,n); float nl=dot(n,uKey);
 float w=mix(max(nl,0.),max((nl+.45)/1.45,0.),sss); float fr=pow(1.-max(dot(n,v),0.),3.);
 vec3 c=alb*(w*mix(vec3(sh),mix(shT,vec3(1.),sh),sss)*vec3(1.75,1.62,1.46)+mix(vec3(.13,.10,.11),vec3(.25,.29,.36),n.y*.5+.5)*ao);
 c+=alb*sss*fr*vec3(.9,.55,.45)*.6*ao; c+=uRimC*fr*(.10+.45*max(dot(n,normalize(vec3(.7,.35,-.6))),0.))*ao;
 float s=pow(max(dot(n,h),0.),gloss); c+=vec3(1.,.97,.92)*spec*s*sh; 
 float f=smoothstep(1.,uFogA,-p.z); c=mix(c,uFog,f*.92); return vec4(toSRGB(c)*a,a); }`;

const TVS = `
layout(location=0) in vec2 aT; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec4 i3; layout(location=5) in vec4 i4; layout(location=6) in vec4 i5; 
uniform mat4 uVP; uniform vec4 uPinch; uniform float uTime,uPR;
out vec3 vP,vN; out vec2 vT; out float vL,vR; flat out vec4 vC; flat out float vK,vS,vA;
${NOISE}
vec3 cen(float u){ vec3 p=mix(i0.xyz,i1.xyz,u)+i2.xyz*4.*u*(1.-u); float L=length(i1.xyz-i0.xyz); float a=6.28318*i3.y*u+i3.z;
 vec3 ax=normalize(i1.xyz-i0.xyz+1e-5); vec3 q=normalize(cross(abs(ax.z)>.9?vec3(0,1,0):vec3(0.,.25,1.),ax)); vec3 q2=cross(ax,q);
 p+=(q*sin(a)+q2*cos(a)*(i5.z<0.?1.:.35))*i3.x; float s=i2.w*17.; p+=max(i5.z,0.)*(vec3(vnoise(vec3(u*L*.55,s,1.)),vnoise(vec3(u*L*.55,s,5.)),vnoise(vec3(u*L*.55,s,9.)))-.5)*2.*smoothstep(0.,.1,u*L)*smoothstep(0.,.1,(1.-u)*L);
 p.y-=(p.y-uPinch.w)*uPinch.x*exp(-pow((p.x-uPinch.y)/max(uPinch.z,.01),2.))*smoothstep(uPR,uPR*.7,abs(p.y-uPinch.w)); return p; }
void main(){ float u=aT.x, L=length(i1.xyz-i0.xyz); 
 // more rings near the ends so that caps are round
 float R=mix(i0.w,i1.w,u); float c=min(R/max(L,.001),.5); float ca=i5.x>.5&&u*L<R?sqrt(max(0.,1.-pow(1.-u*L/R,2.))):1.; float cb=i5.y>.5&&(1.-u)*L<R?sqrt(max(0.,1.-pow(1.-(1.-u)*L/R,2.))):1.;
 float e=.004+.1/max(L*14.,14.); vec3 p=cen(u),t=normalize(cen(min(u+e,1.))-cen(max(u-e,0.))+1e-6); vec3 x=normalize(cross(t,i5.z<0.||abs(t.y)>.92?vec3(0,0,1):vec3(0,1,0))),y=cross(t,x); float a=aT.y*6.28318;
 float k=i3.w; float lump=k==1.?1.+.07*sin(u*L*2.3+i2.w*9.):k==0.?1.+.08*(vnoise(vec3(u*L*1.3,i2.w*7.,a*.3))-.5):1.; if(k==5.) lump=1.;
 vec3 n=x*cos(a)+y*sin(a); R*=min(ca,cb)*lump; vP=p+n*R; vN=normalize(n-t*((ca<1.?-1.:0.)*(1.-ca)+(cb<1.?1.:0.)*(cb-1.))*-1.); vT=vec2(u,aT.y); vL=u*L; vR=mix(i0.w,i1.w,u); vC=i4; vK=k; vS=i2.w; vA=i5.w; gl_Position=uVP*vec4(vP,1.); }`;
const TFS = `in vec3 vP,vN; in vec2 vT; in float vL,vR; flat in vec4 vC; flat in float vK,vS,vA; out vec4 o; ${NOISE}${LIGHT}
void main(){ vec3 n=normalize(vN),c=vC.rgb; float a=vT.y*6.28318,g=40.,sp=.25,ss=.5,ao=1.; int k=int(vK+.5); vec2 cs=vec2(cos(a),sin(a));
 if(k==0){ // collagen fibre: twisted fibrils with fine cross-banding
  float tw=a+vL*.22; float f1=vnoise(vec3(cos(tw)*4.6*vR/.27,sin(tw)*4.6*vR/.27,vL*.16+vS*9.)),f2=vnoise(vec3(cos(tw)*11.*vR/.27,sin(tw)*11.*vR/.27,vL*.30+vS*3.)); float h=f1*.6+f2*.4; ao=smoothstep(.22,.62,h); 
  vec3 tg=normalize(cross(n,vec3(1,0,0))); float e=.12; float h2=vnoise(vec3(cos(tw+e)*4.6*vR/.27,sin(tw+e)*4.6*vR/.27,vL*.16+vS*9.))*.6+vnoise(vec3(cos(tw+e)*11.*vR/.27,sin(tw+e)*11.*vR/.27,vL*.30+vS*3.))*.4; n=normalize(n+tg*(h2-h)*2.6);
  c*=mix(vec3(.50,.36,.30),vec3(1.),ao)*(.9+.2*f2); c*=1.-.07*sin(vL*60.); ao=.45+.55*ao; g=34.; sp=.30; ss=.45; c=mix(c,vec3(.55,.09,.05),vC.a); }
 else if(k==1){ float e=vnoise(vec3(cs*2.2,vL*1.4+vS)); float cl=smoothstep(.06,.0,abs(fract(vL*.55+e*.7+vS)-.5)-.0); float fl=smoothstep(.45,.75,vnoise(vec3(cs*1.7,vL*2.6-uTime*vC.a*2.2))); c=mix(c,c*vec3(.55,.30,.32),fl*.55); c*=.85+.3*e; g=90.; sp=.55; ss=.7; }
 else if(k==2){ float f=vnoise(vec3(cs*5.,vL*.5)); c*=.82+.3*f; g=50.; sp=.3; ss=.6; }
 else if(k==3){ // striated muscle fibre
  float s=vL*vC.a; float z=abs(fract(s)-.5)*2.; float A=smoothstep(.30,.42,z); float my=vnoise(vec3(cs*9.*vR/.5,vL*.25+vS)); c*=mix(vec3(1.18,1.05,1.),vec3(.72,.58,.56),A)*(.72+.5*my); c*=1.-.5*smoothstep(.10,.0,z); ao=.6+.4*my; g=46.; sp=.34; ss=.55; }
 else if(k==4){ g=30.; sp=.2; ss=.6; }
 else if(k==5){ float f=vnoise(vec3(cs*3.,vL*.8+vS)); c*=.85+.3*f; g=70.; sp=.5; ss=.7; }
 else if(k==6){ // myelin; vC.a = share stripped away
  float h=vnoise(vec3(cs*1.6,vL*1.5+vS*5.))*.65+vnoise(vec3(cs*4.,vL*4.+vS))*.35; if(h<vC.a*.95-.05) discard; float ed=smoothstep(vC.a*.95+.10,vC.a*.95-.05,h); c=mix(c,c*vec3(.62,.42,.25),ed*step(.01,vC.a)); float lm=min(vL,1e3); c*=.93+.07*sin(length(vec2(lm*22.,0.))); g=70.; sp=.45; ss=.75; }
 else if(k==7){ g=40.; sp=.25; ss=.4; c*=.85+.25*vnoise(vec3(cs*2.,vL*5.+vS)); }
 o=lit(c,n,vP,g,sp,ss,ao,vA); if(vA<.99){ vec3 v=normalize(uEye-vP); float fr=pow(1.-abs(dot(normalize(vN),v)),2.); o*=mix(.55,1.6,fr); o.a=min(o.a,1.);} }`;
const DFS = `void main(){}`;

const CVS = `
layout(location=0) in vec3 aD; layout(location=1) in vec4 j0; layout(location=2) in vec4 j1; layout(location=3) in vec4 j2; layout(location=4) in vec4 j3; layout(location=5) in vec4 j4;  uniform mat4 uVP; uniform vec3 uEye; uniform float uTime,uPR; uniform vec4 uPinch;
out vec3 vP,vN,vL,vV; flat out vec4 vC,vK,vNc; flat out vec2 vAs; ${NOISE}
float S; float SPK(vec3 d,float w){ float s=0.; for(int i=0;i<8;i++){ float f=float(i); vec3 q=normalize(vec3(h11(f*3.1+S*7.)-.5,h11(f*5.7+S*3.)-.5,h11(f*9.2+S*5.)-.5)); s=max(s,pow(max(dot(d,q),0.),w)*(.55+.45*h11(f+S))); } return s; }
vec3 shp(vec3 d){ int k=int(j3.x+.5); float a=j1.w,x=j3.w;
 if(k==0) return d*(1.+.10*(vnoise(d*3.+S*9.)-.5));
 if(k==1) return d*(.82+.62*(vnoise(d*1.7+S*9.+uTime*.12)-.4)+.22*(vnoise(d*5.+S)-.5)+.5*SPK(d,24.));
 if(k==2){ float t=abs(d.x); float w=mix(1.,.16,pow(t,.75)); return vec3(d.x*a*(1.+.25*t),(d.y*w+.16*sin(d.x*3.+S*9.)*t)*(1.+.2*(vnoise(d*4.+S)-.5)),d.z*w); }
 if(k==3){ float r2=dot(d.yz,d.yz); return vec3(sign(d.x)*sqrt(max(0.,1.-r2))*(.20+.62*r2),d.yz*(1.+.05*(vnoise(d*2.+S)-.5))); }
 if(k==4) return d*vec3(.5,1.,1.)*(.75+1.5*x*SPK(d,40.));
 if(k==5) return d*vec3(mix(1.,a,.6),1.,1.)*(.50+.08*vnoise(d*4.)+2.0*SPK(d,22.)*max(x,.25));
 if(k==6) return d*vec3(a,1.,1.);
 if(k==7) return d*vec3(a,.8,1.)*(1.+.42*(vnoise(d*2.4+S*5.)-.5)+.10*vnoise(d*9.+S));
 if(k==8){ vec3 q=abs(d); float m=pow(pow(q.x,5.)+pow(q.y,5.)+pow(q.z,5.),.2); return d/m*vec3(a,1.,1.)*(.92+.12*vnoise(d*3.+S*4.)); }
 if(k==9) return d*vec3(a,1.,1.)*(1.+.05*(vnoise(d*1.5+S*3.)-.5));
 if(k==10){ vec3 q=abs(d); float m=max(max(q.y,q.y*.5+q.z*.866),q.x*.62+max(q.y,q.y*.5+q.z*.866)*.62); return d/m*.8*vec3(1.,1.,1.); }
 if(k==12) return vec3(d.x*.16,d.yz*(1.+.06*(vnoise(d*4.+S)-.5)));
 return d*vec3(a,1.,1.)*(1.+.55*(vnoise(d*1.8+S*5.+uTime*.03)-.5)+.20*(vnoise(d*5.+S)-.5)); }
void main(){ S=j2.w; vec3 X=normalize(j1.xyz+1e-5),Y=normalize(cross(abs(X.y)>.95?vec3(1,0,0):vec3(0,1,0),X)),Z=cross(X,Y); mat3 R=mat3(X,Z,Y); vec3 d=normalize(aD); vec3 t1=normalize(cross(d,abs(d.y)>.9?vec3(1,0,0):vec3(0,1,0))),t2=cross(d,t1); float e=.06;
 vec3 l=shp(d),n=cross(shp(normalize(d+t1*e))-l,shp(normalize(d+t2*e))-l); if(dot(n,d)<0.) n=-n; vL=l; vP=j0.xyz+R*l*j0.w; vP.y-=(j0.y-uPinch.w)*uPinch.x*exp(-pow((j0.x-uPinch.y)/max(uPinch.z,.01),2.))*smoothstep(uPR,uPR*.7,abs(j0.y-uPinch.w)); vN=R*normalize(n+1e-6); vV=(vP-uEye)*R; vC=j2; vK=j3; vNc=j4; vAs=vec2(j1.w,j2.w); gl_Position=uVP*vec4(vP,1.); }`;
const CFS = `in vec3 vP,vN,vL,vV; flat in vec4 vC,vK,vNc; flat in vec2 vAs; out vec4 o; ${NOISE}${LIGHT}
float nd(vec3 c,vec3 r){ vec3 q=(c-vL)/r,v=normalize(normalize(vV)/r); return length(cross(v,q)); }
void main(){ vec3 n=normalize(vN),c=vC.rgb; int k=int(vK.x+.5); float g=46.,sp=.35,ss=.75,ao=1.,al=vK.z,S=vC.a; vec3 v=normalize(uEye-vP); float fr=1.-abs(dot(n,v));
 float gr=vnoise(vL*9.+S*7.),g2=vnoise(vL*4.+S*3.); 
 if(k==3){ float r=length(vL.yz); c*=mix(.62,1.08,smoothstep(.15,.75,r)); g=80.; sp=.5; }
 else if(k==4){ c*=.8+.4*gr; }
 else if(k==9||k==11){ c*=.86+.28*g2; g=90.; sp=.5; if(k==9&&vK.y>.01){ float m=1.-smoothstep(.75,1.,nd(vec3(.0,.82,.35),vec3(.24,.10,.24))); c=mix(c,vNc.rgb,m*.9); } }
 else if(k==10){ n=normalize(cross(dFdx(vP),dFdy(vP))); c*=.8+.3*g2; g=60.; sp=.9; ss=.3; }
 else if(k==12){ float my=vnoise(vec3(0.,vL.yz*15.)+S*7.); c*=.55+.75*smoothstep(.25,.7,my); }
 else if(k==6){ float cel=1.-smoothstep(.86,1.,nd(vec3(0.),vec3(vAs.x*.70,.70,.70)*(1.-vK.w*.55))); vec3 cyt=mix(vec3(.62,.50,.62),vec3(.35,.28,.24),vK.w); c=mix(c*(.9+.25*pow(fr,1.5)),cyt*(.8+.4*gr),cel); float m=1.-smoothstep(.8,1.,nd(vec3(.08,.05,0.),vec3(.30)*(1.-vK.w*.6))); c=mix(c,vNc.rgb,m*(1.-.6*vK.w)); }
 else { c*=.78+.34*gr+.16*g2; 
  if(k==7){ float m=0.; for(int i=0;i<5;i++){ float f=float(i); vec3 q=vec3((f-2.)*.34*vAs.x,(h11(f+S)-.5)*.5,.25*(h11(f*3.+S)-.3)); m=max(m,1.-smoothstep(.75,1.,nd(q,vec3(.22)))); } c=mix(c,vNc.rgb,m*.88); }
  else if(vK.y>.01){ float na=k==2?min(vAs.x*.42,2.2):1.; vec3 of=k==0&&vK.w>.5?vec3(0.):vec3(.05,.08,.04); float m;
   if(k==0&&vK.w>.5){ m=0.; for(int i=0;i<3;i++){ float f=float(i)*2.1+S*6.; m=max(m,1.-smoothstep(.72,1.,nd(vec3(cos(f),sin(f),.15)*.30,vec3(.27,.27,.27)))); } } else m=1.-smoothstep(.78,1.,nd(of,vec3(vK.y*na,vK.y,vK.y)));
   float tx=vnoise(vL*14.+S*2.); c=mix(c,vNc.rgb*(.7+.7*tx),m*.86); } }
 c+=c*vNc.a*(.6+.8*fr); 
 vec4 q=lit(c,n,vP,g,sp,ss,ao,1.); if(al<.985){ float a=clamp(al*mix(.55,1.55,pow(fr,1.6)),0.,1.); q.rgb*=a; q.a=a; } o=q; }`;

/* solids: 1 cortical bone (cross-section, osteons run into the screen) over trabecular marrow; 2 cartilage on bone; 3 growth plate; 4 plain trabecular bone */
const BVS = `layout(location=0) in vec3 aP; uniform mat4 uVP; uniform vec3 uC,uH; out vec3 vP; void main(){ vP=uC+aP*uH; gl_Position=uVP*vec4(vP,1.); }`;
const BFS = `in vec3 vP; out vec4 o; uniform mat4 uVP; uniform vec3 uC,uH; uniform int uKind; uniform vec4 uA,uB,uD,uE,uG; uniform vec4 uCav[6]; uniform vec4 uYs; ${NOISE}${LIGHT}
float ost(vec2 p,out vec2 c,out float id){ float s=1.75; vec2 g=floor(p/s); float b=9.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 q=g+vec2(i,j); vec2 r=(q+.5+(vec2(h11(q.x*7.+q.y*13.),h11(q.x*3.+q.y*29.))-.5)*.62)*s; float d=length(p-r)-(h11(q.x+q.y*5.)-.5)*.35; if(d<b){ b=d; c=r; id=h11(q.x*1.7+q.y*9.1); } } return length(p-c); }
float crx(vec3 p){ return uA.x+(vnoise(vec3(p.y*1.1,p.z*.8,3.))-.5)*1.1+(vnoise(vec3(p.y*3.4,p.z*2.4,8.))-.5)*.42+(vnoise(vec3(p.y*9.,p.z*7.,1.))-.5)*.10; }
float gyr(vec3 p){ p+=(vnoise(p*.7)-.5)*1.6; return dot(sin(p),cos(p.yzx)); }
float trab(vec3 p,float th){ return (abs(gyr(p*1.55))-th)/2.6; }
// returns distance; m = material: 0 bone 1 callus/cartilage 2 cartilage matrix 3 trabecular
float map(vec3 p,out float m){ m=0.; float d; float yt=uYs.x,yb=uYs.y;
 if(uKind==1){ vec2 c; float id; float r=ost(p.xy,c,id); float e=yb+(vnoise(vec3(p.x*.7,p.z*.7,2.))-.5)*.9; float cor=max(p.y-yt-.05*(vnoise(vec3(p.x*2.,p.z*2.,1.))-.5),e-p.y); cor=max(cor,.17+.05*id-r); d=cor; { float vs=max(r-.085,max(p.y-yt,e-p.y)); if(vs<d){ d=vs; m=5.; } }
  float x=p.x-crx(p); float w=uA.y; if(uA.z<.99) w*=smoothstep(yt-(yt-yb)*uA.z,yt-(yt-yb)*uA.z+1.2,p.y); d=max(d,w-abs(x));
  float t=max(trab(p,.30),p.y-e+.02); t=max(t,(uA.z>.98?w*1.3:0.)-abs(x)); if(t<d){ d=t; m=3.; }
  for(int i=0;i<6;i++) if(uCav[i].w>.01){ vec3 q=p-uCav[i].xyz; q.x*=.62; d=max(d,(uCav[i].w-length(q)+(vnoise(p*5.)-.5)*.12)*.8); }
  if(uB.x>.01){ // callus: collar over the surface, plug in the gap
   float h=uB.x*exp(-pow((p.x-uA.x)/uB.y,2.)); float cl=max(p.y-(yt+h)+(vnoise(p*2.)-.5)*.22*uB.w,yt-.08-p.y); float pl=max(abs(x)-w-.02,max(p.y-yt,yb-.5-p.y)); float pb=max(abs(x)-w-1.1*smoothstep(1.2,.0,yb-p.y),max(p.y-yb,yb-1.1*uB.x-p.y)); float q=min(cl,min(pl,pb)); q=max(q,uB.w*(vnoise(p*2.7+3.)-.62)*.5-.03*(1.-uB.w)); if(q<d){ d=q; m=1.; } }
 } else if(uKind==2){ float cr=uA.y*exp(-pow(length(vec2(p.x-uA.x,p.z*.8-.6))/uA.z,4.)); float fb=uB.x*(vnoise(vec3(p.x*5.,p.z*5.,2.))*.35+vnoise(vec3(p.x*1.6,p.z*1.5,6.))*.5); float s=yt-uE.x*exp(-pow((p.x-uA.x)/2.2,2.)); d=p.y-s+cr*(.75+.5*vnoise(vec3(p.x*3.,p.z*3.,p.y)))+fb; 
  float x=p.x-uA.x-(vnoise(vec3(p.y*2.,p.z,1.))-.5)*.7; for(int i=0;i<3;i++){ float f=float(i)-1.; float X=x-f*1.7-.3*f*p.z*.3; d=max(d,(uB.y*(.05+.10*smoothstep(yt-2.6+abs(f)*.9,yt,p.y))*smoothstep(yt-2.4+abs(f)*.8,yt-2.1+abs(f)*.8,p.y)-abs(X))); }
  m=2.; if(uD.x>.01){ float fl=p.y-(s-uA.y*(1.-uD.x))+.12*vnoise(p*3.); float q=max(fl,cr<.05?1.:-1.); if(d>0.&&q<d){ d=q; m=1.; } } 
  if(p.y<uYs.y+.12*(vnoise(vec3(p.x*1.4,p.z,4.))-.5)){ m=0.; float pl=uYs.y-1.0-uD.y*.5; float t=p.y>pl?-1.:trab(p,.30+uD.y*.2); d=max(d,t); if(uD.z>.01) d=max(d,uD.z*.5-length(p.xz-vec2(uA.x,.8))); if(p.y<pl) m=3.; } d*=.8;
 } else if(uKind==3){ float q=p.y; float sp=uA.x; float j=(vnoise(vec3(p.x*1.3,p.z*1.3,2.))-.5)*.5+(vnoise(vec3(p.x*4.,p.z*4.,7.))-.5)*.16; d=-1.; float gap=uA.y; if(gap>.004){ float lo=sp+j,hi=sp+gap+j; d=max(d,min(p.y-lo,hi-p.y)); if(p.y>(lo+hi)*.5) q-=gap; } d=max(d,p.y-yt-gap); m=2.; if(q>uB.x){ m=3.; d=max(d,trab(vec3(p.x,q,p.z),.42)); } if(q<uB.w){ m=0.; float cx=p.x*1.55; float col=abs(fract(cx)-.5)/1.55; float cz=abs(fract(p.z*1.4+floor(cx)*.5)-.5)/1.4; float len=uB.w-3.*(.4+.6*h11(floor(cx)*3.+floor(p.z*1.4+floor(cx)*.5)*7.)); float w=.20; float t=max((length(vec2(col,cz*.8))-w*.86+.05*(vnoise(p*3.)-.5)),len-p.y); d=max(d,t); } d*=.75;
  }
 else { m=3.; float fq=1.+uE.x; vec3 p0=p; d=max(p.y-yt+.12*(vnoise(vec3(p.x*2.,p.z*2.,1.))-.5),trab(p*fq,uA.x)/fq); if(p.y>yt-.35&&p.y<yt) { m=0.; d=max(p.y-yt+.06*vnoise(p*3.),-1.); } }
 return d; }
vec3 mat(vec3 p,float m,inout float g,inout float sp,inout float ss,inout float ao){ vec3 c; g=30.; sp=.18; ss=.35;
 if(m>4.5) return vec3(.55,.05,.045)*(.8+.4*vnoise(p*9.)); if(uKind==1&&m<.5){ vec2 cc; float id; float r=ost(p.xy,cc,id); float w=1.; vec2 d2=p.xy-cc; float an=atan(d2.y,d2.x); float R=.80+.12*vnoise(vec3(cos(an)*1.5,sin(an)*1.5,id*9.)); float in1=smoothstep(R,R-.05,r); float lam=sin(r*46.+vnoise(vec3(p.xy*3.,1.))*2.); c=mix(vec3(.60,.47,.30),vec3(.71,.58,.39),id*.6+.2); c*=1.+.09*lam*in1; c*=1.-.38*smoothstep(.05,.0,abs(r-R)); c*=mix(.86+.1*sin(p.y*30.+vnoise(p*3.)*5.),1.,in1);
  float ring=floor((r-.24)/.155),rr=.24+(ring+.5)*.155; float nn=floor(rr*20.); float ai=an/6.28318*nn+h11(ring+id*9.)*3.; float cell=abs(fract(ai)-.5)/nn*6.28318*rr; float ex=step(.45,h11(floor(ai)+ring*17.+id*31.)); float lac=length(vec2(cell/.060,(r-rr)/.026)); float can=smoothstep(.55,.9,vnoise(vec3(an*nn*1.8,r*7.,id*5.)))*smoothstep(3.6,1.,lac); float on=in1*step(.0,ring)*ex; c*=1.-.22*can*on; c=mix(c,vec3(.10,.045,.03),smoothstep(1.15,.8,lac)*on); c*=1.-.45*smoothstep(.30,.17,r); ao*=.9; if(uD.x>.01) for(int k=0;k<2;k++){ vec2 q=p.xy*(k==0?.75:1.05)+float(k)*3.7,gi=floor(q),fq=fract(q)-.5; float hh=h11(gi.x*5.+gi.y*17.+float(k)); if(hh<uD.x*.75){ float an2=(h11(hh*91.)-.5)*1.6+.9; vec2 dd=vec2(cos(an2),sin(an2)); float al=dot(fq,dd),pe=dot(fq,vec2(-dd.y,dd.x))+(vnoise(vec3(p.xy*7.,2.))-.5)*.09; float ln=.36*smoothstep(0.,.5,uD.x*.75-hh+.12); float w=.020*smoothstep(ln,ln*.3,abs(al)); c=mix(c,vec3(.10,.02,.015),smoothstep(w,w*.35,abs(pe))*step(abs(al),ln)); } } }
 else if(m>2.5){ c=vec3(.70,.57,.39)*(.85+.25*vnoise(p*5.))*(.93+.07*sin(gyr(p*1.55)*40.)); ss=.45; if(uKind==3) c*=vec3(1.,.93,.88); }
 else if(uKind==1){ vec3 ca=vec3(.50,.62,.68)*(.85+.3*vnoise(p*3.)); vec3 wo=vec3(.72,.60,.43)*(.72+.45*vnoise(p*6.)); c=mix(ca,wo,smoothstep(uB.z*1.25-.25,uB.z*1.25,1.-vnoise(p*1.3+2.))>.5?0.:1.); c=mix(ca,wo,smoothstep(0.,.25,uB.z*1.3-vnoise(p*1.2+2.))); ss=.6; sp=.3; }
 else if(uKind==2){ if(m<.5){ c=vec3(.70,.57,.39)*(.85+.25*vnoise(p*5.)); } else { float dp=(uYs.x-p.y)/(uYs.x-uYs.y); c=mix(vec3(.34,.47,.55),vec3(.25,.36,.46),dp); c=mix(c,vec3(.66,.58,.55),uE.y*(1.-dp)*.8); float f=vnoise(vec3(p.x*(dp<.2?1.4:9.),p.y*(dp<.2?16.:1.2),p.z*3.)); c*=.88+.22*f; float td=p.y-uYs.y-.42-.10*vnoise(vec3(p.x*1.5,p.z,2.)); c=mix(c,vec3(.30,.26,.36),smoothstep(.04,.0,td)*.75); c=mix(c,vec3(.22,.12,.35),smoothstep(.045,.015,abs(td))); if(uD.w>.02) c=mix(c,vec3(.22,.12,.35),smoothstep(.04,.015,abs(td-.28))*uD.w); if(m>.5&&m<1.5) c=vec3(.74,.66,.56)*(.7+.5*vnoise(vec3(p.x*2.,p.y*8.,p.z*2.))); ss=.85; sp=.55; g=80.; } }
 else if(uKind==3){ float q=p.y-(uA.y>.004&&p.y>uA.x+uA.y*.5?uA.y:0.); if(m<.5){ c=vec3(.72,.59,.41)*(.8+.3*vnoise(p*5.)); } else { c=q>uB.y?vec3(.27,.36,.44):q>uB.z?vec3(.25,.37,.46):vec3(.32,.42,.48); c*=.86+.24*vnoise(vec3(p.x*7.,p.y*1.4,p.z*4.)); float cz=smoothstep(uB.w+.55,uB.w+.1,q); c=mix(c,vec3(.52,.38,.42),cz*.8); ss=.85; sp=.5; g=70.; } if(uD.x>.01){ float yy=uB.x+(vnoise(vec3(p.x*2.3,p.z*2.,5.))-.5)*.42; float on=smoothstep(1.-uD.x-.1,1.-uD.x+.1,vnoise(vec3(p.x*1.9,3.,1.))*1.3-.05); c=mix(c,vec3(.14,.02,.02),smoothstep(.055,.02,abs(q-yy))*on); } }
 else c=vec3(.72,.6,.42)*(.85+.25*vnoise(p*5.));
 return c; }
void main(){ vec3 rd=normalize(vP-uEye),p=vP+rd*.002; float m=0.,d=0.,t=0.; bool hit=false; for(int i=0;i<64;i++){ d=map(p,m); if(d<.006){ hit=true; break; } float s=max(d*.85,.012); t+=s; p+=rd*s; vec3 q=abs(p-uC)-uH; if(max(q.x,max(q.y,q.z))>.01) break; }
 if(!hit) discard; vec3 n; float mm; if(t<.003){ vec3 q=(vP-uC)/uH; vec3 a=abs(q); n=a.z>.999?vec3(0,0,sign(q.z)):a.x>.999?vec3(sign(q.x),0,0):vec3(0,sign(q.y),0); float e=.03; vec3 b=vec3(vnoise((p+vec3(e,0,0))*14.)-vnoise((p-vec3(e,0,0))*14.),vnoise((p+vec3(0,e,0))*14.)-vnoise((p-vec3(0,e,0))*14.),0.); n=normalize(n-b*.22); }
 else { vec2 e=vec2(.02,0.); n=normalize(vec3(map(p+e.xyy,mm)-map(p-e.xyy,mm),map(p+e.yxy,mm)-map(p-e.yxy,mm),map(p+e.yyx,mm)-map(p-e.yyx,mm))+1e-5); }
 float ao=t<.003?1.:clamp(1.-(uC.z+uH.z-p.z)*.30,.16,1.); float g,sp,ss; float a1=1.; vec3 c=mat(p,m,g,sp,ss,a1); 
 c=mix(c,vec3(.50,.07,.05),clamp(uG.w,0.,1.)*smoothstep(uG.z,0.,length((p.xy-uG.xy)*vec2(1.,.7)))*.65);
 if(uKind==2||uKind==3) shT=vec3(.40,.38,.46); o=lit(c,n,p,g,sp,ss,ao*a1,1.); vec4 q=uVP*vec4(p,1.); gl_FragDepth=clamp(q.z/q.w*.5+.5,0.,1.); }`;
const QVS = `layout(location=0) in vec2 aP; out vec2 vU; void main(){ vU=aP; gl_Position=vec4(aP,.9999,1.); }`;
const QFS = `in vec2 vU; out vec4 o; uniform vec3 uFog; uniform vec4 uTint; uniform float uTime; ${NOISE}${TONEMAP}
void main(){ vec2 p=vU*vec2(1.78,1.); float n=fbm(vec3(p*1.1+3.,uTime*.012)); vec3 c=uFog*(.62+.8*n); for(int i=0;i<9;i++){ float f=float(i); vec2 q=vec2(h11(f*3.3+1.)*3.8-1.9,h11(f*7.1+2.)*2.2-1.1)+.05*vec2(sin(uTime*.12+f),cos(uTime*.1+f*2.)); float r=.12+.22*h11(f*5.); float d=length(p-q)/r; c+=uTint.rgb*uTint.a*.22*smoothstep(1.,.72,d)*(.6+.5*smoothstep(.6,.95,d)); } c*=1.-.45*dot(vU*.72,vU*.72); o=vec4(toSRGB(c),1.); }`;

/* curved open sheets (List.sheet) */
const SVS = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC; layout(location=3) in vec4 aU; layout(location=4) in vec4 aS; uniform mat4 uVP; out vec3 vP,vN; out vec4 vC,vU; flat out vec4 vS; void main(){ vP=aP; vN=aN; vC=aC; vU=aU; vS=aS; gl_Position=uVP*vec4(aP,1.); }`;
const SHOLE = `float hl(){ return vC.a>.001?vnoise(vec3(vU.xy*2.3,vS.z))*.62+vnoise(vec3(vU.xy*7.,vS.z+4.))*.38-(vC.a*1.3-.15):1.; }`;
const SDF = `in vec4 vC,vU; flat in vec4 vS; ${NOISE}${SHOLE} void main(){ if(hl()<0.) discard; }`;
const SFS = `in vec3 vP,vN; in vec4 vC,vU; flat in vec4 vS; out vec4 o; ${NOISE}${LIGHT}${SHOLE}
vec4 vor(vec2 p){ vec2 g=floor(p),f=fract(p); float a=9.,b=9.,id=0.; vec2 c=vec2(0.); for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 q=vec2(i,j),w=g+q; float h=h11(w.x*7.13+w.y*31.7+vS.z); vec2 r=q+.5+(vec2(h,h11(h*91.+3.))-.5)*.72-f; float d=dot(r,r); if(d<a){ b=a; a=d; id=h; c=r; } else if(d<b) b=d; } return vec4(sqrt(b)-sqrt(a),id,c); }
float ht(int k,vec2 q){ float S=vS.z,n1=vnoise(vec3(q*3.,S)),n2=vnoise(vec3(q*11.,S+3.));
 if(k==0) return n1*.6+n2*.4;
 if(k==1||k==4){ vec4 w=vor(q); float h=smoothstep(0.,.5,w.x)*.7+.9*(1.-smoothstep(.0,.26,length(w.zw))); if(k==4) return h*.35+.9*(1.-smoothstep(.10,.46,vor(q*1.45+7.+.3*vec2(n1,n2)).x)); return w.y<vU.z*1.05?-.9+.5*n2:h; }
 if(k==2){ float y=q.y+.16*sin(q.x*3.1+S)+.10*(n1-.5),row=floor(y),cx=fract(q.x*.62+h11(row+S)*7.)-.5; return smoothstep(.5,.34,abs(fract(y)-.5)+.22*pow(abs(cx)*2.,3.))+.2*n2; }
 if(k==3){ float y=q.y+.30*sin(q.x*2.2+S+q.y*.5)+.5*(vnoise(vec3(q.x*.8,q.y*.7,S))-.5); return 1.6*(vnoise(vec3(q.x*.55,y*3.2,S))*.6+vnoise(vec3(q.x*1.2,y*9.,S+5.))*.4); }
 if(k==5) return vnoise(vec3(q*1.6,uTime*.25+S)); return smoothstep(0.,.5,vor(q).x); }
vec3 bmp(vec3 n,int m,float k){ vec2 q=vU.xy,qx=dFdx(q),qy=dFdy(q); vec3 dx=dFdx(vP),dy=dFdy(vP),r1=cross(dy,n),r2=cross(n,dx); float d=dot(dx,r1),h=ht(m,q); return normalize(abs(d)*n-k*sign(d)*((ht(m,q+qx)-h)*r1+(ht(m,q+qy)-h)*r2)+1e-9*n); }
void main(){ float H=hl(); if(H<0.) discard; vec3 v=normalize(uEye-vP),n=normalize(vN),c=vC.rgb; if(dot(n,v)<0.) n=-n; float g=50.,sp=.3,ss=.65,ao=1.,S=vS.z,h=0.,bk=.06,al=vS.y; vec2 q=vU.xy; int k=int(vS.x+.5); float n1=vnoise(vec3(q*3.,S)),n2=vnoise(vec3(q*11.,S+3.)); 
 if(k==0){ c*=.72+.36*n1+.22*n2; h=n1*.6+n2*.4; }
 else if(k==1||k==4){ vec4 w=vor(q); float ed=smoothstep(0.,.16,w.x),dm=smoothstep(.25,.65,length(w.zw)); float off=k==1&&w.y<vU.z*1.05?1.:0.; h=smoothstep(0.,.5,w.x)*.7+.9*(1.-smoothstep(.0,.26,length(w.zw))); 
  if(k==4){ vec4 z=vor(q*1.45+7.+.3*vec2(n1,n2)); float cp=1.-smoothstep(.26,.44,z.x); float bl=smoothstep(.35,.62,vnoise(vec3(q*6.-vec2(uTime*1.5,0.),S+9.))); vec3 bc=mix(vec3(.20,.09,.34),vec3(.66,.05,.04),vU.z)*(.62+.75*bl); c=mix(c,mix(vec3(.46,.40,.42),bc,vU.w),cp*.88); h=h*.35+cp*.9; c*=.82+.25*n2; c=mix(c*.80,c,ed); if(w.y>.62) c=mix(c,vec3(.20,.08,.24),(1.-smoothstep(.10,.17,length(w.zw)))*.85); bk=.10; sp=.55; g=70.; }
  else { c*=.80+.28*w.y+.14*n2; c=mix(c*.52,c,ed); c=mix(c,vec3(.20,.06,.20),(1.-smoothstep(.13,.21,length(w.zw)))*.8); if(off>.5){ c=mix(vec3(.62,.40,.28),vec3(.42,.10,.07),n1)*(.6+.7*vnoise(vec3(q.x*3.,q.y*16.,2.))); h=-.9+.5*n2; } sp=.5; g=70.; bk=.09; } }
 else if(k==2){ float wv=.16*sin(q.x*3.1+S)+.10*(n1-.5); float y=q.y+wv,row=floor(y),fy=fract(y)-.5; float xx=q.x*.62+h11(row+S)*7.,cx=fract(xx)-.5,id=h11(floor(xx)*3.7+row*11.); float b=smoothstep(.5,.34,abs(fy)+.22*pow(abs(cx)*2.,3.)); c*=mix(.50,.92+.30*id,b)*(.86+.24*vnoise(vec3(q.x*2.,y*9.,S))); float nu=length(vec2(cx/.17,fy/.17)); c=mix(c,vec3(.16,.05,.20),(1.-smoothstep(.75,1.,nu))*.85); h=b+.2*n2; bk=.07; ao=.6+.4*b; }
 else if(k==3){ float wv=.30*sin(q.x*2.2+S+q.y*.5)+.5*(vnoise(vec3(q.x*.8,q.y*.7,S))-.5); float y=q.y+wv; float f1=vnoise(vec3(q.x*.55,y*3.2,S)),f2=vnoise(vec3(q.x*1.2,y*9.,S+5.)); float f=f1*.6+f2*.4; c*=.45+.95*f; h=f*1.6; bk=.09; g=36.; }
 else if(k==5){ h=vnoise(vec3(q*1.6,uTime*.25+S)); bk=.05; c*=.85+.25*n1; g=120.; sp=.9; ss=.9; }
 else { vec4 w=vor(q); c*=.62+.5*w.y+.25*n2; c=mix(c*.6,c,smoothstep(0.,.22,w.x)); h=smoothstep(0.,.5,w.x); float cl=smoothstep(.07,.02,abs(vnoise(vec3(q.x*1.1+q.y*.8,q.y*2.4-q.x,S+2.))-.5)); c=mix(c,vec3(.95,.90,.72),cl*.7); g=80.; sp=.6; bk=.09; }
 if(vC.a>.001) c=mix(vec3(.40,.08,.06),c,smoothstep(0.,.10,H)); 
 n=bmp(n,k,bk); c+=c*vS.w; vec4 z=lit(c,n,vP,g,sp,ss,ao,1.); if(al<.985){ float fr=pow(1.-abs(dot(n,v)),1.6),a=clamp(al*mix(.72,1.6,fr),0.,1.); z.rgb*=a; z.a=a; } o=z; }`;
function sheets(gl, list) {
  if (!G.sh) { const vb = gl.createBuffer(), ib = gl.createBuffer(), vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); [3, 3, 4, 4, 4].reduce((o, z, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, z, gl.FLOAT, false, 72, o * 4); return o + z; }, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bindVertexArray(null); G.sh = { vb, ib, vao }; }
  const nv = list.reduce((a, s) => a + s.n, 0), ni = list.reduce((a, s) => a + s.ix.length, 0), v = new Float32Array(nv * 18), x = new Uint32Array(ni); let a = 0, b = 0; for (const s of list) { v.set(s.d, a * 18); for (let i = 0; i < s.ix.length; i++) x[b++] = s.ix[i] + a; a += s.n; }
  gl.bindVertexArray(G.sh.vao); gl.bindBuffer(gl.ARRAY_BUFFER, G.sh.vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, G.sh.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, x, gl.DYNAMIC_DRAW); return () => { gl.bindVertexArray(G.sh.vao); gl.drawElements(gl.TRIANGLES, ni, gl.UNSIGNED_INT, 0); };
}

/* ------------------------------------------------------------------ camera */
export function camera(yaw, pitch, zoom = 1, pan = [0, 0, 0]) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), right = [cy, 0, -sy], f = [sy * cp, sp, cy * cp], up = V.cross(f, right), N = 6, F = 50, a = (F + N) / (F - N), b = (-2 * F * N) / (F - N), sx = (EYE / 8) * zoom, syy = (EYE / 4.5) * zoom;
  const tr = [-V.dot(right, pan), -V.dot(up, pan), -V.dot(f, pan)], d0 = EYE - tr[2];
  const vp = new Float32Array([right[0] * sx, up[0] * syy, -f[0] * a, -f[0], right[1] * sx, up[1] * syy, -f[1] * a, -f[1], right[2] * sx, up[2] * syy, -f[2] * a, -f[2], tr[0] * sx, tr[1] * syy, d0 * a + b, d0]);
  const eye = V.add(V.mul(f, EYE), pan);
  return { vp, eye, f, proj(p) { const q = V.sub(p, pan), w = EYE - V.dot(f, q); return [400 + (V.dot(right, q) * sx * 400) / w, 225 - (V.dot(up, q) * syy * 225) / w]; } };
}

/* -------------------------------------------------------------------- draw */
export function drawCells(L, cam, w, h, env = {}) {
  const { gl } = getGL(), g = geo(), t = env.time || 0, key = V.norm([-0.48, 0.72, 0.62]), lm = lightMatrix(key, [0, 0, -0.6], 10.5), pinch = env.pinch || [0, 0, 1, 0];
  const U = { uVP: cam.vp, uEye: cam.eye, uKey: key, uFog: env.fog || [0.030, 0.022, 0.030], uFogA: env.fogA ?? 9, uRimC: env.rim || [0.35, 0.55, 0.75], uTime: t, uPinch: pinch, uPR: env.pinchR || 99, uShadow: 0, uLightM: lm, uShadowOn: 1 };
  const hi = [], lo = [], hiA = []; for (let i = 0; i < L.t.length; i += TF) { const a = L.t, len = Math.hypot(a[i] - a[i + 4], a[i + 1] - a[i + 5], a[i + 2] - a[i + 6]), r = a[i + 3], q = a[i + 23] < 0.985 ? hiA : r > 0.085 || len > 5 || a[i + 13] > 2 ? hi : lo; for (let k = 0; k < TF; k++) q.push(a[i + k]); }
  const big = [], small = [], soft = []; for (const c of L.c) { if (c[14] < 0.985) soft.push(c); else ([3, 4, 9, 12].includes(c[12]) || c[3] < 0.12 || (c[3] < 0.34 && [0, 6, 8].includes(c[12])) ? small : big).push(c); } soft.sort((a, b) => a[2] - b[2]);
  const up = (m, data) => { const d = data instanceof Float32Array ? data : new Float32Array(data); gl.bindBuffer(gl.ARRAY_BUFFER, m.buf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); return d.length; };
  const inst = (m, data, F) => { if (!data.length) return; const n = up(m, data) / F; gl.bindVertexArray(m.vao); gl.drawElementsInstanced(gl.TRIANGLES, m.count, m.itype, 0, n); };
  const bigF = big.flat(), smallF = small.flat();
  const shO = (L.s || []).filter((q) => q.op >= 0.985), shA = (L.s || []).filter((q) => q.op < 0.985), drawO = shO.length ? sheets(gl, shO) : null;
  shadowPass(() => { if (drawO) { program("mc-sd", SVS, SDF).use().set({ uVP: lm }); drawO(); } const a = program("mc-td", TVS, DFS).use(); a.set({ uVP: lm, uPinch: pinch, uPR: U.uPR, uTime: t }); inst(g.hi, hi, TF); inst(g.lo, lo, TF); const b = program("mc-cd", CVS, DFS).use(); b.set({ uVP: lm, uEye: cam.eye, uTime: t, uPinch: pinch, uPR: U.uPR }); inst(g.c3, bigF, CF); inst(g.c2, smallF, CF); });
  beginFrame(w, h); bindShadow(0);
  gl.depthMask(false); program("mc-bg", QVS, QFS).use().set({ uFog: U.uFog, uTint: env.tint || [0.4, 0.2, 0.2, 0.3], uTime: t }); gl.bindVertexArray(g.quad.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true);
  if (L.b.length) { const p = program("mc-block", BVS, BFS).use(); gl.enable(gl.CULL_FACE); gl.bindVertexArray(g.box.vao); for (const b of L.b) { const cav = new Float32Array(24); (b.cav || []).slice(0, 6).forEach((c, i) => cav.set(c, i * 4)); p.set({ ...U, uC: b.c, uH: b.h, uKind: b.kind, uA: b.A || [0, 0, 0, 0], uB: b.B || [0, 0, 0, 0], uD: b.D || [0, 0, 0, 0], uE: b.E || [0, 0, 0, 0], uG: b.G || [0, 0, 1, 0], uCav: cav, uYs: [b.yt, b.yb, 0, 0] }); gl.drawElements(gl.TRIANGLES, g.box.count, g.box.itype, 0); } gl.disable(gl.CULL_FACE); }
  if (drawO) { program("mc-sheet", SVS, SFS).use().set(U); drawO(); }
  const tp = program("mc-tube", TVS, TFS).use(); tp.set(U); inst(g.hi, hi, TF); inst(g.lo, lo, TF);
  const cp = program("mc-cell", CVS, CFS).use(); cp.set(U); inst(g.c3, bigF, CF); inst(g.c2, smallF, CF);
  if (shA.length) { const d = sheets(gl, shA); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); program("mc-sheet", SVS, SFS).use().set(U); d(); gl.depthMask(true); gl.disable(gl.BLEND); }
  if (soft.length || hiA.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.CULL_FACE); cp.use(); inst(g.c3, soft.flat(), CF); gl.disable(gl.CULL_FACE); if (hiA.length) { tp.use(); inst(g.hi, hiA, TF); } gl.depthMask(true); gl.disable(gl.BLEND); }
  gl.bindVertexArray(null); return true;
}
