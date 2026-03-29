import type { Scene } from "phaser";
import Phaser, { GameObjects } from "phaser";

import { setCanvasTextResolution } from "./canvasTextResolution";
import {
  DEFAULT_WORD_SEARCH,
  type WordSearchPuzzle,
  type WordSolution,
} from "./wordSearchPuzzle";

const BAR_BG = 0x100e18;
const BAR_LINE = 0x2a2636;
const LETTER_HEX = "#c8bdd4";

const FOUND_PALETTE = [
  0x1e5c38, 0x2a4f7a, 0x6b3d7a, 0x7a4f1e, 0x1d6a5c, 0x7a3548, 0x3d6e2d,
  0x4a458f,
] as const;

const GRID_SIZE = 6;
const LINE_WIDTH = 1;

function emitNativeHaptic(
  kind: "light" | "medium" | "selection" | "success",
) {
  const bridge = (
    globalThis as typeof globalThis & {
      ReactNativeWebView?: { postMessage: (msg: string) => void };
    }
  ).ReactNativeWebView;
  try {
    bridge?.postMessage(JSON.stringify({ haptic: kind }));
  } catch {
  }
}

function paletteColor(index: number): number {
  return FOUND_PALETTE[index % FOUND_PALETTE.length];
}

function pathCellTint(baseHex: number): number {
  const c = Phaser.Display.Color.IntegerToColor(baseHex);
  return Phaser.Display.Color.GetColor(
    Math.max(8, Math.floor(c.red * 0.42)),
    Math.max(8, Math.floor(c.green * 0.42)),
    Math.max(8, Math.floor(c.blue * 0.42)),
  );
}

function lineMidFromBase(baseHex: number): number {
  const c = Phaser.Display.Color.IntegerToColor(baseHex);
  const f = 1.18;
  return Phaser.Display.Color.GetColor(
    Math.min(255, Math.floor(c.red * f)),
    Math.min(255, Math.floor(c.green * f)),
    Math.min(255, Math.floor(c.blue * f)),
  );
}

function lineCoreFromBase(baseHex: number): number {
  const c = Phaser.Display.Color.IntegerToColor(baseHex);
  const t = 0.58;
  return Phaser.Display.Color.GetColor(
    Math.min(255, Math.round(c.red + (255 - c.red) * t)),
    Math.min(255, Math.round(c.green + (255 - c.green) * t)),
    Math.min(255, Math.round(c.blue + (255 - c.blue) * t)),
  );
}

function matchesSolution(
  path: { row: number; col: number }[],
  sol: WordSolution,
  letters: string[][],
): { ok: boolean; forward: boolean } {
  if (path.length !== sol.cells.length) return { ok: false, forward: true };
  const w = path.map((p) => letters[p.row][p.col]).join("");
  const rev = [...sol.word].reverse().join("");
  if (w !== sol.word && w !== rev) return { ok: false, forward: true };
  let forward = true;
  let backward = true;
  for (let i = 0; i < path.length; i++) {
    const p = path[i];
    const cf = sol.cells[i];
    const cb = sol.cells[path.length - 1 - i];
    if (p.row !== cf.row || p.col !== cf.col) forward = false;
    if (p.row !== cb.row || p.col !== cb.col) backward = false;
  }
  if (forward) return { ok: true, forward: true };
  if (backward) return { ok: true, forward: false };
  return { ok: false, forward: true };
}

function isAdjacent(
  a: { row: number; col: number },
  b: { row: number; col: number },
): boolean {
  const dr = Math.abs(a.row - b.row);
  const dc = Math.abs(a.col - b.col);
  return dr <= 1 && dc <= 1 && (dr > 0 || dc > 0);
}

export class WordSearchField extends GameObjects.Container {
  private readonly puzzle: WordSearchPuzzle;
  private readonly fieldWidth: number;
  private cellFills: GameObjects.Rectangle[][] = [];
  private cellTexts: GameObjects.Text[][] = [];
  private cellLockedFill: (number | null)[][] = [];
  private dragLine: GameObjects.Graphics;
  private path: { row: number; col: number }[] = [];
  private dragging = false;
  private foundWords = new Set<string>();
  private vec = new Phaser.Math.Vector2();
  private nextPaletteIndex = 0;
  private currentGesturePaletteIndex = 0;

  private boundDown: (p: Phaser.Input.Pointer, ...args: unknown[]) => void;
  private boundMove: (p: Phaser.Input.Pointer, ...args: unknown[]) => void;
  private boundUp: (p: Phaser.Input.Pointer, ...args: unknown[]) => void;

  constructor(scene: Scene, fieldWidth: number, puzzle = DEFAULT_WORD_SEARCH) {
    super(scene, 0, 0);
    this.puzzle = puzzle;
    this.fieldWidth = fieldWidth;

    this.dragLine = scene.add.graphics();
    this.add(this.dragLine);

    this.buildGrid();

    this.boundDown = (pointer: Phaser.Input.Pointer) =>
      this.onPointerDown(pointer);
    this.boundMove = (pointer: Phaser.Input.Pointer) =>
      this.onPointerMove(pointer);
    this.boundUp = () => this.onPointerUp();

    scene.input.on("pointerdown", this.boundDown);
    scene.input.on("pointermove", this.boundMove);
    scene.input.on("pointerup", this.boundUp);
    scene.input.on("pointerupoutside", this.boundUp);
  }

