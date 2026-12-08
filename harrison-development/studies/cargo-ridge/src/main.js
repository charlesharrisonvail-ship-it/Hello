// Cargo Ridge concept study - procedural 3D scene. Harrison Development.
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
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;
const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 4000);
camera.position.set(100, 36, 150);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 9, 0);
controls.enableDamping = true;
controls.maxPolarAngle = 1.48;
controls.minDistance = 18;
controls.maxDistance = 420;
controls.autoRotate = motionOn;
controls.autoRotateSpeed = 0.35;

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
  let h = -0.055 * z + (fbm(x * 0.015 + 3, z * 0.015 + 7, 3) - 0.5) * 3;
  const m = smooth(190, 620, r);
  // keep a valley open to the south so the homes look down-valley
  const southOpen = 1 - 0.55 * smooth(0.2, 0.9, z / (r + 1)) * smooth(0.0, 0.6, 1 - Math.abs(x) / (r + 1));
  h += m * m * ridged(x * 0.0035 + 11, z * 0.0035 - 5) * 620 * southOpen;
  return h;
}

const TERR = 2600, SEG = 320;
const tGeo = new THREE.PlaneGeometry(TERR, TERR, SEG, SEG);
tGeo.rotateX(-Math.PI / 2);
const tPos = tGeo.attributes.position;
for (let i = 0; i < tPos.count; i++) tPos.setY(i, heightAt(tPos.getX(i), tPos.getZ(i)));
tGeo.computeVertexNormals();
tGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(tPos.count * 3), 3));
const terrain = new THREE.Mesh(tGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
terrain.receiveShadow = true;
scene.add(terrain);

function colorTerrain(winter) {
  const col = tGeo.attributes.color, nrm = tGeo.attributes.normal, c = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i), y = tPos.getY(i), z = tPos.getZ(i);
    const slope = 1 - nrm.getY(i);
    const n = fbm(x * 0.05, z * 0.05, 2);
    if (winter) {
      if (slope > 0.42 && y > 20) c.setRGB(0.30 + n * 0.12, 0.31 + n * 0.12, 0.33 + n * 0.12);
      else c.setRGB(0.86 + n * 0.08, 0.89 + n * 0.07, 0.94 + n * 0.05);
    } else {
      if (y > 300 - n * 60 && slope < 0.5) c.setRGB(0.9, 0.92, 0.95);
      else if (slope > 0.4) c.setRGB(0.34 + n * 0.12, 0.34 + n * 0.1, 0.33 + n * 0.1);
      else if (y > 140) c.setRGB(0.12 + n * 0.06, 0.18 + n * 0.06, 0.11 + n * 0.04);
      else c.setRGB(0.17 + n * 0.08, 0.26 + n * 0.08, 0.12 + n * 0.05);
    }
    col.setXYZ(i, c.r, c.g, c.b);
  }
  col.needsUpdate = true;
}

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, bottom: { value: new THREE.Color() } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, uniforms: skyU,
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(horizon, top, pow(h, 0.55)) : mix(horizon, bottom, min(1.0, -h*4.0)); gl_FragColor = vec4(c,1.0); }'
}));
scene.add(sky);
scene.fog = new THREE.Fog(0xffffff, 520, 2700);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0xdfe9f5, 0x4a5058, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -140, right: 140, top: 140, bottom: -140, near: 10, far: 700 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.4;
scene.add(sun, sun.target);

