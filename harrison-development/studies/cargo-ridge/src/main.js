// Cargo Ridge concept study v3 - nine container estates on 10-acre wooded homesites. Harrison Development.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const canvas = document.getElementById('scene');
const wrap = canvas.parentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let motionOn = !reduceMotion;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 12000);
camera.position.set(640, 300, 760);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.maxPolarAngle = 1.48;
controls.minDistance = 15;
controls.maxDistance = 1700;
controls.autoRotate = motionOn;
controls.autoRotateSpeed = 0.3;

// ---------- land: about 960 m x 610 m = 58.6 ha = about 145 acres (nine ~10-acre homesites + commons and forest) ----------
const PX = 480, PZ = 305;

// ---------- noise + terrain ----------
function hash(x, y) { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, o = 4) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s; }
function ridged(x, y) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < 6; i++) { const n = 1 - Math.abs(vnoise(x * f, y * f) * 2 - 1); s += a * n * n; f *= 2.1; a *= 0.5; } return s; }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function heightAt(x, z) {
  const r = Math.hypot(x, z);
  let h = -0.06 * z + (fbm(x * 0.006 + 3, z * 0.006 + 7, 3) - 0.5) * 22 + (fbm(x * 0.02, z * 0.02, 2) - 0.5) * 3;
  // sled hill: a knoll behind the commons, falling south
  h += 20 * Math.exp(-(((x - 207) / 34) ** 2 + ((z + 262) / 46) ** 2));
  const m = smooth(720, 1500, r);
  const southOpen = 1 - 0.55 * smooth(0.2, 0.9, z / (r + 1)) * smooth(0.0, 0.6, 1 - Math.abs(x) / (r + 1));
  h += m * m * ridged(x * 0.003 + 11, z * 0.003 - 5) * 700 * southOpen;
  return h;
}

const TERR = 6400, SEG = 600;
const tGeo = new THREE.PlaneGeometry(TERR, TERR, SEG, SEG);
tGeo.rotateX(-Math.PI / 2);
const tPos = tGeo.attributes.position;
for (let i = 0; i < tPos.count; i++) tPos.setY(i, heightAt(tPos.getX(i), tPos.getZ(i)));
tGeo.computeVertexNormals();
tGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(tPos.count * 3), 3));
const terrain = new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
terrain.receiveShadow = true;
scene.add(terrain);
function colorTerrain(winter) {
  const col = tGeo.attributes.color, nrm = tGeo.attributes.normal, c = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i), y = tPos.getY(i), z = tPos.getZ(i);
    const slope = 1 - nrm.getY(i), n = fbm(x * 0.05, z * 0.05, 2);
    if (winter) {
      if (slope > 0.42 && y > 20) c.setRGB(0.30 + n * 0.12, 0.31 + n * 0.12, 0.33 + n * 0.12);
      else c.setRGB(0.86 + n * 0.08, 0.89 + n * 0.07, 0.94 + n * 0.05);
    } else {
      if (y > 330 - n * 60 && slope < 0.5) c.setRGB(0.9, 0.92, 0.95);
      else if (slope > 0.4) c.setRGB(0.34 + n * 0.12, 0.34 + n * 0.1, 0.33 + n * 0.1);
      else if (y > 150) c.setRGB(0.12 + n * 0.06, 0.18 + n * 0.06, 0.11 + n * 0.04);
      else c.setRGB(0.13 + n * 0.07, 0.19 + n * 0.07, 0.09 + n * 0.04);
    }
    col.setXYZ(i, c.r, c.g, c.b);
  }
  col.needsUpdate = true;
}

// ---------- sky, fog, light ----------
const skyU = { top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, bottom: { value: new THREE.Color() } };
scene.add(new THREE.Mesh(new THREE.SphereGeometry(7600, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, uniforms: skyU,
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(horizon, top, pow(h, 0.55)) : mix(horizon, bottom, min(1.0, -h*4.0)); gl_FragColor = vec4(c,1.0); }'
})));
scene.fog = new THREE.Fog(0xffffff, 2000, 8000);
const hemi = new THREE.HemisphereLight(0xdfe9f5, 0x4a5058, 0.9);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -560, right: 560, top: 420, bottom: -420, near: 10, far: 2400 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.5;
scene.add(hemi, sun, sun.target);

// ---------- materials ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const corrugBase = canvasTex(128, 4, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 0.5 + 0.5 * Math.sin((x / w) * Math.PI * 8); const s = Math.round(150 + 105 * v); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(x, 0, 1, h); } });
const slatBase = canvasTex(4, 128, (g, w, h) => { for (let y = 0; y < h; y++) { const s = y % 16 < 1 ? 60 : 200 + Math.round(40 * Math.sin(y * 1.7)); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(0, y, w, 1); } });
const SKINS = {
  steel: { color: 0x2b3035, metal: 0.55, rough: 0.5, tex: 'corrug' },
  graphite: { color: 0x50575e, metal: 0.5, rough: 0.55, tex: 'corrug' },
  cedar: { color: 0x232427, metal: 0, rough: 0.85, tex: 'slat' },
};
const matCache = new Map();
function skinMat(skin, L) {
  const key = skin + L.toFixed(2);
  if (matCache.has(key)) return matCache.get(key);
  const s = SKINS[skin], map = (s.tex === 'corrug' ? corrugBase : slatBase).clone();
  map.needsUpdate = true;
  if (s.tex === 'corrug') map.repeat.set(L / 1.1, 1); else map.repeat.set(1, 1.2);
  const m = new THREE.MeshStandardMaterial({ color: s.color, map, bumpMap: map, bumpScale: 1.2, metalness: s.metal, roughness: s.rough });
  matCache.set(key, m); return m;
}
const M = (o) => new THREE.MeshStandardMaterial(o);
const plainSteel = M({ color: 0x24282c, metalness: 0.5, roughness: 0.55 });
const glassMat = M({ color: 0x2c3d4a, metalness: 0.9, roughness: 0.05, emissive: 0xffb36b, emissiveIntensity: 0 });
const railMat = M({ color: 0x9fb4c0, metalness: 0.3, roughness: 0.05, transparent: true, opacity: 0.28 });
const deckMat = M({ color: 0x5f5f5d, roughness: 0.9 });
const timberMat = M({ color: 0x7a5f45, roughness: 0.75 });   // warm Douglas-fir beams and soffits
const concreteMat = M({ color: 0x8a8d8f, roughness: 0.95 });
const roofTopMat = M({ color: 0xf2f5f8, roughness: 0.9 });
const yellowMat = M({ color: 0xdfff1a, emissive: 0xdfff1a, emissiveIntensity: 0.15, roughness: 0.4 });
const stoneMat = M({ color: 0x6a6865, roughness: 0.95 });
const waterMat = M({ color: 0x2a6f7a, roughness: 0.15, metalness: 0.2 });
const poolMat = M({ color: 0x2aa7c4, emissive: 0x37d0ff, emissiveIntensity: 0.15, roughness: 0.08 });
const tubMat = M({ color: 0x1c1f22, roughness: 0.6 });
const bulbMat = M({ color: 0x222222, emissive: 0xffc98a, emissiveIntensity: 0 });
const sandMat = M({ color: 0xb9ab95, roughness: 1 });
const laneSnowMat = M({ color: 0xffffff, roughness: 0.7 });
const fenceMat = M({ color: 0x2a2726, roughness: 0.85 });
const flagMat = M({ color: 0xdfff1a, emissive: 0xdfff1a, emissiveIntensity: 0.2 });

