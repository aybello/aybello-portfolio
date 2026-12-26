import * as T from "three";
import { V, batch, box, carbon, group, pi, rust, shape, span } from "./kit";

const mat = "#30373a",
  rubber = "#14191c",
  frame = "#242f31";
const piping = "#bb7853";
const steel = new T.MeshStandardMaterial({
  color: "#c2cecf",
  metalness: 0.55,
  roughness: 0.31,
});
const gunmetal = new T.MeshStandardMaterial({
  color: "#647271",
  metalness: 0.47,
  roughness: 0.39,
});

// Cylindrical fittings and turned plates share a Z axis with the bar.
function collar(
  p: T.Group,
  material: string | T.Material,
  z: number,
  r: number,
  depth: number,
  sides = 24
) {
  const g = new T.CylinderGeometry(r, r, depth, sides).rotateX(pi / 2);
  return shape(p, g, material, 0, 0, z);
}
function ring(
  p: T.Group,
  material: string | T.Material,
  z: number,
  r: number,
  wire: number
) {
  shape(p, new T.TorusGeometry(r, wire, 5, 32), material, 0, 0, z);
}

function freeBar(root: T.Group) {
  const bar = group(root, -4.085, 1.184, 2.584);
  bar.name = "Bench press · Olympic bar";
  collar(bar, steel, 0, 0.015, 2.04);
  for (const s of [-1, 1]) {
    collar(bar, gunmetal, s * 0.382, 0.0156, 0.313);
    for (const z of [0.29, 0.49]) collar(bar, steel, s * z, 0.016, 0.008);
    collar(bar, steel, s * 0.838, 0.025, 0.364);
    collar(bar, gunmetal, s * 0.672, 0.045, 0.03);
    // Two independent bumpers with a relief rim and machined centre.
    for (const [z, r, d] of [
      [0.73, 0.225, 0.08],
      [0.803, 0.19, 0.058],
    ]) {
      collar(bar, rubber, s * z, r, d, 40);
      for (const face of [-1, 1]) {
        const edge = z + face * d * 0.5;
        collar(bar, carbon, s * edge, r - 0.022, 0.004, 36);
        ring(bar, rubber, s * edge, r - 0.026, 0.006);
        ring(bar, gunmetal, s * edge, 0.076, 0.004);
      }
    }
    ring(bar, rust, s * 0.836, 0.144, 0.005);
    for (let i = 0; i < 4; i++) {
      const a = (i * pi) / 2;
      box(
        bar,
        gunmetal,
        0.113 * Math.cos(a),
        0.113 * Math.sin(a),
        s * 0.836,
        0.027,
        0.012,
        0.005
      ).rotation.z = a;
    }
    collar(bar, steel, s * 0.834, 0.052, 0.012);
    collar(bar, rust, s * 0.859, 0.044, 0.036);
    box(bar, rubber, 0.011, 0.045, s * 0.86, 0.052, 0.017, 0.033).rotation.z =
      -0.26;
    collar(bar, rubber, s * 1.018, 0.022, 0.004);
  }
  batch(bar);
  return bar;
}

function benchAndRack(p: T.Group) {
  // In this group x=0 is the midpoint of the cushion and y is floor height.
  const b = group(p, -3.37, 0, 2.584);
  const rackX = -0.85;
  box(b, frame, 0, 0.327, 0, 1.505, 0.092, 0.088);
  box(b, rubber, 0, 0.373, 0, 1.59, 0.023, 0.362, 0.01);
  box(b, "#513328", 0, 0.39, 0, 1.612, 0.026, 0.384, 0.013);
  box(b, piping, 0, 0.403, 0, 1.614, 0.008, 0.383);
  box(b, "#8c4f34", 0, 0.436, 0, 1.62, 0.068, 0.39, 0.029);
  for (const s of [-1, 1]) {
    const x = s * 0.598;
    box(b, frame, x, 0.175, 0, 0.086, 0.262, 0.09);
    box(b, frame, x, 0.077, 0, 0.09, 0.069, 0.556);
    box(b, rubber, x, 0.067, s * 0.248, 0.117, 0.086, 0.096, 0.011);
    box(b, rubber, x, 0.067, -s * 0.248, 0.117, 0.086, 0.096, 0.011);
    box(b, gunmetal, x, 0.284, 0, 0.139, 0.018, 0.147);
    box(b, frame, x - s * 0.077, 0.213, 0, 0.057, 0.235, 0.063).rotation.z =
      s * 0.72;
    box(b, piping, 0, 0.47, s * 0.156, 1.541, 0.001, 0.003);

    const z = s * 0.59;
    box(b, frame, rackX, 0.773, z, 0.081, 1.433, 0.081);
    box(b, rubber, rackX, 1.493, z, 0.085, 0.022, 0.085, 0.007);
    box(b, frame, -0.769, 0.089, z, 1.147, 0.079, 0.087);
    box(b, frame, -1.011, 0.264, z, 0.068, 0.464, 0.062).rotation.z = -0.695;
    for (const foot of [-1.297, -0.239]) {
      box(b, rubber, foot, 0.073, z, 0.137, 0.097, 0.127, 0.015);
      span(b, steel, V(foot, 0.113, z), V(foot, 0.135, z), 0.016);
    }
    for (let i = 0; i < 14; i++) {
      const y = 0.523 + i * 0.066;
      span(b, rubber, V(rackX + 0.039, y, z), V(rackX + 0.042, y, z), 0.012);
      span(
        b,
        rubber,
        V(rackX, y, z + s * 0.039),
        V(rackX, y, z + s * 0.042),
        0.012
      );
    }
    box(b, rust, rackX, 1.429, z, 0.084, 0.032, 0.084);
    // The 15 mm radius shaft rests on the lined J-cup at y=1.169.
    box(b, gunmetal, rackX, 1.157, z, 0.098, 0.158, 0.097);
    span(
      b,
      steel,
      V(rackX, 1.122, z - 0.058),
      V(rackX, 1.122, z + 0.058),
      0.018
    );
    box(b, rust, -0.75, 1.144, z, 0.161, 0.034, 0.073);
    box(b, rubber, -0.743, 1.165, z, 0.127, 0.008, 0.065);
    box(b, rust, -0.677, 1.174, z, 0.016, 0.047, 0.071);
    box(b, rubber, -0.799, 1.19, z, 0.01, 0.074, 0.067);
  }
  box(b, frame, rackX, 0.09, 0, 0.08, 0.079, 1.134);
}

