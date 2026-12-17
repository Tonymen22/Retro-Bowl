export const HZ = 60;
export const WIDTH = 160 / 3;
export type Point = { x: number; y: number };
export type Player = Point & { team: "attack" | "defense" };
export type Drill = {
  players: Player[];
  tick: number;
  result: "ready" | "running" | "tackled" | "touchdown";
};
export function formation(): Drill {
  const line = [-8, -4, 0, 4, 8];
  const squad = (team: Player["team"], coords: number[][]) =>
    coords.map(([x, y]) => ({ x, y: y + WIDTH / 2, team }));
  return {
    tick: 0,
    result: "ready",
    players: [
      ...squad("attack", [
        [45, 0],
        [41, 5],
        [47, -21],
        [47, 21],
        [46, -15],
        [46, 15],
        ...line.map((y) => [49, y]),
      ]),
      ...squad("defense", [
        ...line.map((y) => [51, y]),
        [54, -21],
        [54, 21],
        [58, -13],
        [58, 13],
        [68, -4],
        [80, 12],
      ]),
    ],
  };
}
// Coordinates and speed are measured in yards and yards per second.
export function step(state: Drill, target?: Point) {
  state.tick++;
  if (!target || state.result === "tackled" || state.result === "touchdown")
    return;
  const runner = state.players[0];
  const dx = target.x - runner.x,
    dy = target.y - runner.y;
  const dist = Math.hypot(dx, dy);
  if (!Number.isFinite(dist) || dist < 0.001) return;
  state.result = "running";
  const ratio = Math.min(1, 10 / HZ / dist);
  runner.x = Math.max(-10, Math.min(100, runner.x + dx * ratio));
  runner.y = Math.max(0, Math.min(WIDTH, runner.y + dy * ratio));
  if (runner.x >= 100) state.result = "touchdown";
  else if (
    state.players.some(
      (p) =>
        p.team === "defense" &&
        Math.hypot(p.x - runner.x, p.y - runner.y) < 1.85,
    )
  )
    state.result = "tackled";
}
export class FixedClock {
  private remainder = 0;
  advance(ms: number, simulate: () => void) {
    this.remainder += Math.min(250, Math.max(0, ms)) * HZ;
    while (this.remainder >= 1000 - 1e-8) {
      simulate();
      this.remainder -= 1000;
    }
  }
}