const H = 2.9, W = 2.44, L40 = 12.19, RY = -Math.PI / 2;
let containerCount = 0;
function mesh(geo, mat, cast = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; }
function boxAt(g, sx, sy, sz, x, y, z, mat, cast = true) { const m = mesh(new THREE.BoxGeometry(sx, sy, sz), mat, cast); m.position.set(x, y, z); g.add(m); return m; }
function place(parent, obj, x, y, z, rotY = 0) { obj.position.set(x, y, z); obj.rotation.y = rotY; parent.add(obj); return obj; }

// A 40-foot high-cube along local x, base at y = 0.
function container(opts = {}) {
  const { skin = 'steel', gp = false, gn = false, win = [] } = opts;
  containerCount++;
  const g = new THREE.Group(), side = skinMat(skin, L40);
  const m = mesh(new THREE.BoxGeometry(L40, H, W), [gp ? glassMat : plainSteel, gn ? glassMat : plainSteel, plainSteel, plainSteel, side, side]);
  m.position.y = H / 2; g.add(m);
  for (const [on, sx] of [[gp, 1], [gn, -1]]) {
    if (!on) continue;
    boxAt(g, 0.12, H, 0.14, sx * (L40 / 2 + 0.02), H / 2, -W / 2 + 0.07, plainSteel);
    boxAt(g, 0.12, H, 0.14, sx * (L40 / 2 + 0.02), H / 2, W / 2 - 0.07, plainSteel);
    boxAt(g, 0.08, H, 0.06, sx * (L40 / 2 + 0.03), H / 2, 0, plainSteel);
  }
  for (const w of win) {
    const h = w.h ?? 2.2, y = w.y ?? 0.35;
    boxAt(g, w.w, h, 0.06, w.x, y + h / 2, w.s * (W / 2 + 0.03), glassMat, false);
    boxAt(g, w.w + 0.16, 0.08, 0.1, w.x, y + h + 0.04, w.s * (W / 2 + 0.05), plainSteel, false);
  }
  return g;
}
// containers along z (glass end toward the view at +z)
function cz(g, x, y, z, skin, gn = false, win = []) { return place(g, container({ skin, gp: true, gn, win }), x, y, z, RY); }
function cx(g, x, y, z, skin, gp = false, gn = false, win = []) { return place(g, container({ skin, gp, gn, win }), x, y, z, 0); }
function roofCap(g, sx, sz, x, y, z) { boxAt(g, sx, 0.22, sz, x, y + 0.11, z, plainSteel); boxAt(g, sx - 0.15, 0.3, sz - 0.15, x, y + 0.37, z, roofTopMat); boxAt(g, sx + 0.02, 0.1, sz + 0.02, x, y - 0.02, z, timberMat, false); }
function rail(g, sx, sz, x, y, z) { boxAt(g, sx, 1.05, sz, x, y + 0.53, z, railMat, false); }
function plinth(g, sx, sz, x, z, depth = 7) { boxAt(g, sx, depth, sz, x, -depth / 2 + 0.05, z, stoneMat); }
function hotTub(g, x, y, z, r = 1.3) {
  boxAt(g, r * 2.2, 0.9, r * 2.2, x, y + 0.45, z, tubMat);
  boxAt(g, r * 2, 0.06, r * 2, x, y + 0.92, z, poolMat, false);
}
function pool(g, w, d, x, y, z) { boxAt(g, w + 1.2, 0.6, d + 1.2, x, y + 0.3, z, stoneMat); boxAt(g, w, 0.08, d, x, y + 0.6, z, poolMat, false); }
const fires = [];
function firePit(g, x, y, z) {
  const pit = mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.6, 20), stoneMat); pit.position.set(x, y + 0.3, z); g.add(pit);
  const fl = mesh(new THREE.ConeGeometry(0.55, 1.0, 10), new THREE.MeshBasicMaterial({ color: 0xffa040 }), false); fl.position.set(x, y + 1.05, z); g.add(fl);
  fires.push(fl);
}
function gableRoof(g, w, d, eaveY, rise, x, z) {
  const ang = Math.atan2(rise, w / 2), len = Math.hypot(w / 2, rise) + 1.4;
  for (const sx of [-1, 1]) {
    const r = mesh(new THREE.BoxGeometry(len, 0.42, d + 2.4), [plainSteel, plainSteel, roofTopMat, timberMat, plainSteel, plainSteel]);
    r.position.set(x + sx * w / 4, eaveY + rise / 2 + 0.2, z); r.rotation.z = -sx * ang; g.add(r);
  }
  boxAt(g, 0.5, 0.5, d + 2.4, x, eaveY + rise + 0.05, z, timberMat);
}
// Glass-and-timber great room with a steep gable that faces the view.
function pavilion(g, w, d, x, z, { wallH = 2 * H, rise = 5.5, chimney = true, y = 0 } = {}) {
  boxAt(g, w, wallH, d, x, y + wallH / 2, z, glassMat);
  const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, rise); tri.lineTo(-w / 2, 0);
  const gm = mesh(new THREE.ExtrudeGeometry(tri, { depth: d, bevelEnabled: false }), glassMat); gm.position.set(x, y + wallH, z - d / 2); g.add(gm);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) boxAt(g, 0.5, wallH, 0.5, x + sx * (w / 2 - 0.2), y + wallH / 2, z + sz * (d / 2 - 0.2), timberMat);
  for (const k of [-1, 0, 1]) { const hh = wallH + (k === 0 ? rise : rise / 2); boxAt(g, 0.22, hh, 0.24, x + k * w / 4, y + hh / 2, z + d / 2 + 0.06, timberMat, false); }
  boxAt(g, w, 0.3, 0.26, x, y + wallH, z + d / 2 + 0.06, timberMat, false);
  gableRoof(g, w, d, y + wallH, rise, x, z);
  if (chimney) { const ch = wallH + rise + 2.6; boxAt(g, 2, ch, 2, x + w * 0.24, y + ch / 2, z - d * 0.28, stoneMat); }
}

