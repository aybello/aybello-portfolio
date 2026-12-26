import * as T from "three";
import { V, pi } from "./kit";
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export const between = (a: number, b: number, t: number) => a + (b - a) * t;
const eased = (t: number, start: number, end: number) =>
  smooth((t - start) / (end - start));
const wave = (n: number) => 0.5 - 0.5 * Math.cos(pi * 2 * n);
const a = V(-3.55, 0.628, -0.68),
  b = V(-3.141, 0.6, 2.584),
  c = V(-0.68, 0.94, -3.039),
  d = V(3.55, 0.98, -2.51);
export const stops = ["Work", "Bench", "Pull-ups", "Rest"] as const;
export const holds = [6.1, 7.9, 6.9, 5.6];
export const seat = (k: number) =>
  [V(-3.21, 0.931, -0.68), V(-2.21, 0.966, 2.584), c, V(3.53, 0.95, -0.477)][k];
const facing = [-pi / 2, pi / 2, 0, 0];
export const rack = V(-4.085, 1.184, 2.584);
export const nearDesk = V(-2.58, 0, -0.65),
  corridor = V(-2.2, 0, -1.434);
const betweenCarAndBed = V(1.33, 0, -0.52);
// Waypoints keep every route clear of the car, free weights and bench.
export function route(from: number, to: number) {
  const forward = from < to,
    low = Math.min(from, to),
    high = Math.max(from, to);
  const via: T.Vector3[] = [];
  if (low === 0) {
    via.push(nearDesk);
    if (high === 1) via.push(V(-2.023, 0, 0.72), V(-1.973, 0, 1.95));
    else via.push(corridor);
  }
  if (low === 1) via.push(V(-2.021, 0, 1.9), V(-2.09, 0, 0.03), corridor);
  if (high === 2) via.push(V(-0.69, 0, -2.085));
  if (high === 3) {
    if (low === 2) via.push(V(-0.56, 0, -1.66));
    via.push(V(0.5, 0, -0.842), betweenCarAndBed, V(2.9, 0, -0.51));
  }
  const pts = [seat(low), ...via, seat(high)].map(v => V(v.x, 0, v.z));
  if (!forward) pts.reverse();
  return new T.CatmullRomCurve3(pts);
}
function skeleton(hip: T.Vector3, yaw: number, tilt = 0) {
  const q = new T.Quaternion().setFromEuler(new T.Euler(tilt, yaw, 0, "YXZ"));
  const flat = (x: number, y: number, z: number) =>
    V(x, y, z).applyAxisAngle(V(0, 1, 0), yaw);
  const up = (x: number, y: number, z: number) =>
    V(x, y, z).applyQuaternion(q).add(hip);
  const shoulder = (s: number) => up(s * 0.223, 0.529, 0);
  const neutral = (s: number) =>
    hip.clone().add(flat(0.106 * s, 0.095 - hip.y, 0.028));
  return {
    hip,
    yaw,
    q,
    flat,
    up,
    shoulder,
    feet: [neutral(-1), neutral(1)],
    hands: [up(-0.299, -0.075, 0.081), up(0.299, -0.075, 0.081)],
    gaze: 0,
    bend: 0,
    bar: rack.clone(),
    chair: 1,
    walk: 0,
    lie: 0,
    sleep: 0,
    gripping: false,
  };
}
export type Pose = ReturnType<typeof skeleton>;
export function walking(
  curve: T.CatmullRomCurve3,
  from: number,
  to: number,
  u: number
) {
  const s = clamp(u),
    length = curve.getLength(),
    turns = Math.max(1, Math.round(length / 1.22));
  const blend = smooth(s / 0.1) * smooth((1 - s) / 0.1);
  const progress =
    s < 0.1
      ? (s * s) / 0.18
      : s > 0.9
        ? 1 - (1 - s) ** 2 / 0.18
        : (s - 0.05) / 0.9;
  const pos = curve.getPointAt(progress),
    v = curve.getTangentAt(progress);
  const yaw = Math.atan2(v.x, v.z);
  const turn = (angle: number) =>
    Math.atan2(Math.sin(angle - yaw), Math.cos(angle - yaw));
  const heading =
    yaw +
    turn(facing[from]) * (1 - smooth(s / 0.156)) +
    turn(facing[to]) * smooth((s - 0.83) / 0.17);
  const phase = progress * turns * pi * 2;
  const pose = skeleton(
    V(pos.x, 0.936 + 0.027 * Math.cos(2 * phase) * blend, pos.z),
    heading,
    0.056 * blend
  );
  pose.walk = blend;
  for (const [i, side] of [
    [0, -1],
    [1, 1],
  ]) {
    const stride = phase + i * pi;
    // Linear stance keeps a planted foot still as the hips travel past it.
    const step = (stride / (2 * pi)) % 1;
    const reach =
      (step < 0.5 ? 1 - 4 * step : -Math.cos(2 * pi * (step - 0.5))) * blend;
    pose.feet[i] = pose.hip
      .clone()
      .add(
        pose.flat(
          side * 0.105,
          0.098 - pose.hip.y + Math.max(0, -Math.sin(stride)) * 0.137 * blend,
          0.03 + Math.min(0.325, length / (4 * turns)) * reach
        )
      );
    pose.hands[i] = pose.up(
      side * 0.309,
      -0.083 + 0.093 * Math.abs(reach),
      0.1 - 0.296 * reach
    );
  }
  return pose;
}
export function activity(k: number, t: number) {
  const left = holds[k] - t;
  const sit = eased(t, 0, 0.86) * eased(left, 0, 0.86);
  if (k === 0) {
    const typing = eased(t, 0.39, 1.1) * eased(left, 0.35, 1.1);
    const pose = skeleton(
      seat(0).lerp(a, sit),
      -pi / 2,
      typing * (0.159 + 0.021 * Math.sin(t * 3))
    );
    pose.chair = eased(t, 0, 0.57) * eased(left, 0, 0.57);
    pose.chair = 1 - pose.chair;
    pose.gaze = Math.sin(t * 1.865) * 0.294 * typing;
    pose.bend = typing * 0.074;
    for (const [i, s] of [
      [0, -1],
      [1, 1],
    ]) {
      pose.feet[i].lerp(V(-3.966, 0.13, -0.68 + 0.147 * s), sit);
      pose.hands[i].lerp(
        V(
          -4.151 + 0.027 * Math.sin(7 * t + i),
          0.949 + 0.021 * Math.cos(t * 15 + 3 * i),
          -0.68 +
            0.161 * s +
            0.037 * Math.cos(6 * t) +
            (s > 0 ? 0.324 * eased(t, 2.28, 2.68) * eased(left, 1.77, 2.16) : 0)
        ),
        typing
      );
    }
    return pose;
  }
  if (k === 1) {
    const lie = eased(t, 0.61, 1.604) * eased(left, 0.627, 1.632);
    const grip = eased(t, 1.42, 2.026) * eased(left, 1.47, 2.026);
    const lift = eased(t, 2.026, 2.58) * eased(left, 2.026, 2.58);
    const press = wave(3 * clamp((t - 2.58) / (holds[k] - 5.16)));
    const hip = seat(1)
      .lerp(V(-2.822, 0.61, 2.584), sit)
      .lerp(b, lie);
    const pose = skeleton(hip, pi / 2, -pi * 0.5 * lie);
    pose.bar.lerp(V(-3.694, 1.247 - 0.383 * press, 2.584), lift);
    pose.bar.y += 0.083 * Math.sin(lift * pi);
    pose.lie = lie;
    pose.gripping = grip > 0.92;
    for (const [i, s] of [
      [0, -1],
      [1, 1],
    ]) {
      pose.feet[i].lerp(V(-2.462, 0.133, 2.584 - s * 0.345), sit);
      pose.hands[i]
        .lerp(pose.up(0.346 * s, 0.3, 0.309), lie)
        .lerp(pose.bar.clone().add(V(0, 0, -0.387 * s)), grip);
    }
    return pose;
  }
  if (k === 2) {
    const reach = eased(t, 0, 0.667) * eased(left, 0, 0.667);
    const raised = eased(t, 0.21, 0.982) * eased(left, 0.21, 0.982);
    const pull = wave(3 * clamp((t - 1.04) / (holds[k] - 2.08)));
    const hip = c.clone();
    hip.y += 0.288 * reach + 0.087 * raised + 0.492 * pull;
    hip.z -= 0.082 * pull;
    const pose = skeleton(hip, 0, 0.039 * reach - 0.035 * pull);
    pose.bend = -0.17 * reach;
    pose.gripping = reach > 0.964;
    for (const [i, s] of [
      [0, -1],
      [1, 1],
    ]) {
      pose.feet[i].lerp(
        hip.clone().add(V(0.083 * s, -0.77, -0.26 - 0.124 * pull)),
        raised
      );
      pose.hands[i].lerp(V(-0.68 + s * 0.39, 2.47, -2.86), reach);
      pose.hands[i].z += 0.33 * Math.sin(reach * pi);
    }
    return pose;
  }
  const lie = eased(t, 0.563, 1.712) * eased(left, 0.563, 1.712);
  const pose = skeleton(
    seat(3)
      .lerp(V(3.55, 1.019, -1.126), sit)
      .lerp(d, lie),
    0,
    -pi * 0.5 * lie
  );
  pose.sleep = lie;
  pose.lie = lie;
  pose.gaze = lie * (0.24 + 0.058 * Math.sin(t * 2));
  for (const [i, s] of [
    [0, -1],
    [1, 1],
  ]) {
    pose.feet[i]
      .lerp(V(3.55 + 0.14 * s, 0.95, -0.737), sit)
      .lerp(V(3.55 + 0.118 * s, 1.04, -1.626), lie);
    pose.hands[i].lerp(
      pose.up(0.145 * s, 0.242, 0.219 + 0.013 * Math.sin(3 * t)),
      lie
    );
  }
  return pose;
}