// ---------- materials ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
const corrugBase = canvasTex(128, 4, (g, w, h) => {
  for (let x = 0; x < w; x++) { const v = 0.5 + 0.5 * Math.sin((x / w) * Math.PI * 2 * 4); const s = Math.round(150 + 105 * v); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(x, 0, 1, h); }
});
const slatBase = canvasTex(4, 128, (g, w, h) => {
  for (let y = 0; y < h; y++) { const p = y % 16; const s = p < 1 ? 60 : 200 + Math.round(40 * Math.sin(y * 1.7)); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(0, y, w, 1); }
});
const matCache = new Map();
const SKINS = {
  steel: { color: 0x2b3035, metal: 0.55, rough: 0.5, tex: 'corrug' },
  graphite: { color: 0x50575e, metal: 0.5, rough: 0.55, tex: 'corrug' },
  cedar: { color: 0x232427, metal: 0.0, rough: 0.85, tex: 'slat' }, // charred cedar (shou sugi ban)
};
function skinMat(skin, L) {
  const key = skin + L.toFixed(2);
  if (matCache.has(key)) return matCache.get(key);
  const s = SKINS[skin];
  const base = s.tex === 'corrug' ? corrugBase : slatBase;
  const map = base.clone(); map.needsUpdate = true;
  if (s.tex === 'corrug') map.repeat.set(L / 1.1, 1); else map.repeat.set(1, 2.9 / 2.4);
  const m = new THREE.MeshStandardMaterial({ color: s.color, map, bumpMap: map, bumpScale: 1.2, metalness: s.metal, roughness: s.rough });
  matCache.set(key, m); return m;
}
const plainSteel = new THREE.MeshStandardMaterial({ color: 0x24282c, metalness: 0.5, roughness: 0.55 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0x2c3d4a, metalness: 0.9, roughness: 0.05, emissive: 0xffb36b, emissiveIntensity: 0 });
const railMat = new THREE.MeshStandardMaterial({ color: 0x9fb4c0, metalness: 0.3, roughness: 0.05, transparent: true, opacity: 0.28 });
const deckMat = new THREE.MeshStandardMaterial({ color: 0x5f5f5d, roughness: 0.9 });
const concreteMat = new THREE.MeshStandardMaterial({ color: 0x8a8d8f, roughness: 0.95 });
const roofTopMat = new THREE.MeshStandardMaterial({ color: 0xf2f5f8, roughness: 0.9 });
const yellowMat = new THREE.MeshStandardMaterial({ color: 0xdfff1a, emissive: 0xdfff1a, emissiveIntensity: 0.15, roughness: 0.4 });
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x5d6064, roughness: 0.95 });
const waterMat = new THREE.MeshStandardMaterial({ color: 0x2a6f7a, emissive: 0x3fc6d6, emissiveIntensity: 0, roughness: 0.15, metalness: 0.2 });
const tubMat = new THREE.MeshStandardMaterial({ color: 0x1c1f22, roughness: 0.6 });
const bulbMat = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffc98a, emissiveIntensity: 0 });

const H = 2.9, W = 2.44, L40 = 12.19;
function mesh(geo, mat, cast = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; }
function boxAt(g, sx, sy, sz, x, y, z, mat, cast = true) { const m = mesh(new THREE.BoxGeometry(sx, sy, sz), mat, cast); m.position.set(x, y, z); g.add(m); return m; }

