/**
 * TypeScript port of the reference's idle.js — the landing-page hero.
 *
 * The runner stands on a glowing ring platform while the body breathes
 * through `bodies.webp` (8×4 grid of 384×688 frames stepped at 9 fps) and
 * the head — `faces.webp`, a 17×7 grid of 224×206 — turns to follow the
 * pointer. The platform is drawn with a 1/.194 vertical squash so its rings
 * read as an ellipse lying in perspective on the ground.
 *
 * Source: https://fudrun.vercel.app/idle.js
 */

type Cursor = [number, number]

/** Head offset (x) and depth (z) per frame — 32 frames, advanced at 9 fps. */
const POS: Array<[number, number]> = [
  [-0.00087, 1.66252],
  [0.00266, 1.66447],
  [0.00613, 1.66611],
  [0.00935, 1.66727],
  [0.01212, 1.66781],
  [0.01426, 1.66769],
  [0.01569, 1.66695],
  [0.01644, 1.66571],
  [0.01658, 1.66414],
  [0.01615, 1.66248],
  [0.01514, 1.66099],
  [0.01355, 1.6599],
  [0.0114, 1.65937],
  [0.00876, 1.65946],
  [0.00572, 1.66013],
  [0.00243, 1.66122],
  [-0.00098, 1.66252],
  [-0.0044, 1.66379],
  [-0.00772, 1.66479],
  [-0.01085, 1.66536],
  [-0.01364, 1.66538],
  [-0.01592, 1.66484],
  [-0.01756, 1.66377],
  [-0.01849, 1.6623],
  [-0.01871, 1.66064],
  [-0.01826, 1.65903],
  [-0.01719, 1.65772],
  [-0.01552, 1.65694],
  [-0.01332, 1.65685],
  [-0.01065, 1.65748],
  [-0.00762, 1.65877],
  [-0.00433, 1.66053],
]

const BODY_W = 384
const BODY_H = 688
const BODY_COLS = 8
const BODY_FRAMES = POS.length

const HEAD_W = 224
const HEAD_H = 206
const HEAD_COLS = 17 // gaze x clamps to 0..16
const HEAD_ROWS = 7 // gaze y clamps to 0..6

const FRAME_RATE = 9 // body frames per second

let body: HTMLImageElement | null = null
let head: HTMLImageElement | null = null

let cursor: Cursor | null = null
let gx = 0
let gy = 0
let unbind: (() => void) | null = null

function onMove(e: PointerEvent): void {
  if (document.body.dataset.scene === 'menu') cursor = [e.clientX, e.clientY]
}

function onUp(e: PointerEvent): void {
  if (e.pointerType !== 'mouse') cursor = null
}

function onLeave(): void {
  cursor = null
}

/** Load the two sheets and start tracking the pointer (idempotent). */
export function preloadIdle(): void {
  if (typeof Image === 'undefined') return
  if (!body) {
    body = new Image()
    body.src = '/bodies.webp'
    head = new Image()
    head.src = '/faces.webp'
  }
  if (unbind) return
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onMove, { passive: true })
  window.addEventListener('pointerup', onUp)
  document.documentElement.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onLeave)
  unbind = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerdown', onMove)
    window.removeEventListener('pointerup', onUp)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('blur', onLeave)
    unbind = null
  }
}

/** Stop tracking the pointer and forget the last gaze target. */
export function disposeIdle(): void {
  if (unbind) unbind()
  cursor = null
  gx = 0
  gy = 0
}

function ready(img: HTMLImageElement | null): img is HTMLImageElement {
  return !!img && img.complete && img.naturalWidth > 0
}

/**
 * Draw the standing hero with the platform centred on (x, y) — `y` is the
 * ground line the feet rest on. `H` is the hero box height; `focus` (0..1)
 * eases the gaze back to centre, used when the intro shot zooms in.
 *
 * The body is cropped from the bottom by how far the current frame has sunk
 * behind the platform, so the legs disappear into the glow instead of
 * poking through it.
 */
export function drawIdle(
  c: CanvasRenderingContext2D,
  t: number,
  x: number,
  y: number,
  H: number,
  focus = 0
): void {
  const pp = H / 1.988
  const f = (t * FRAME_RATE) % BODY_FRAMES
  const k = Math.floor(f)
  const k2 = (k + 1) % BODY_FRAMES
  const u = f - k

  const xx = x + (POS[k][0] * (1 - u) + POS[k2][0] * u) * pp
  const zz = POS[k][1] * (1 - u) + POS[k2][1] * u
  const hy = y - zz * pp

  // Gaze: tanh bounds the look-up, then it eases toward the pointer.
  let ax = 0
  let ay = 0
  if (cursor) {
    ax = 8.4 * Math.tanh((cursor[0] - xx) / (H * 0.432))
    ay = 3.1 * Math.tanh((cursor[1] - hy + 0.167 * pp) / (H * 0.36))
  }
  if (!focus) {
    gx += (ax - gx) * 0.28
    gy += (ay - gy) * 0.26
  }
  const tx = Math.max(0, Math.min(HEAD_COLS - 1, Math.round(gx * (1 - focus)) + 8))
  const ty = Math.max(0, Math.min(HEAD_ROWS - 1, Math.round(gy * (1 - focus)) + 3))

  // Platform: squashed into an ellipse — glow, 3 rings, 6 rotating arcs.
  c.save()
  c.translate(x, y)
  c.scale(1, 0.194)
  const glow = c.createRadialGradient(0, 0, 0.08 * pp, 0, 0, pp * 0.65)
  glow.addColorStop(0, '#0d0519ee')
  glow.addColorStop(0.57, '#1009289e')
  glow.addColorStop(1, '#843ef600')
  c.fillStyle = glow
  c.fillRect(-pp * 0.65, -pp * 0.65, pp * 1.3, pp * 1.3)
  for (let j = 0; j < 3; j++) {
    c.beginPath()
    c.arc(0, 0, pp * (0.42 + j * 0.038), 0, Math.PI * 2)
    c.lineWidth = j === 0 ? pp * 0.01 : pp * 0.005
    c.strokeStyle = ['#ffeeaf', '#ff902d', '#ffaa4859'][j]
    c.stroke()
  }
  for (let i = 0; i < 6; i++) {
    c.beginPath()
    c.arc(
      0,
      0,
      pp * 0.523,
      (i * Math.PI) / 3 - t * 0.45,
      (i * Math.PI) / 3 + 0.64 - t * 0.45
    )
    c.lineWidth = pp * 0.013
    c.strokeStyle = '#ff995caa'
    c.stroke()
  }
  c.restore()

  if (!ready(body) || !ready(head)) return

  const crop = Math.max(0, Math.round((1.66 - zz + 0.074) * 400))
  const s = pp / 400
  c.drawImage(
    body,
    (k % BODY_COLS) * BODY_W,
    Math.floor(k / BODY_COLS) * BODY_H + crop,
    BODY_W,
    BODY_H - crop,
    x - 0.48 * pp,
    y + (0.06 - 1.72) * pp + crop * s,
    BODY_W * s,
    (BODY_H - crop) * s
  )
  c.drawImage(
    head,
    tx * HEAD_W,
    ty * HEAD_H,
    HEAD_W,
    HEAD_H,
    xx - 0.28 * pp,
    hy - 0.43 * pp,
    HEAD_W * s,
    HEAD_H * s
  )
}