  private buildGrid() {
    const letters = this.puzzle.letters;
    const fieldW = this.fieldWidth;
    const cell = fieldW / GRID_SIZE;
    const fieldH = cell * GRID_SIZE;
    const fontPx = Math.max(14, Math.floor(cell * 0.38));

    this.cellFills = [];
    this.cellTexts = [];
    this.cellLockedFill = [];

    for (let row = 0; row < GRID_SIZE; row++) {
      this.cellFills[row] = [];
      this.cellTexts[row] = [];
      this.cellLockedFill[row] = [];
      for (let col = 0; col < GRID_SIZE; col++) {
        const cx = -fieldW / 2 + col * cell + cell / 2;
        const cy = -fieldH / 2 + row * cell + cell / 2;
        this.cellLockedFill[row][col] = null;
        const fill = this.scene.add.rectangle(cx, cy, cell, cell, BAR_BG, 1);
        this.add(fill);
        this.cellFills[row][col] = fill;

        const text = this.scene.add.text(cx, cy, letters[row][col], {
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          fontSize: `${fontPx}px`,
          color: LETTER_HEX,
        });
        text.setOrigin(0.5, 0.5);
        setCanvasTextResolution(text);
        this.add(text);
        this.cellTexts[row][col] = text;
      }
    }

    const g = this.scene.add.graphics();
    g.lineStyle(LINE_WIDTH, BAR_LINE, 1);
    const left = -fieldW / 2;
    const top = -fieldH / 2;
    for (let i = 0; i <= GRID_SIZE; i++) {
      const x = left + i * cell;
      const y = top + i * cell;
      g.beginPath();
      g.moveTo(x, top);
      g.lineTo(x, top + fieldH);
      g.strokePath();
      g.beginPath();
      g.moveTo(left, y);
      g.lineTo(left + fieldW, y);
      g.strokePath();
    }
    this.add(g);

    this.bringToTop(this.dragLine);
  }

  private activeBaseHex(): number {
    return paletteColor(this.currentGesturePaletteIndex);
  }