// A 40-foot high-cube, built along local x, base at y=0.
function container(opts = {}) {
  const { skin = 'steel', glassPX = false, glassNX = false, windows = [], L = L40 } = opts;
  const g = new THREE.Group();
  const side = skinMat(skin, L);
  const m = mesh(new THREE.BoxGeometry(L, H, W), [glassPX ? glassMat : plainSteel, glassNX ? glassMat : plainSteel, plainSteel, plainSteel, side, side]);
  m.position.y = H / 2; g.add(m);
  // end frames + mullions on glass ends
  for (const [on, sx] of [[glassPX, 1], [glassNX, -1]]) {
    if (!on) continue;
    boxAt(g, 0.12, H, 0.14, sx * (L / 2 + 0.02), H / 2, -W / 2 + 0.07, plainSteel);
    boxAt(g, 0.12, H, 0.14, sx * (L / 2 + 0.02), H / 2, W / 2 - 0.07, plainSteel);
    boxAt(g, 0.08, H, 0.06, sx * (L / 2 + 0.03), H / 2, 0, plainSteel);
  }
  // window strips on long sides: {side:+1|-1, x, w, h=2.2, y=0.35}
  for (const w of windows) {
    const h = w.h ?? 2.2, y = w.y ?? 0.35;
    boxAt(g, w.w, h, 0.06, w.x, y + h / 2, w.side * (W / 2 + 0.03), glassMat, false);
    boxAt(g, w.w + 0.16, 0.08, 0.1, w.x, y + h + 0.04, w.side * (W / 2 + 0.05), plainSteel, false);
    boxAt(g, w.w + 0.16, 0.08, 0.1, w.x, y - 0.04, w.side * (W / 2 + 0.05), plainSteel, false);
  }
  return g;
}
function place(parent, obj, x, y, z, rotY = 0) { obj.position.set(x, y, z); obj.rotation.y = rotY; parent.add(obj); return obj; }
// Engineered snow roof floating just above the boxes: steel slab + snow/sod top.
function roofCap(g, sx, sz, x, y, z) {
  boxAt(g, sx, 0.22, sz, x, y + 0.11, z, plainSteel);
  boxAt(g, sx - 0.15, 0.3, sz - 0.15, x, y + 0.37, z, roofTopMat);
}
function rail(g, sx, sz, x, y, z) { boxAt(g, sx, 1.05, sz, x, y + 0.53, z, railMat, false); }
function plinth(g, sx, sz, x, z, depth = 5) { boxAt(g, sx, depth, sz, x, -depth / 2 + 0.05, z, concreteMat); }
function hotTub(g, x, y, z) {
  const t = mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.9, 24), tubMat); t.position.set(x, y + 0.45, z); g.add(t);
  const wtr = mesh(new THREE.CircleGeometry(1.12, 24), waterMat, false); wtr.rotation.x = -Math.PI / 2; wtr.position.set(x, y + 0.91, z); g.add(wtr);
}
const RY = -Math.PI / 2; // turns local +x to face +z (the view)

