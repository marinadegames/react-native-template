import * as esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const entry = path.join(root, "src/phaser-webview/entry.ts");
const stub = path.join(root, "src/phaser-webview/phaser-cdn-stub.js");
const outFile = path.join(root, "src/lib/phaser/generated/webviewBundle.ts");

const result = await esbuild.build({
  absWorkingDir: root,
  entryPoints: [entry],
  bundle: true,
  format: "iife",
  platform: "browser",
  write: false,
  alias: { phaser: stub },
});

const code = result.outputFiles[0].text;
const header = `/* eslint-disable */
/**
 * Собирается \`npm run build:phaser-webview\` или watcher при \`npm start\`.
 * Файл не редактируйте вручную.
 */
`;
const revision = Date.now();
fs.writeFileSync(
  outFile,
  `${header}export const PHASER_WEBVIEW_BUNDLE: string = ${JSON.stringify(code)};
export const PHASER_WEBVIEW_BUNDLE_REVISION: number = ${revision};
`,
);

console.log("written", path.relative(root, outFile));