// ---------- the homes ----------
function buildLodgeRes() { // Plan A: 8 containers + great room
  const g = new THREE.Group();
  pavilion(g, 11, L40, 0, 0);
  for (const sx of [-1, 1]) {
    for (const k of [0, 1]) {
      const x = sx * (5.5 + W / 2 + k * W);
      cz(g, x, 0, 0, k ? 'graphite' : 'cedar', false, k ? [{ s: sx, x: 0, w: 6 }] : []);
      cz(g, x, H + 0.05, 1.5, 'steel', true);
    }
    roofCap(g, 2 * W + 1.2, L40 + 1.2, sx * (5.5 + W), 2 * H + 0.12, 1.5);
  }
  boxAt(g, 26, 0.3, 8, 0, 0.15, L40 / 2 + 4, deckMat);
  hotTub(g, 8.5, 0.3, L40 / 2 + 4.5); firePit(g, -6, 0.3, L40 / 2 + 4.5);
  rail(g, 26, 0.05, 0, 0.3, L40 / 2 + 8);
  boxAt(g, 0.1, 2.5, 1.4, -5.56, 1.25, -3, yellowMat, false);
  plinth(g, 11 + 4 * W, L40, 0, 0);
  return { g, foot: [26, 22] };
}
function buildRidge() { // Plan B: 12 containers + great room
  const g = new THREE.Group();
  pavilion(g, 10, L40, 0, 0);
  for (const x of [-6.22, -8.66]) { cz(g, x, 0, 0, 'cedar', false, [{ s: -1, x: 1, w: 5 }]); cz(g, x, H + 0.05, 0, 'steel', true, [{ s: -1, x: 0, w: 6 }]); }
  roofCap(g, 2 * W + 1.2, L40 + 1.2, -7.44, 2 * H + 0.12, 0);
  for (const x of [6.22, 8.66]) { cz(g, x, 0, 0, 'graphite'); cz(g, x, H + 0.05, 5, 'steel', true, [{ s: 1, x: 2, w: 7 }]); }
  roofCap(g, 2 * W + 1.2, L40 + 1.2, 7.44, 2 * H + 0.12, 5);
  rail(g, 2 * W, 0.05, 7.44, H + 0.1, -1.2);
  // garage with guest suite above
  for (const z of [-7.32, -9.76]) { cx(g, -3.5, 0, z, 'graphite'); cx(g, -3.5, H + 0.05, z, 'cedar', true, true, z > -8 ? [] : [{ s: -1, x: 0, w: 7 }]); }
  roofCap(g, L40 + 1.2, 2 * W + 1.2, -3.5, 2 * H + 0.12, -8.54);
  boxAt(g, 0.1, 2.5, 1.4, 2.65, 1.25, -7.32, yellowMat, false);
  // terrace, infinity pool, fire pit, hot tub
  boxAt(g, 32, 0.3, 10, 0, 0.15, L40 / 2 + 5, deckMat);
  pool(g, 15, 4.5, -4, 0.3, L40 / 2 + 6);
  hotTub(g, 7.5, 0.3, L40 / 2 + 7.5); firePit(g, -14, 0.3, L40 / 2 + 5);
  rail(g, 32, 0.05, 0, 0.3, L40 / 2 + 10);
  plinth(g, 20, L40, 0, 0); plinth(g, L40, 2 * W, -3.5, -8.54);
  return { g, foot: [32, 28] };
}
function buildPinnacle() { // Plan C: 16 containers, three storeys + great room
  const g = new THREE.Group();
  const xs = [-3.66, -1.22, 1.22, 3.66];
  xs.forEach((x, i) => cz(g, x, 0, 0, i % 2 ? 'graphite' : 'cedar'));
  xs.forEach((x, i) => cz(g, x, H + 0.05, 4.5, 'steel', true, i === 0 ? [{ s: -1, x: 0, w: 7 }] : i === 3 ? [{ s: 1, x: 0, w: 7 }] : []));
  cx(g, 0, 2 * (H + 0.05), 2.0, 'steel', true, true, [{ s: -1, x: 0, w: 8 }]);
  cx(g, 0, 2 * (H + 0.05), 4.44, 'steel', true, true, [{ s: 1, x: 0, w: 9 }]);
  roofCap(g, L40 + 1.4, 2 * W + 1.4, 0, 3 * H + 0.2, 3.22);
  // roof terrace on level 2, rooftop hot tub
  const ry = 2 * H + 0.12;
  boxAt(g, 4 * W, 0.12, 4.9, 0, ry, 8.1, deckMat);
  rail(g, 4 * W, 0.05, 0, ry, 10.55); rail(g, 0.05, 4.9, -4.88, ry, 8.1); rail(g, 0.05, 4.9, 4.88, ry, 8.1);
  hotTub(g, 2.6, ry, 8.3, 1.1);
  boxAt(g, 4 * W, 0.12, 2.3, 0, ry, -0.5, deckMat);
  // great room to the west, garage/guest wing to the east, guest suite behind
  pavilion(g, 10, L40, -9.9, 0, { rise: 6 });
  for (const x of [6.1, 8.54]) { cz(g, x, 0, -3, 'cedar'); cz(g, x, H + 0.05, -3, 'graphite', true, [{ s: 1, x: 0, w: 6 }]); }
  roofCap(g, 2 * W + 1.2, L40 + 1.2, 7.32, 2 * H + 0.12, -3);
  for (const z of [-7.32, -9.76]) cx(g, 0, 0, z, 'graphite', true, true);
  roofCap(g, L40 + 1.2, 2 * W + 1.2, 0, H + 0.08, -8.54);
  boxAt(g, 0.1, 2.5, 1.4, 6.12, 1.25, -8.54, yellowMat, false);
  // grand terrace and pool
  boxAt(g, 40, 0.3, 11, -3, 0.15, L40 / 2 + 5.5, deckMat);
  pool(g, 18, 5, -8, 0.3, L40 / 2 + 6.5);
  firePit(g, 8, 0.3, L40 / 2 + 7); hotTub(g, 13, 0.3, L40 / 2 + 6);
  rail(g, 40, 0.05, -3, 0.3, L40 / 2 + 11);
  plinth(g, 30, L40, -2, 0); plinth(g, L40, 2 * W, 0, -8.54);
  return { g, foot: [40, 32] };
}
// ---------- the amenities ----------
function buildClub() { // gym, indoor lap pool, spa, outdoor pool
  const g = new THREE.Group();
  boxAt(g, 28, 7, 15, 0, 3.5, 0, glassMat);                 // pool hall
  for (let i = -3; i <= 3; i++) boxAt(g, 0.4, 7, 0.4, i * 4.5, 3.5, 7.6, timberMat, false);
  roofCap(g, 30, 17, 0, 7.05, 0);
  for (const z of [-8.72, -11.16]) for (const x of [-6.6, 6.6]) { cx(g, x, 0, z, 'cedar', false, false, [{ s: -1, x: 0, w: 8 }]); cx(g, x, H + 0.05, z, 'steel', x > 0, x < 0, [{ s: -1, x: 0, w: 9 }]); }
  roofCap(g, 2 * L40 + 2, 2 * W + 1.2, 0, 2 * H + 0.12, -9.94);
  for (const x of [15.4, 17.84]) cz(g, x, 0, -2, 'graphite', true);  // spa: sauna, steam, cold plunge
  roofCap(g, 2 * W + 1.2, L40 + 1.2, 16.62, H + 0.08, -2);
  boxAt(g, 46, 0.3, 14, 0, 0.15, 14.5, deckMat);
  pool(g, 22, 8, -6, 0.3, 14.5);
  hotTub(g, 10, 0.3, 12, 1.5); hotTub(g, 15, 0.3, 16, 1.5);
  firePit(g, 19, 0.3, 11);
  boxAt(g, 0.1, 2.6, 2, -14.06, 1.3, 0, yellowMat, false);
  plinth(g, 32, 28, 1, -3);
  return { g, foot: [46, 34] };
}
function buildRestaurant() { // timber-and-glass dining hall, kitchen wing with rooftop bar
  const g = new THREE.Group();
  pavilion(g, 15, 17, 0, 0, { rise: 7, wallH: 6.2 });
  for (const x of [8.72, 11.16]) { cz(g, x, 0, -2.4, 'graphite'); cz(g, x, H + 0.05, -2.4, 'steel', true, [{ s: 1, x: 0, w: 8 }]); }
  roofCap(g, 2 * W + 1.2, L40 + 1.2, 9.94, 2 * H + 0.12, -2.4);
  for (const z of [-9.72, -12.16]) cx(g, 0, 0, z, 'cedar');      // wine room and stores
  roofCap(g, L40 + 1, 2 * W + 1, 0, H + 0.08, -10.94);
  // rooftop bar on the kitchen wing (front half)
  boxAt(g, 2 * W, 0.12, 4, 9.94, 2 * H + 0.12, 5.9, deckMat);
  rail(g, 2 * W, 0.05, 9.94, 2 * H + 0.12, 7.9);
  boxAt(g, 34, 0.3, 11, 2, 0.15, 14, deckMat);
  for (const x of [-10, 0, 10]) firePit(g, x, 0.3, 15);
  boxAt(g, 0.1, 2.8, 2.2, -7.56, 1.4, -4, yellowMat, false);
  plinth(g, 21, 17, 2, 0);
  return { g, foot: [34, 34] };
}
function buildBarn() { // container stalls under one timber gable, center aisle
  const g = new THREE.Group();
  for (const sx of [-1, 1]) for (const z of [-L40, 0, L40]) {
    place(g, container({ skin: 'cedar' }), sx * 4.22, 0, z, RY);
  }
  // stall windows/dutch doors on both outer walls
  for (const sx of [-1, 1]) for (let i = -7; i <= 7; i++) boxAt(g, 0.06, 1.1, 1.3, sx * 5.48, 1.9, i * 2.4, glassMat, false);
  boxAt(g, 6, 0.1, 3 * L40, 0, 0.05, 0, sandMat, false);
  gableRoof(g, 13, 3 * L40, H + 0.1, 4.6, 0, 0);
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) boxAt(g, 0.45, H + 0.1, 0.45, sx * 3, (H + 0.1) / 2, sz * 1.5 * L40, timberMat);
  boxAt(g, 3.2, 3.2, 0.12, 0, 1.6 + 2.3, 1.5 * L40 + 0.1, timberMat, false); // hay door
  for (const z of [-10, 10]) { // cupolas on the ridge
    boxAt(g, 1.8, 1.6, 1.8, 0, H + 0.1 + 4.6 + 0.8, z, glassMat);
    const cap = mesh(new THREE.ConeGeometry(1.6, 1.4, 4), plainSteel); cap.rotation.y = Math.PI / 4; cap.position.set(0, H + 0.1 + 4.6 + 2.3, z); g.add(cap);
  }
  plinth(g, 11, 3 * L40, 0, 0, 3);
  return { g, foot: [14, 38] };
}
function buildHut() { // warming hut at the top of the sled hill
  const g = new THREE.Group();
  cx(g, 0, 0, 0, 'cedar', true, true, [{ s: 1, x: 0, w: 6 }]);
  gableRoof(g, W + 1, L40, H + 0.05, 2.2, 0, 0);
  g.children.slice(-3).forEach(o => { o.rotation.y = Math.PI / 2; o.position.set(o.position.z, o.position.y, o.position.x); });
  boxAt(g, 14, 0.3, 4, 0, 0.15, 3.4, deckMat); firePit(g, 4, 0.3, 3.6);
  plinth(g, L40, W, 0, 0, 4);
  return { g, foot: [14, 8] };
}
function buildGate() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) boxAt(g, 1.6, 4.4, 1.6, 0, 2.2, s * 6, stoneMat);
  boxAt(g, 0.3, 0.5, 13.6, 0, 4.6, 0, timberMat);
  const gh = cz(g, -9, 0, 9.5, 'cedar'); gh.rotation.y = Math.PI; // gatehouse
  roofCap(g, W + 1, L40 + 1, -9, H + 0.08, 9.5);
  plinth(g, W, L40, -9, 9.5, 4);
  return { g, foot: [6, 14] };
}

