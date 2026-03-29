import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const watchDir = path.join(root, "src/phaser-webview");
const buildScript = path.join(__dirname, "build-phaser-webview.mjs");

function runBuild() {
  const r = spawnSync(process.execPath, [buildScript], {
    cwd: root,
    stdio: "inherit",
  });
  if (r.status !== 0) {
    console.error("[phaser] webview bundle build failed");
  }
}

runBuild();

let debounceTimer;
function scheduleBuild() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    console.log("[phaser] source changed, rebuilding webview bundle…");
    runBuild();
  }, 200);
}

// Без `recursive`: на Linux рекурсивный watch не поддерживается; все исходники лежат в этой папке.
fs.watch(watchDir, (event, filename) => {
  if (!filename) return;
  if (!/\.(ts|js)$/i.test(filename)) return;
  scheduleBuild();
});

console.log("[phaser] watching", path.relative(root, watchDir));
