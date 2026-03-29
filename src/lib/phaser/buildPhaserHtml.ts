import { buildPhaserHtmlDocument } from "./html/shell";
import { PHASER_WEBVIEW_BUNDLE } from "./generated/webviewBundle";

/** Full HTML string for WebView: shell + Phaser CDN + собранный бандл из `webview/`. */
export function buildPhaserHtml(): string {
  return buildPhaserHtmlDocument([PHASER_WEBVIEW_BUNDLE]);
}
