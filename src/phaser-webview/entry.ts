import Phaser from "phaser";
import { createBackgroundGameConfig } from "./createGameConfig";

function boot() {
  if (typeof Phaser === "undefined") {
    setTimeout(boot, 50);
    return;
  }
  new Phaser.Game(createBackgroundGameConfig());
}

if (document.readyState === "complete") {
  boot();
} else {
  window.addEventListener("load", boot);
}
