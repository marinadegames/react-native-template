import type { GameObjects } from "phaser";

export const CANVAS_TEXT_RESOLUTION = 2.1 as const;

export function setCanvasTextResolution(text: GameObjects.Text): void {
  text.setResolution(CANVAS_TEXT_RESOLUTION);
}