// ---------- layout: nine homesites of about 10 acres each, in the trees ----------
const homes = [], pickables = [];
function site(builder, type, x, z, rotY = 0) {
  const { g, foot } = builder();
  let top = -Infinity;
  const c = Math.cos(rotY), s = Math.sin(rotY);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) {
    const lx = dx * foot[0] / 2, lz = dz * foot[1] / 2;
    top = Math.max(top, heightAt(x + lx * c + lz * s, z - lx * s + lz * c));
  }
  g.position.set(x, top + 0.2, z); g.rotation.y = rotY;
  g.userData.type = type;
  g.traverse(o => { o.userData.home = g; });
  scene.add(g); homes.push({ g, x, z, r: Math.hypot(foot[0], foot[1]) / 2 + 2, type }); pickables.push(g);
  return g;
}
const HOMESITES = [
  ['pinnacle', -390, -175, 0.25], ['pinnacle', -170, -215, 0.05], ['pinnacle', 40, -235, -0.15],
  ['ridge', -300, 10, 0.2], ['ridge', -80, -25, -0.1], ['ridge', 120, 25, -0.3], ['ridge', -400, 215, 0.35],
  ['lodge', -190, 230, 0.05], ['lodge', 20, 205, -0.25],
];
const BUILD = { pinnacle: buildPinnacle, ridge: buildRidge, lodge: buildLodgeRes };
const homeGroups = HOMESITES.map(([t, x, z, r]) => site(BUILD[t], t, x, z, r));
// the commons, by the entrance
const club = site(buildClub, 'club', 310, 30, -0.1);
const rest = site(buildRestaurant, 'restaurant', 245, -45, 0.15);
const barn = site(buildBarn, 'stables', 385, -135, 0.1);
const hut = site(buildHut, 'sled', 212, -278, 0);
site(buildGate, 'gate', 470, 64, 0);
window.__containers = containerCount;
window.__homesites = HOMESITES.map(([t, x, z]) => [t, x, z]);

