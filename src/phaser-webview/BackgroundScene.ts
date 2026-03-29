import Phaser from "phaser";
import { BACKGROUND_SCENE_KEY } from "../lib/phaser/constants";
import { BackgroundMusic } from "./BackgroundMusic";
import { TheGame } from "./TheGame";

declare global {
  interface Window {
    __PHASER_CLEAR_FIELD__?: () => void;
    __PHASER_PENDING_SOUND_MUTED__?: boolean;
    __PHASER_SET_SOUND_MUTED__?: (muted: boolean) => void;
  }
}

type Star = {
  c: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
};

export class BackgroundScene extends Phaser.Scene {
  private stars: Star[] = [];
  private bgG?: Phaser.GameObjects.Graphics;
  private theGame?: TheGame;
  private music?: BackgroundMusic;
  private unlockAudio = () => {
    void this.music?.ensureRunning().then(() => {
      if (this.music?.isRunning()) {
        this.input.off("pointerdown", this.unlockAudio);
      }
    });
  };

  constructor() {
    super(BACKGROUND_SCENE_KEY);
  }

  init() {
    this.stars = [];
  }

  create() {
    this.drawGlow();
    this.placeStars();
    this.mountTheGame();
    this.mountMusic();
    this.scale.on("resize", () => {
      this.drawGlow();
      this.placeStars();
    });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.onShutdown, this);
  }

  private mountMusic() {
    this.music = new BackgroundMusic();
    if (typeof window !== "undefined") {
      window.__PHASER_SET_SOUND_MUTED__ = (muted: boolean) => {
        window.__PHASER_PENDING_SOUND_MUTED__ = muted;
        this.music?.setMuted(muted);
      };
      const pending = window.__PHASER_PENDING_SOUND_MUTED__;
      if (typeof pending === "boolean") {
        this.music.setMuted(pending);
      }
    }
    void this.music.ensureRunning();
    this.input.on("pointerdown", this.unlockAudio);
  }

  private onShutdown() {
    this.input.off("pointerdown", this.unlockAudio);
    if (typeof window !== "undefined") {
      window.__PHASER_SET_SOUND_MUTED__ = undefined;
    }
    this.music?.dispose();
    this.music = undefined;
  }

  private mountTheGame() {
    this.theGame = new TheGame(this);
    this.add.existing(this.theGame);
    this.theGame.setDepth(10);
    if (typeof window !== "undefined") {
      window.__PHASER_CLEAR_FIELD__ = () => {
        this.theGame?.clearField();
      };
    }
  }

  private drawGlow() {
    if (!this.bgG) this.bgG = this.add.graphics();
    const w = this.scale.width;
    const h = this.scale.height;
    this.bgG.clear();
    const reach = (cx: number, cy: number) =>
      Math.max(
        Math.hypot(cx, cy),
        Math.hypot(w - cx, cy),
        Math.hypot(cx, h - cy),
        Math.hypot(w - cx, h - cy),
      );
    this.bgG.fillStyle(0x208aef, 0.2);
    this.bgG.fillCircle(w * 0.22, h * 0.28, reach(w * 0.22, h * 0.28));
    this.bgG.fillStyle(0x7c3aed, 0.16);
    this.bgG.fillCircle(w * 0.88, h * 0.74, reach(w * 0.88, h * 0.74));
  }

  private placeStars() {
    for (let i = this.stars.length - 1; i >= 0; i--) {
      this.stars[i].c.destroy();
    }
    this.stars = [];
    const w = this.scale.width;
    const h = this.scale.height;
    let n = Math.floor((w * h) / 9000);
    if (n < 40) n = 40;
    if (n > 140) n = 140;
    for (let i = 0; i < n; i++) {
      const c = this.add.circle(
        Math.random() * w,
        Math.random() * h,
        Math.random() * 1.8 + 0.35,
        0xe6f4fe,
        0.28 + Math.random() * 0.52,
      );
      this.stars.push({
        c,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      });
    }
  }

  update() {
    const ww = this.scale.width;
    const hh = this.scale.height;
    const s = this.stars;
    for (let j = 0; j < s.length; j++) {
      const o = s[j];
      o.c.x += o.vx;
      o.c.y += o.vy;
      if (o.c.x < 0) o.c.x = ww;
      if (o.c.x > ww) o.c.x = 0;
      if (o.c.y < 0) o.c.y = hh;
      if (o.c.y > hh) o.c.y = 0;
    }
  }
}
