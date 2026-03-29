import {
  GAME_PARENT_ELEMENT_ID,
  PHASER_CDN_URL,
} from "../constants";
import { phaserEmbedStyles } from "./styles";

/**
 * Builds the full HTML document loaded in WebView.
 * Inline scripts run after Phaser is loaded from the CDN (order is preserved).
 */
export function buildPhaserHtmlDocument(inlineScripts: string[]): string {
  const cdnScript = `<script src="${PHASER_CDN_URL}"></script>`;
  const inline = inlineScripts
    .map((code) => `<script>\n${code}\n</script>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"/>
<style>
${phaserEmbedStyles}
</style>
</head>
<body>
<div id="${GAME_PARENT_ELEMENT_ID}"></div>
${cdnScript}
${inline}
</body>
</html>`;
}
