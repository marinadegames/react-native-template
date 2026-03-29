import Phaser from "phaser";
import {
  GAME_BACKGROUND_COLOR,
  GAME_PARENT_ELEMENT_ID,
} from "../lib/phaser/constants";
import { attachHighDpiCanvas } from "./attachHighDpiCanvas";
import { BackgroundScene } from "./BackgroundScene";

export function createBackgroundGameConfig(): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    parent: GAME_PARENT_ELEMENT_ID,
    backgroundColor: GAME_BACKGROUND_COLOR,
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: false,
      powerPreference: "high-performance",
    },
    callbacks: {
      postBoot: (game) => {
        attachHighDpiCanvas(game);
      },
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    scene: [BackgroundScene],
  };
}