function buildBunk() {
  const g = new THREE.Group();
  place(g, container({ skin: 'steel', glassPX: true, windows: [{ side: -1, x: 3, w: 3 }] }), 0, 0, -(1.5 + W / 2));
  place(g, container({ skin: 'cedar', glassPX: true, glassNX: true, windows: [{ side: 1, x: -3.6, w: 3.6 }, { side: 1, x: 3.6, w: 3.6 }] }), 0, 0, 1.5 + W / 2);
  boxAt(g, 6, H, 3, 0, H / 2, 0, glassMat);
  boxAt(g, 0.1, 2.3, 1.1, -3.05, 1.15, 0, yellowMat, false);
  roofCap(g, L40 + 1.4, 2 * W + 3 + 1.4, 0, H + 0.08, 0);
  boxAt(g, 12, 0.3, 3, 0, 0.15, 1.5 + W + 1.6, deckMat);
  rail(g, 12, 0.05, 0, 0.3, 1.5 + W + 3.1);
  hotTub(g, 4.6, 0.3, 1.5 + W + 1.6);
  plinth(g, L40, 2 * W + 3, 0, 0);
  return { g, foot: [L40 + 1, 2 * W + 7] };
}
function buildLookout() {
  const g = new THREE.Group();
  place(g, container({ skin: 'graphite', glassPX: true }), 0, 0, -W / 2);
  place(g, container({ skin: 'cedar', glassPX: true, glassNX: true, windows: [{ side: 1, x: -2.4, w: 4.2 }, { side: 1, x: 3.4, w: 3 }] }), 0, 0, W / 2);
  place(g, container({ skin: 'steel', glassPX: true, glassNX: true, windows: [{ side: 1, x: 0, w: 5 }, { side: -1, x: 0, w: 5 }] }), 0, H + 0.05, 0, RY);
  roofCap(g, W + 1.2, L40 + 1.2, 0, 2 * H + 0.12, 0);
  for (const sx of [-1, 1]) {
    const cx = sx * (W / 2 + (L40 / 2 - W / 2) / 2);
    boxAt(g, L40 / 2 - W / 2, 0.12, 2 * W, cx, H + 0.06, 0, deckMat);
    rail(g, L40 / 2 - W / 2, 0.05, cx, H + 0.12, W);
    rail(g, 0.05, 2 * W, sx * L40 / 2, H + 0.12, 0);
  }
  boxAt(g, 0.1, 2.3, 1.1, -L40 / 2 - 0.03, 1.15, -W / 2, yellowMat, false);
  boxAt(g, 0.5, 2 * H + 1.2, 0.5, 3.6, H + 0.6, -W + 0.2, plainSteel);
  plinth(g, L40, 2 * W, 0, 0);
  return { g, foot: [L40 + 1, L40 + 1] };
}
function buildSummit() {
  const g = new THREE.Group();
  place(g, container({ skin: 'cedar', glassPX: true, windows: [{ side: -1, x: 0, w: 4 }] }), -W / 2, 0, 0, RY);
  place(g, container({ skin: 'cedar', glassPX: true, windows: [{ side: 1, x: 1, w: 4 }] }), W / 2, 0, 0, RY);
  place(g, container({ skin: 'graphite', glassPX: true, windows: [{ side: 1, x: 2, w: 5 }] }), W + L40 / 2 + 3, 0, -L40 / 2 + W / 2);
  // two-storey glass stair link
  boxAt(g, 3, 2 * H, 4, W + 1.5, H, -L40 / 2 + W + 2.2, glassMat);
  roofCap(g, 3.6, 4.6, W + 1.5, 2 * H + 0.05, -L40 / 2 + W + 2.2);
  boxAt(g, 0.08, 2.3, 1.1, W + 3.02, 1.15, -L40 / 2 + W + 2.2, yellowMat, false);
  // upper pair cantilevers 4.5 m toward the view
  place(g, container({ skin: 'steel', glassPX: true, glassNX: true, windows: [{ side: 1, x: 2, w: 6 }] }), -W / 2, H + 0.05, 4.5, RY);
  place(g, container({ skin: 'steel', glassPX: true, glassNX: true, windows: [{ side: -1, x: 2, w: 6 }] }), W / 2, H + 0.05, 4.5, RY);
  roofCap(g, 2 * W + 1.4, L40 + 1.4, 0, 2 * H + 0.12, 4.5);
  roofCap(g, L40 + 1, W + 1, W + L40 / 2 + 3, H + 0.08, -L40 / 2 + W / 2);
  rail(g, 2 * W, 0.05, 0, H + 0.1, 4.5 + L40 / 2 + 0.05);
  // grade terrace + hot tub
  boxAt(g, 8, 0.3, 7, W + 4.6, 0.15, 2.5, deckMat);
  hotTub(g, W + 5.2, 0.3, 3.2);
  boxAt(g, 0.6, 2 * H + 2.4, 0.6, -W - 0.4, H + 1.2, -3, plainSteel);
  plinth(g, 2 * W, L40, 0, 0);
  plinth(g, L40, W, W + L40 / 2 + 3, -L40 / 2 + W / 2);
  return { g, foot: [2 * W + L40 + 4, L40 + 9] };
}
function buildLodge() {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) {
    for (const k of [0, 1]) {
      const x = sx * (6 + W / 2 + k * W);
      for (const lvl of [0, 1]) {
        const skin = lvl ? 'steel' : (k ? 'graphite' : 'cedar');
        place(g, container({ skin, glassPX: true, glassNX: lvl === 1, windows: k === 1 ? [{ side: sx === 1 ? 1 : -1, x: 0, w: 6 }] : [] }), x, lvl * (H + 0.05), 0, RY);
      }
    }
    roofCap(g, 2 * W + 1, L40 + 1.2, sx * (6 + W), 2 * H + 0.12, 0);
  }
  // great room: glass walls + timber-and-steel gable
  boxAt(g, 12, 2 * H, L40 - 0.4, 0, H, 0, glassMat);
  const tri = new THREE.Shape(); tri.moveTo(-6, 0); tri.lineTo(6, 0); tri.lineTo(0, 4.6); tri.lineTo(-6, 0);
  const gable = mesh(new THREE.ExtrudeGeometry(tri, { depth: L40 - 0.4, bevelEnabled: false }), glassMat);
  gable.position.set(0, 2 * H, -(L40 - 0.4) / 2); g.add(gable);
  const ang = Math.atan2(4.6, 6), len = Math.hypot(6, 4.6) + 1.4;
  for (const sx of [-1, 1]) {
    const r = mesh(new THREE.BoxGeometry(len, 0.35, L40 + 2), [plainSteel, plainSteel, roofTopMat, deckMat, plainSteel, plainSteel]);
    r.position.set(sx * 3, 2 * H + 2.3 + 0.25, 0); r.rotation.z = -sx * ang; g.add(r);
  }
  boxAt(g, 1.6, 13, 1.6, 0, 6.5, -4.6, stoneMat);
  // terrace, fire pit, tubs
  boxAt(g, 28, 0.3, 7, 0, 0.15, L40 / 2 + 3.5, deckMat);
  const pit = mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.6, 20), stoneMat); pit.position.set(0, 0.6, L40 / 2 + 4); g.add(pit);
  const flame = mesh(new THREE.ConeGeometry(0.6, 1.1, 10), new THREE.MeshBasicMaterial({ color: 0xffa040 }), false); flame.position.set(0, 1.4, L40 / 2 + 4); g.add(flame);
  hotTub(g, -9, 0.3, L40 / 2 + 4); hotTub(g, 9, 0.3, L40 / 2 + 4);
  boxAt(g, 0.1, 2.4, 1.6, 0, 1.2, -(L40 - 0.4) / 2 - 0.06, yellowMat, false);
  plinth(g, 12 + 4 * W * 2, L40, 0, 0);
  return { g, foot: [12 + 8 * W, L40 + 14], flame };
}

