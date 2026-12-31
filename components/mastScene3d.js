// Adegan tiang kapal dalam 3D. Dimuat terpisah oleh MastScene.js, jadi three.js
// tidak membebani pemuatan awal halaman.
//
// Sumbu: haluan kapal ke +X, atas ke +Y, sisi yang menghadap kamera ke +Z.
// Garis air berada di y = 0.
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Quaternion,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const { lerp, smoothstep, smootherstep, degToRad } = MathUtils;
const UP = new Vector3(0, 1, 0);

// Dudukan terminal di puncak tiang, relatif terhadap kapal.
const MOUNT = new Vector3(8, 19.6, 0);

const FOV = 34;

function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// Silinder yang membentang di antara dua titik.
function strut(from, to, radius, material) {
  const a = new Vector3(...from);
  const b = new Vector3(...to);
  const m = mesh(new CylinderGeometry(radius, radius, a.distanceTo(b), 12), material);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, b.sub(a).normalize());
  return m;
}

/* ---------- Kapal ---------- */

const hullX = (t) => -26 + 52 * t;
const deckY = (t) => lerp(2.7, 4.7, smootherstep(t, 0.48, 0.57)) + 2 * smoothstep(t, 0.76, 1.05);
const halfBeam = (t) => {
  const stern = lerp(5.3, 6, smoothstep(t, 0, 0.2));
  return t < 0.6 ? stern : stern * Math.max(0, 1 - Math.pow((t - 0.6) / 0.4, 2.3));
};

function hullPoint(t, v, side) {
  // v = 0 di bawah air, v = 1 di tepi geladak. Haluan condong ke depan di bagian atas.
  const top = deckY(t);
  const y = lerp(-2.4, top, v);
  const rake = 6.5 * (1 - v) * smoothstep(t, 0.55, 1);
  const flare = lerp(0.76, 1, Math.pow(v, 0.7));
  return [hullX(t) - rake, y, side * halfBeam(t) * flare];
}

