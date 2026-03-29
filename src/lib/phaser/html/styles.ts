import { GAME_BACKGROUND_COLOR } from "../constants";

/** CSS for the embedded Phaser page (WebView). */
export const phaserEmbedStyles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: ${GAME_BACKGROUND_COLOR};
    touch-action: none;
  }
  #game { width: 100%; height: 100%; }
  canvas {
    display: block !important;
    width: 100% !important;
    height: 100% !important;
  }
`.trim();
