/**
 * gl/core.js — one shared WebGL2 context for every 3-D view (figure, anatomy, cells).
 * Frames are drawn off-screen and copied into each stage's 2-D canvas, so a page can show many stages
 * (storyboards, contact sheets) without exhausting the browser's context limit.
 * No external libraries. If WebGL2 is missing, `getGL()` returns null and the SVG renderers are used instead.
 */
let GL = null, tried = false, lost = false;
export function getGL() {
  if (tried) return lost ? null : GL;
  tried = true;
  try {
    const off = typeof location !== "undefined" && /[?&]anim3d=0/.test(location.search);
    if (off || typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 1600; canvas.height = 900;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: false, powerPreference: "high-performance" });
    if (!gl) return null;
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; GL = null; });
    GL = { gl, canvas, programs: new Map(), shadow: null };
  } catch { GL = null; }
  return GL;
}
export const has3D = () => !!getGL();

/* ---------------------------------------------------------------- shaders */
export function program(key, vs, fs) {
  const G = getGL(); if (!G) return null;
  if (G.programs.has(key)) return G.programs.get(key);
  const { gl } = G;
  const mk = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s) || ""; const n = Number((/0:(\d+)/.exec(log) || [])[1] || 0);
      throw new Error(`${key}: ${log.slice(0, 300)} | ${src.split("\n").slice(Math.max(0, n - 2), n + 1).join(" ⏎ ")}`);
    }
    return s;
  };
  const p = gl.createProgram();
  gl.attachShader(p, mk(gl.VERTEX_SHADER, "#version 300 es\nprecision highp float;\nprecision highp int;\n" + vs));
  gl.attachShader(p, mk(gl.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;\nprecision highp int;\nprecision highp sampler2DShadow;\n" + fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`${key}: ${gl.getProgramInfoLog(p)}`);
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const a = gl.getActiveUniform(p, i), name = a.name.replace(/\[0\]$/, "");
    u[name] = { loc: gl.getUniformLocation(p, a.name), type: a.type, size: a.size };
  }
  const P = {
    p, u,
    use() { gl.useProgram(p); return P; },
    set(vals) {
      for (const k in vals) {
        const q = u[k]; if (!q) continue;
        const v = vals[k];
        switch (q.type) {
          case gl.FLOAT: (v.length !== undefined ? gl.uniform1fv(q.loc, v) : gl.uniform1f(q.loc, v)); break;
          case gl.FLOAT_VEC2: gl.uniform2fv(q.loc, v); break;
          case gl.FLOAT_VEC3: gl.uniform3fv(q.loc, v); break;
          case gl.FLOAT_VEC4: gl.uniform4fv(q.loc, v); break;
          case gl.FLOAT_MAT3: gl.uniformMatrix3fv(q.loc, false, v); break;
          case gl.FLOAT_MAT4: gl.uniformMatrix4fv(q.loc, false, v); break;
          default: gl.uniform1i(q.loc, v);
        }
      }
      return P;
    }
  };
  G.programs.set(key, P);
  return P;
}

/* ------------------------------------------------------------------ maths */
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]), norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]
};
/** Column-major matrix mapping world → clip for an orthographic view: rows are right/up/toward-viewer, then 2-D scale+offset. */
export function orthoMatrix({ right, up, toward }, sx, sy, ox, oy, near, far) {
  const k = -2 / (far - near), z0 = (far + near) / (far - near);      // depth grows toward the viewer → closer = smaller z
  return new Float32Array([right[0] * sx, up[0] * sy, toward[0] * k, 0, right[1] * sx, up[1] * sy, toward[1] * k, 0, right[2] * sx, up[2] * sy, toward[2] * k, 0, ox, oy, z0, 1]);
}