// skating pond on the commons
const PONDX = 345, PONDZ = 135;
let pondY = -Infinity;
for (let a = 0; a < 16; a++) pondY = Math.max(pondY, heightAt(PONDX + 15 * Math.cos(a / 16 * 6.283), PONDZ + 15 * Math.sin(a / 16 * 6.283)));
const rim = mesh(new THREE.CylinderGeometry(15, 15, 8, 48), stoneMat, false); rim.position.set(PONDX, pondY + 0.25 - 4, PONDZ); scene.add(rim);
const pond = mesh(new THREE.CircleGeometry(14, 48), waterMat, false); pond.rotation.x = -Math.PI / 2; pond.position.set(PONDX, pondY + 0.27, PONDZ); scene.add(pond);

// ---------- one winding estate road and long private drives (no street lights, no ring road) ----------
const laneSamples = [];
const asphalt = M({ color: 0x2a2d30, roughness: 0.85, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
const gravel = M({ color: 0x6d6a66, roughness: 0.95, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
function ribbon(curve, n, width, mat = asphalt, lift = 0.3, track = true) {
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = curve.getPointAt(Math.min(t, 0.99999)), tg = curve.getTangentAt(Math.min(t, 0.99999));
    if (track) laneSamples.push(p.clone());
    for (const s of [-1, 1]) { const x = p.x - tg.z * s * width / 2, z = p.z + tg.x * s * width / 2; pos.push(x, heightAt(x, z) + lift, z); }
    if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; scene.add(m); return m;
}
const V = (x, z) => new THREE.Vector3(x, 0, z);
const spine = new THREE.CatmullRomCurve3([V(760, 110), V(560, 75), V(470, 64), V(395, 72), V(330, 88), V(250, 70), V(185, 98), V(95, 112), V(10, 95), V(-90, 112), V(-190, 96), V(-285, 118), V(-380, 96), V(-470, 70)], false, 'centripetal');
const north = new THREE.CatmullRomCurve3([V(185, 98), V(172, 30), V(140, -50), V(70, -105), V(-30, -100), V(-120, -125), V(-230, -112), V(-330, -96), V(-420, -80)], false, 'centripetal');
ribbon(spine, 700, 7); ribbon(north, 520, 6);
const roadPts = [...spine.getSpacedPoints(500), ...north.getSpacedPoints(400)];
function drive(x, z, mat = gravel) {
  let best = roadPts[0], d = Infinity;
  for (const p of roadPts) { const dd = (p.x - x) ** 2 + (p.z - z) ** 2; if (dd < d) { d = dd; best = p; } }
  const mid = V((x + best.x) / 2, (z + best.z) / 2), len = Math.sqrt(d);
  const nx = -(best.z - z) / len, nz = (best.x - x) / len, bend = len * 0.18 * (x > 0 ? 1 : -1);
  const c = new THREE.CatmullRomCurve3([V(x, z), V(mid.x + nx * bend, mid.z + nz * bend), best]);
  ribbon(c, Math.ceil(len / 2.5), 4.2, mat);
}
for (const [, x, z] of HOMESITES) drive(x, z + 14);
drive(310, 30); drive(245, -45); drive(385, -135); drive(212, -262);
const lampGeo = new THREE.CylinderGeometry(0.08, 0.1, 3.6, 6), bulbGeo = new THREE.SphereGeometry(0.22, 8, 6);
function lamp(x, z) { const y = heightAt(x, z); const p = mesh(lampGeo, plainSteel); p.position.set(x, y + 1.8, z); scene.add(p); const b = mesh(bulbGeo, bulbMat, false); b.position.set(x, y + 3.7, z); scene.add(b); }
for (const [x, z] of [[476, 52], [476, 76], [300, 50], [260, -25], [330, 52]]) lamp(x, z); // lamps only at the gate and the commons

// ---------- equestrian: arena and paddock fences only (no perimeter fence) ----------
const posts = [], rails = [];
function fenceLine(a, b, step = 3.4, yFn = heightAt) {
  const n = Math.max(1, Math.ceil(a.distanceTo(b) / step));
  let prev = null;
  for (let i = 0; i <= n; i++) {
    const x = a.x + (b.x - a.x) * i / n, z = a.z + (b.z - a.z) * i / n, y = yFn(x, z);
    posts.push([x, y, z]);
    if (prev) for (const hh of [0.65, 1.2]) rails.push([prev[0], prev[1] + hh, prev[2], x, y + hh, z]);
    prev = [x, y, z];
  }
}
function fenceRect(cxp, czp, w, d, yFn) {
  const a = V(cxp - w / 2, czp - d / 2), b = V(cxp + w / 2, czp - d / 2), c = V(cxp + w / 2, czp + d / 2), e = V(cxp - w / 2, czp + d / 2);
  fenceLine(a, b, 3.4, yFn); fenceLine(b, c, 3.4, yFn); fenceLine(c, e, 3.4, yFn); fenceLine(e, a, 3.4, yFn);
}
function flatPad(cxp, czp, w, d, mat) {
  let top = -Infinity; for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) top = Math.max(top, heightAt(cxp + dx * w / 2, czp + dz * d / 2));
  const g = new THREE.Group(); boxAt(g, w, 0.3, d, 0, 0.15, 0, mat, false); plinth(g, w, d, 0, 0, 6);
  g.position.set(cxp, top, czp); scene.add(g); return top + 0.3;
}
const ARENA = [425, -85, 44, 22], PADDOCK = [330, -195, 80, 50];
const arenaY = flatPad(ARENA[0], ARENA[1], ARENA[2], ARENA[3], sandMat);
fenceRect(ARENA[0], ARENA[1], ARENA[2], ARENA[3], () => arenaY);
fenceRect(PADDOCK[0], PADDOCK[1], PADDOCK[2], PADDOCK[3], heightAt);
const postMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 1.5, 0.2), fenceMat, posts.length);
const railMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.14, 1), fenceMat, rails.length);
const dm = new THREE.Object3D();
posts.forEach(([x, y, z], i) => { dm.position.set(x, y + 0.7, z); dm.rotation.set(0, 0, 0); dm.scale.set(1, 1, 1); dm.updateMatrix(); postMesh.setMatrixAt(i, dm.matrix); });
rails.forEach(([x1, y1, z1, x2, y2, z2], i) => {
  dm.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2); dm.scale.set(1, 1, 1); dm.lookAt(x2, y2, z2);
  dm.scale.set(1, 1, Math.hypot(x2 - x1, y2 - y1, z2 - z1)); dm.updateMatrix(); railMesh.setMatrixAt(i, dm.matrix);
});
postMesh.castShadow = railMesh.castShadow = true;
scene.add(postMesh, railMesh);
function horse(color, x, z, rot, y = heightAt(x, z)) {
  const g = new THREE.Group(), m = M({ color, roughness: 0.7 }), dark = M({ color: 0x1a1513, roughness: 0.8 });
  boxAt(g, 2.0, 0.85, 0.72, 0, 1.5, 0, m);
  const neck = boxAt(g, 0.42, 1.0, 0.42, 0.92, 2.05, 0, m); neck.rotation.z = -0.6;
  const head = boxAt(g, 0.7, 0.34, 0.34, 1.42, 2.42, 0, m); head.rotation.z = -0.35;
  for (const [lx, lz] of [[0.78, 0.24], [0.78, -0.24], [-0.78, 0.24], [-0.78, -0.24]]) boxAt(g, 0.16, 1.1, 0.16, lx, 0.55, lz, m);
  const tail = boxAt(g, 0.14, 0.9, 0.14, -1.08, 1.3, 0, dark); tail.rotation.z = 0.3;
  const mane = boxAt(g, 0.12, 0.8, 0.1, 0.78, 2.2, 0, dark); mane.rotation.z = -0.6;
  g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
}
[[0x5a3a26, 312, -200, 0.4], [0x1e1a18, 340, -185, 2.2], [0x8a8580, 355, -210, -0.8], [0x6b4a30, 320, -178, 3.6], [0x3b2a1e, 418, -88, 0.1], [0x8a8580, 433, -80, 2.8]]
  .forEach(([c, x, z, r]) => horse(c, x, z, r, z > -100 ? arenaY : undefined));

