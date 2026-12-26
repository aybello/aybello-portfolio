import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export type Paint = string | T.Material;
export const ink = "#172b2b",
  carbon = "#263031",
  metal = "#83938f",
  rust = "#db4c20",
  oak = "#ad6c43",
  brass = "#e1ae66",
  cream = "#fff2d8",
  green = "#0b6257";
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const pi = Math.PI;
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
export function shape(
  p: T.Object3D,
  geo: T.BufferGeometry,
  c: Paint,
  x: number,
  y: number,
  z: number
) {
  const m = new T.Mesh(
    geo,
    typeof c === "string"
      ? new T.MeshStandardMaterial({ color: c, roughness: 0.72 })
      : c
  );
  m.castShadow = m.receiveShadow = true;
  m.position.set(x, y, z);
  p.add(m);
  return m;
}
export function box(
  p: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0
) {
  return shape(
    p,
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    c,
    x,
    y,
    z
  );
}
export function ball(
  p: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h = w,
  d = w
) {
  const m = shape(p, new T.SphereGeometry(1, 16, 12), c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
export function post(
  p: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  height: number,
  top = r
) {
  return shape(p, new T.CylinderGeometry(top, r, height, 20), c, x, y, z);
}
export function span(
  p: T.Object3D,
  c: Paint,
  a: T.Vector3,
  b: T.Vector3,
  r: number,
  r2 = r
) {
  const v = b.clone().sub(a);
  const m = post(p, c, 0, 0, 0, r, v.length(), r2);
  m.position.lerpVectors(a, b, 0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), v.normalize());
  return m;
}
export function decal(
  p: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  res = 512
) {
  const el = document.createElement("canvas");
  el.width = res;
  el.height = Math.round((res * h) / w);
  const ctx = el.getContext("2d")!;
  ctx.scale(el.width / 100, el.height / 100);
  draw(ctx);
  const texture = new T.CanvasTexture(el);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  const m = shape(
    p,
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    }),
    x,
    y,
    z
  );
  m.castShadow = m.receiveShadow = false;
  return m;
}
export function shade(
  p: T.Object3D,
  x: number,
  z: number,
  w: number,
  d: number,
  y = 0.012,
  opacity = 0.46
) {
  const s = decal(
    p,
    x,
    y,
    z,
    w,
    d,
    c => {
      const g = c.createRadialGradient(50, 50, 4, 50, 50, 50);
      g.addColorStop(0, "#271a12");
      g.addColorStop(0.58, "#271a1299");
      g.addColorStop(1, "#271a1200");
      c.fillStyle = g;
      c.fillRect(0, 0, 100, 100);
    },
    128
  );
  s.rotation.x = -pi / 2;
  s.material.opacity = opacity;
  return s;
}
// Collapse fixed furniture into batches. The character and its equipment stay articulated.
export function batch(root: T.Group) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const items = new Map<
    string,
    { material: T.Material; parts: T.BufferGeometry[] }
  >();
  const old: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = [];
  root.traverse(m => {
    if (
      !(m instanceof T.Mesh) ||
      !(m.material instanceof T.MeshStandardMaterial) ||
      m.material.map ||
      m.material.transparent ||
      m.material.emissive.getHex()
    )
      return;
    const key = [
      m.material.color.getHex(),
      m.material.roughness,
      m.material.metalness,
    ].join();
    if (!items.has(key)) items.set(key, { material: m.material, parts: [] });
    const geo = m.geometry.index
      ? m.geometry.toNonIndexed()
      : m.geometry.clone();
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld));
    items.get(key)!.parts.push(geo);
    old.push(m);
  });
  const keep = new Set(Array.from(items.values()).map(v => v.material));
  for (const m of old) {
    m.removeFromParent();
    m.geometry.dispose();
    if (!keep.has(m.material)) m.material.dispose();
  }
  for (const { parts, material } of Array.from(items.values())) {
    shape(root, mergeGeometries(parts), material, 0, 0, 0);
    parts.forEach(g => g.dispose());
  }
}