// ---------- layout ----------
const homes = [];
const pickables = [];
function siteHome(builder, type, x, z, rotY) {
  const { g, foot, flame } = builder();
  // set the house on its highest footprint corner, concrete plinth fills below
  let top = -Infinity;
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) top = Math.max(top, heightAt(x + dx * foot[0] / 2, z + dz * foot[1] / 2));
  g.position.set(x, top + 0.2, z); g.rotation.y = rotY;
  g.userData.type = type;
  g.traverse(o => { o.userData.home = g; });
  scene.add(g); homes.push({ g, x, z, r: Math.max(foot[0], foot[1]) / 2 + 3 }); pickables.push(g);
  return { g, flame };
}
const face = (x, z) => Math.atan2(-x * 0.15, 1) * 0.6; // slight fan toward the valley
const N = [['summit', -62, -46], ['lookout', -36, -52], ['summit', -10, -56], ['lookout', 16, -54], ['summit', 42, -50], ['lookout', 66, -42]];
const S = [['bunk', -56, 58], ['lookout', -30, 64], ['bunk', -4, 67], ['lookout', 22, 64], ['bunk', 48, 58]];
const E = [['summit', -102, 8], ['summit', 102, 2]];
const B = { bunk: buildBunk, lookout: buildLookout, summit: buildSummit };
for (const [t, x, z] of [...N, ...S, ...E]) siteHome(B[t], t, x, z, face(x, z) + (x < -90 ? 0.5 : x > 90 ? -0.5 : 0));
const lodge = siteHome(buildLodge, 'lodge', 0, 4, 0);

// skating pond
const pondY = heightAt(-40, 10) + 0.06;
const pond = mesh(new THREE.CircleGeometry(11, 40), waterMat, false); pond.rotation.x = -Math.PI / 2; pond.position.set(-40, pondY, 10); scene.add(pond);
const pondRim = mesh(new THREE.RingGeometry(11, 11.8, 40), stoneMat, false); pondRim.rotation.x = -Math.PI / 2; pondRim.position.set(-40, pondY + 0.02, 10); scene.add(pondRim);

