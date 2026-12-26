import { parking } from "./parking";
import { describe, it, expect } from "vitest";
import { activity, holds, rack, route, walking } from "./motion";

describe("Loft choreography", () => {
  it("connects all twelve paths to standing poses and keeps clear of the car", () => {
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
          // Add shoulder clearance around the 4.25 m by 1.85 m body.
          expect(Math.abs(u) < 2.425 && Math.abs(v) < 1.225).toBe(false);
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
