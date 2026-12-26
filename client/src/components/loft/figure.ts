import * as T from "three";
import {
  V,
  group,
  post,
  box,
  ball,
  shade,
  batch,
  ink,
  rust,
  cream,
  pi,
  span,
} from "./kit";
import type { Pose } from "./motion";
const skin = "#884629",
  hair = "#211814",
  shirt = "#f05b24",
  pants = "#163233";
const axis = V(0, 1, 0);
function link(p: T.Group, color: string, r: number, r2: number) {
  const m = post(p, color, 0, 0, 0, r, 1, r2);
  return (a: T.Vector3, b: T.Vector3) => {
    m.position.lerpVectors(a, b, 0.5);
    const d = b.clone().sub(a);
    m.scale.y = d.length();
    m.quaternion.setFromUnitVectors(axis, d.normalize());
  };
}
// Solve the hinge position from the end points and a bend direction.
function joint(a: T.Vector3, b: T.Vector3, pole: T.Vector3, r: number) {
  const v = b.clone().sub(a),
    l = v.length() / 2;
  v.normalize();
  pole.addScaledVector(v, -pole.dot(v)).normalize();
  return a
    .clone()
    .lerp(b, 0.5)
    .addScaledVector(pole, Math.sqrt(Math.max(0, r * r - l * l)));
}
export function makeFigure(root: T.Group) {
  const torso = group(root),
    head = group(torso, 0, 0.649, 0);
  ball(torso, pants, 0, 0.018, 0, 0.203, 0.149, 0.146);
  post(torso, shirt, 0, 0.324, 0, 0.184, 0.549, 0.245).scale.z = 0.669;
  ball(torso, shirt, 0, 0.534, 0, 0.284, 0.115, 0.151);
  box(torso, "#ffede2", 0.112, 0.485, 0.146, 0.077, 0.053, 0.009);
  post(torso, skin, 0, 0.641, 0, 0.091, 0.158);
  post(torso, "#ad401e", 0, 0.622, 0, 0.114, 0.035);
  ball(head, skin, 0, 0.184, 0, 0.159, 0.201, 0.169);
  ball(head, skin, 0, 0.11, 0.043, 0.145, 0.105, 0.113);
  ball(head, hair, 0, 0.283, -0.009, 0.172, 0.125, 0.172);
  ball(head, hair, 0, 0.208, -0.077, 0.158, 0.145, 0.105);
  ball(head, hair, 0, 0.084, 0.056, 0.143, 0.091, 0.114);
  ball(head, skin, 0, 0.136, 0.104, 0.131, 0.087, 0.083);
  ball(head, skin, 0, 0.16, 0.175, 0.038, 0.032, 0.035);
  box(head, hair, 0, 0.096, 0.188, 0.095, 0.017, 0.014, 0.005);
  for (const s of [-1, 1]) {
    ball(head, skin, 0.16 * s, 0.163, 0, 0.029, 0.05, 0.032);
    ball(head, hair, 0.068 * s, 0.188, 0.158, 0.016, 0.022, 0.01);
    box(
      head,
      hair,
      0.067 * s,
      0.223,
      0.149,
      0.068,
      0.013,
      0.021,
      0.006
    ).rotation.z = s * 0.08;
    span(
      head,
      hair,
      V(0.138 * s, 0.235, 0.051),
      V(0.131 * s, 0.085, 0.068),
      0.018,
      0.027
    );
  }
  for (let i = 0; i < 21; i++) {
    const ang = (2 * pi * i) / 21;
    ball(
      head,
      hair,
      0.136 * Math.cos(ang),
      0.318 + 0.014 * Math.sin(i * 7),
      0.135 * Math.sin(ang),
      0.047,
      0.056,
      0.043
    );
  }
  batch(head);
  const soft = shade(root, 0, 0, 1.1, 0.746, 0.08, 0.43);
  const limbs = [-1, 1].map((s, i) => {
    const shoulder = ball(root, shirt, 0, 0, 0, 0.097, 0.098, 0.104);
    const sleeve = link(root, shirt, 0.101, 0.094),
      arm = link(root, skin, 0.086, 0.064),
      forearm = link(root, skin, 0.077, 0.05);
    const elbow = ball(root, skin, 0, 0, 0, 0.068);
    const watch = link(root, ink, 0.061, 0.06);
    const fist = ball(root, skin, 0, 0, 0, 0.066, 0.073, 0.081);
    const thigh = link(root, pants, 0.112, 0.084),
      knee = ball(root, pants, 0, 0, 0, 0.088);
    const shin = link(root, pants, 0.088, 0.052);
    const foot = group(root);
    box(foot, cream, 0, -0.003, 0.057, 0.15, 0.135, 0.314, 0.065);
    box(foot, "#edf2db", 0, -0.062, 0.056, 0.161, 0.062, 0.329, 0.025);
    box(
      foot,
      rust,
      0.074 * s,
      0.001,
      0.071,
      0.014,
      0.033,
      0.131,
      0.004
    ).rotation.x = -0.244;
    batch(foot);
    return (pose: Pose) => {
      const a = pose.shoulder(s),
        b = pose.hands[i];
      const e = joint(
        a,
        b,
        pose.flat(s * (0.36 + 0.6 * pose.lie), -0.72, -1 + pose.lie * 1.64),
        0.355
      );
      shoulder.position.copy(a);
      sleeve(a, a.clone().lerp(e, 0.563));
      arm(a, e);
      forearm(e, b);
      elbow.position.copy(e);
      watch(e.clone().lerp(b, 0.75), e.clone().lerp(b, 0.882));
      fist.position.copy(b);
      fist.quaternion.copy(pose.q);
      const h = pose.hip.clone().add(pose.flat(s * 0.107, 0, 0)),
        f = pose.feet[i];
      const j = joint(
        h,
        f,
        pose.flat(s * 0.06, pose.lie, 1 - 0.92 * pose.lie),
        0.449
      );
      knee.position.copy(j);
      thigh(h, j);
      shin(j, f);
      foot.position.copy(f);
      foot.rotation.set(-pose.sleep * 1.28, pose.yaw + s * 0.098, 0, "YXZ");
    };
  });
  return (pose: Pose) => {
    torso.position.copy(pose.hip);
    torso.quaternion.copy(pose.q);
    head.rotation.set(pose.bend, pose.gaze, 0);
    soft.position.set(pose.hip.x, 0.082, pose.hip.z);
    limbs.forEach(limb => limb(pose));
  };
}