/* ------------------------------------------------------------- shadow map */
const SM = 2048;
export function shadowTarget() {
  const G = getGL(), { gl } = G;
  if (G.shadow) return G.shadow;
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SM, SM, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
  gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return (G.shadow = { tex, fbo, size: SM });
}
/** Light-space matrix covering a sphere (centre c, radius r) for light direction L (toward the light). */
export function lightMatrix(L, c, r) {
  const t = V.norm(L), right = V.norm(V.cross(Math.abs(t[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], t)), up = V.cross(t, right);
  const m = orthoMatrix({ right, up, toward: t }, 1 / r, 1 / r, -V.dot(c, right) / r, -V.dot(c, up) / r, V.dot(c, t) - 2 * r, V.dot(c, t) + 2 * r);
  return m;
}
export function shadowPass(draw) {
  const G = getGL(), { gl } = G, S = shadowTarget();
  gl.bindFramebuffer(gl.FRAMEBUFFER, S.fbo); gl.viewport(0, 0, S.size, S.size);
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2.2, 3);
  draw();
  gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
export function bindShadow(unit = 0) { const { gl } = getGL(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, shadowTarget().tex); return unit; }

/** Start a frame of w × h device pixels on the shared canvas. */
export function beginFrame(w, h, clear = [0, 0, 0, 0]) {
  const G = getGL(), { gl, canvas } = G;
  if (canvas.width < w || canvas.height < h) { canvas.width = Math.max(canvas.width, w); canvas.height = Math.max(canvas.height, h); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w, h);
  gl.clearColor(...clear); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  return gl;
}
/** Copy the finished frame into a 2-D canvas context. */
export function blit(ctx, w, h, alpha = 1) {
  const { canvas } = getGL();
  ctx.globalAlpha = alpha;
  ctx.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, w, h);
  ctx.globalAlpha = 1;
}
export function mesh(attribs, index) {
  const { gl } = getGL();
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  for (const a of attribs) {
    if (!a.buf) { a.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, a.buf); gl.bufferData(gl.ARRAY_BUFFER, a.data, a.usage || gl.STATIC_DRAW); } else gl.bindBuffer(gl.ARRAY_BUFFER, a.buf);
    gl.enableVertexAttribArray(a.loc);
    if (a.int) gl.vertexAttribIPointer(a.loc, a.size, a.type, a.stride || 0, a.offset || 0);
    else gl.vertexAttribPointer(a.loc, a.size, a.type || gl.FLOAT, !!a.norm, a.stride || 0, a.offset || 0);
    if (a.div) gl.vertexAttribDivisor(a.loc, a.div);
  }
  let ib = null, itype = null;
  if (index) { ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW); itype = index instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT; }
  gl.bindVertexArray(null);
  return { vao, itype, isize: itype === gl.UNSIGNED_INT ? 4 : 2, count: index ? index.length : 0 };
}

/* ------------------------------------------------------------ GLSL chunks */
export const NOISE = `
float h11(float n){return fract(sin(n)*43758.5453);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vnoise(p);p=p*2.03+7.1;a*=.5;}return s;}
float fold2(vec3 p){return vnoise(p)*.68+vnoise(p*2.1+5.3)*.32;}
/* smooth (analytic-step) bump from a rest-space field; cheaper artefacts than screen derivatives */
#define GRADBUMP(FN,P,E) vec3(FN((P)+vec3(E,0,0))-FN((P)-vec3(E,0,0)),FN((P)+vec3(0,E,0))-FN((P)-vec3(0,E,0)),FN((P)+vec3(0,0,E))-FN((P)-vec3(0,0,E)))/(2.*(E))
vec3 bump(vec3 n,vec3 wp,float hgt,float amt){vec3 dx=dFdx(wp),dy=dFdy(wp);float hx=dFdx(hgt),hy=dFdy(hgt);vec3 r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);
 vec3 g=sign(det)*(hx*r1+hy*r2);return normalize(abs(det)*n-amt*g+1e-9*n);}
`;
export const TONEMAP = `
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 toSRGB(vec3 c){return pow(aces(c),vec3(1./2.2));}
`;
export const SHADOW = `
uniform sampler2DShadow uShadow; uniform mat4 uLightM; uniform float uShadowOn;
float shadowAt(vec3 wp,vec3 n){ if(uShadowOn<.5) return 1.; vec4 q=uLightM*vec4(wp+n*.7,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.) return 1.;
 float r=0.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283; mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));
 for(int i=0;i<16;i++){float fi=float(i)+.5;float rr=sqrt(fi/16.);float th=fi*2.39996;r+=texture(uShadow,vec3(s.xy+R*(vec2(cos(th),sin(th))*rr)*.0042,s.z-.0006));}
 return r/16.; }
`;
/** sRGB hex/css rgb → linear triple */
export function lin(c) {
  const v = typeof c === "string" ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255) : c;
  return v.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
}
export async function fetchBin(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.arrayBuffer();
}
