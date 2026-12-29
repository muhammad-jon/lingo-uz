import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export { THREE };
export const INK = '#2b2430';

export const mat = (color, { rough = 0.42, metal = 0, clear = 0.35, opacity = 1, glow = 0 } = {}) =>
  new THREE.MeshPhysicalMaterial({
    color,
    roughness: rough,
    metalness: metal,
    clearcoat: clear,
    clearcoatRoughness: 0.35,
    transparent: opacity < 1,
    opacity,
    emissive: glow ? color : '#000',
    emissiveIntensity: glow,
    side: THREE.DoubleSide,
  });
export const gold = () => mat('#ffb931', { rough: 0.26, metal: 0.35, clear: 0.6 });
export const steel = () => mat('#c3cad6', { rough: 0.25, metal: 0.55, clear: 0.6 });

/** Guruhga shakl qo'shadi: add(g, geometriya, material, joyi, burilishi, o'lchami) */
export const add = (g, geo, m, p = [0, 0, 0], r = [0, 0, 0], s = 1) => {
  const mesh = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m);
  mesh.position.set(...p);
  mesh.rotation.set(...r);
  if (Array.isArray(s)) mesh.scale.set(...s);
  else mesh.scale.setScalar(s);
  mesh.castShadow = !mesh.material.transparent;
  mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
};
export const group = (g, p = [0, 0, 0], r = [0, 0, 0], s = 1) => {
  const n = new THREE.Group();
  n.position.set(...p);
  n.rotation.set(...r);
  if (Array.isArray(s)) n.scale.set(...s);
  else n.scale.setScalar(s);
  g.add(n);
  return n;
};
const V = (a) => new THREE.Vector3(...a);
export const sph = (r = 1, ...a) => new THREE.SphereGeometry(r, 48, 32, ...a);
export const box = (w, h, d, r = 0.08) =>
  new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2, h / 2, d / 2));
export const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 12, 24);
export const tor = (R, r, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, 20, 64, arc);
export const tube = (pts, r, closed = false) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), closed), 64, r, 16, closed);
export const lathe = (pts, n = 64) =>
  new THREE.LatheGeometry(
    pts.map(([x, y]) => new THREE.Vector2(x, y)),
    n
  );
/** Silliq profilli idish yoki gavda */
export const turn = (pts) =>
  new THREE.LatheGeometry(
    new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(90),
    72
  );
/** Qirrasi yumaloq silindr */
export const cyl = (rt, rb, h, b = 0.05) => {
  const pts = [[0, -h / 2]];
  for (let i = 0; i <= 6; i++) {
    const a = -Math.PI / 2 + (i / 6) * (Math.PI / 2);
    pts.push([rb - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b]);
  }
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    pts.push([rt - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b]);
  }
  pts.push([0, h / 2]);
  return lathe(pts);
};
/** SVG kabi 2D shakl → qalin 3D */
export const ext = (draw, depth = 0.2, bevel = 0.05) => {
  const s = new THREE.Shape();
  draw(s);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 6,
    curveSegments: 32,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
};
export const poly = (pts, depth, bevel) =>
  ext(
    (s) => {
      pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
      s.closePath();
    },
    depth,
    bevel
  );

/** Yozuvli taxtacha: rasmga chizilgan matn */
export const label = (
  g,
  text,
  w,
  h,
  { bg = null, fg = '#fff', size = 0.62, font = '800 ' } = {},
  p,
  r
) => {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = Math.round((1024 * h) / w);
  const x = c.getContext('2d');
  if (bg) {
    x.fillStyle = bg;
    x.fillRect(0, 0, c.width, c.height);
  }
  x.fillStyle = fg;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  let px = c.height * size;
  x.font = `${font}${px}px Arial`;
  const k = (c.width * 0.9) / x.measureText(text).width;
  if (k < 1) px *= k;
  x.font = `${font}${px}px Arial`;
  x.fillText(text, c.width / 2, c.height / 2 + px * 0.05);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: t, transparent: !bg, roughness: 0.6 });
  return add(g, new THREE.PlaneGeometry(w, h), m, p, r);
};

const SIZE = 512;
let renderer, env;
export function shot({
  build,
  bg = ['#e9f6ee', '#a9ddc0'],
  person = false,
  spin = 0,
  tilt = 0.24,
  fit = 2.02,
  lift = 0,
}) {
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(SIZE * 2, SIZE * 2, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.VSMShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.02;
    env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.05).texture;
  }
  const scene = new THREE.Scene();
  scene.environment = env;
  scene.environmentIntensity = 0.62;
  const g = new THREE.Group();
  build(g);
  g.rotation.y = spin;
  const holder = new THREE.Group();
  holder.add(g);
  scene.add(holder);
  let floor = -1.35;
  if (!person) {
    holder.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(holder, true);
    const s = b.getSize(new THREE.Vector3());
    const c = b.getCenter(new THREE.Vector3());
    const k = fit / Math.max(s.x, s.y + s.z * 0.2);
    holder.scale.setScalar(k);
    holder.position.set(-c.x * k, -c.y * k + lift, -c.z * k);
    floor = (-s.y / 2) * k + lift;
  }
  const cam = new THREE.PerspectiveCamera(22, 1, 0.1, 50);
  const D = 6.5;
  const t = person ? 0.04 : tilt;
  cam.position.set(0, Math.sin(t) * D, Math.cos(t) * D);
  cam.lookAt(0, person ? 0 : -0.04, 0);
  const key = new THREE.DirectionalLight('#fff4e4', 2.5);
  key.position.set(-2.4, 4.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 9;
  key.shadow.blurSamples = 25;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, {
    left: -2.2,
    right: 2.2,
    top: 2.2,
    bottom: -2.2,
    near: 1,
    far: 12,
  });
  const rim = new THREE.DirectionalLight('#dfe9ff', 1.3);
  rim.position.set(3, 2.4, -2.5);
  scene.add(key, rim, new THREE.HemisphereLight('#ffffff', bg[1], 0.55));
  if (!person) {
    const f = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.ShadowMaterial({ color: '#2a2140', opacity: 0.26 })
    );
    f.rotation.x = -Math.PI / 2;
    f.position.y = floor;
    f.receiveShadow = true;
    scene.add(f);
  }
  renderer.render(scene, cam);
  const o = document.createElement('canvas');
  o.width = o.height = SIZE;
  const x = o.getContext('2d');
  const gr = x.createRadialGradient(
    SIZE * 0.42,
    SIZE * 0.3,
    20,
    SIZE * 0.5,
    SIZE * 0.5,
    SIZE * 0.78
  );
  gr.addColorStop(0, bg[0]);
  gr.addColorStop(1, bg[1]);
  x.fillStyle = gr;
  x.fillRect(0, 0, SIZE, SIZE);
  x.imageSmoothingQuality = 'high';
  x.drawImage(renderer.domElement, 0, 0, SIZE, SIZE);
  return o;
}
