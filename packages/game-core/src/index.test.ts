import { expect, it } from "vitest";
import { formation, step, FixedClock, HZ, WIDTH } from "./index";
it("starts two independent squads of eleven", () => {
  const s = formation();
  for (const team of ["attack", "defense"])
    expect(s.players.filter((p) => p.team === team)).toHaveLength(11);
  expect(s.players.every((p) => p.y >= 0 && p.y <= WIDTH)).toBe(true);
  step(s, { x: 1, y: 2 });
  expect(formation().players[0].x).toBe(45);
});
it("gives the same simulation at 30, 60 and 120 frames per second", () => {
  const run = (fps: number) => {
    const s = formation(),
      clock = new FixedClock();
    for (let i = 0; i < fps; i++)
      clock.advance(1000 / fps, () => step(s, { x: 0, y: WIDTH / 2 }));
    return s;
  };
  expect(run(30)).toEqual(run(120));
  expect(run(60).tick).toBe(HZ);
  expect(run(60).players[0].x).toBeCloseTo(35);
});
it("bounds recovery after suspension", () => {
  let count = 0;
  new FixedClock().advance(60000, () => count++);
  expect(count).toBe(15);
});
it("stops on a tackle", () => {
  const s = formation();
  for (let i = 0; i < 100; i++) step(s, { x: 110, y: WIDTH / 2 });
  expect(s.result).toBe("tackled");
  const x = s.players[0].x;
  step(s, { x: 0, y: 0 });
  expect(s.players[0].x).toBe(x);
});
it("allows a clear run along the sideline and clamps the field limits", () => {
  const s = formation();
  for (let i = 0; i < 200; i++) step(s, { x: 45, y: -10 });
  expect(s.players[0].y).toBe(0);
  for (let i = 0; i < 400; i++) step(s, { x: 110, y: 0 });
  expect(s.result).toBe("touchdown");
  expect(s.players[0].x).toBe(100);
});