  private applyPathCellBackgrounds() {
    const pathSet = new Set(this.path.map((p) => `${p.row},${p.col}`));
    const tint = pathCellTint(this.activeBaseHex());
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (this.cellLockedFill[row][col] !== null) continue;
        const inPath = pathSet.has(`${row},${col}`);
        this.cellFills[row][col].setFillStyle(inPath ? tint : BAR_BG, 1);
      }
    }
  }

  private clearPathHighlights() {
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (this.cellLockedFill[row][col] !== null) continue;
        this.cellFills[row][col].setFillStyle(BAR_BG, 1);
      }
    }
  }

  private tweenFillTo(
    fill: GameObjects.Rectangle,
    fromHex: number,
    toHex: number,
    delayMs: number,
    durationMs: number,
  ) {
    const a = Phaser.Display.Color.IntegerToColor(fromHex);
    const b = Phaser.Display.Color.IntegerToColor(toHex);
    const st = { k: 0 };
    this.scene.tweens.add({
      targets: st,
      k: 1,
      delay: delayMs,
      duration: durationMs,
      ease: "Cubic.easeOut",
      onUpdate: () => {
        const r = Math.round(Phaser.Math.Linear(a.red, b.red, st.k));
        const g = Math.round(Phaser.Math.Linear(a.green, b.green, st.k));
        const bl = Math.round(Phaser.Math.Linear(a.blue, b.blue, st.k));
        fill.setFillStyle(Phaser.Display.Color.GetColor(r, g, bl), 1);
      },
      onComplete: () => fill.setFillStyle(toHex, 1),
    });
  }

  private pointerToLocal(pointer: Phaser.Input.Pointer): Phaser.Math.Vector2 {
    const m = this.getWorldTransformMatrix();
    return m.applyInverse(pointer.worldX, pointer.worldY, this.vec);
  }

  private localToCell(
    lx: number,
    ly: number,
  ): { row: number; col: number } | null {
    const fieldW = this.fieldWidth;
    const cell = fieldW / GRID_SIZE;
    const fieldH = cell * GRID_SIZE;
    const left = -fieldW / 2;
    const top = -fieldH / 2;
    const col = Math.floor((lx - left) / cell);
    const row = Math.floor((ly - top) / cell);
    if (
      row < 0 ||
      row >= GRID_SIZE ||
      col < 0 ||
      col >= GRID_SIZE ||
      lx < left ||
      lx > left + fieldW ||
      ly < top ||
      ly > top + fieldH
    ) {
      return null;
    }
    return { row, col };
  }

  private pathCenterPoints(): { x: number; y: number }[] {
    const fieldW = this.fieldWidth;
    const cell = fieldW / GRID_SIZE;
    const fieldH = cell * GRID_SIZE;
    return this.path.map(({ row, col }) => ({
      x: -fieldW / 2 + col * cell + cell / 2,
      y: -fieldH / 2 + row * cell + cell / 2,
    }));
  }

  private redrawDragLine() {
    const cell = this.fieldWidth / GRID_SIZE;
    const pts = this.pathCenterPoints();
    this.dragLine.clear();
    if (pts.length === 0) return;

    const base = this.activeBaseHex();
    const mid = lineMidFromBase(base);
    const core = lineCoreFromBase(base);
    const baseW = Math.max(2, Math.floor(cell * 0.065));

    const strokePath = () => {
      for (let i = 0; i < pts.length; i++) {
        const { x, y } = pts[i];
        if (i === 0) this.dragLine.moveTo(x, y);
        else this.dragLine.lineTo(x, y);
      }
      this.dragLine.strokePath();
    };

    this.dragLine.beginPath();
    this.dragLine.lineStyle(Math.max(3, baseW * 2.5), mid, 0.3);
    strokePath();

    this.dragLine.beginPath();
    this.dragLine.lineStyle(Math.max(2, baseW * 0.9), core, 1);
    strokePath();
  }

  private tryExtendPath(next: { row: number; col: number }) {
    if (this.path.length === 0) {
      this.path.push(next);
      emitNativeHaptic("light");
      this.redrawDragLine();
      this.applyPathCellBackgrounds();
      return;
    }
    const last = this.path[this.path.length - 1];
    if (last.row === next.row && last.col === next.col) return;
    if (
      this.path.length >= 2 &&
      next.row === this.path[this.path.length - 2].row &&
      next.col === this.path[this.path.length - 2].col
    ) {
      this.path.pop();
      emitNativeHaptic("light");
      this.redrawDragLine();
      this.applyPathCellBackgrounds();
      return;
    }
    if (this.path.some((p) => p.row === next.row && p.col === next.col)) return;
    if (!isAdjacent(last, next)) return;
    this.path.push(next);
    emitNativeHaptic("light");
    this.redrawDragLine();
    this.applyPathCellBackgrounds();
  }

  private onPointerDown(pointer: Phaser.Input.Pointer) {
    const local = this.pointerToLocal(pointer);
    const cell = this.localToCell(local.x, local.y);
    if (!cell) return;
    this.currentGesturePaletteIndex = this.nextPaletteIndex++;
    this.dragging = true;
    this.path = [cell];
    emitNativeHaptic("selection");
    this.redrawDragLine();
    this.applyPathCellBackgrounds();
  }

  private onPointerMove(pointer: Phaser.Input.Pointer) {
    if (!this.dragging || !pointer.isDown) return;
    const local = this.pointerToLocal(pointer);
    const cell = this.localToCell(local.x, local.y);
    if (!cell) return;
    this.tryExtendPath(cell);
  }

  clearField() {
    this.dragging = false;
    this.path = [];
    this.dragLine.clear();
    this.foundWords.clear();
    this.nextPaletteIndex = 0;
    this.currentGesturePaletteIndex = 0;
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        this.cellLockedFill[row][col] = null;
        const fill = this.cellFills[row][col];
        const txt = this.cellTexts[row][col];
        this.scene.tweens.killTweensOf([fill, txt]);
        fill.setScale(1);
        txt.setScale(1);
        txt.setAlpha(1);
        fill.setFillStyle(BAR_BG, 1);
      }
    }
  }

  private onPointerUp() {
    if (!this.dragging) return;
    this.dragging = false;
    this.dragLine.clear();
    const letters = this.puzzle.letters;
    const winColor = paletteColor(this.currentGesturePaletteIndex);
    const pathTint = pathCellTint(winColor);
    let solved = false;
    for (const sol of this.puzzle.solutions) {
      if (this.foundWords.has(sol.word)) continue;
      const { ok, forward } = matchesSolution(this.path, sol, letters);
      if (ok) {
        solved = true;
        this.foundWords.add(sol.word);
        const seq = forward ? sol.cells : [...sol.cells].reverse();
        for (let i = 0; i < seq.length; i++) {
          const { row, col } = seq[i];
          this.cellLockedFill[row][col] = winColor;
          const fill = this.cellFills[row][col];
          const txt = this.cellTexts[row][col];
          this.scene.tweens.killTweensOf([fill, txt]);
          fill.setScale(1);
          txt.setScale(1);
          txt.setAlpha(1);
          const startHex = pathTint;
          fill.setFillStyle(startHex, 1);
          this.tweenFillTo(fill, startHex, winColor, i * 36, 260);
          this.scene.tweens.add({
            targets: txt,
            alpha: 0.78,
            duration: 140,
            delay: i * 36 + 40,
            ease: "Sine.easeInOut",
            yoyo: true,
          });
        }
        break;
      }
    }
    if (solved) emitNativeHaptic("success");
    this.path = [];
    this.clearPathHighlights();
  }

  destroy(fromScene?: boolean): void {
    this.scene.input.off("pointerdown", this.boundDown);
    this.scene.input.off("pointermove", this.boundMove);
    this.scene.input.off("pointerup", this.boundUp);
    this.scene.input.off("pointerupoutside", this.boundUp);
    super.destroy(fromScene);
  }
}