function dumbbells(p: T.Group) {
  for (const x of [-2.842, -2.522]) {
    const g = group(p, x, 0.024 + 0.094 * Math.cos(pi / 6), 3.49);
    g.rotation.set(0, 0.18, pi / 6, "YXZ");
    collar(g, steel, 0, 0.018, 0.3);
    collar(g, gunmetal, 0, 0.019, 0.104);
    for (const s of [-1, 1]) {
      collar(g, steel, s * 0.069, 0.042, 0.016);
      collar(g, rubber, s * 0.118, 0.094, 0.09, 6);
      collar(g, carbon, s * 0.163, 0.077, 0.009, 6);
      collar(g, gunmetal, s * 0.169, 0.039, 0.006, 12);
      collar(g, rust, s * 0.173, 0.021, 0.003, 12);
    }
  }
}

function pullUpStation(p: T.Group) {
  const frameBase = group(p, -0.68, 0, -2.86);
  const h = 2.47;
  const xBar = (
    x: number,
    r: number,
    width: number,
    finish: string | T.Material
  ) => {
    span(frameBase, finish, V(x - width / 2, h, 0), V(x + width / 2, h, 0), r);
  };
  box(frameBase, frame, 0, 0.087, -0.755, 1.534, 0.077, 0.085);
  box(frameBase, frame, 0, h - 0.022, -0.755, 1.534, 0.083, 0.085);
  for (const s of [-1, 1]) {
    const x = 0.766 * s;
    box(frameBase, frame, x, 1.285, -0.755, 0.074, 2.479, 0.078);
    box(frameBase, frame, x, 0.083, -0.296, 0.084, 0.085, 1.36);
    for (const z of [-0.932, 0.341]) {
      box(frameBase, rubber, x, 0.05, z, 0.115, 0.1, 0.135, 0.014);
      span(frameBase, steel, V(x, 0.114, z), V(x, 0.132, z), 0.016);
    }
    box(frameBase, frame, x, 0.337, -0.539, 0.06, 0.63, 0.068).rotation.x =
      -0.741;
    box(frameBase, frame, x, h, -0.374, 0.073, 0.073, 0.831);
    box(
      frameBase,
      frame,
      x,
      h - 0.206,
      -0.494,
      0.054,
      0.641,
      0.056
    ).rotation.x = 0.903;
    box(frameBase, gunmetal, x, h, 0, 0.095, 0.091, 0.094, 0.009);
    box(frameBase, rust, x, 2.326, -0.755, 0.077, 0.031, 0.082);
    for (const y of [0.19, 0.255, 2.405, 2.485]) {
      span(
        frameBase,
        steel,
        V(x - 0.047, y, -0.755),
        V(x + 0.047, y, -0.755),
        0.012
      );
    }
    xBar(0.412 * s, 0.019, 0.322, rubber);
    for (const offset of [0.256, 0.568]) xBar(offset * s, 0.02, 0.013, rust);
    xBar(0.858 * s, 0.024, 0.014, rubber);
  }
  xBar(0, 0.016, 1.73, steel);
}

export function makeGym(root: T.Group): { bar: T.Group } {
  const fixtures = group(root);
  fixtures.name = "Training stations";
  box(fixtures, mat, -3.425, 0.012, 2.614, 3.25, 0.024, 2.592, 0.012);
  for (const x of [-4.239, -3.425, -2.611])
    box(fixtures, frame, x, 0.024, 2.614, 0.007, 0.001, 2.56);
  for (const z of [2.182, 3.046])
    box(fixtures, frame, -3.425, 0.024, z, 3.22, 0.001, 0.007);
  for (const z of [1.37, 3.855])
    box(fixtures, gunmetal, -3.425, 0.024, z, 3.126, 0.001, 0.009);
  for (const x of [-4.988, -1.862])
    box(fixtures, gunmetal, x, 0.024, 2.614, 0.009, 0.001, 2.486);
  for (const x of [-2.155, -2.074, -1.993]) {
    box(fixtures, rust, x, 0.025, 3.736, 0.039, 0.002, 0.115).rotation.y = 0.39;
  }
  benchAndRack(fixtures);
  dumbbells(fixtures);
  pullUpStation(fixtures);
  batch(fixtures);
  return { bar: freeBar(root) };
}