// ---------- sled hill: groomed lanes, flags, magic-carpet lift ----------
const sledLanes = [];
for (let k = 0; k < 4; k++) {
  const x = 190 + k * 7;
  sledLanes.push(ribbon(new THREE.LineCurve3(V(x, -265), V(x + 3, -195)), 50, 4.2, laneSnowMat, 0.1, true));
  for (let j = 0; j < 8; j++) {
    const fx = x + 2.4 + j * 0.4, fz = -262 + j * 8.5, fy = heightAt(fx, fz);
    const pole = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 5), plainSteel); pole.position.set(fx, fy + 0.8, fz); scene.add(pole);
    const fl = mesh(new THREE.BoxGeometry(0.03, 0.35, 0.5), flagMat, false); fl.position.set(fx, fy + 1.4, fz + 0.25); scene.add(fl);
  }
}
ribbon(new THREE.LineCurve3(V(225, -262), V(225, -198)), 50, 1.4, M({ color: 0x1b1d20, roughness: 0.6 }), 0.25, true);

// ---------- forest: spruce and fir, with aspen groves; each homesite sits in its own clearing ----------
const foliageGeo = mergeGeometries([
  new THREE.CylinderGeometry(0.22, 0.3, 2.4, 6).translate(0, 1.2, 0),
  new THREE.ConeGeometry(2.3, 4.2, 7).translate(0, 3.8, 0),
  new THREE.ConeGeometry(1.8, 3.6, 7).translate(0, 5.8, 0),
  new THREE.ConeGeometry(1.15, 3.0, 7).translate(0, 7.7, 0),
]);
const snowCapGeo = mergeGeometries([
  new THREE.ConeGeometry(1.9, 1.6, 7).translate(0, 4.6, 0),
  new THREE.ConeGeometry(1.45, 1.4, 7).translate(0, 6.6, 0),
  new THREE.ConeGeometry(0.85, 1.6, 7).translate(0, 8.5, 0),
]);
const MAXT = 11000, MAXA = 3000;
const trees = new THREE.InstancedMesh(foliageGeo, M({ color: 0x24382c, roughness: 0.9, flatShading: true }), MAXT);
const caps = new THREE.InstancedMesh(snowCapGeo, M({ color: 0xf3f6f9, roughness: 0.9, flatShading: true }), MAXT);
const aspenTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.18, 7, 5).translate(0, 3.5, 0), M({ color: 0xd9d6cf, roughness: 0.8 }), MAXA);
const aspenCrowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.7, 0).scale(1, 1.6, 1).translate(0, 7.2, 0), M({ color: 0x7f9a3a, roughness: 0.85, flatShading: true }), MAXA);
trees.castShadow = caps.castShadow = aspenTrunks.castShadow = aspenCrowns.castShadow = true; trees.receiveShadow = true;
const pads = [[ARENA[0], ARENA[1], 26, 15], [PADDOCK[0], PADDOCK[1], 42, 27], [PONDX, PONDZ, 20, 20], [207, -235, 26, 48]];
function clearOf(x, z) {
  for (const h of homes) {
    const dx = x - h.x, dz = z - h.z, rr = h.r + (h.type === 'gate' ? 4 : 16);
    if (dx * dx + dz * dz < rr * rr) return false;
    if (BUILD[h.type] && dz > 0 && dz < 110 && Math.abs(dx) < 22 + dz * 0.45) return false; // each home keeps its own view meadow
  }
  for (const [px, pz, hx, hz] of pads) if (Math.abs(x - px) < hx && Math.abs(z - pz) < hz) return false;
  for (let i = 0; i < laneSamples.length; i += 2) { const p = laneSamples[i]; if ((x - p.x) ** 2 + (z - p.z) ** 2 < 30) return false; }
  return true;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let tc = 0, ac = 0; const tcol = new THREE.Color();
for (let a = 0; a < 200000 && tc < MAXT; a++) {
  const r = 30 + Math.pow(rnd(), 0.8) * 1500, th = rnd() * Math.PI * 2;
  const x = Math.cos(th) * r * 1.15, z = Math.sin(th) * r * 0.85, y = heightAt(x, z);
  if (y > 260 + rnd() * 50) continue;
  if (Math.abs(heightAt(x + 3, z) - y) + Math.abs(heightAt(x, z + 3) - y) > 3.4) continue;
  const near = Math.abs(x) < 640 && Math.abs(z) < 420;
  if (fbm(x * 0.012 + 50, z * 0.012, 2) < (near ? 0.36 : 0.44)) continue;
  if (near && !clearOf(x, z)) continue;
  if (z > 330 && z < 1300 && Math.abs(x + 40) < 140 + (z - 330) * 0.45) continue; // the long view down-valley stays open
  const s = 0.8 + rnd() * 1.1;
  const aspen = near && fbm(x * 0.015 - 9, z * 0.015 + 4, 2) > 0.56 && ac < MAXA;
  dm.position.set(x, y - 0.2, z); dm.rotation.set(0, rnd() * 6.28, 0); dm.scale.set(s, s * (0.9 + rnd() * 0.4), s); dm.updateMatrix();
  if (aspen) { aspenTrunks.setMatrixAt(ac, dm.matrix); aspenCrowns.setMatrixAt(ac, dm.matrix); ac++; continue; }
  trees.setMatrixAt(tc, dm.matrix); caps.setMatrixAt(tc, dm.matrix);
  tcol.setHSL(0.38 + rnd() * 0.05, 0.25, 0.14 + rnd() * 0.08); trees.setColorAt(tc, tcol);
  tc++;
}
trees.count = caps.count = tc; aspenTrunks.count = aspenCrowns.count = ac;
window.__trees = [tc, ac];
scene.add(trees, caps, aspenTrunks, aspenCrowns);

// ---------- snowfall ----------
const SNOW = 6000, sp = new Float32Array(SNOW * 3);
for (let i = 0; i < SNOW; i++) { sp[i * 3] = (rnd() - 0.5) * 420; sp[i * 3 + 1] = rnd() * 140; sp[i * 3 + 2] = (rnd() - 0.5) * 420; }
const snowGeo = new THREE.BufferGeometry(); snowGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.4, transparent: true, opacity: 0.85, depthWrite: false }));
scene.add(snow);

