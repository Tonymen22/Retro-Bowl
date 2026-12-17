import { WIDTH } from "@pg/game-core";
export const X = (x: number) => Math.round(400 + x * 10);
export const Y = (y: number) => Math.round(113 + (y * 192) / WIDTH);
export function surface(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  c.imageSmoothingEnabled = false;
  return c;
}
const ink = "#101733",
  cream = "#fff6d7",
  gold = "#ffcf39";
function brush(c: CanvasRenderingContext2D) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
}
const glyphs: Record<string, string> = {
  P: "11110/11001/11110/11000/11000",
  O: "01110/11011/11011/11011/01110",
  C: "01111/11000/11000/11000/01111",
  K: "11011/11110/11100/11110/11011",
  E: "11111/11000/11110/11000/11111",
  T: "11111/00100/00100/00100/00100",
  G: "01111/11000/11011/11001/01111",
  R: "11110/11001/11110/11110/11011",
  I: "111/010/010/010/111",
  D: "11110/11011/11011/11011/11110",
  N: "11001/11101/11111/10111/10011",
  0: "111/101/101/101/111",
  1: "010/110/010/010/111",
  2: "111/001/111/100/111",
  3: "111/001/111/001/111",
  4: "101/101/111/001/001",
  5: "111/100/111/001/111",
};
function word(
  c: CanvasRenderingContext2D,
  s: string,
  y: number,
  size: number,
  color: string,
  logo = false,
) {
  const draw = brush(c);
  const length = [...s].reduce((a, k) => a + glyphs[k].indexOf("/") + 1, -1);
  for (const pad of logo ? [4, 2, 0] : [0]) {
    let x = (-length * size) / 2;
    for (const letter of s) {
      const rows = glyphs[letter].split("/");
      rows.forEach((row, j) =>
        [...row].forEach((v, i) => {
          if (v === "1")
            draw(
              x + i * size + (logo ? 5 - j : 0) - pad,
              y + j * size - pad + (pad === 4 ? 3 : 0),
              size + 2 * pad,
              size + 2 * pad,
              pad
                ? ink
                : logo && j === 4
                  ? color === gold
                    ? "#ff862b"
                    : "#a4dafa"
                  : color,
            );
        }),
      );
      x += (rows[0].length + 1) * size;
    }
  }
}
export function title() {
  const c = surface(320, 90),
    d = brush(c);
  c.translate(160, 0);
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    for (let j = 0; j < 3; j++)
      d(80, 13 + j * 7, 49 - j * 9, 4, j === 1 ? cream : gold);
    c.restore();
  }
  word(c, "POCKET", 9, 4, gold, true);
  word(c, "GRIDIRON", 38, 7, cream, true);
  return c.canvas;
}
export function stadium() {
  const c = surface(1800, 440),
    d = brush(c);
  let seed = 187;
  const rand = (n: number) => {
    seed = (seed * 16807) % 2147483647;
    return seed % n;
  };
  const sky = [
    "#574591",
    "#8358aa",
    "#b460aa",
    "#e67591",
    "#ff9477",
    "#ffb76d",
    "#ffdb8b",
  ];
  sky.forEach((col, i) => d(0, i * 9, 1800, 10, col));
  for (let i = 0; i < 65; i++) {
    const x = rand(1800),
      y = rand(45);
    d(x, y, rand(60) + 12, 2, "#ffc7a47a");
    d(x + 8, y - 2, rand(25), 2, "#ffc7a47a");
  }
  for (let x = 0; x < 1800; x += 12) {
    const y = 35 + rand(28);
    d(x, y, 13, 45, "#624680");
    d(x + 3, y - 3, 6, 4, "#624680");
    for (let i = 0; i < 6; i++)
      d(x + rand(5) * 2, y + rand(10) * 3, 1, 2, "#ffb477");
  }
  for (let x = 0; x < 1800; x += 360) {
    d(x, 30, 4, 45, ink);
    d(x + 1, 30, 1, 45, "#8293be");
    d(x - 20, 19, 44, 16, ink);
    d(x - 22, 17, 48, 20, "#ffe99144");
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 3; j++) d(x - 18 + i * 5, 21 + j * 4, 4, 3, cream);
  }
  d(0, 63, 1800, 377, ink);
  const crowd = [
    "#ef5774",
    "#ffa85d",
    "#e3eaff",
    "#6b71b7",
    "#303762",
    "#37c6e8",
  ];
  for (const top of [65, 328]) {
    for (let j = 0; j < 6; j++)
      for (let x = 0; x < 1800; x += 4) {
        const y = top + j * 5 + rand(2);
        if (x % 100 < 8) {
          d(x, y, 4, 3, "#535879");
          continue;
        }
        d(x, y, 2, 2, crowd[rand(6)]);
        d(x - 1, y + 2, 4, 2, crowd[rand(6)]);
      }
  }
  for (let x = 0; x < 1800; x += 60) {
    d(x, 96, 58, 7, x % 120 ? "#277ed0" : "#cb3457");
    for (let i = 0; i < 3; i++) d(x + 20 + 6 * i, 98, 4, 3, cream);
  }
  d(0, 104, 1800, 220, "#227465");
  d(297, 110, 1206, 198, cream);
  for (let x = -10; x < 110; x += 5)
    d(
      X(x),
      113,
      50,
      192,
      x < 0 ? "#265dbe" : x >= 100 ? "#cb3654" : x % 10 ? "#269964" : "#25a76b",
    );
  for (let i = 0; i < 8500; i++)
    d(
      300 + rand(1200),
      113 + rand(192),
      2,
      1,
      i % 2 ? "#ffffff14" : "#04283619",
    );
  for (let x = 0; x <= 100; x++) {
    const col = "#e4ffdcad";
    if (x % 5 === 0) d(X(x), 113, x % 10 ? 1 : 2, 192, col);
    for (const y of [114, 181, 234, 299]) d(X(x), y, 1, 5, col);
    if (x % 10 === 0 && x > 0 && x < 100) {
      for (const side of [-1, 1]) {
        c.save();
        c.translate(X(x), 209 + side * 70);
        c.scale(side, side);
        const label = String(Math.min(x, 100 - x));
        c.translate(-6, 0);
        word(c, label[0], -5, 2, cream);
        c.translate(12, 0);
        word(c, "0", -5, 2, cream);
        c.restore();
      }
    }
  }
  for (const side of [-1, 1]) {
    c.save();
    c.translate(900 + side * 550, 209);
    c.rotate((-side * Math.PI) / 2);
    word(c, side === 1 ? "GRIDIRON" : "POCKET", -10, 4, cream);
    c.restore();
    const x = 900 + side * 600;
    d(x - 2, 163, 4, 46, gold);
    d(x - 4, 191, 8, 19, ink);
    d(x - 16, 160, 35, 3, gold);
    for (const dx of [-16, 16]) d(x + dx, 111, 3, 50, gold);
    for (const y of [108, 301]) d(900 + side * 500, y, 4, 7, "#ff742f");
  }
  return c.canvas;
}
export function player(red: boolean, frame: number, ball: boolean) {
  const c = surface(22, 26),
    draw = brush(c);
  const shirt = red ? "#ec3850" : "#1463ee",
    shade = red ? "#961b44" : "#163c96";
  const stripe = red ? cream : gold;
  const pose = frame === 2 ? 3 : frame === 3 ? -3 : 0;
  for (const side of [-1, 1]) {
    const x = 8 + side * (3 + pose),
      y = frame >= 2 && side * pose < 0 ? 18 : 20;
    draw(x, y - 3, 5, 8, ink);
    draw(x + 1, y - 2, 3, 4, cream);
    draw(x + 1, y + 2, 3, 2, shirt);
    draw(x, y + 4, 7, 2, ink);
  }
  c.translate(0, frame === 1 ? 1 : 0);
  draw(4, 10, 13, 9, ink);
  draw(5, 11, 11, 6, shirt);
  draw(5, 16, 11, 2, shade);
  draw(10, 12, 2, 4, cream);
  draw(13, 12, 1, 4, cream);
  draw(3, 2, 14, 8, ink);
  draw(5, 0, 10, 12, ink);
  draw(4, 3, 12, 5, shirt);
  draw(6, 1, 8, 3, shirt);
  draw(9, 1, 2, 5, stripe);
  draw(5, 3, 3, 1, cream);
  draw(5, 7, 5, 3, shade);
  draw(7, 7, 2, 2, stripe);
  draw(12, 6, 5, 5, ink);
  draw(12, 8, 4, 2, "#cd7951");
  draw(14, 6, 2, 2, cream);
  draw(15, 8, 4, 1, "#b9daf3");
  draw(18, 8, 1, 4, "#b9daf3");
  draw(13, 11, 5, 1, "#b9daf3");
  const arm = 4 - pose;
  draw(arm, 11, 6, 7, ink);
  draw(arm + 1, 11, 4, 3, shirt);
  draw(arm + 1, 14, 4, 1, stripe);
  draw(arm + 1, 15, 4, 2, "#e89f68");
  if (ball) {
    draw(11, 14, 10, 5, ink);
    draw(13, 13, 6, 7, ink);
    draw(12, 15, 8, 3, "#b55222");
    draw(14, 14, 4, 1, cream);
    draw(13, 16, 1, 2, cream);
  }
  return c.canvas;
}
