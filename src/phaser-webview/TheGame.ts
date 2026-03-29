import type { Scene } from "phaser";
import { GameObjects } from "phaser";

import { WordSearchField } from "./WordSearchField";

const VIEWPORT_HEIGHT_RATIO = 0.7;
const HORIZONTAL_INSET = 50;
const BORDER_COLOR = 0x00ff00;
const BORDER_WIDTH_SCREEN = 0;

export const THE_GAME_DESIGN_WIDTH = 360;
export const THE_GAME_DESIGN_HEIGHT = 640;

export class TheGame extends GameObjects.Container {
  private border: GameObjects.Rectangle;
  private field: WordSearchField;

  constructor(scene: Scene, x = 0, y = 0) {
    super(scene, x, y);
    this.border = scene.add.rectangle(0, 0, 1, 1, 0x000000, 0);
    this.border.setStrokeStyle(BORDER_WIDTH_SCREEN, BORDER_COLOR);
    this.add(this.border);
    this.field = new WordSearchField(scene, THE_GAME_DESIGN_WIDTH);
    this.add(this.field);

    scene.scale.on("resize", this.onResize, this);
    if (typeof window !== "undefined") {
      window.addEventListener("resize", this.onResize);
    }
    this.onResize();
  }

  clearField() {
    this.field.clearField();
  }

  onResize = () => {
    const w = this.scene.scale.width;
    const h = this.scene.scale.height;
    this.setPosition(w / 2, h / 2);
    this.layout(w, h);
  };

  layout(viewportWidth: number, viewportHeight: number) {
    const availW = Math.max(1, viewportWidth - HORIZONTAL_INSET);
    const availH = Math.max(1, viewportHeight * VIEWPORT_HEIGHT_RATIO);
    const scale = Math.min(
      availW / THE_GAME_DESIGN_WIDTH,
      availH / THE_GAME_DESIGN_HEIGHT,
    );
    this.setScale(scale);
    this.border.setSize(THE_GAME_DESIGN_WIDTH, THE_GAME_DESIGN_HEIGHT);
    this.border.setStrokeStyle(BORDER_WIDTH_SCREEN / scale, BORDER_COLOR);
  }

  destroy(fromScene?: boolean): void {
    this.scene.scale.off("resize", this.onResize, this);
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.onResize);
    }
    super.destroy(fromScene);
  }
}