// ---------- warm lights at dusk ----------
const glows = [];
function glow(g, dx, dy, dz, power, dist = 55) { const l = new THREE.PointLight(0xffb870, 0, dist, 1.5); l.position.copy(g.position).add(new THREE.Vector3(dx, dy, dz)); scene.add(l); glows.push([l, power]); }
glow(rest, 0, 5, 12, 130); glow(club, 0, 4, 12, 110); glow(rest, 0, 6, 0, 90); glow(club, 0, 5, 0, 70);
for (const g of homeGroups) { glow(g, 0, 4, 10, 70, 45); glow(g, -6, 3, 0, 40, 35); }

// ---------- states ----------
const state = { winter: true, dusk: false };
function applyState() {
  const { winter, dusk } = state;
  colorTerrain(winter);
  roofTopMat.color.set(winter ? 0xf2f5f8 : 0x3a3f44);
  caps.visible = winter;
  aspenCrowns.visible = !winter;
  snow.visible = winter && motionOn;
  waterMat.color.set(winter ? 0xcfe3ee : 0x2a5f6e); waterMat.roughness = winter ? 0.25 : 0.1;
  laneSnowMat.color.set(winter ? 0xffffff : 0x4f6e34);
  sandMat.color.set(0xb9ab95);
  if (dusk) {
    skyU.top.value.set(0x0b1526); skyU.horizon.value.set(winter ? 0x6a5a7a : 0x7a5a5e); skyU.bottom.value.set(0x0d1218);
    scene.fog.color.set(winter ? 0x3a3a52 : 0x3d3540);
    hemi.color.set(0x6f7fa6); hemi.groundColor.set(0x20242a); hemi.intensity = 0.55;
    sun.color.set(0xff9a6a); sun.intensity = 0.55; sun.position.set(-900, 135, -240);
    glassMat.emissiveIntensity = 1.25; bulbMat.emissiveIntensity = 3; poolMat.emissiveIntensity = 1.1;
    glows.forEach(([l, p]) => { l.intensity = p; });
    renderer.toneMappingExposure = 1.15; scene.environmentIntensity = 0.05;
  } else {
    skyU.top.value.set(0x3f78b8); skyU.horizon.value.set(winter ? 0xcfe0ee : 0xc8dbe8); skyU.bottom.value.set(0xe7eef4);
    scene.fog.color.set(winter ? 0xd4e2ee : 0xc9d9e4);
    hemi.color.set(0xdfe9f5); hemi.groundColor.set(winter ? 0x8a929c : 0x4a5040); hemi.intensity = 0.9;
    sun.color.set(0xfff3e2); sun.intensity = 2.3; sun.position.set(510, 690, 450);
    glassMat.emissiveIntensity = 0; bulbMat.emissiveIntensity = 0; poolMat.emissiveIntensity = 0.15;
    glows.forEach(([l]) => { l.intensity = 0; });
    renderer.toneMappingExposure = winter ? 0.82 : 0.85; scene.environmentIntensity = 0.35;
  }
  sun.target.position.set(0, 0, 0);
  document.querySelectorAll('[data-set]').forEach(b => {
    const [k, v] = b.dataset.set.split(':');
    b.setAttribute('aria-pressed', String(String(state[k]) === v));
  });
}

