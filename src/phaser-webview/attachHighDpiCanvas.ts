import Phaser from "phaser";

type WebGLRendererInternals = Phaser.Renderer.WebGL.WebGLRenderer & {
  drawingBufferHeight: number;
  defaultScissor: number[];
};

const patchedRenderers = new WeakSet<object>();

function canvasResolution(): number {
  const dpr =
    typeof window !== "undefined" &&
    Number.isFinite(window.devicePixelRatio) &&
    window.devicePixelRatio > 0
      ? window.devicePixelRatio
      : 1;
  return Math.min(Math.max(dpr, 2), 3);
}

export function attachHighDpiCanvas(game: Phaser.Game): void {
  const dpr = canvasResolution();
  const apply = () => {
    const w = game.scale.parentSize.width;
    const h = game.scale.parentSize.height;
    if (w <= 0 || h <= 0) return;
    const bw = Math.max(1, Math.round(w * dpr));
    const bh = Math.max(1, Math.round(h * dpr));
    const canvas = game.canvas;
    canvas.width = bw;
    canvas.height = bh;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const renderer = game.renderer;
    if (!renderer || renderer.type !== Phaser.WEBGL) return;
    const glRenderer = renderer as WebGLRendererInternals;
    if (!patchedRenderers.has(glRenderer)) {
      patchedRenderers.add(glRenderer);
      const orig = glRenderer.pushScissor.bind(glRenderer);
      glRenderer.pushScissor = function (
        x: number,
        y: number,
        width: number,
        height: number,
        drawingBufferHeight?: number,
      ) {
        const gl = this.gl;
        const onScreen = gl.getParameter(gl.FRAMEBUFFER_BINDING) === null;
        if (onScreen && drawingBufferHeight === undefined) {
          const dbh = gl.drawingBufferHeight;
          return orig(
            Math.round(x * dpr),
            Math.round(y * dpr),
            Math.max(1, Math.round(width * dpr)),
            Math.max(1, Math.round(height * dpr)),
            dbh,
          );
        }
        return orig(x, y, width, height, drawingBufferHeight);
      };
    }
    glRenderer.resize(w, h);
    const gl = glRenderer.gl;
    gl.viewport(0, 0, bw, bh);
    glRenderer.drawingBufferHeight = gl.drawingBufferHeight;
    glRenderer.defaultScissor[0] = 0;
    glRenderer.defaultScissor[1] = 0;
    glRenderer.defaultScissor[2] = bw;
    glRenderer.defaultScissor[3] = bh;
    gl.scissor(0, 0, bw, bh);
  };
  game.scale.on(Phaser.Scale.Events.RESIZE, apply);
  apply();
}
