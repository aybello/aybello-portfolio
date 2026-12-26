import { parking } from "./parking";
import * as T from "three";
import { makeCoupe } from "./coupe";
import { makeGym } from "./gym";
import { makeInterior } from "./interior";
import { makeFigure } from "./figure";
import { V } from "./kit";
import { activity, holds, route, walking, smooth, between } from "./motion";

export function buildStage(
  canvas: HTMLCanvasElement,
  onStop: (n: number) => void
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setClearColor(0xf9f8f3, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    root = new T.Group();
  scene.add(root);
  const cam = new T.OrthographicCamera(-7.32, 7.32, 5.76, -5.76, 0.1, 90);
  const target = V(0, 1.36, 0);
  const sky = new T.HemisphereLight(0xfffaf1, 0xc8b89d, 1.66);
  const sun = new T.DirectionalLight(0xffedcd, 2.056);
  sun.position.set(4, 9, 3);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -7.5,
    right: 7.5,
    top: 7.5,
    bottom: -7.5,
    near: 0.1,
    far: 23,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.00042;
  sun.shadow.normalBias = 0.018;
  sun.shadow.radius = 3;
  const backlight = new T.DirectionalLight(0xd7f0ff, 0.935);
  backlight.position.set(-2, 5, -8);
  const deskLight = new T.PointLight(0xffba66, 0, 5, 1.5);
  deskLight.position.set(-3.433, 2.124, -1.054);
  const bedside = new T.PointLight(0xffac50, 0, 5.5, 1.5);
  bedside.position.set(2.05, 1.554, -3.13);
  scene.add(sky, sun, backlight, deskLight, bedside);
  const room = makeInterior(root),
    gym = makeGym(root),
    person = makeFigure(root),
    car = makeCoupe();
  car.group.position.set(parking.x, parking.top, parking.z);
  car.group.rotation.y = parking.yaw;
  root.add(car.group);
  const sunDay = new T.Color(0xffedcd),
    sunNight = new T.Color(0xb2c3f3);
  const daySky = new T.Color(0xfffbef),
    nightSky = new T.Color(0x9ebce6);
  let paused = true,
    visible = false,
    disposed = false,
    frame = 0,
    last = 0,
    dirty = true,
    angle = 0.537,
    aim = angle,
    anchor = 0,
    origin = 0;
  let at = 0,
    next = 0,
    time = 1.7,
    travel: T.CatmullRomCurve3 | null = null,
    duration = 0,
    queued: number | null = null;
  const night = [0, 0.187, 0.37, 1];
  function paint() {
    const portion = travel ? Math.min(time / duration, 1) : 0;
    const pose = travel
      ? walking(travel, at, next, portion)
      : activity(at, time);
    person(pose);
    room.chair.position.set(
      -3.55 + pose.chair * 0.486,
      0,
      -0.68 - pose.chair * 0.54
    );
    room.chair.rotation.y = pose.chair * 0.475;
    gym.bar.position.copy(pose.bar);
    const twilight = between(night[at], night[next], smooth(portion));
    sky.color.lerpColors(daySky, nightSky, twilight);
    sky.intensity = 1.72 - 1.017 * twilight;
    sun.intensity = 2.05 - 1.569 * twilight;
    sun.color.lerpColors(sunDay, sunNight, twilight);
    backlight.intensity = 0.86 + 0.216 * twilight;
    deskLight.intensity = 0.52 + 3.37 * twilight;
    bedside.intensity = 0.13 + 5.63 * twilight;
    room.glow.emissiveIntensity = 0.39 + 1.84 * twilight;
    room.bedside.emissiveIntensity = 0.185 + 1.8 * twilight;
    room.sky.color.setRGB(
      1 - 0.928 * twilight,
      1 - 0.817 * twilight,
      1 - 0.548 * twilight
    );
    const flash =
      travel && next === 3
        ? Math.exp(-(((portion - 0.591) * 21) ** 2)) +
          Math.exp(-(((portion - 0.709) * 21) ** 2))
        : 0;
    car.lights(0.075 + 0.27 * twilight + 0.91 * flash);
    cam.position
      .copy(target)
      .add(V(16 * Math.sin(angle), 10.89, 16 * Math.cos(angle)));
    cam.lookAt(target);
    cam.zoom = 1 - 0.086 * smooth((angle - 0.56) / 0.368);
    cam.updateProjectionMatrix();
    renderer.render(scene, cam);
  }
  function depart(to: number) {
    next = to;
    travel = route(at, next);
    duration = travel.getLength() / 1.561 + 0.27;
    time = 0;
  }
  function tick(now: number) {
    frame = 0;
    if (!visible || disposed) return;
    const dt = last ? Math.min(0.125, (now - last) / 1000) : 0;
    if (!dirty && dt < 1 / 33) {
      start();
      return;
    }
    last = now;
    if (!paused) {
      time += dt;
      if (travel && time >= duration) {
        at = next;
        travel = null;
        time = 0;
        onStop(at);
      } else if (!travel) {
        if (queued !== null && queued !== at) {
          // Finish a lift and rack the bar before leaving the bench.
          const cutoff = at === 1 ? 2.59 : at === 2 ? 1.05 : 1.17;
          if (time < cutoff) time = holds[at] - time;
          else if (at === 0 || at === 3)
            time = Math.max(time, holds[at] - cutoff);
          else if (time < holds[at] - cutoff) time += dt * 1.32;
        }
        if (time >= holds[at]) {
          depart(queued ?? (at + 1) % 4);
          queued = null;
        }
      }
    }
    angle += 0.18 * (aim - angle);
    dirty = false;
    paint();
    if (!paused || Math.abs(aim - angle) > 0.0001) start();
  }
  function start() {
    if (!frame && visible && !disposed) frame = requestAnimationFrame(tick);
  }
  function update() {
    dirty = true;
    last = 0;
    start();
  }
  function resize() {
    const width = canvas.clientWidth;
    if (width < 1) return;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio, 1550 / width));
    renderer.setSize(width, canvas.clientHeight, false);
    update();
  }
  const watch = new ResizeObserver(resize);
  watch.observe(canvas);
  const observer = new IntersectionObserver(([v]) => {
    visible = v.isIntersecting;
    update();
  });
  observer.observe(canvas);
  const down = (e: PointerEvent) => {
    anchor = e.clientX;
    origin = aim;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    aim = T.MathUtils.clamp(origin - (e.clientX - anchor) * 0.006, 0.11, 1.25);
    dirty = true;
    start();
  };
  const reset = () => {
    aim = 0.537;
    update();
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("dblclick", reset);
  resize();
  return {
    pause(value: boolean) {
      paused = value;
      update();
    },
    select(place: number) {
      if (paused) {
        queued = null;
        travel = null;
        at = next = place;
        time = holds[at] / 2;
        onStop(at);
      } else if (travel) queued = place === next ? null : place;
      else queued = place === at ? null : place;
      update();
    },
    rotate(amount: number) {
      aim = T.MathUtils.clamp(aim + amount, 0.11, 1.25);
      update();
    },
    reset,
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      watch.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("dblclick", reset);
      scene.traverse(node => {
        if (!(node instanceof T.Mesh)) return;
        node.geometry.dispose();
        for (const material of [node.material].flat()) {
          material.map?.dispose();
          material.dispose();
        }
      });
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
