import { finishCar } from "./automotive";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];
type Profile = [number, number][];
type Finish = THREE.MeshStandardMaterial;
type Surface = (u: number, v: number) => Point;

const { sin, cos, sqrt, abs, PI, pow } = Math;
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const smooth = THREE.MathUtils.smoothstep;
const vec = (p: Point) => new THREE.Vector3(...p);
const circle = 2 * PI;

// Shape-preserving Hermite interpolation keeps the painted shoulders smooth
// without overshooting at the peaks of the wheel arches.
function profile(stations: Profile) {
  const slopes = stations
    .slice(1)
    .map(([x, y], i) => (y - stations[i][1]) / (x - stations[i][0]));
  const tangents = stations.map((_, i) => {
    const l = slopes[i - 1] ?? slopes[0];
    const r = slopes[i] ?? l;
    return l * r <= 0 ? 0 : (2 * l * r) / (l + r);
  });
  return (x: number) => {
    let i = 0;
    while (i + 2 < stations.length && x > stations[i + 1][0]) i++;
    const [a, from] = stations[i];
    const [b, to] = stations[i + 1];
    const t = clamp((x - a) / (b - a), 0, 1);
    return (
      lerp(from, to, t * t * (3 - 2 * t)) +
      (b - a) * t * (1 - t) * ((1 - t) * tangents[i] - t * tangents[i + 1])
    );
  };
}

