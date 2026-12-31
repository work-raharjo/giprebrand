// Perbandingan dua terminal dalam 3D. Bidang pemindai bergerak melintasi
// perangkat: di belakangnya tampil generasi baru, di depannya generasi lama.
import {
  ACESFilmicToneMapping,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildFlatHighPerformance, buildPerformance } from "./terminals3d";

const { clamp, lerp, smootherstep } = MathUtils;

// Rentang gulir saat pemindai melintas. Dipakai juga oleh tabel di GenScene.js.
export const SWEEP = [0.26, 0.74];

export function createGenScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 100);

  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = environment;
  scene.environmentIntensity = 0.5;

  scene.add(new HemisphereLight("#ffffff", "#9fb0cc", 0.8));
  const key = new DirectionalLight("#ffffff", 2.1);
  key.position.set(-3.5, 7, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 18 });
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 9;
  scene.add(key);

  const floor = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ color: "#1b2c50", opacity: 0.24 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const stage = new Group();
  scene.add(stage);
  const older = buildFlatHighPerformance();
  const newer = buildPerformance();
  stage.add(older.model, newer.model);

  const olderPlane = new Plane();
  const newerPlane = new Plane();
  const clip = (materials, plane) =>
    materials.forEach((m) => {
      m.clippingPlanes = [plane];
      m.clipShadows = true;
    });
  clip(older.materials, olderPlane);
  clip(newer.materials, newerPlane);

  // Lembar cahaya pada posisi pemindai, paling terang di tepinya.
  const sheet = new Mesh(
    new PlaneGeometry(3.3, 1.5),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: 2,
      uniforms: { uOpacity: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 edge = min(vUv, 1.0 - vUv) * vec2(3.3, 1.5);
          float line = 1.0 - smoothstep(0.008, 0.02, min(edge.x, edge.y));
          float fill = 0.10 + 0.10 * (1.0 - vUv.y);
          gl_FragColor = vec4(vec3(0.07, 0.56, 0.42), max(line * 0.9, fill) * uOpacity);
        }`,
    })
  );
  sheet.rotation.y = Math.PI / 2;
  sheet.position.y = 0.72;
  stage.add(sheet);

  const axis = new Vector3();
  const point = new Vector3();
  const target = new Vector3();

  function resize(width, height) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Perangkat di kanan teks pada layar lebar, di atas teks pada ponsel.
    if (camera.aspect < 1) camera.setViewOffset(width, height, 0, height * 0.25, width, height);
    else camera.setViewOffset(width, height, -width * 0.23, 0, width, height);
    camera.updateProjectionMatrix();
  }

  function render(p) {
    const sweep = clamp((p - SWEEP[0]) / (SWEEP[1] - SWEEP[0]), 0, 1);
    const eased = lerp(sweep, smootherstep(sweep, 0, 1), 0.5);
    const x = lerp(-1.75, 1.75, eased);

    // Perangkat berputar pelan sepanjang gulir dan berakhir pada sudut foto produk.
    stage.rotation.y = lerp(-0.62, 0.46, smootherstep(p, 0, 1));
    stage.updateMatrixWorld();

    axis.set(1, 0, 0).transformDirection(stage.matrixWorld);
    point.set(x, 0, 0).applyMatrix4(stage.matrixWorld);
    olderPlane.setFromNormalAndCoplanarPoint(axis, point);
    newerPlane.setFromNormalAndCoplanarPoint(axis.clone().negate(), point);
    older.model.visible = sweep < 1;
    newer.model.visible = sweep > 0;

    sheet.position.x = x;
    sheet.material.uniforms.uOpacity.value = Math.min(1, Math.min(sweep, 1 - sweep) * 9);
    sheet.visible = sweep > 0 && sweep < 1;

    const portrait = camera.aspect < 1;
    const distance = portrait ? 9.4 / camera.aspect : Math.max(11.5, 19 / camera.aspect);
    const height = lerp(0.27, 0.22, p);
    target.set(0, 0.42, 0);
    camera.position.set(0, target.y + Math.sin(height) * distance, Math.cos(height) * distance);
    camera.lookAt(target);
    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    environment.dispose();
    renderer.dispose();
  }

  return { resize, render, dispose };
}
