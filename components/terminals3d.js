// Model 3D terminal Starlink, dipakai oleh mastScene3d.js dan genScene3d.js.
// Digambar sendiri dari foto produk dan ukuran resmi. Satu satuan kira-kira 196 mm.
// Titik asal setiap model berada di alas dudukan, sisi panjang searah sumbu X.
import {
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Shape,
  ShapeGeometry,
  Vector3,
} from "three";
import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";

export function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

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

// Panel antena: muka datar, bingkai tipis, dan sisi bawah yang menyempit.
function buildPanel({ width, depth, radius, taper, face, frame, under }) {
  const panel = new Group();
  const plate = new ExtrudeGeometry(roundedRect(width, depth, radius), {
    depth: 0.05,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 3,
    curveSegments: 10,
  });
  plate.rotateX(-Math.PI / 2);

  const tapered = new CylinderGeometry(Math.SQRT1_2, Math.SQRT1_2 * taper, 0.17, 4, 1);
  tapered.rotateY(Math.PI / 4);
  tapered.scale(width - radius * 0.35, 1, depth - radius * 0.35);
  const flat = tapered.toNonIndexed();
  flat.computeVertexNormals();

  const surface = new ShapeGeometry(roundedRect(width - 0.06, depth - 0.06, Math.max(0.04, radius - 0.03)), 10);
  surface.rotateX(-Math.PI / 2);

  panel.add(mesh(plate, frame, 0, 0.17), mesh(flat, under, 0, 0.085), mesh(surface, face, 0, 0.2425));
  return panel;
}

const TILT = Math.atan(0.46 / 2.5);
const slope = (x) => 0.29 - Math.tan(TILT) * x;

const paint = (color, roughness, metalness) =>
  new MeshStandardMaterial({ color, roughness, metalness, side: DoubleSide });

// Performance (Gen 3), 609 x 396 mm, di atas dudukan perak.
export function buildPerformance() {
  const model = new Group();
  const face = paint("#e9e9ee", 0.42, 0.05);
  const body = paint("#8f9299", 0.4, 0.55);
  const wedge = paint("#dfe2e7", 0.42, 0.35);
  const insert = paint("#3b3f4a", 0.6, 0.2);

  model.add(
    mesh(prism([[-1.42, 0], [1.25, 0], [1.25, slope(1.25)], [-1.2, slope(-1.2)]], 1.62, 0.012), wedge),
    mesh(prism([[-1.16, 0.03], [-0.28, 0.03], [-0.32, slope(-0.32) - 0.02], [-0.98, slope(-0.98) - 0.02]], 1.68, 0.008), insert)
  );

  const panel = buildPanel({ width: 3.1, depth: 2.02, radius: 0.1, taper: 0.86, face, frame: body, under: body });
  panel.position.y = slope(0) + 0.01;
  panel.rotation.z = -TILT;
  model.add(panel);
  return { model, materials: [face, body, wedge, insert] };
}

// Flat High Performance, sekarang bernama Performance (Gen 2), 575 x 511 mm,
// di atas dudukan gelap yang mengecil ke bawah.
export function buildFlatHighPerformance() {
  const model = new Group();
  const face = paint("#e4e5ea", 0.36, 0.05);
  const frame = paint("#b9bdc6", 0.35, 0.6);
  const under = paint("#4a4e57", 0.55, 0.3);
  const wedge = paint("#34373f", 0.6, 0.25);

  const top = (x, z) => new Vector3(x, slope(x) + 0.02, z);
  const corners = [];
  for (const side of [1, -1]) {
    corners.push(
      top(-1.18, side * 0.98),
      top(1.2, side * 0.98),
      new Vector3(-0.5, 0, side * 0.62),
      new Vector3(1.02, 0, side * 0.62)
    );
  }
  model.add(mesh(new ConvexGeometry(corners), wedge));

  const panel = buildPanel({ width: 2.93, depth: 2.6, radius: 0.2, taper: 0.78, face, frame, under });
  panel.position.y = slope(0) + 0.01;
  panel.rotation.z = -TILT;
  model.add(panel);
  return { model, materials: [face, frame, under, wedge] };
}