// heated lane (stays clear of snow) + lamps
const lanePts = [[0, -30], [45, -28], [80, -10], [80, 24], [44, 40], [0, 42], [-44, 40], [-80, 24], [-84, -10], [-46, -29]].map(([x, z]) => new THREE.Vector3(x, 0, z));
const lane = new THREE.CatmullRomCurve3(lanePts, true, 'centripetal');
const spur = new THREE.CatmullRomCurve3([new THREE.Vector3(80, 0, -10), new THREE.Vector3(120, 0, -22), new THREE.Vector3(170, 0, -26), new THREE.Vector3(260, 0, -10)]);
const laneSamples = [];
function ribbon(curve, n, width, closed) {
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = curve.getPointAt(t % 1), tg = curve.getTangentAt(t % 1);
    const nx = -tg.z, nz = tg.x;
    laneSamples.push(p.clone());
    for (const s of [-1, 1]) { const x = p.x + nx * s * width / 2, z = p.z + nz * s * width / 2; pos.push(x, heightAt(x, z) + 0.12, z); }
    if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x2a2d30, roughness: 0.85, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.receiveShadow = true; scene.add(m);
}
ribbon(lane, 260, 6.5, true);
ribbon(spur, 80, 6.5, false);
const lampGeo = new THREE.CylinderGeometry(0.08, 0.1, 3.6, 6), bulbGeo = new THREE.SphereGeometry(0.22, 8, 6);
for (let i = 0; i < 26; i++) {
  const t = i / 26, p = lane.getPointAt(t), tg = lane.getTangentAt(t), s = i % 2 ? 1 : -1;
  const x = p.x - tg.z * s * 4.4, z = p.z + tg.x * s * 4.4, y = heightAt(x, z);
  const post = mesh(lampGeo, plainSteel); post.position.set(x, y + 1.8, z); scene.add(post);
  const b = mesh(bulbGeo, bulbMat, false); b.position.set(x, y + 3.7, z); scene.add(b);
}
const fireLight = new THREE.PointLight(0xff9a4a, 0, 40, 1.6);
fireLight.position.copy(lodge.g.position).add(new THREE.Vector3(0, 2.2, L40 / 2 + 4)); scene.add(fireLight);
const lodgeGlow = new THREE.PointLight(0xffc27a, 0, 50, 1.4);
lodgeGlow.position.copy(lodge.g.position).add(new THREE.Vector3(0, 5, 2)); scene.add(lodgeGlow);