// ---------- UI ----------
const info = document.getElementById('info');
const TYPES = window.CARGO_RIDGE_TYPES || {};
function showInfo(type) {
  const d = TYPES[type]; if (!d) return;
  info.innerHTML = `<p class="k">${d.kicker}</p><h3>${d.name}</h3><p>${d.line}</p><ul>${d.facts.map(f => `<li>${f}</li>`).join('')}</ul><button type="button" class="x" aria-label="Close">&times;</button>`;
  info.hidden = false;
  info.querySelector('.x').onclick = () => { info.hidden = true; };
}
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
function pick(e) {
  const r = canvas.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  return ray.intersectObjects(pickables, true)[0];
}
let downAt = null;
canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', e => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
  const hit = pick(e);
  if (hit && hit.object.userData.home) showInfo(hit.object.userData.home.userData.type);
});
canvas.addEventListener('pointermove', e => { canvas.style.cursor = pick(e) ? 'pointer' : 'grab'; });

const at = (x, z, dy) => heightAt(x, z) + dy;
const views = {
  orbit: { pos: new THREE.Vector3(640, 300, 760), tgt: new THREE.Vector3(-20, 0, 0) },
  plan: { pos: new THREE.Vector3(0, 1250, 140), tgt: new THREE.Vector3(0, 0, 10) },
  home: { pos: new THREE.Vector3(-52, at(-52, 40, 0) + 9, 40), tgt: new THREE.Vector3(-80, at(-80, -25, 0) + 5, -22) },
  roof: { pos: new THREE.Vector3(-168, at(-170, -215, 0) + 10.5, -205), tgt: new THREE.Vector3(-140, 0, 300) },
  village: { pos: new THREE.Vector3(400, at(400, 130, 0) + 45, 150), tgt: new THREE.Vector3(285, 4, -5) },
  stables: { pos: new THREE.Vector3(480, at(480, -30, 0) + 32, -25), tgt: new THREE.Vector3(385, 2, -140) },
  sled: { pos: new THREE.Vector3(255, at(255, -150, 0) + 30, -150), tgt: new THREE.Vector3(205, 10, -245) },
};
let tween = null;
function goView(name) {
  const v = views[name]; if (!v) return;
  controls.autoRotate = false;
  if (!motionOn) { camera.position.copy(v.pos); controls.target.copy(v.tgt); controls.update(); return; }
  tween = { t: 0, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: v.pos, toT: v.tgt, resume: name === 'orbit' };
}
document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { const [k, v] = b.dataset.set.split(':'); state[k] = v === 'true'; applyState(); }));
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => goView(b.dataset.view)));
const SHOW_VIEW = { stables: 'stables', sled: 'sled', restaurant: 'village', club: 'village', ridge: 'home', pinnacle: 'roof' };
document.querySelectorAll('[data-show]').forEach(b => b.addEventListener('click', () => { showInfo(b.dataset.show); if (SHOW_VIEW[b.dataset.show]) goView(SHOW_VIEW[b.dataset.show]); }));
const pauseBtn = document.getElementById('pause');
function setMotion(on) {
  motionOn = on; controls.autoRotate = on && !tween; snow.visible = state.winter && on;
  pauseBtn.setAttribute('aria-pressed', String(!on)); pauseBtn.textContent = on ? 'Pause motion' : 'Play motion';
}
pauseBtn.addEventListener('click', () => setMotion(!motionOn));
function resize() { const w = wrap.clientWidth, h = wrap.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
window.addEventListener('resize', resize);

applyState(); setMotion(motionOn); resize();
const clock = new THREE.Clock();
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
let dirty = true;
window.__h = heightAt;
window.__view = (p, t) => { tween = null; controls.autoRotate = false; camera.position.set(...p); controls.target.set(...t); controls.update(); dirty = true; };
controls.addEventListener('change', () => { dirty = true; });
window.addEventListener('resize', () => { dirty = true; });
document.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { dirty = true; }));
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!visible) return;
  if (!motionOn && !tween && !dirty) { controls.update(); return; }
  dirty = false;
  if (tween) {
    tween.t = Math.min(1, tween.t + dt / 1.8);
    const k = tween.t < 0.5 ? 4 * tween.t ** 3 : 1 - (-2 * tween.t + 2) ** 3 / 2;
    camera.position.lerpVectors(tween.fromP, tween.toP, k); controls.target.lerpVectors(tween.fromT, tween.toT, k);
    if (tween.t >= 1) { const r = tween.resume; tween = null; controls.autoRotate = r && motionOn; }
  }
  if (motionOn) {
    if (snow.visible) {
      const p = snowGeo.attributes.position;
      for (let i = 0; i < SNOW; i++) { let y = p.getY(i) - dt * 3.2; if (y < 0) y += 140; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(y * 0.3 + i) * dt * 0.4); }
      p.needsUpdate = true;
    }
    const tt = performance.now();
    fires.forEach((f, i) => { f.scale.y = 0.85 + 0.2 * Math.sin(tt * 0.013 + i) + 0.1 * Math.sin(tt * 0.031 + i * 2); });
  }
  snow.position.set(controls.target.x, controls.target.y - 10, controls.target.z);
  controls.update();
  renderer.render(scene, camera);
});
