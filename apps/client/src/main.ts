import Phaser from "phaser";
import { formation, FixedClock, step, WIDTH } from "@pg/game-core";
import { X, Y, player, stadium, title } from "./art";

const host = document.querySelector("section")!;
const play = document.querySelector<HTMLButtonElement>("#play")!;
const nav = document.querySelector("nav")!;
const hint = document.querySelector("aside")!;
const score = document.querySelector("output")!;
const width = () =>
  Math.min(660, Math.round((270 * host.clientWidth) / host.clientHeight));
class Practice extends Phaser.Scene {
  state = formation();
  clock = new FixedClock();
  training = false;
  held = false;
  athletes: Phaser.GameObjects.Image[] = [];
  marker!: Phaser.GameObjects.Ellipse;
  logo!: Phaser.GameObjects.Image;
  create() {
    this.textures.addCanvas("field", stadium());
    this.add.image(0, 0, "field").setOrigin(0);
    this.textures.addCanvas("title", title());
    this.logo = this.add.image(900, 54, "title").setDepth(999);
    for (const kind of ["runner", "attack", "defense"]) {
      for (let i = 0; i < 4; i++)
        this.textures.addCanvas(
          kind + i,
          player(kind === "defense", i, kind === "runner"),
        );
    }
    // A separate title composition keeps the call to action clear.
    this.marker = this.add
      .ellipse(0, 0, 26, 9, 0xffcd21, 0.35)
      .setStrokeStyle(2, 0xffe653)
      .setDepth(2);
    this.athletes = this.state.players.map((p, i) => {
      const sprite = this.add.image(0, 0, "attack0").setOrigin(0.5, 1);
      const shadow = this.add.ellipse(X(p.x), Y(p.y), 19, 6, 0x092844, 0.44);
      sprite.setData("shadow", shadow);
      return sprite.setFlipX(p.team === "defense");
    });
    const reset = (active: boolean) => {
      this.training = active;
      this.state = formation();
      this.held = false;
      play.hidden = active;
      nav.hidden = hint.hidden = !active;
      this.logo.visible = !active;
    };
    play.onclick = () => reset(true);
    document.querySelector<HTMLButtonElement>("#menu")!.onclick = () =>
      reset(false);
    document.querySelector<HTMLButtonElement>("#reset")!.onclick = () =>
      reset(true);
    this.input.on("pointerdown", () => (this.held = this.training));
    for (const event of ["pointerup", "pointerupoutside", "gameout"])
      this.input.on(event, () => (this.held = false));
    window.addEventListener("blur", () => (this.held = false));
    new ResizeObserver(() => this.scale.resize(width(), 270)).observe(host);
    reset(false);
  }
  update(_time: number, delta: number) {
    const cam = this.cameras.main,
      r = this.state.players[0],
      pointer = this.input.activePointer;
    const x = r.x,
      y = r.y;
    this.clock.advance(delta, () => {
      const dx = pointer.x + cam.scrollX - X(r.x),
        dy = pointer.y + cam.scrollY - Y(r.y);
      const moving = this.held && pointer.isDown && Math.hypot(dx, dy) > 5;
      step(
        this.state,
        moving ? { x: r.x + dx / 10, y: r.y + (dy * WIDTH) / 192 } : undefined,
      );
    });
    const running = r.x !== x || r.y !== y;
    cam.setScroll(
      Phaser.Math.Clamp(
        Math.round((this.training ? X(r.x) + 35 : 900) - cam.width / 2),
        200,
        1600 - cam.width,
      ),
      this.training ? Math.max(0, Y(r.y) - 161) : 0,
    );
    this.marker.setPosition(X(r.x), Y(r.y)).setVisible(this.training);
    this.state.players.forEach((p, i) => {
      const sprite = this.athletes[i];
      const frame =
        i === 0 && running
          ? 2 + (Math.floor(this.state.tick / 6) % 2)
          : Math.floor((this.state.tick + i * 7) / 30) % 2;
      sprite
        .setTexture((i ? p.team : "runner") + frame)
        .setDepth(Y(p.y))
        .setPosition(X(p.x), Y(p.y));
      const shadow = sprite.getData("shadow");
      const featured = i === 0 || i === 11;
      sprite
        .setVisible(this.training || featured)
        .setScale(this.training ? 1 : 4);
      if (!this.training && featured) {
        const side = i === 0 ? -1 : 1;
        sprite.setPosition(900 + side * Math.round(cam.width * 0.245), 221);
        sprite.setFlipX(side > 0);
      }
      shadow
        .setPosition(sprite.x, sprite.y)
        .setVisible(sprite.visible)
        .setScale(sprite.scaleX);

      if (!i && this.training && (running || this.state.result === "ready"))
        sprite.setFlipX(r.x < x);
    });
    const message = {
      ready: "Mantén pulsado para correr hacia la derecha ▶",
      running: "",
      tackled: "¡Placaje! Pulsa REINICIAR",
      touchdown: "¡TOUCHDOWN!  +55 YD",
    }[this.state.result];
    hint.hidden = !message || !this.training;
    if (hint.textContent !== message) hint.textContent = message;
    const yards = Math.ceil(100 - r.x) + " YD A META";
    if (score.textContent !== yards) score.textContent = yards;
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  parent: host,
  width: width(),
  height: 270,
  pixelArt: true,
  scene: Practice,
  backgroundColor: "#101733",
});