function hullGeometry() {
  const cols = 90;
  const rows = 12;
  const position = [];
  const index = [];
  for (const side of [1, -1]) {
    const base = position.length / 3;
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) position.push(...hullPoint(i / cols, j / rows, side));
    }
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const a = base + i * (rows + 1) + j;
        const b = a + rows + 1;
        if (side > 0) index.push(a, b, a + 1, b, b + 1, a + 1);
        else index.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  // Buritan rata.
  const stern = position.length / 3;
  for (let j = 0; j <= rows; j++) {
    position.push(...hullPoint(0, j / rows, 1), ...hullPoint(0, j / rows, -1));
  }
  for (let j = 0; j < rows; j++) {
    const a = stern + j * 2;
    index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function deckGeometry() {
  const cols = 90;
  const position = [];
  const index = [];
  for (let i = 0; i <= cols; i++) {
    const t = i / cols;
    const y = deckY(t) - 0.35;
    position.push(hullX(t), y, halfBeam(t) * 0.985, hullX(t), y, -halfBeam(t) * 0.985);
    if (i < cols) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function hullStripe(side, material) {
  const points = [];
  for (let i = 0; i <= 80; i++) {
    const [x, y, z] = hullPoint((i / 80) * 0.985, 0.86, side);
    points.push(new Vector3(x, y, z + side * 0.03));
  }
  return new Mesh(new TubeGeometry(new CatmullRomCurve3(points), 200, 0.085, 8), material);
}

function railing(points, material, group) {
  points.forEach((p, i) => {
    group.add(strut(p, [p[0], p[1] + 1, p[2]], 0.035, material));
    const next = points[i + 1];
    if (!next) return;
    for (const h of [0.5, 1]) {
      group.add(strut([p[0], p[1] + h, p[2]], [next[0], next[1] + h, next[2]], 0.03, material));
    }
  });
}

function ring(x0, x1, z, y, step) {
  const points = [];
  const n = Math.round((x1 - x0) / step);
  const m = Math.round((2 * z) / step);
  for (let i = 0; i <= n; i++) points.push([lerp(x0, x1, i / n), y, z]);
  for (let i = 1; i <= m; i++) points.push([x1, y, lerp(z, -z, i / m)]);
  for (let i = 1; i <= n; i++) points.push([lerp(x1, x0, i / n), y, -z]);
  for (let i = 1; i <= m; i++) points.push([x0, y, lerp(-z, z, i / m)]);
  return points;
}

function buildShip() {
  const ship = new Group();
  const white = new MeshStandardMaterial({ color: "#e6ebf3", roughness: 0.45, metalness: 0.05 });
  const trim = new MeshStandardMaterial({ color: "#aebbd0", roughness: 0.4, metalness: 0.5 });
  const steel = new MeshStandardMaterial({ color: "#c9d3e2", roughness: 0.32, metalness: 0.75 });
  const navy = new MeshStandardMaterial({ color: "#1b2f57", roughness: 0.38, metalness: 0.25, side: DoubleSide });
  const deck = new MeshStandardMaterial({ color: "#46587c", roughness: 0.85 });
  const gear = new MeshStandardMaterial({ color: "#5d7096", roughness: 0.6, metalness: 0.2 });
  const stripe = new MeshStandardMaterial({ color: "#5fc4a5", roughness: 0.5 });
  const glass = new MeshStandardMaterial({
    color: "#14233f",
    roughness: 0.12,
    metalness: 0.6,
    emissive: "#ffc670",
    emissiveIntensity: 0,
  });

  ship.add(mesh(hullGeometry(), navy), mesh(deckGeometry(), deck), hullStripe(1, stripe), hullStripe(-1, stripe));

  // Bangunan atas, tiga tingkat.
  ship.add(
    mesh(new RoundedBoxGeometry(13, 3.4, 9.2, 4, 0.35), white, 8.3, 5.7),
    mesh(new BoxGeometry(13.5, 0.16, 9.8), trim, 8.3, 7.44),
    mesh(new RoundedBoxGeometry(10.6, 2.7, 8.2, 4, 0.35), white, 8.2, 8.8),
    mesh(new BoxGeometry(11.4, 0.16, 9), trim, 8.3, 10.18),
    mesh(new RoundedBoxGeometry(8.6, 2.7, 8.4, 4, 0.35), white, 8.4, 11.5),
    mesh(new RoundedBoxGeometry(9.4, 0.26, 9.2, 3, 0.12), white, 8.5, 12.92)
  );

  // Kaca anjungan melingkar, dengan tiang tipis di antaranya.
  ship.add(mesh(new RoundedBoxGeometry(8.72, 1.15, 8.52, 4, 0.36), glass, 8.4, 11.75));
  for (let i = 0; i <= 5; i++) {
    const x = lerp(4.9, 11.9, i / 5);
    ship.add(mesh(new BoxGeometry(0.16, 1.2, 8.6), white, x, 11.75));
    const z = lerp(-3.4, 3.4, i / 5);
    ship.add(mesh(new BoxGeometry(8.8, 1.2, 0.16), white, 8.4, 11.75, z));
  }

  // Jendela kabin.
  const cabins = [];
  for (const z of [1, -1]) {
    for (let i = 0; i < 9; i++) cabins.push([lerp(3.1, 13.5, i / 8), 6, 4.6 * z]);
    for (let i = 0; i < 8; i++) cabins.push([lerp(3.9, 12.5, i / 7), 9, 4.1 * z]);
  }
  for (let i = 0; i < 5; i++) {
    cabins.push([14.8, 6, lerp(-3.2, 3.2, i / 4)], [13.5, 9, lerp(-2.8, 2.8, i / 4)]);
  }
  const windows = new InstancedMesh(new RoundedBoxGeometry(0.62, 0.72, 0.1, 3, 0.05), glass, cabins.length);
  const turn = new Quaternion().setFromAxisAngle(UP, Math.PI / 2);
  cabins.forEach(([x, y, z], i) => {
    const front = x === 14.8 || x === 13.5 ? turn : new Quaternion();
    windows.setMatrixAt(i, new Matrix4().compose(new Vector3(x, y, z), front, new Vector3(1, 1, 1)));
  });
  ship.add(windows);

  railing(ring(4.1, 12.9, 4.4, 13.05, 1.1), steel, ship);
  railing(ring(2.9, 13.9, 4.4, 10.26, 1.38), steel, ship);

  // Peralatan dek kerja: rangka A di buritan, derek, dan dua kotak peralatan.
  for (const z of [4.2, -4.2]) {
    ship.add(strut([-24, 2.4, z], [-22.4, 9.4, z * 0.8], 0.28, steel));
    ship.add(strut([-19.6, 2.4, z], [-22.4, 9.4, z * 0.8], 0.16, steel));
  }
  ship.add(strut([-22.4, 9.4, 3.5], [-22.4, 9.4, -3.5], 0.3, steel));
  ship.add(
    mesh(new RoundedBoxGeometry(5.4, 2.2, 3, 3, 0.16), gear, -14.2, 3.45, 1.4),
    mesh(new RoundedBoxGeometry(3.8, 1.6, 2.6, 3, 0.16), gear, -8.6, 3.15, -1.6),
    mesh(new CylinderGeometry(0.55, 0.7, 3.4, 24), white, -2.6, 4, 2.6)
  );
  ship.add(strut([-2.6, 5.6, 2.6], [-9.4, 9.2, 2.6], 0.22, white));
  ship.add(strut([-3.6, 4.2, 2.6], [-6.4, 7.6, 2.6], 0.12, steel));
  ship.add(strut([-9.4, 9.2, 2.6], [-9.4, 7.1, 2.6], 0.035, steel));

  // Tiang.
  const top = MOUNT.y;
  ship.add(strut([8, 13, 0], [8, top - 0.1, 0], 0.17, steel));
  for (const [x, z] of [[6.4, 1.1], [6.4, -1.1], [9.6, 0]]) {
    ship.add(strut([x, 13, z], [8, 17, 0], 0.075, steel));
  }
  ship.add(strut([8, 17, -1.9], [8, 17, 1.9], 0.07, steel));
  ship.add(strut([8, 17, 1.7], [8, 18.8, 1.7], 0.025, steel));
  ship.add(strut([8, 17, -1.7], [8, 17.4, -1.7], 0.05, steel));
  ship.add(mesh(new SphereGeometry(0.3, 24, 16), white, 8, 17.6, -1.7));
  ship.add(strut([8, 15.6, 0], [9.3, 15.6, 0], 0.06, steel));
  ship.add(mesh(new RoundedBoxGeometry(0.24, 0.16, 2.3, 3, 0.06), white, 9.3, 15.8));
  // Dudukan dan penyangganya.
  ship.add(mesh(new RoundedBoxGeometry(1.9, 0.1, 1.3, 3, 0.04), steel, 8, top - 0.05));
  for (const s of [1, -1]) ship.add(strut([8 + s * 0.8, top - 0.1, 0], [8, top - 0.95, 0], 0.05, steel));

  return { ship, glass };
}

/* ---------- Terminal ---------- */

function roundedRect(w, h, r) {
  const s = new Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function prism(points, depth, bevel) {
  const s = new Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
  g.translate(0, 0, -depth / 2);
  return g;
}

// Panel datar di atas dudukan miring. Titik asal berada di alas dudukan.
function buildTerminal() {
  const terminal = new Group();
  const face = new MeshStandardMaterial({ color: "#e9e9ee", roughness: 0.42, metalness: 0.05 });
  const body = new MeshStandardMaterial({ color: "#8f9299", roughness: 0.4, metalness: 0.55 });
  const wedge = new MeshStandardMaterial({ color: "#dfe2e7", roughness: 0.42, metalness: 0.35 });
  const insert = new MeshStandardMaterial({ color: "#3b3f4a", roughness: 0.6, metalness: 0.2 });

  // Alas miring: tinggi di belakang, rendah di depan.
  const back = 0.52;
  const front = 0.06;
  const slope = (x) => lerp(back, front, (x + 1.25) / 2.5);
  terminal.add(mesh(prism([[-1.42, 0], [1.25, 0], [1.25, front], [-1.2, back]], 1.62, 0.012), wedge));
  terminal.add(mesh(prism([[-1.16, 0.03], [-0.28, 0.03], [-0.32, slope(-0.32) - 0.02], [-0.98, slope(-0.98) - 0.02]], 1.68, 0.008), insert));

  const panel = new Group();
  const plate = new ExtrudeGeometry(roundedRect(3.1, 1.95, 0.1), { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 });
  plate.rotateX(-Math.PI / 2);
  // Sisi bawah panel menyempit.
  const under = new CylinderGeometry(Math.SQRT1_2, Math.SQRT1_2 * 0.86, 0.17, 4, 1);
  under.rotateY(Math.PI / 4);
  under.scale(3.1, 1, 1.95);
  const underFlat = under.toNonIndexed();
  underFlat.computeVertexNormals();
  const surface = new PlaneGeometry(3.04, 1.89);
  surface.rotateX(-Math.PI / 2);
  panel.add(mesh(plate, body, 0, 0.17), mesh(underFlat, body, 0, 0.085), mesh(surface, face, 0, 0.2425));
  panel.position.set(0, slope(0) + 0.01, 0);
  panel.rotation.z = -Math.atan((back - front) / 2.5);
  terminal.add(panel);
  return terminal;
}

/* ---------- Satelit ---------- */

function solarTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 1024;
  const g = c.getContext("2d");
  const fill = g.createLinearGradient(0, 0, 0, 1024);
  fill.addColorStop(0, "#2c3cae");
  fill.addColorStop(0.5, "#4a5de0");
  fill.addColorStop(1, "#2a3799");
  g.fillStyle = fill;
  g.fillRect(0, 0, 256, 1024);
  g.fillStyle = "rgba(170,186,255,0.28)";
  for (let x = 0; x < 256; x += 12.8) g.fillRect(x, 0, 1.5, 1024);
  for (let y = 0; y < 1024; y += 21.33) g.fillRect(0, y, 256, 1.2);
  g.fillStyle = "#dfe6ff";
  for (let i = 0; i <= 12; i++) g.fillRect(0, Math.min(1020, i * 85.3), 256, 4);
  g.fillRect(125, 0, 6, 1024);
  g.fillRect(0, 0, 4, 1024);
  g.fillRect(252, 0, 4, 1024);
  const texture = new CanvasTexture(c);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function buildSatellite(texture) {
  const sat = new Group();
  const bus = new MeshStandardMaterial({ color: "#d9dfe9", roughness: 0.35, metalness: 0.7, transparent: true });
  const dark = new MeshStandardMaterial({ color: "#1a2338", roughness: 0.5, metalness: 0.4, transparent: true });
  const solar = new MeshStandardMaterial({
    map: texture,
    emissive: "#ffffff",
    emissiveMap: texture,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.3,
    side: DoubleSide,
    transparent: true,
  });
  sat.add(
    mesh(new RoundedBoxGeometry(3.4, 0.26, 1.9, 3, 0.06), bus),
    mesh(new BoxGeometry(1.1, 0.08, 1.3), dark, -0.8, 0.16),
    mesh(new BoxGeometry(1.1, 0.08, 1.3), dark, 0.6, 0.16),
    mesh(new BoxGeometry(3, 0.06, 1.6), dark, 0, -0.15),
    mesh(new CylinderGeometry(0.2, 0.2, 0.3, 20), bus, 1.35, 0.25, 0.5),
    mesh(new CylinderGeometry(0.05, 0.05, 2.1, 12), bus, 0, 0.3)
  );
  sat.children[5].rotation.z = Math.PI / 2;
  const wing = mesh(new BoxGeometry(2.3, 7.6, 0.05), solar, 0, 4.15);
  sat.add(wing);
  sat.traverse((o) => {
    o.castShadow = false;
    o.receiveShadow = false;
  });
  return { sat, materials: [bus, dark, solar] };
}

/* ---------- Langit dan laut ---------- */

const SKY_GLSL = `
  vec3 skyColor(float h) {
    vec3 horizon = vec3(0.066, 0.128, 0.285);
    vec3 middle = vec3(0.017, 0.045, 0.135);
    vec3 zenith = vec3(0.0033, 0.0060, 0.0144);
    vec3 c = mix(horizon, middle, smoothstep(0.0, 0.11, h));
    return mix(c, zenith, smoothstep(0.08, 0.34, h));
  }
  // Derau sangat halus agar gradasi gelap tidak tampak bergaris.
  float dither(vec2 p) {
    return (fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  }
`;

function buildSky() {
  const material = new ShaderMaterial({
    side: BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.99999;
      }`,
    fragmentShader: `
      varying vec3 vDir;
      ${SKY_GLSL}
      void main() {
        gl_FragColor = vec4(skyColor(max(0.0, normalize(vDir).y)), 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb += dither(gl_FragCoord.xy);
      }`,
  });
  const sky = new Mesh(new SphereGeometry(10, 48, 32), material);
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  return sky;
}

function buildStars() {
  const position = [];
  // Urutan semu yang tetap, jadi letak bintang sama di setiap kunjungan.
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 260; i++) {
    const angle = random() * Math.PI * 2;
    const y = lerp(0.2, 0.8, random());
    const r = Math.sqrt(1 - y * y);
    position.push(Math.cos(angle) * r * 700, y * 700, Math.sin(angle) * r * 700);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  return new Points(g, new PointsMaterial({ color: "#cfdcf7", size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.55 }));
}

function buildSea() {
  const uniforms = { uTime: { value: 0 }, uLights: { value: 0 } };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform float uTime;
      uniform float uLights;
      varying vec3 vWorld;
      ${SKY_GLSL}

      vec2 wave(vec2 p, vec2 d, float freq, float speed, float amp) {
        return d * freq * amp * cos(dot(p, d) * freq + uTime * speed);
      }

      void main() {
        vec2 p = vWorld.xz;
        vec3 toEye = cameraPosition - vWorld;
        float dist = length(toEye);
        vec3 eye = toEye / dist;

        vec2 slope = vec2(0.0);
        slope += wave(p, normalize(vec2(1.0, 0.35)), 0.16, 0.55, 0.42);
        slope += wave(p, normalize(vec2(-0.6, 1.0)), 0.27, 0.70, 0.22);
        slope += wave(p, normalize(vec2(0.8, -0.9)), 0.52, 0.95, 0.10);
        slope += wave(p + slope * 2.0, normalize(vec2(0.3, 1.0)), 1.10, 1.30, 0.045);
        slope += wave(p + slope * 3.0, normalize(vec2(-1.0, 0.45)), 2.05, 1.70, 0.018);
        slope *= exp(-dist * 0.0125);

        vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
        float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(n, eye), 0.0), 5.0);
        vec3 r = reflect(-eye, n);
        vec3 deep = vec3(0.0042, 0.0165, 0.052);
        vec3 color = mix(deep, skyColor(abs(r.y)), clamp(fresnel, 0.0, 0.85));

        // Pantulan hangat lampu kapal di permukaan air.
        float near = exp(-pow((p.x - 8.0 + slope.x * 9.0) / 8.0, 2.0)) * exp(-max(p.y - 5.0, 0.0) / 11.0) * smoothstep(3.0, 7.0, p.y);
        color += vec3(0.62, 0.36, 0.13) * near * uLights * (0.05 + 0.75 * smoothstep(-0.02, 0.14, slope.y));

        color = mix(color, skyColor(0.0), 1.0 - exp(-pow(dist / 420.0, 2.0)));
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb += dither(gl_FragCoord.xy);
      }`,
  });
  const sea = new Mesh(new PlaneGeometry(4000, 4000), material);
  sea.rotation.x = -Math.PI / 2;
  return { sea, uniforms };
}

/* ---------- Adegan ---------- */

export function createMastScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.5, 2000);

  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = environment;
  scene.environmentIntensity = 0.32;

  scene.add(new HemisphereLight("#a9c1ee", "#16294f", 0.9));
  const key = new DirectionalLight("#e4ecff", 2.3);
  key.position.set(-26, 46, 44);
  key.target.position.set(4, 8, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -34, right: 34, top: 26, bottom: -26, near: 1, far: 140 });
  key.shadow.normalBias = 0.06;
  key.shadow.radius = 5;
  scene.add(key, key.target);
  const rim = new DirectionalLight("#7fa2ee", 1.5);
  rim.position.set(40, 18, -40);
  scene.add(rim);

  const { ship, glass } = buildShip();
  const terminal = buildTerminal();
  const deckLight = new PointLight("#ffcf8a", 0, 26, 1.7);
  deckLight.position.set(1.2, 9.4, 6.4);
  ship.add(terminal, deckLight);
  scene.add(ship);

  // Cincin cahaya halus saat terminal menyentuh dudukan.
  const halo = new Mesh(
    new TorusGeometry(1, 0.014, 10, 96),
    new MeshBasicMaterial({ color: "#7fe0c2", transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, toneMapped: false })
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.copy(MOUNT);
  ship.add(halo);

  const texture = solarTexture();
  const satellites = [
    { at: [-9, 28.4, -8], scale: 1 },
    { at: [6, 38.5, -44], scale: 1 },
    { at: [24, 49, -92], scale: 1 },
  ].map(({ at, scale }, i) => {
    const { sat, materials } = buildSatellite(texture);
    sat.position.set(...at);
    sat.scale.setScalar(scale);
    sat.rotation.set(degToRad(6), degToRad(-24), degToRad(15));
    scene.add(sat);
    return { sat, materials, home: sat.position.clone(), phase: i * 1.7 };
  });

  const beamMaterial = (opacity) =>
    new MeshBasicMaterial({ color: "#5fc4a5", transparent: true, opacity, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
  const unit = (radius) => {
    const g = new CylinderGeometry(radius, radius, 1, 12, 1, true);
    g.translate(0, 0.5, 0);
    return g;
  };
  const beam = new Group();
  const core = new Mesh(unit(0.05), beamMaterial(0.95));
  const aura = new Mesh(unit(0.2), beamMaterial(0.13));
  const pulse = new Mesh(new SphereGeometry(0.17, 20, 14), beamMaterial(0.9));
  beam.add(core, aura, pulse);
  scene.add(beam);

  const stars = buildStars();
  const { sea, uniforms } = buildSea();
  scene.add(buildSky(), stars, sea);

  let width = 1;
  let height = 1;
  const target = new Vector3();
  const from = new Vector3();
  const to = new Vector3();
  const direction = new Vector3();

  function resize(w, h) {
    width = w;
    height = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 800 ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Kapal digeser ke kanan di layar lebar dan ke atas di ponsel, memberi ruang untuk teks.
    if (camera.aspect < 1) camera.setViewOffset(w, h, 0, h * 0.16, w, h);
    else camera.setViewOffset(w, h, -w * 0.16, 0, w, h);
    camera.updateProjectionMatrix();
  }

  function render(p, seconds) {
    const phase = (a, b) => smootherstep(p, a, b);
    const zoom = phase(0.24, 0.86);
    const portrait = camera.aspect < 1;

    // Kapal mengayun pelan, lebih kecil saat kamera dekat.
    const sway = lerp(0.25, 1, zoom);
    ship.position.y = Math.sin(seconds * 0.62) * 0.11 * sway;
    ship.rotation.z = Math.sin(seconds * 0.47) * 0.007 * sway;
    ship.rotation.x = Math.sin(seconds * 0.55 + 1) * 0.011 * sway;

    const drop = phase(0, 0.34);
    terminal.position.copy(MOUNT);
    terminal.position.y += lerp(portrait ? 3 : 2.5, 0, drop);
    terminal.rotation.set(lerp(0.12, 0, drop), lerp(-0.75, 0, drop), lerp(0.05, 0, drop));

    const touch = MathUtils.clamp((p - 0.3) / 0.16, 0, 1);
    halo.scale.setScalar(lerp(1, 2.9, 1 - Math.pow(1 - touch, 3)));
    halo.material.opacity = Math.sin(touch * Math.PI) * 0.55;

    // Lintasan kamera: dekat dengan tiang, lalu mundur sambil berputar ke arah haluan.
    const near = portrait ? 8.6 / camera.aspect : Math.max(11.5, 20 / camera.aspect);
    const far = portrait ? 94 / camera.aspect : Math.max(84, 148 / camera.aspect);
    const distance = near * Math.pow(far / near, zoom);
    const azimuth = lerp(-0.62, 0.42, phase(0, 0.95));
    const elevation = lerp(0.24, 0.035, zoom);
    target.set(lerp(MOUNT.x, 3, zoom), lerp(MOUNT.y + (portrait ? 0.9 : 0.7), 14, zoom), 0);
    camera.position.set(
      target.x + Math.sin(azimuth) * Math.cos(elevation) * distance,
      target.y + Math.sin(elevation) * distance,
      Math.cos(azimuth) * Math.cos(elevation) * distance
    );
    camera.lookAt(target);

    const appear = phase(0.5, 0.74);
    satellites.forEach(({ sat, materials, home, phase: offset }) => {
      sat.visible = appear > 0.001;
      sat.position.set(home.x - lerp(9, 0, phase(0.42, 0.82)) + Math.sin(seconds * 0.16 + offset) * 0.25, home.y, home.z);
      materials.forEach((m) => (m.opacity = appear));
    });

    const link = phase(0.68, 0.9);
    beam.visible = link > 0.001;
    if (beam.visible) {
      ship.updateMatrixWorld();
      from.set(MOUNT.x, MOUNT.y + 0.75, 0).applyMatrix4(ship.matrixWorld);
      to.copy(satellites[0].sat.position);
      to.y -= 0.2;
      direction.copy(to).sub(from);
      const length = direction.length();
      beam.position.copy(from);
      beam.quaternion.setFromUnitVectors(UP, direction.normalize());
      core.scale.set(1, length * link, 1);
      aura.scale.set(1, length * link, 1);
      const travel = (seconds * 0.32) % 1;
      pulse.position.y = length * travel;
      pulse.material.opacity = link > 0.99 ? Math.sin(travel * Math.PI) * 0.9 : 0;
    }

    const lights = phase(0.78, 0.98);
    glass.emissiveIntensity = lights * 1.5;
    deckLight.intensity = lights * 90;
    uniforms.uLights.value = lights;
    uniforms.uTime.value = seconds;

    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) [].concat(o.material).forEach((m) => m.dispose());
    });
    texture.dispose();
    environment.dispose();
    renderer.dispose();
  }

  return { resize, render, dispose };
}
