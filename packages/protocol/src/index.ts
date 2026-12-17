export type ClientMessage = {
  type: "move";
  tick: number;
  target: { x: number; y: number } | null;
};
export type ServerMessage = { type: "clock"; tick: number; hz: number };
