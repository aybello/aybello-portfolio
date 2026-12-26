import { Box3 } from "three";
import { makeCoupe } from "./coupe";
import { parking } from "./parking";
import { describe, it, expect } from "vitest";
import { activity, holds, rack, route, walking } from "./motion";

describe("Loft choreography", () => {
  const car = new Box3().setFromObject(makeCoupe().group);
  it("rests on the parking pad with the wheels and trim inside its edges", () => {
    expect(car.min.y).toBeCloseTo(0, 4);
    expect(car.max.x - car.min.x).toBeCloseTo(4.288, 3);
    expect(car.max.y - car.min.y).toBeCloseTo(1.29, 3);
    expect(car.max.z - car.min.z).toBeCloseTo(1.85, 3);
    expect(car.min.x).toBeGreaterThan(-2.5);
    expect(car.max.x).toBeLessThan(2.5);
    expect(car.min.z).toBeGreaterThan(-1.263);
    expect(car.max.z).toBeLessThan(1.263);
  });
  it("keeps the angled inlay on the floor and leaves an aisle by the bench", () => {
    // Project the outer corners of the graphite pad onto the floor axes.
    const cos = Math.abs(Math.cos(parking.yaw));
    const sin = Math.abs(Math.sin(parking.yaw));
    const dx = 2.54 * cos + 1.31 * sin;
    const dz = 2.54 * sin + 1.31 * cos;
    expect(Math.abs(parking.x) + dx).toBeLessThan(5.38);
    expect(Math.abs(parking.z) + dz).toBeLessThan(4.26);
    const benchMatEdge = -3.425 + 3.25 / 2;
    expect(parking.x - dx - benchMatEdge).toBeGreaterThan(1);
  });
  it("connects all twelve paths to standing poses and keeps clear of the car", () => {
    const clearance = car.clone().expandByScalar(0.3);
    for (let from = 0; from < holds.length; from++) {
      for (let to = 0; to < holds.length; to++) {
        if (from === to) continue;
        const path = route(from, to);
        const start = activity(from, holds[from]);
        const end = activity(to, 0);
        expect(
          walking(path, from, to, 0).hip.distanceTo(start.hip)
        ).toBeLessThan(0.04);
        expect(walking(path, from, to, 1).hip.distanceTo(end.hip)).toBeLessThan(
          0.04
        );
        const points = path.getSpacedPoints(120);
        for (const p of points) {
          expect(Number.isFinite(p.x + p.z)).toBe(true);
          const dx = p.x - parking.x,
            dz = p.z - parking.z;
          const u = dx * Math.cos(parking.yaw) - dz * Math.sin(parking.yaw);
          const v = dx * Math.sin(parking.yaw) + dz * Math.cos(parking.yaw);
          expect(
            u > clearance.min.x &&
              u < clearance.max.x &&
              v > clearance.min.z &&
              v < clearance.max.z
          ).toBe(false);
        }
      }
    }
  });
  it("returns the bar safely and keeps both hands on it throughout each rep", () => {
    for (let frame = 0; frame <= 200; frame++) {
      const { bar, hands } = activity(1, (holds[1] * frame) / 200);
      if (frame === 0 || frame === 200) expect(bar.distanceTo(rack)).toBe(0);
      if (bar.distanceTo(rack) === 0) continue;
      for (const hand of hands) {
        expect(hand.x).toBeCloseTo(bar.x);
        expect(hand.y).toBeCloseTo(bar.y);
        expect(Math.abs(hand.z - bar.z)).toBeCloseTo(0.387);
      }
    }
  });
  it("anchors both hands while pulling up", () => {
    for (let time = 1; time < holds[2] - 1; time += 0.05) {
      const pose = activity(2, time);
      for (const hand of pose.hands) {
        expect(hand.y).toBeCloseTo(2.47);
        expect(hand.z).toBeCloseTo(-2.86);
      }
    }
  });
});