// ---------- trees ----------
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
const MAXT = 2600;
const trees = new THREE.InstancedMesh(foliageGeo, new THREE.MeshStandardMaterial({ color: 0x24382c, roughness: 0.9, flatShading: true }), MAXT);
const caps = new THREE.InstancedMesh(snowCapGeo, new THREE.MeshStandardMaterial({ color: 0xf3f6f9, roughness: 0.9, flatShading: true }), MAXT);
trees.castShadow = true; trees.receiveShadow = true; caps.castShadow = true;
let tc = 0; const dm = new THREE.Object3D(); const tcol = new THREE.Color();
function clearOf(x, z) {
  for (const h of homes) if ((x - h.x) ** 2 + (z - h.z) ** 2 < (h.r + 2) ** 2) return false;
  if ((x + 40) ** 2 + (z - 10) ** 2 < 15 ** 2) return false;
  for (let i = 0; i < laneSamples.length; i += 2) { const p = laneSamples[i]; if ((x - p.x) ** 2 + (z - p.z) ** 2 < 36) return false; }
  return true;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let a = 0; a < 40000 && tc < MAXT; a++) {
  const r = 30 + Math.pow(rnd(), 0.8) * 760, th = rnd() * Math.PI * 2;
  const x = Math.cos(th) * r, z = Math.sin(th) * r;
  const y = heightAt(x, z);
  if (y > 210 + rnd() * 40) continue;
  const slope = Math.abs(heightAt(x + 3, z) - y) + Math.abs(heightAt(x, z + 3) - y);
  if (slope > 3.2) continue;
  // clustered stands: use noise as density
  const dens = fbm(x * 0.02 + 50, z * 0.02, 2);
  if (r < 140 && dens < 0.48) continue;
  if (r >= 140 && dens < 0.42) continue;
  if (r < 140 && !clearOf(x, z)) continue;
  if (z > 62 && z < 420 && Math.abs(x) < 50 + z * 0.45) continue; // open view meadow down-valley
  const s = 0.75 + rnd() * 0.9;
  dm.position.set(x, y - 0.2, z); dm.rotation.set(0, rnd() * 6.28, 0); dm.scale.set(s, s * (0.9 + rnd() * 0.4), s); dm.updateMatrix();
  trees.setMatrixAt(tc, dm.matrix); caps.setMatrixAt(tc, dm.matrix);
  tcol.setHSL(0.38 + rnd() * 0.05, 0.25, 0.14 + rnd() * 0.08); trees.setColorAt(tc, tcol);
  tc++;
}
trees.count = caps.count = tc;
scene.add(trees, caps);

// ---------- snowfall ----------
const SNOW = 4000, sp = new Float32Array(SNOW * 3);
for (let i = 0; i < SNOW; i++) { sp[i * 3] = (rnd() - 0.5) * 320; sp[i * 3 + 1] = rnd() * 120; sp[i * 3 + 2] = (rnd() - 0.5) * 320; }
const snowGeo = new THREE.BufferGeometry(); snowGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.85, depthWrite: false }));
scene.add(snow);

// ---------- states ----------
const state = { winter: true, dusk: false };
function applyState() {
  const { winter, dusk } = state;
  colorTerrain(winter);
  roofTopMat.color.set(winter ? 0xf2f5f8 : 0x3a5230);
  caps.visible = winter;
  snow.visible = winter && motionOn;
  waterMat.color.set(winter ? 0xcfe3ee : 0x2a5f6e); waterMat.roughness = winter ? 0.25 : 0.1;
  if (dusk) {
    skyU.top.value.set(0x0b1526); skyU.horizon.value.set(winter ? 0x6a5a7a : 0x7a5a5e); skyU.bottom.value.set(0x0d1218);
    scene.fog.color.set(winter ? 0x3a3a52 : 0x3d3540);
    hemi.color.set(0x6f7fa6); hemi.groundColor.set(0x20242a); hemi.intensity = 0.55;
    sun.color.set(0xff9a6a); sun.intensity = 0.55; sun.position.set(-260, 40, -60);
    glassMat.emissiveIntensity = 1.25; bulbMat.emissiveIntensity = 3; waterMat.emissiveIntensity = winter ? 0 : 0.0;
    fireLight.intensity = 60; lodgeGlow.intensity = 90; renderer.toneMappingExposure = 1.15; scene.environmentIntensity = 0.05;
  } else {
    skyU.top.value.set(0x3f78b8); skyU.horizon.value.set(winter ? 0xcfe0ee : 0xc8dbe8); skyU.bottom.value.set(0xe7eef4);
    scene.fog.color.set(winter ? 0xd4e2ee : 0xc9d9e4);
    hemi.color.set(0xdfe9f5); hemi.groundColor.set(winter ? 0x8a929c : 0x4a5040); hemi.intensity = 0.9;
    sun.color.set(0xfff3e2); sun.intensity = 2.3; sun.position.set(140, 190, 120);
    glassMat.emissiveIntensity = 0; bulbMat.emissiveIntensity = 0; fireLight.intensity = 0; lodgeGlow.intensity = 0;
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
const HOMES = window.CARGO_RIDGE_TYPES || {};
function showInfo(type) {
  const d = HOMES[type]; if (!d) return;
  info.innerHTML = `<p class="k">${d.kicker}</p><h3>${d.name}</h3><p>${d.line}</p><ul>${d.facts.map(f => `<li>${f}</li>`).join('')}</ul><button type="button" class="x" aria-label="Close">&times;</button>`;
  info.hidden = false;
  info.querySelector('.x').onclick = () => { info.hidden = true; setHighlight(null); };
}
let highlighted = null;
function setHighlight(type) { highlighted = type; }
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
let downAt = null;
canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', e => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
  const r = canvas.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const hit = ray.intersectObjects(pickables, true)[0];
  if (hit && hit.object.userData.home) { showInfo(hit.object.userData.home.userData.type); setHighlight(hit.object.userData.home.userData.type); }
});
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  canvas.style.cursor = ray.intersectObjects(pickables, true).length ? 'pointer' : 'grab';
});

