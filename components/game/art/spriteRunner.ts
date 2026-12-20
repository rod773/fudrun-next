/**
 * Sprite-sheet runner rendering — a port of the reference's Cinema.runner().
 *
 * Sheet layouts (measured from the mirrored assets in public/):
 *   runner.webp  3312×2700 → 8×6 grid of 414×450 frames.
 *                Frames 0–23 (first three rows) are the behind-view run cycle.
 *   back.webp    3510×2340 → 9×6 grid of 390×390 frames.
 *                Frames 0–42 are the jump arc, 42–53 the landing recovery.
 *
 * Frame selection mirrors the reference:
 *   airborne  → round(42 · airPhase), airPhase = min(1, jumpT/.80),
 *               jumpT = min(.729, airTimeSeconds · .886)
 *   landing   → 42 + round(11 · (1 − landing/193ms))
 *   otherwise → floor(stride · 24) from the run cycle
 *
 * The destination box matches the reference geometry: with the hero box
 * height H, the sprite spans [baseline − 1.125H … baseline + 0.125H] —
 * the extra .125H is the transparent padding at the bottom of each frame,
 * so the character's feet land exactly on the baseline.
 */

import type { RunnerState } from '../engine/runner'

const RUN_COLS = 8
const RUN_W = 414
const RUN_H = 450
const RUN_FRAMES = 24 // only the behind-view run cycle rows

const JUMP_COLS = 9
const JUMP_SIZE = 390

const LANDING_MS = 193

let runSheet: HTMLImageElement | null = null
let jumpSheet: HTMLImageElement | null = null

/** Kick off loading of the two gameplay sheets (idempotent, client only). */
export function preloadRunnerSprites(): void {
  if (typeof Image === 'undefined' || runSheet) return
  runSheet = new Image()
  runSheet.src = '/runner.webp'
  jumpSheet = new Image()
  jumpSheet.src = '/film/back.webp'
}

function ready(img: HTMLImageElement | null): img is HTMLImageElement {
  return !!img && img.complete && img.naturalWidth > 0
}

/** Sprite frame for the current state, or -1 for the run cycle. */
function actionFrame(r: RunnerState): number {
  if (!r.onGround) {
    const jumpT = Math.min(0.729, (r.airTime / 1000) * 0.886)
    return Math.round(42 * Math.min(1, jumpT / 0.8))
  }
  if (r.landing > 0) {
    return 42 + Math.round(11 * (1 - r.landing / LANDING_MS))
  }
  return -1
}

/**
 * Hero box height — the reference's `hc = min(H·.325, w·.485)` where
 * `H = min(1, w/h·1.85) · h`.
 */
export function runnerBoxHeight(w: number, h: number): number {
  const Vh = Math.min(1, (w / h) * 1.85) * h
  return Math.min(Vh * 0.325, w * 0.485)
}

/**
 * Draw the sprite runner with its feet on `baselineY`, centred on `x`.
 * Returns false while the sheets are still loading (caller falls back to
 * the procedural runner so the player is never invisible).
 */
export function drawSpriteRunner(
  ctx: CanvasRenderingContext2D,
  x: number,
  baselineY: number,
  H: number,
  r: RunnerState
): boolean {
  const frame = actionFrame(r)
  let drawn = false

  if (frame >= 0 && ready(jumpSheet)) {
    const s = H * 1.25
    ctx.drawImage(
      jumpSheet,
      (frame % JUMP_COLS) * JUMP_SIZE,
      Math.floor(frame / JUMP_COLS) * JUMP_SIZE,
      JUMP_SIZE,
      JUMP_SIZE,
      x - s / 2,
      baselineY - H * 1.125,
      s,
      s
    )
    drawn = true
  } else if (frame < 0 && ready(runSheet)) {
    const j = Math.floor(r.stride * RUN_FRAMES)
    ctx.drawImage(
      runSheet,
      (j % RUN_COLS) * RUN_W,
      Math.floor(j / RUN_COLS) * RUN_H,
      RUN_W,
      RUN_H,
      x - H * 0.575,
      baselineY - H * 1.125,
      H * 1.15,
      H * 1.25
    )
    drawn = true
  }

  if (ctx.globalAlpha !== 1) ctx.globalAlpha = 1
  return drawn
}
