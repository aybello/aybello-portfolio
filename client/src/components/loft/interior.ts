import { parking } from "./parking";
import * as T from "three";
import {
  V,
  group,
  post,
  box,
  span,
  shade,
  ball,
  decal,
  batch,
  ink,
  rust,
  oak,
  metal,
  green,
  carbon,
  brass,
  cream,
  pi,
} from "./kit";
function tree(p: T.Group, x: number, z: number, s: number) {
  const g = group(p, x, 0, z);
  g.scale.setScalar(s);
  post(g, "#c6a382", 0, 0.31, 0, 0.24, 0.62, 0.33);
  post(g, cream, 0, 0.63, 0, 0.346, 0.07);
  post(g, ink, 0, 0.673, 0, 0.3, 0.018);
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4,
      l = 0.24 + (i % 3) * 0.13,
      y = 1.08 + (i % 6) * 0.154;
    const end = V(Math.cos(a) * l, y, Math.sin(a) * l);
    span(g, "#46653c", V(0, 0.64, 0), end, 0.016);
    const leaf = ball(
      g,
      ["#255548", "#427752", "#759450"][i % 3],
      end.x,
      end.y,
      end.z,
      0.133,
      0.34,
      0.048
    );
    leaf.rotation.order = "YXZ";
    leaf.rotation.y = pi / 2 - a;
    leaf.rotation.x = 0.56 + (i % 4) * 0.19;
  }
  shade(g, 0, 0, 1.35, 1.22);
}
function lamps(p: T.Group, x: number, y: number, z: number) {
  const mat = new T.MeshStandardMaterial({
    color: "#fff3d3",
    emissive: "#ffac50",
    emissiveIntensity: 0.22,
  });
  ball(p, mat, x, y, z, 0.183, 0.16, 0.183);
  post(p, brass, x, y + 0.13, z, 0.175, 0.084, 0.077);
  return mat;
}
export function makeInterior(root: T.Group) {
  const p = group(root);
  const white = "#efe4d0",
    wood = "#cf925e",
    graphite = "#253535";
  box(p, ink, 0, -0.27, 0, 10.96, 0.35, 8.74, 0.13);
  box(p, oak, 0, -0.093, 0, 10.85, 0.173, 8.64, 0.06);
  for (let i = 0; i < 26; i++) {
    const c = [
      "#dbb585",
      "#e8c99c",
      "#e4be92",
      "#deb689",
      "#e8c293",
      "#dcaf83",
    ][i % 6];
    box(p, c, 0, -0.026, -4.124 + i * 0.33, 10.76, 0.052, 0.326);
    for (const x of [-3.74, 0, 3.74])
      box(
        p,
        "#b37f59",
        x + 0.54 * (i % 4),
        0.001,
        -4.124 + i * 0.33,
        0.009,
        0.003,
        0.33
      );
  }
  shade(root, 0, 0.1, 14.6, 11.7, -0.51, 0.55);
  box(p, white, -5.32, 1.69, 0, 0.18, 3.46, 8.55, 0.043);
  box(p, "#cfbc9c", -5.205, 0.086, 0, 0.06, 0.17, 8.49);
  // Back wall with a long corner window, masonry piers and a walnut headboard.
  box(p, white, 0, 0.365, -4.21, 10.8, 0.73, 0.17);
  box(p, white, 0, 3.264, -4.21, 10.8, 0.321, 0.17);
  box(p, white, 3.45, 1.81, -4.21, 3.9, 2.58, 0.17);
  for (let i = 0; i < 28; i++)
    box(
      p,
      i % 4 ? oak : wood,
      1.573 + i * 0.139,
      1.703,
      -4.06,
      0.118,
      3.39,
      0.118
    );
  const view = decal(
    p,
    -1.85,
    1.924,
    -4.265,
    6.75,
    2.49,
    c => {
      const grad = c.createLinearGradient(0, 0, 0, 100);
      grad.addColorStop(0, "#86b5cb");
      grad.addColorStop(0.71, "#ffe4be");
      grad.addColorStop(1, "#efb383");
      c.fillStyle = grad;
      c.fillRect(0, 0, 100, 100);
      c.fillStyle = "#fff5cf";
      c.beginPath();
      c.ellipse(29, 30, 5.5, 14.9, 0, 0, pi * 2);
      c.fill();
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 30; i++) {
          const x = i * 3.45,
            y =
              43 + 18 * j + 14 * Math.sin(i * 17 + j * 6) + 8 * Math.cos(i * 3);
          c.fillStyle = ["#91a2a3", "#70898b", "#466469"][j];
          c.fillRect(x, y, 3.65, 100);
          for (let k = 0; k < 6; k++) {
            c.fillStyle = k % 3 ? "#f8d9a6" : "#b6caca";
            c.fillRect(x + 1, y + k * 5 + 3, 0.49, 1.65);
          }
        }
      c.fillStyle = "#506e75";
      c.beginPath();
      c.moveTo(17, 87);
      c.lineTo(18.4, 17);
      c.lineTo(19.65, 87);
      c.fill();
      c.fillRect(18.15, 6, 0.42, 22);
      c.fillRect(16.94, 28, 2.92, 4.2);
    },
    1024
  );
  view.material.depthWrite = true;
  for (let i = 0; i <= 6; i++)
    box(p, ink, -5.19 + i * 1.11, 1.91, -4.139, 0.066, 2.45, 0.115);
  for (const y of [0.74, 2.58, 3.09])
    box(p, ink, -1.86, y, -4.14, 6.76, 0.067, 0.12);
  box(p, wood, -1.86, 0.701, -4.02, 6.82, 0.105, 0.3);
  // The office
  box(p, "#d9c7a0", -3.88, 0.021, -0.63, 2.62, 0.036, 3.57, 0.025);
  const desk = group(p, -4.511, 0, -0.68);
  for (const z of [-1.28, 1.28]) {
    box(desk, graphite, 0, 0.367, z, 0.15, 0.743, 0.117);
    box(desk, graphite, 0, 0.08, z, 0.83, 0.085, 0.13);
  }
  box(desk, oak, 0, 0.801, 0, 1.03, 0.107, 3.03, 0.035);
  box(desk, wood, 0, 0.857, 0, 1.017, 0.018, 3.015);
  box(desk, ink, 0.357, 0.877, 0, 0.253, 0.022, 1.28, 0.02);
  for (const z of [-0.592, 0.592]) {
    box(desk, carbon, -0.27, 1.095, z, 0.073, 0.44, 0.077);
    box(desk, carbon, -0.27, 0.886, z, 0.25, 0.04, 0.38, 0.03);
    const panel = group(desk, -0.196, 1.454, z);
    panel.rotation.y = pi / 2 + Math.sign(z) * 0.178;
    box(panel, "#152025", 0, 0, 0, 1.19, 0.732, 0.068, 0.036);
    decal(
      panel,
      0,
      0.008,
      0.038,
      1.126,
      0.659,
      c => {
        c.fillStyle = "#092833";
        c.fillRect(0, 0, 100, 100);
        c.fillStyle = "#334450";
        c.fillRect(0, 0, 100, 10);
        for (let i = 0; i < 3; i++) {
          c.fillStyle = [rust, brass, "#6ca775"][i];
          c.fillRect(3 + 4 * i, 3, 2.7, 4.1);
        }
        if (z > 0) {
          for (let j = 0; j < 14; j++) {
            c.fillStyle = ["#ff9660", "#7fd8c0", "#b2c8ea", "#fbeed6"][j % 4];
            c.fillRect(
              8 + (j % 4) * 4,
              17 + j * 5.6,
              19 + 33 * Math.abs(Math.sin(j * 4)),
              2.19
            );
          }
        } else {
          c.fillStyle = "#1a4854";
          c.fillRect(5, 15, 90, 42);
          c.strokeStyle = "#67d2b9";
          c.lineWidth = 2.8;
          c.beginPath();
          for (let i = 0; i < 15; i++)
            c.lineTo(7 + i * 6, 49 - 1.8 * i + 8 * Math.cos(i * 2));
          c.stroke();
          for (let i = 0; i < 15; i++) {
            c.fillStyle = i % 3 ? "#ee8343" : "#efbd7a";
            c.fillRect(
              7 + i * 6,
              92,
              3.87,
              -9 - 18 * Math.abs(Math.sin(i * 5))
            );
          }
        }
      },
      384
    );
  }
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 4; j++)
      box(
        desk,
        i === 0 ? rust : cream,
        0.265 + j * 0.05,
        0.897,
        -0.37 + i * 0.055,
        0.035,
        0.017,
        0.043
      );
  ball(desk, "#87948b", 0.346, 0.91, 0.503, 0.072, 0.035, 0.052);
  post(desk, cream, 0.201, 0.985, 1.21, 0.099, 0.241);
  post(desk, "#402213", 0.201, 1.107, 1.21, 0.086, 0.013);
  shapeArt(p);
  const chair = group(root, -3.55, 0, -0.68);
  for (let j = 0; j < 5; j++) {
    const leg = group(chair);
    leg.rotation.y = (j * 2 * pi) / 5;
    box(leg, ink, 0.167, 0.145, 0, 0.39, 0.06, 0.072, 0.028);
    ball(leg, carbon, 0.34, 0.094, 0, 0.062);
  }
  post(chair, ink, 0, 0.295, 0, 0.062, 0.361);
  box(chair, green, 0, 0.508, 0, 0.561, 0.128, 0.639, 0.059);
  box(chair, green, 0.276, 0.907, 0, 0.115, 0.846, 0.61, 0.075).rotation.z =
    -0.118;
  box(chair, "#26453f", 0.344, 0.965, 0, 0.047, 0.557, 0.12, 0.022).rotation.z =
    -0.118;
  batch(chair);
  // Upholstered platform bed, stacked linens and a folded woven throw
  const bed = group(p, 3.565, 0, -2.3);
  box(bed, "#ede3c7", -0.12, 0.018, 0.211, 3.28, 0.04, 3.27, 0.023);
  box(bed, oak, 0, 0.263, 0, 2.31, 0.392, 2.884, 0.061);
  box(bed, "#436863", 0, 0.808, -1.535, 2.34, 1.422, 0.195, 0.093);
  box(bed, cream, 0, 0.55, 0, 2.26, 0.33, 2.83, 0.143);
  for (const x of [-0.52, 0.52])
    box(
      bed,
      "#fff9eb",
      x,
      0.793,
      -0.981,
      0.974,
      0.231,
      0.669,
      0.145
    ).rotation.x = 0.185;
  box(bed, "#eae4cd", 0, 0.734, 0.433, 2.322, 0.177, 2.017, 0.111);
  box(bed, "#fffcf0", 0, 0.831, -0.403, 2.367, 0.103, 0.374, 0.065);
  box(bed, green, 0, 0.868, 0.987, 2.361, 0.087, 0.77, 0.052);
  for (const z of [0.733, 1.233])
    box(bed, "#bdc6ad", 0, 0.916, z, 2.36, 0.008, 0.047);
  box(bed, oak, -1.541, 0.355, -1.16, 0.643, 0.663, 0.651, 0.05);
  box(bed, brass, -1.541, 0.5, -0.83, 0.221, 0.036, 0.034);
  post(bed, brass, -1.54, 0.84, -1.16, 0.037, 0.41);
  const bedside = lamps(bed, -1.54, 1.152, -1.16);
  for (const x of [2.765, 4.28]) {
    box(p, "#593527", x, 2.391, -3.953, 1.185, 1.39, 0.073);
    decal(
      p,
      x,
      2.391,
      -3.907,
      1.098,
      1.292,
      c => {
        c.fillStyle = cream;
        c.fillRect(0, 0, 100, 100);
        if (x > 3) {
          c.fillStyle = green;
          c.fillRect(10, 9, 80, 82);
          c.fillStyle = brass;
          c.beginPath();
          c.arc(50, 44, 29, 0, 2 * pi);
          c.fill();
          for (let y = 43; y < 83; y += 7) {
            c.fillStyle = green;
            c.fillRect(15, y, 71, 3.8);
          }
          return;
        }
        c.fillStyle = rust;
        c.beginPath();
        c.arc(63, 35, 21, 0, 2 * pi);
        c.fill();
        for (let i = 0; i < 3; i++) {
          c.fillStyle = [green, ink, oak][i];
          c.beginPath();
          c.arc(i % 2 ? 99 : 2, 106, 73 - 13 * i, 0, pi * 2);
          c.fill();
        }
      },
      256
    );
  }
  const glow = lamps(p, -3.16, 2.316, -2.044);
  post(p, ink, -3.16, 2.943, -2.044, 0.015, 1.051);
  post(p, rust, -3.16, 2.448, -2.044, 0.352, 0.243, 0.127);
  tree(p, -4.66, -3.414, 1.236);
  tree(p, 5.003, -0.502, 0.839);
  // A low graphite inlay frames the car.
  const bay = group(p, parking.x, 0, parking.z);
  bay.rotation.y = parking.yaw;
  box(bay, "#8e7965", 0, 0.021, 0, 5.08, 0.043, 2.62, 0.037);
  box(bay, "#53625e", 0, parking.top - 0.026, 0, 5, 0.052, 2.526, 0.033);
  for (const z of [-1.168, 1.168])
    box(bay, "#9ca691", 0, parking.top + 0.004, z, 4.587, 0.006, 0.022);
  shade(bay, 0, 0, 5.29, 2.686, parking.top + 0.009, 0.92);
  batch(p);
  return { chair, bedside, glow, sky: view.material as T.MeshBasicMaterial };
}
function shapeArt(p: T.Group) {
  for (const y of [2.036, 2.833]) {
    box(p, oak, -4.979, y, -0.704, 0.436, 0.073, 3.468);
    for (let i = 0; i < 7; i++) {
      const h = 0.236 + 0.129 * Math.abs(Math.sin(i * 4 + y));
      box(
        p,
        [rust, ink, green, woodTone, brass, cream, carbon][i],
        -4.968,
        y + 0.037 + h / 2,
        (y > 2.2 ? 0.034 : -2.103) + i * 0.125,
        0.261,
        h,
        0.115
      );
    }
  }
  const logo = decal(p, -5.179, 2.493, -0.423, 1.014, 0.59, c => {
    c.fillStyle = ink;
    c.beginPath();
    c.moveTo(14, 88);
    c.lineTo(38, 10);
    c.lineTo(49, 10);
    c.lineTo(72, 88);
    c.lineTo(55, 88);
    c.lineTo(43, 41);
    c.lineTo(30, 88);
    c.fill();
    c.fillStyle = rust;
    c.beginPath();
    c.ellipse(83, 78, 7, 11, 0, 0, 2 * pi);
    c.fill();
  });
  logo.rotation.y = pi / 2;
  const clock = decal(p, -5.203, 2.32, 2.851, 0.94, 0.94, c => {
    c.fillStyle = ink;
    c.beginPath();
    c.arc(50, 50, 50, 0, 2 * pi);
    c.fill();
    c.fillStyle = cream;
    c.beginPath();
    c.arc(50, 50, 45, 0, 2 * pi);
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(50, 16);
    c.lineTo(50, 50);
    c.lineTo(71, 62);
    c.stroke();
  });
  clock.rotation.y = pi / 2;
}
const woodTone = "#dea56b";