export function makeCoupe(): {
  group: THREE.Group;
  lights: (power: number) => void;
} {
  const group = new THREE.Group();
  group.name = "Mercedes-AMG GT";
  const paint = (color: number, roughness: number, metalness = 0) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: THREE.DoubleSide,
    });

  const lacquer = new THREE.MeshPhysicalMaterial({
    color: 0xe61019,
    roughness: 0.23,
    metalness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.16,
    side: THREE.DoubleSide,
  });
  const chrome = paint(0xfafafa, 0.24, 0.27);
  chrome.emissive.setHex(0x373838);
  const carbonRoof = paint(0x151c22, 0.17, 0.26);
  const edge = paint(0x78111c, 0.35, 0.25);
  const silver = paint(0xd5d6ce, 0.22, 0.65);
  const alloy = paint(0x71767b, 0.34, 0.54);
  const dark = paint(0x191e23, 0.33, 0.18);
  const rubber = paint(0x17191b, 0.76);
  const black = paint(0x090b0e, 0.65);
  const leather = paint(0xbe5525, 0.53);
  const insert = paint(0x873719, 0.6);
  const thread = paint(0xe5a669, 0.47);
  const glass = paint(0x22303b, 0.115, 0.23);
  glass.transparent = true;
  glass.opacity = 0.59;
  glass.depthWrite = false;
  glass.forceSinglePass = true;
  const reflection = paint(0xd7e2de, 0.2);
  reflection.transparent = true;
  reflection.opacity = 0.026;
  reflection.depthWrite = false;
  reflection.forceSinglePass = true;

  const front = paint(0xa5bac8, 0.18, 0.23);
  const rear = paint(0x9e1111, 0.19, 0.16);
  const amber = paint(0xff8326, 0.2, 0.12);
  front.emissive.setHex(0xe5f6ff);
  rear.emissive.setHex(0xff1706);
  amber.emissive.setHex(0xff5b06);

  // All parts are static relative to the chassis. Keep one indexed mesh for
  // each finish, including repeated wheel hardware and fine trim details.
  const batches = new Map<
    Finish,
    { pos: number[]; nor: number[]; idx: number[] }
  >();
  function part(finish: Finish, geometry: THREE.BufferGeometry) {
    let b = batches.get(finish);
    if (!b) {
      b = { pos: [], nor: [], idx: [] };
      batches.set(finish, b);
    }
    const base = b.pos.length / 3;
    const p = geometry.getAttribute("position");
    const n = geometry.getAttribute("normal");
    for (let i = 0; i < p.count; i++) {
      b.pos.push(p.getX(i), p.getY(i), p.getZ(i));
      b.nor.push(n.getX(i), n.getY(i), n.getZ(i));
    }
    const idx = geometry.getIndex();
    for (let i = 0; i < (idx?.count ?? p.count); i++) {
      b.idx.push(base + (idx ? idx.getX(i) : i));
    }
    geometry.dispose();
  }
  function skin(finish: Finish, nu: number, nv: number, at: Surface) {
    const p: number[] = [],
      idx: number[] = [];
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i <= nu; i++) {
        p.push(...at(i / nu, j / nv));
        if (i && j) {
          const a = j * (nu + 1) + i;
          idx.push(a - nu - 2, a - nu - 1, a, a - nu - 2, a, a - 1);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    part(finish, g);
  }
  function line(
    finish: Finish,
    radius: number,
    pts: Point[],
    steps = 18,
    closed = false
  ) {
    const curve = new THREE.CatmullRomCurve3(pts.map(vec), closed);
    part(finish, new THREE.TubeGeometry(curve, steps, radius, 6, closed));
  }
  function trace(
    finish: Finish,
    r: number,
    path: (t: number) => Point,
    count = 20
  ) {
    line(
      finish,
      r,
      Array.from({ length: count + 1 }, (_, i) => path(i / count)),
      count
    );
  }
  function pad(
    finish: Finish,
    center: Point,
    size: Point,
    radius = 0,
    tilt = 0
  ) {
    const g = radius
      ? new RoundedBoxGeometry(...size, radius > 0.04 ? 2 : 1, radius)
      : new THREE.BoxGeometry(...size);
    part(finish, g.rotateZ(tilt).translate(...center));
  }
  function rim(
    finish: Finish,
    center: Point,
    radius: number,
    thickness: number,
    count = 36
  ) {
    part(
      finish,
      new THREE.TorusGeometry(radius, thickness, 6, count).translate(...center)
    );
  }
  function disc(
    finish: Finish,
    center: Point,
    radius: number,
    depth: number,
    count = 40
  ) {
    part(
      finish,
      new THREE.CylinderGeometry(radius, radius, depth, count)
        .rotateX(PI / 2)
        .translate(...center)
    );
  }

  // The body and glazing use these common stations along the chassis.
  const end = 2.103;
  const axle = 1.303;
  const hubY = 0.355;
  const width = profile([
    [-end, 0.724],
    [-1.91, 0.848],
    [-1.44, 0.951],
    [-1.2, 0.944],
    [-0.48, 0.85],
    [0.25, 0.834],
    [0.88, 0.876],
    [1.32, 0.94],
    [1.75, 0.922],
    [2.02, 0.871],
    [end, 0.846],
  ]);
  const spine = profile([
    [-end, 0.676],
    [-2, 0.773],
    [-1.7, 0.8],
    [-1.39, 0.79],
    [-0.78, 0.75],
    [0.12, 0.775],
    [0.82, 0.777],
    [1.27, 0.746],
    [1.82, 0.693],
    [2.04, 0.641],
    [end, 0.608],
  ]);
  const ridge = profile([
    [-end, 0.647],
    [-1.96, 0.749],
    [-1.41, 0.877],
    [-1.15, 0.876],
    [-0.48, 0.828],
    [0.14, 0.798],
    [0.77, 0.793],
    [1.3, 0.858],
    [1.57, 0.837],
    [1.9, 0.737],
    [2.06, 0.644],
    [end, 0.61],
  ]);
  // Corners retreat in plan rather than terminating at a flat transverse cut.
  function plan(x: number, w: number) {
    return (
      x -
      Math.sign(x) *
        smooth(abs(x), 1.69, end) *
        (x > 0 ? 0.227 : 0.142) *
        pow(w, 3.4)
    );
  }
  function deck(x: number, w: number, sign: number): Point {
    const shoulder = smooth(w, 0.39, 0.9);
    const h =
      lerp(spine(x), ridge(x), shoulder) -
      0.084 * pow(w, 13) -
      0.012 * w * w +
      0.015 *
        Math.exp(-pow((w - 0.66) * 11, 2)) *
        smooth(x, 0.69, 1.2) *
        smooth(end - x, 0.06, 0.53);
    return [plan(x, w), h, sign * width(x) * w];
  }
  function sill(x: number) {
    return 0.116 + 0.042 * smooth(abs(x), 1.65, end);
  }
  const arch = 0.378;
  function opening(x: number) {
    const d = abs(abs(x) - axle);
    if (d > arch + 1e-7) return sill(x);
    return hubY + sqrt(Math.max(0, arch * arch - d * d));
  }
  function panel(x: number, t: number, side: number): Point {
    // A rolled shoulder meets a gently concave door and full rear haunch.
    const roof = deck(x, 0.936, side)[1];
    const y = lerp(sill(x), roof, t);
    const flare = Math.exp(-pow((abs(x) - axle) / 0.49, 2));
    const recess = 0.042 * Math.exp(-pow((x + 0.37) / 0.48, 2)) * sin(PI * t);
    const w =
      0.936 +
      0.064 * sin(PI * t) -
      0.05 * (1 - t) +
      0.039 * flare * sin(PI * t) -
      recess +
      0.021 * Math.exp(-pow((t - 0.19) * 10, 2));
    return [plan(x, 0.936), y, side * width(x) * Math.min(1, w)];
  }
  function sidePoint(x: number, y: number, s: number): Point {
    const top = deck(x, 0.936, s)[1];
    return panel(x, clamp((y - sill(x)) / (top - sill(x)), 0, 1), s);
  }
  for (const s of [-1, 1]) {
    for (const [a, b] of [
      [-end, -1.53],
      [0.51, end],
    ]) {
      skin(lacquer, 32, 20, (u, v) => deck(lerp(a, b, u), 0.936 * v, s));
    }
    // The cockpit is open under the glass, with the shoulder spanning
    // from the perimeter of the cabin to the top of the door skin.
    skin(lacquer, 66, 13, (u, v) => {
      const x = lerp(-1.53, 0.51, u);
      return deck(x, lerp(beltWidth(x) / width(x), 0.936, v), s);
    });
    const lower = (x: number, v: number) => {
      const top = deck(x, 0.936, s)[1];
      return sidePoint(x, lerp(opening(x), top, v), s);
    };
    for (const [a, b] of [
      [-end, -axle - arch],
      [-axle + arch, axle - arch],
      [axle + arch, end],
    ]) {
      skin(lacquer, 24, 12, (u, v) => {
        const x = lerp(a, b, u);
        return panel(x, v, s);
      });
    }
    for (const x0 of [-axle, axle]) {
      const archX = (u: number) => x0 - arch * cos(PI * u);
      skin(lacquer, 40, 6, (u, v) => lower(archX(u), v));
      const edgePoint = (u: number) => lower(archX(u), 0);
      skin(black, 40, 2, (u, v) => {
        const [x, y, z] = edgePoint(u);
        return [x, y, lerp(z, s * 0.54, v)];
      });
      trace(edge, 0.011, edgePoint, 38);
      for (const dx of [-arch, arch]) {
        const x = x0 + dx;
        const z = sidePoint(x, hubY, s)[2];
        skin(black, 2, 3, (u, v) => [
          x,
          lerp(sill(x), hubY, v),
          lerp(s * 0.55, z, u),
        ]);
        trace(edge, 0.01, t => sidePoint(x, lerp(sill(x), hubY, t), s), 7);
      }
    }
    skin(dark, 44, 3, (u, v) => {
      const x = lerp(-0.91, 0.9, u);
      return [
        x,
        0.112 + v * 0.046,
        s * (width(x) * 0.884 + 0.031 * sin(v * PI)),
      ];
    });
    trace(
      silver,
      0.009,
      t => [lerp(-0.84, 0.84, t), 0.126, s * (0.789 - 0.027 * sin(PI * t))],
      28
    );
  }
  pad(black, [0, 0.201, 0], [3.99, 0.105, 1.16], 0.048);

  function beltWidth(x: number) {
    return (
      0.652 +
      0.082 * sin(PI * clamp((x + 1.53) / 2.04, 0, 1)) -
      0.019 * smooth(x, 0.27, 0.51)
    );
  }
  function belt(x: number, s: number): Point {
    return deck(x, beltWidth(x) / width(x), s);
  }
  // The bonnet and hatch close against the bowed base of each windshield.
  const cabinX = [-1.53, -0.889, -0.269, 0.51];
  const cabinH = profile([
    [-1.53, spine(-1.53)],
    [-1.28, 0.934],
    [-0.95, 1.132],
    [-0.712, 1.185],
    [-0.495, 1.203],
    [-0.33, 1.194],
    [-0.13, 1.134],
    [0.179, 0.967],
    [0.51, spine(0.51)],
  ]);
  function crown(x: number, v: number, s: number): Point {
    const q = (x + 1.53) / 2.04;
    const base = deck(x, (beltWidth(x) / width(x)) * v, s);
    const rise = sin(PI * q);
    const y =
      cabinH(x) - 0.049 * v * v * rise + (base[1] - spine(x)) * (1 - rise);
    return [x, y, s * v * (beltWidth(x) - 0.167 * rise)];
  }
  function sideWindow(x: number, t: number, s: number): Point {
    const [, , z0] = belt(x, s);
    const [, y, z] = crown(x, 1, s);
    return [
      x,
      lerp(belt(x, s)[1], y, t),
      lerp(z0, z, t) + 0.012 * s * sin(PI * t),
    ];
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const a = cabinX[j],
        b = cabinX[j + 1];
      const pane = (u: number, v: number) => crown(lerp(a, b, u), v, s);
      skin(j === 1 ? carbonRoof : glass, 24, 13, pane);
      if (j !== 1) {
        for (const u of [0, 1]) trace(dark, 0.012, t => pane(u, t), 14);
        // Subtle bright reflected skylight along the upper curve of the glass.
        skin(reflection, 3, 10, (u, v) => {
          const [x, y, z] = pane(0.42 + 0.08 * u + 0.07 * v, v);
          return [x, y + 0.003, z];
        });
      }
    }
    skin(glass, 36, 7, (u, v) => sideWindow(lerp(-1.15, 0.51, u), v, s));
    skin(lacquer, 16, 8, (u, v) => sideWindow(lerp(-1.53, -1.15, u), v, s));
    trace(lacquer, 0.015, t => sideWindow(-1.15, t, s), 10);
    trace(dark, 0.021, t => sideWindow(-0.705, t, s), 9);
    trace(silver, 0.012, t => belt(lerp(-1.15, 0.51, t), s), 40);
    trace(edge, 0.009, t => belt(lerp(-1.53, -1.15, t), s), 10);
    trace(dark, 0.014, t => crown(lerp(-1.53, 0.51, t), 1, s), 48);
    trace(lacquer, 0.019, t => crown(lerp(-1.53, 0.51, t), 0.959, s), 48);
    // Door shut lines continue over the rolled shoulder onto the sill.
    for (const x0 of [-0.71, 0.411]) {
      const x1 = x0 * 0.87;
      trace(
        dark,
        0.0055,
        t => deck(x0, lerp(beltWidth(x0) / width(x0), 0.936, t), s),
        8
      );
      const [x, y, z] = panel(x0, 1, s);
      line(
        dark,
        0.0055,
        [
          [x, y, z],
          panel(x0, 0.7, s),
          panel(x1, 0.22, s),
          panel(x1 * 0.87, 0.12, s),
          panel(0, 0.12, s),
        ],
        25
      );
    }
    line(
      dark,
      0.013,
      [panel(-0.55, 0.83, s), panel(-0.45, 0.83, s), panel(-0.35, 0.83, s)],
      6
    );
    line(silver, 0.009, [panel(-0.54, 0.85, s), panel(-0.38, 0.85, s)], 4);
    trace(
      edge,
      0.006,
      t => deck(lerp(0.553, 2.002, t), 0.716 - 0.255 * t, s),
      25
    );
    trace(edge, 0.005, t => deck(lerp(-1.57, -2.02, t), 0.69 - 0.1 * t, s), 12);
    trace(
      lacquer,
      0.014,
      t => deck(lerp(0.93, 1.9, t), 0.73 - 0.18 * t, s),
      26
    );
    // Low swan-neck mirrors, two-tone caps and reflective inner faces.
    line(
      dark,
      0.022,
      [
        [0.237, 0.823, s * 0.686],
        [0.255, 0.87, s * 0.779],
        [0.241, 0.884, s * 0.823],
      ],
      9
    );
    pad(dark, [0.226, 0.887, s * 0.834], [0.13, 0.076, 0.179], 0.037);
    pad(lacquer, [0.238, 0.913, s * 0.834], [0.129, 0.058, 0.182], 0.028);
    pad(alloy, [0.158, 0.892, s * 0.835], [0.012, 0.052, 0.136], 0.006);

    // Seats with raised bolsters, rear shell, saddle piping and separate headrests.
    const z = s * 0.323;
    pad(insert, [-0.336, 0.656, z], [0.17, 0.59, 0.493], 0.078, -0.21);
    pad(leather, [-0.253, 0.683, z], [0.184, 0.556, 0.445], 0.083, -0.21);
    pad(insert, [-0.173, 0.672, z], [0.046, 0.432, 0.231], 0.021, -0.21);
    pad(leather, [-0.059, 0.47, z], [0.56, 0.126, 0.465], 0.052);
    pad(leather, [-0.403, 0.985, z], [0.16, 0.189, 0.285], 0.066, -0.17);
    for (const dz of [-0.155, 0.155]) {
      line(
        thread,
        0.005,
        [
          [-0.223, 0.931, z + dz],
          [-0.166, 0.735, z + dz],
          [-0.092, 0.538, z + dz],
          [0.18, 0.53, z + dz],
        ],
        17
      );
    }
    for (let j = 0; j < 5; j++) {
      pad(
        leather,
        [-0.126 - j * 0.016, 0.545 + j * 0.067, z],
        [0.019, 0.035, 0.218],
        0.009,
        -0.21
      );
    }
    line(
      dark,
      0.012,
      [
        [-0.59, 0.935, s * 0.567],
        [-0.35, 0.76, s * 0.544],
        [-0.113, 0.56, s * 0.44],
      ],
      12
    );
    line(
      dark,
      0.032,
      [
        [0.42, 0.702, 0],
        [0.325, 0.7, s * 0.47],
        [0.297, 0.683, s * 0.617],
      ],
      18
    );
  }
  pad(dark, [-0.188, 0.415, 0], [2.45, 0.225, 1.21], 0.052);
  pad(dark, [-0.97, 0.639, 0], [0.974, 0.197, 1.237], 0.062);
  pad(dark, [0.389, 0.597, 0], [0.442, 0.234, 1.195], 0.055);
  pad(leather, [0.046, 0.554, 0], [0.794, 0.137, 0.159], 0.041);
  pad(dark, [0.16, 0.626, 0], [0.264, 0.036, 0.105], 0.016);
  pad(silver, [0.214, 0.661, 0], [0.084, 0.06, 0.056], 0.021);
  const steering = new THREE.TorusGeometry(0.126, 0.014, 7, 30);
  part(
    dark,
    steering
      .rotateY(PI / 2)
      .rotateZ(-0.25)
      .translate(0.115, 0.75, -0.319)
  );
  pad(dark, [0.127, 0.747, -0.319], [0.056, 0.084, 0.092], 0.023);
  for (let i = 0; i < 3; i++) {
    const a = (circle * i) / 3;
    line(
      alloy,
      0.01,
      [
        [0.127, 0.747, -0.319],
        [0.115 + 0.03 * sin(a), 0.75 + 0.123 * sin(a), -0.319 + 0.124 * cos(a)],
      ],
      4
    );
  }

  // The nose and tail follow the lateral curvature of the bodywork.
  function face(direction: number, w: number, t: number, offset = 0): Point {
    const x = direction * end;
    const s = Math.sign(w) || 1;
    const f = abs(w);
    const [, , sideZ] = panel(x, t, s);
    const [fore, aft] = deck(x, 0.936 * f, s);
    return [fore + direction * offset, lerp(sill(x), aft, t), sideZ * f];
  }
  for (const direction of [-1, 1]) {
    skin(lacquer, 46, 14, (u, v) => face(direction, u * 2 - 1, v));
    if (direction < 0)
      skin(dark, 42, 3, (u, v) => {
        const [x, y, z] = face(direction, u * 2 - 1, 0);
        return [
          x - direction * (0.004 + 0.05 * v),
          y - 0.057 * v,
          z * (1 + 0.047 * v),
        ];
      });
  }
  // The three tapered spokes are radial in the local plane of each badge.
  function star(center: Point, normal: Point, radius: number) {
    const axis = vec(normal).normalize();
    const right = new THREE.Vector3(0, 0, 1);
    if (Math.abs(axis.z) > 0.9) right.set(1, 0, 0);
    right.addScaledVector(axis, -right.dot(axis)).normalize();
    const up = right.clone().cross(axis);
    if (up.y < 0) up.negate();
    const point = (r: number, a: number, h: number): Point =>
      vec(center)
        .addScaledVector(axis, h * radius)
        .addScaledVector(up, r * radius * cos(a))
        .addScaledVector(right, r * radius * sin(a))
        .toArray() as Point;
    const rot = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      axis
    );
    part(
      black,
      new THREE.CircleGeometry(radius * 1.045, 40)
        .applyQuaternion(rot)
        .translate(...center)
    );
    part(
      chrome,
      new THREE.TorusGeometry(radius, 0.075 * radius, 8, 40)
        .applyQuaternion(rot)
        .translate(...point(0, 0, 0.066))
    );
    for (let i = 0; i < 3; i++) {
      const a = (i * circle) / 3;
      for (const side of [-1, 1])
        skin(chrome, 2, 2, (u, v) => {
          const tip = point(0.996, a, 0.116);
          const base = point(
            0.172 * (1 - v),
            a + (side * PI) / 2,
            0.119 + 0.087 * v
          );
          return vec(base).lerp(vec(tip), u).toArray() as Point;
        });
    }
  }

  // A compact rounded grille sits between two recessed brake ducts.
  function grille(w: number, t: number, depth = 0): Point {
    const n = w * (0.665 - 0.126 * t) * (1 - 0.104 * pow(2 * t - 1, 6));
    const [x, y, z] = face(1, n, 0.147 + 0.663 * t, 0.009);
    return [
      x + 0.011 * sin(PI * t) + depth,
      y + 0.021 * pow(w, 4) * (0.3 - t),
      z,
    ];
  }
  skin(black, 48, 12, (u, v) => grille(2 * u - 1, v));
  for (const t of [0, 1]) trace(alloy, 0.007, u => grille(2 * u - 1, t), 40);
  for (let j = -6; j <= 6; j++) {
    trace(silver, 0.006, t => grille(j * 0.147, t, 0.008), 16);
  }
  const [, mid] = grille(0, 0.538);
  part(
    black,
    new THREE.CylinderGeometry(0.111, 0.111, 0.042, 36)
      .rotateZ(PI / 2)
      .translate(end + 0.021, mid, 0)
  );
  star([end + 0.041, mid, 0], [1, 0.021, 0], 0.108);
  const [badgeX, badgeY] = deck(1.975, 0, 1);
  star([badgeX, badgeY + 0.009, 0], [0.3, 1, 0], 0.035);
  star([-end - 0.011, 0.526, 0], [-1, 0, 0], 0.053);
  for (const s of [-1, 1]) {
    trace(alloy, 0.006, t => grille(s, t), 16);
    const duct: Surface = (u, v) => {
      const t = 0.061 + 0.458 * v + u * 0.054;
      const n =
        0.682 + 0.308 * u - 0.028 * v + (0.5 - u) * 0.14 * pow(2 * v - 1, 6);
      return face(1, s * n, t, 0.012);
    };
    skin(black, 20, 8, duct);
    for (const h of [0.24, 0.51, 0.78]) trace(dark, 0.012, t => duct(t, h), 12);
    trace(alloy, 0.007, t => duct(t, 0.032), 12);
    skin(dark, 36, 3, (u, v) => {
      const [x, y, z] = face(1, s * u, 0);
      return [
        x + (0.031 + 0.042 * u) * (1 - v),
        y - 0.046 * (1 - v),
        z * (1 + 0.072 * (1 - v)),
      ];
    });
    trace(
      alloy,
      0.008,
      t => {
        const [x, y, z] = face(1, s * t, 0);
        return [x + 0.031 + 0.042 * t, y - 0.045, z * 1.072];
      },
      32
    );
    skin(dark, 14, 3, (u, v) => {
      const z = face(1, s, 0)[2];
      const [a, b, c] = panel(end - 0.358 * u, 0, s);
      const lip = (1 - u) * (1 - v);
      return [a + 0.073 * lip, b - 0.046 * lip, c + z * 0.072 * lip];
    });
    // Wrap each lens continuously from the bumper up over the fender.
    const lamp = (u: number, v: number, offset = 0): Point => {
      const r = 0.954 * (2 * u - 1);
      const b = sqrt(1 - r * r);
      const nose = -0.032 + 0.137 * pow(u, 2.73);
      const d = nose + (v - 0.424) * b * (0.218 + 0.007 * u);
      const w = 0.59 + 0.399 * u - 0.022 * v;
      const blend = smooth(d, -0.05, 0.071);
      const facePoint = face(1, s * w, 1 + Math.min(d, 0) / 0.454);
      const deckPoint = deck(end - Math.max(0, d), w * 0.936, s);
      const [x, y, z] = d < 0 ? facePoint : deckPoint;
      return [
        x + (0.014 + offset) * (1.0 - 0.56 * blend),
        y + (0.012 + offset) * (0.35 + 0.65 * blend),
        z + s * (0.005 + offset * 0.28),
      ];
    };
    skin(black, 40, 16, lamp);
    for (const v of [0, 1]) trace(alloy, 0.005, u => lamp(u, v, 0.003), 40);
    for (const u of [0.286, 0.578]) {
      skin(alloy, 6, 4, (a, b) =>
        lamp(u + 0.173 * (a - 0.5), 0.219 + 0.378 * b, 0.005)
      );
      skin(front, 6, 4, (a, b) =>
        lamp(u + 0.125 * (a - 0.5), 0.308 + 0.204 * b, 0.011)
      );
    }
    trace(
      front,
      0.012,
      u => lamp(0.035 + 0.904 * u, 0.772 + 0.082 * sin(u * PI), 0.012),
      36
    );
    trace(
      front,
      0.01,
      t => lamp(0.925 - 0.088 * t, 0.77 - 0.657 * t, 0.012),
      13
    );
    trace(front, 0.007, t => lamp(0.841 - 0.717 * t, 0.113, 0.012), 22);
    trace(amber, 0.007, t => lamp(0.984, t, 0.004), 6);
    // The two power domes and louvres follow the bonnet curvature.
    skin(lacquer, 32, 8, (u, v) => {
      const [x, y, z] = deck(0.61 + 1.188 * u, 0.148 + 0.261 * v, s);
      return [
        x,
        y + 0.003 + 0.039 * pow(sin(u * PI), 0.77) * pow(sin(v * PI), 1.1),
        z,
      ];
    });
    skin(black, 16, 5, (u, v) => {
      const [x, y, z] = deck(1.005 + 0.394 * u, 0.447 + 0.068 * v, s);
      return [x, y + 0.008, z];
    });
    for (let i = 1; i <= 5; i++)
      trace(
        alloy,
        0.007,
        t => {
          const [x, y, z] = deck(1.005 + 0.064 * i, 0.447 + 0.068 * t, s);
          return [x, y + 0.014, z];
        },
        6
      );
    // Fender gills, black insert and polished horizontal fin.
    const vent: Surface = (u, v) => {
      const [x, y, z] = panel(
        0.483 + 0.36 * u + 0.034 * (1 - v),
        0.63 + 0.112 * v + u * (0.074 * v - 0.053),
        s
      );
      return [x, y, z + 0.008 * s];
    };
    skin(black, 14, 5, vent);
    trace(silver, 0.007, t => vent(0.076 + 0.9 * t, 0.582), 12);
    const tail: Surface = (u, v) =>
      face(-1, s * (0.045 + 0.866 * u), 0.683 + 0.203 * v, 0.006);
    skin(dark, 19, 4, tail);
    trace(
      rear,
      0.017,
      t => face(-1, s * (0.065 + 0.822 * t), 0.808, 0.013),
      17
    );
    trace(rear, 0.008, t => face(-1, s * (0.48 + 0.397 * t), 0.731, 0.013), 12);
    // Diffuser vents and paired chamfered tailpipes.
    skin(black, 16, 4, (u, v) =>
      face(-1, s * (0.194 + 0.662 * u), 0.044 + 0.286 * v, 0.005)
    );
    for (let n = 0; n < 3; n++) {
      const [x, y, z] = face(-1, s * (0.17 + n * 0.117), 0.083, 0.002);
      pad(dark, [x + 0.025, y - 0.024, z], [0.064, 0.133, 0.014]);
    }
    for (let n = 0; n < 2; n++) {
      const [x, y, z] = face(-1, s * (0.624 + 0.146 * n), 0.196, 0.011);
      part(
        silver,
        new THREE.TorusGeometry(0.04, 0.008, 6, 20)
          .rotateY(PI / 2)
          .translate(x, y, z)
      );
      part(
        black,
        new THREE.CircleGeometry(0.039, 20)
          .rotateY(PI / 2)
          .translate(x + 0.002, y, z)
      );
    }
  }
  trace(
    lacquer,
    0.017,
    t => deck(-2.01, 0.91 * abs(2 * t - 1), Math.sign(2 * t - 1)),
    35
  );

  // Revolve a chamfered tire section. Recessed sidewall, contrasting rim
  // lip, brake rotor and forked spokes are all visible through the arch.
  for (const s of [-1, 1]) {
    for (const x of [-axle, axle]) {
      const tireZ = x < 0 ? 0.81 : 0.8;
      const outer = tireZ + 0.13;
      const at = (r: number, a: number, z: number): Point => [
        x + r * cos(a),
        hubY + r * sin(a),
        s * z,
      ];
      const tire: Profile = [
        [-0.13, 0.25],
        [-0.13, 0.301],
        [-0.12, 0.327],
        [-0.103, 0.346],
        [-0.076, 0.355],
        [0.076, 0.355],
        [0.103, 0.346],
        [0.12, 0.327],
        [0.13, 0.301],
        [0.13, 0.25],
      ];
      skin(rubber, 48, tire.length - 1, (u, v) => {
        const [dz, r] = tire[Math.round(v * (tire.length - 1))];
        return at(r, u * circle, tireZ + dz);
      });
      disc(black, at(0, 0, tireZ - 0.04), 0.253, 0.175);
      rim(rubber, at(0, 0, outer), 0.288, 0.005, 42);
      rim(alloy, at(0, 0, outer - 0.016), 0.252, 0.014, 44);
      rim(silver, at(0, 0, outer), 0.26, 0.006, 44);
      disc(alloy, at(0, 0, outer - 0.068), 0.198, 0.028);
      disc(dark, at(0, 0, outer - 0.052), 0.097, 0.025);
      for (let j = 0; j < 18; j++) {
        disc(
          black,
          at(0.164, (j * circle) / 18, outer - 0.053),
          0.006,
          0.003,
          6
        );
      }
      pad(
        leather,
        [x - 0.155, hubY + 0.028, s * (outer - 0.039)],
        [0.07, 0.185, 0.034],
        0.016,
        -0.13
      );
      // The spokes taper outward and split above the brake carrier.
      for (let j = 0; j < 5; j++) {
        const angle = (j * circle) / 5 + PI / 2;
        for (const fork of [-1, 1]) {
          const spoke: Surface = (u, v) => {
            const theta =
              angle +
              fork * (0.042 + 0.213 * u * u) +
              0.078 * u +
              0.5 * (v - 0.5) * (0.53 - 0.28 * u);
            return at(
              0.044 + 0.206 * u,
              theta,
              outer - 0.018 + 0.015 * u - 0.007 * pow(2 * v - 1, 2)
            );
          };
          skin(alloy, 8, 3, spoke);
          trace(silver, 0.006, t => spoke(t, fork > 0 ? 1 : 0), 8);
        }
        disc(dark, at(0.043, angle + 0.52, outer + 0.001), 0.009, 0.009, 8);
      }
      disc(alloy, at(0, 0, outer - 0.009), 0.061, 0.018, 18);
      disc(dark, at(0, 0, outer + 0.001), 0.031, 0.009, 18);
      star(at(0, 0, outer + 0.009), [0, 0, s], 0.038);
    }
  }

  for (const [finish, b] of Array.from(batches)) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(b.pos, 3)
    );
    geometry.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3));
    // Stretch only between the wheel arches, keeping the tires circular.
    const position = geometry.getAttribute("position");
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      position.setX(
        i,
        x +
          0.152 * smooth(x, 0.25, 0.88) -
          0.103 * (1 - smooth(x, -0.88, -0.43))
      );
    }
    geometry.setIndex(b.idx);
    geometry.computeBoundingSphere();
    const mesh = new THREE.Mesh(geometry, finish);
    mesh.castShadow = !finish.transparent;
    mesh.receiveShadow = !finish.transparent;
    mesh.renderOrder = finish === reflection ? 3 : finish.transparent ? 2 : 0;
    group.add(mesh);
  }
  const lights = (power: number) => {
    const p = clamp(power, 0, 1);
    front.emissiveIntensity = 0.43 + p * 4;
    rear.emissiveIntensity = p * 2.3;
    amber.emissiveIntensity = p * 1.45;
  };
  lacquer.name = "paint";
  chrome.name = "chrome";
  carbonRoof.name = "roof";
  glass.name = "glass";
  alloy.name = "alloy";
  rubber.name = "rubber";
  silver.name = "silver";
  finishCar(group);
  lights(0);
  return { group, lights };
}