// camera moves
const views = {
  orbit: { pos: new THREE.Vector3(100, 36, 150), tgt: new THREE.Vector3(0, 9, 0) },
  plan: { pos: new THREE.Vector3(0, 280, 45), tgt: new THREE.Vector3(0, 0, 6) },
  eye: { pos: new THREE.Vector3(24, heightAt(22, 64) + 6.2, 73), tgt: new THREE.Vector3(55, -40, 420) },
  lodge: { pos: new THREE.Vector3(30, 11, 46), tgt: new THREE.Vector3(0, 5, 6) },
};
let tween = null;
function goView(name) {
  const v = views[name]; if (!v) return;
  controls.autoRotate = false;
  if (!motionOn) { camera.position.copy(v.pos); controls.target.copy(v.tgt); controls.update(); return; }
  tween = { t: 0, fromP: camera.position.clone(), fromT: controls.target.clone(), toP: v.pos, toT: v.tgt, resume: name === 'orbit' };
}
document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => {
  const [k, v] = b.dataset.set.split(':'); state[k] = v === 'true'; applyState();
}));
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => goView(b.dataset.view)));
document.querySelectorAll('[data-show]').forEach(b => b.addEventListener('click', () => showInfo(b.dataset.show)));
const pauseBtn = document.getElementById('pause');
function setMotion(on) {
  motionOn = on;
  controls.autoRotate = on && !tween;
  snow.visible = state.winter && on;
  pauseBtn.setAttribute('aria-pressed', String(!on));
  pauseBtn.textContent = on ? 'Pause motion' : 'Play motion';
}
pauseBtn.addEventListener('click', () => setMotion(!motionOn));

function resize() {
  const w = wrap.clientWidth, h = wrap.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

applyState(); setMotion(motionOn); resize();
const clock = new THREE.Clock();
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!visible) return;
  if (tween) {
    tween.t = Math.min(1, tween.t + dt / 1.6);
    const k = tween.t < 0.5 ? 4 * tween.t ** 3 : 1 - (-2 * tween.t + 2) ** 3 / 2;
    camera.position.lerpVectors(tween.fromP, tween.toP, k); controls.target.lerpVectors(tween.fromT, tween.toT, k);
    if (tween.t >= 1) { const r = tween.resume; tween = null; controls.autoRotate = r && motionOn; }
  }
  if (motionOn) {
    if (snow.visible) {
      const p = snowGeo.attributes.position;
      for (let i = 0; i < SNOW; i++) { let y = p.getY(i) - dt * 3.2; if (y < 0) y += 120; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(y * 0.3 + i) * dt * 0.4); }
      p.needsUpdate = true;
    }
    if (state.dusk) { const f = 50 + Math.sin(performance.now() * 0.013) * 8 + Math.sin(performance.now() * 0.031) * 6; fireLight.intensity = f; lodge.flame.scale.y = 0.85 + (f - 50) / 60; }
  }
  controls.update();
  renderer.render(scene, camera);
});
