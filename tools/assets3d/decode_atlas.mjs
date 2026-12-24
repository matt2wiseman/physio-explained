#!/usr/bin/env node
// Decode the meshopt-compressed Z-Anatomy release (npm @authorod/svitylo-3d-anatomy-data) to one raw file for build_scenes.py.
// usage: node decode_atlas.mjs <release dir> <out prefix> <path to node_modules/meshoptimizer>
import { readFileSync, writeFileSync } from "node:fs"; import { join } from "node:path"; import { pathToFileURL } from "node:url";
const [REL, OUT, MO] = process.argv.slice(2);
const { MeshoptDecoder } = await import(pathToFileURL(join(MO, "index.js")).href); await MeshoptDecoder.ready;
const man = JSON.parse(readFileSync(join(REL, "manifest.json")));
const P = [], N = [], ID = [], IX = []; let nv = 0;
for (const c of man.chunks) {
  const b = readFileSync(join(REL, c.files.standard.path)), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
  const views = j.bufferViews.map((v) => { const e = v.extensions?.EXT_meshopt_compression; if (!e) return bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength); const o = new Uint8Array(e.count * e.byteStride); MeshoptDecoder.decodeGltfBuffer(o, e.count, e.byteStride, bin.subarray(e.byteOffset, e.byteOffset + e.byteLength), e.mode, e.filter || "NONE"); return o; });
  const SZ = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, CT = { 5120: [Int8Array, 127], 5121: [Uint8Array, 255], 5122: [Int16Array, 32767], 5123: [Uint16Array, 65535], 5125: [Uint32Array, 1], 5126: [Float32Array, 1] };
  const acc = (i) => { const a = j.accessors[i], [T, m] = CT[a.componentType], k = SZ[a.type], v = views[a.bufferView], st = j.bufferViews[a.bufferView].extensions?.EXT_meshopt_compression?.byteStride || j.bufferViews[a.bufferView].byteStride || k * T.BYTES_PER_ELEMENT, tight = a.type !== "SCALAR" && j.bufferViews[a.bufferView].target === undefined && T === Float32Array ? k * 4 : st; const o = new Float64Array(a.count * k), dv = new DataView(v.buffer, v.byteOffset, v.byteLength); const g = { 5120: "getInt8", 5121: "getUint8", 5122: "getInt16", 5123: "getUint16", 5125: "getUint32", 5126: "getFloat32" }[a.componentType]; for (let q = 0; q < a.count; q++) for (let r = 0; r < k; r++) o[q * k + r] = dv[g]((a.byteOffset || 0) + q * tight + r * T.BYTES_PER_ELEMENT, true) / (a.normalized ? m : 1); return o; };
  for (const nd of j.nodes) { if (nd.mesh === undefined) continue; const [tx, ty, tz] = nd.translation || [0, 0, 0], [sx, sy, sz] = nd.scale || [1, 1, 1];
    for (const pr of j.meshes[nd.mesh].primitives) { const p = acc(pr.attributes.POSITION), nn = acc(pr.attributes.NORMAL), id = acc(pr.attributes._ID), ix = acc(pr.indices); const k = p.length / 3;
      for (let i = 0; i < k; i++) { P.push(p[i * 3] * sx + tx, p[i * 3 + 1] * sy + ty, p[i * 3 + 2] * sz + tz); N.push(nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]); ID.push(id[i * 2], id[i * 2 + 1]); }
      for (const q of ix) IX.push(q + nv); nv += k; } }
}
writeFileSync(OUT + ".pos.f32", Float32Array.from(P)); writeFileSync(OUT + ".nor.f32", Float32Array.from(N)); writeFileSync(OUT + ".id.u16", Uint16Array.from(ID)); writeFileSync(OUT + ".idx.u32", Uint32Array.from(IX));
writeFileSync(OUT + ".json", JSON.stringify({ structures: man.structures.filter((s) => s.meshes).map((s) => [s.id, s.meshes]), materials: man.materials }));
console.log("verts", nv, "tris", IX.length / 3);
