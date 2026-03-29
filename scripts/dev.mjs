import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const expo = spawn("npx", ["expo", "start"], {
  cwd: root,
  stdio: "inherit",
  shell: true,
});

expo.on("error", (err) => {
  console.error(err);
  process.exit(1);
});

expo.on("close", (code) => process.exit(code ?? 0));

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    expo.kill(sig);
    process.exit(0);
  });
}

await import("./watch-phaser-webview.mjs");
