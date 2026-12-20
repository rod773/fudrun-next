/**
 * Faithful TypeScript port of the reference site's gameplay renderer:
 * road.js (size/road/scene) + market.js (sky/atmosphere/liquidation/telegraph)
 * + raids.js (wave), drawn over the static backdrop painted by paintSky().
 *
 * Source: https://fudrun.vercel.app/road.js, market.js, raids.js
 */

import {
  PI,
  TAU,
  clamp,
  seed,
  ramp,
  gradient,
  rect,
  circle,
  poly,
  line,
  halo,
  neon,
  star,
  btc,
  eth,
  coin,
  tweet,
  text,
  city,
  POSTS,
  GATES,
} from './art'
import { drawSpriteRunner } from '../spriteRunner'
import { drawRunner } from '../drawRunner'
import type { Obstacle } from '../../engine/obstacles'
import type { RunnerState } from '../../engine/runner'

const motion =
  typeof matchMedia !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------------------------------------------------------------------------
// Geometry — Road.size() in gameplay mode (heroMode = false).
// ---------------------------------------------------------------------------

export interface Geom {
  w: number
  h: number
  small: boolean
  mid: number
  hy: number
  fp: number
  front: number
  H: number
  L: number
  span: number
  hc: number
  height: number
  far: number
}

export function geom(w: number, h: number): Geom {
  const small = w / h <= 0.9
  const mid = w * 0.5
  const hy = h * (small ? 0.315 : 0.338)
  const fp = small ? 12.3 : 10.5
  const front = h * (small ? 0.817 : 0.844)
  const H = Math.min(1, (w / h) * 1.85) * h
  const L = Math.min(w * 0.301, h * 0.287)
  const span = L * 1.61
  const hc = Math.min(H * 0.325, w * 0.485)
  const height = front - hy
  const far = (h - hy) / height
  return { w, h, small, mid, hy, fp, front, H, L, span, hc, height, far }
}

export function proj(g: Geom, z: number): number {
  return g.fp / (g.fp + Math.max(-g.fp + 0.01, z))
}

/** Section table from the reference engine (1600 m cycle, 7 zones). */
export const SECTIONS = [0, 236, 384, 696, 846, 1158, 1298, 1600]

export function zoneAt(distance: number): { zone: number; base: number; edge: number } {
  const d = distance % 1600
  let i = 0
  while (i < SECTIONS.length - 2 && d >= SECTIONS[i + 1]) i++
  return { zone: i, base: SECTIONS[i], edge: SECTIONS[i + 1] }
}

// ---------------------------------------------------------------------------
// Static backdrop (Road.size() minus the menu-only bitmap) — painted on the
// #sky canvas whenever the viewport changes.
// ---------------------------------------------------------------------------

let dust: number[][] = []

export function paintSky(c: CanvasRenderingContext2D, w: number, h: number): void {
  const rng = seed(2100)
  dust = Array.from({ length: 80 }, () => [rng(), rng(), rng(), rng()])

  const small = w / h <= 0.9
  const mid = w * 0.5
  const hy = h * (small ? 0.315 : 0.338)
  const front = h * (small ? 0.817 : 0.844)
  const span = Math.min(w * 0.301, h * 0.287) * 1.61

  city(c, w, h, mid, hy, false, small)

  rect(
    c,
    0,
    hy,
    w,
    h - hy,
    gradient(c, hy, h, [
      [0, '#7d365c'],
      [0.028, '#592963'],
      [0.13, '#342160'],
      [0.53, '#211947'],
      [1, '#0d0d23'],
    ])
  )
  const gg = ramp(c.createLinearGradient(0, 0, w, 0), [
    [0, '#07051a'],
    [Math.max(0, mid / w - 0.22), '#23064322'],
    [mid / w, '#fa654f44'],
    [Math.min(1, mid / w + 0.22), '#23165318'],
    [1, '#08071d'],
  ])
  rect(c, 0, hy, w, h - hy, gg)

  for (let i = 0; i < (w * h) / 174; i++) {
    const rnd = rng()
    const y = hy + (h - hy) * rnd
    const x = w * rng()
    const width = 0.6 + rng() * rnd * 4
    rect(c, x, y, width, 0.3 + rnd * 0.85, i % 3 === 0 ? '#b390ed17' : '#0807232a')
  }

  const street = front - hy
  for (const side of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      const dx = side * span * (0.12 + j * 0.113)
      const b = side * span * (0.25 + 0.12 * j)
      poly(
        c,
        [mid, hy, mid + (dx * (h - hy)) / street, h, mid + (b * (h - hy)) / street, h],
        j % 2 ? '#11091915' : '#cc95ff05'
      )
    }
    for (const f of [0.967, 1.002, 1.032]) {
      const x2 = mid + side * span * (f * (h - hy)) / street
      line(c, mid, hy, x2, h, '#b196ff26', h * 0.008)
    }
  }
  halo(c, mid, hy, h * 0.18, '#ff92798a', 0.32)

  for (let i = 0; i < 510; i++) {
    const f = rng() ** 2
    const L = span / 1.61
    const x = mid + (rng() - 0.5) * L * (f * 1.8 + 0.02)
    rect(c, x, hy + street * f, rng() * L * 0.085, h * 0.0017, '#ffac7640')
  }
}

// ---------------------------------------------------------------------------
// Market.sky — per-zone atmosphere tint drawn on the track canvas.
// ---------------------------------------------------------------------------

const frng = seed(4242)
const flakes: number[][] = Array.from({ length: 240 }, () => [frng(), frng(), frng(), frng()])

interface RunSky {
  zone: number
  d: number
  t: number
  base: number
  edge: number
}

function marketSky(c: CanvasRenderingContext2D, w: number, h: number, r: RunSky, hy: number): void {
  const k = r.zone
  const hot = k === 2 || k === 6
  const ice = k === 0
  const green = k === 4
  c.save()
  if (ice) {
    c.globalCompositeOperation = 'source-over'
    rect(
      c,
      0,
      0,
      w,
      h,
      gradient(c, 0, h, [
        [0, '#071335c0'],
        [0.13, '#2061af90'],
        [0.27, '#499cccbb'],
        [0.34, '#c2ebff9a'],
        [0.39, '#62c6ff7a'],
        [1, '#09245c69'],
      ])
    )
    // Cold parallax ridges with separate snow and shadow faces.
    const fw = Math.max(h * 0.22, w * 0.132)
    for (let j = 0; j < 2; j++) {
      for (let i = -1; i < w / fw + 2; i++) {
        const n = Math.floor(r.d * (0.012 + j * 0.009)) + i
        const x = fw * (i - ((r.d * (0.012 + j * 0.009)) % 1))
        const height = hy * (0.14 + 0.33 * Math.abs(Math.sin(n * 37 + j))) * (j ? 0.78 : 1)
        const y = hy - height
        const b = fw * (0.47 + 0.15 * Math.sin(n * 2.94))
        poly(
          c,
          [x - fw * 0.73, hy, x - b * 0.69, y + 0.47 * height, x, y, x + b * 0.48, y + 0.38 * height, x + fw * 0.82, hy],
          j ? '#2c5586' : '#4372a2'
        )
        poly(
          c,
          [x - fw * 0.73, hy, x, y, x - 0.12 * b, y + height * 0.49, x + 0.042 * fw, hy],
          j ? '#448ac2' : '#7bc3e5'
        )
        poly(
          c,
          [
            x - 0.27 * fw, y + 0.38 * height, x, y, x + 0.25 * fw, y + 0.37 * height, x + b * 0.16, y + 0.27 * height,
            x + b * 0.06, y + 0.37 * height, x, y + 0.22 * height, x - 0.17 * b, y + 0.36 * height, x - 0.16 * fw, y + 0.32 * height,
          ],
          j ? '#dcf9ff' : '#addeff'
        )
      }
    }
    halo(c, w * 0.5, hy, w * 0.45, '#d7f7fff0', 0.15)
    for (let i = 0; i < 12; i++) {
      const u = (i + 1) / 13
      const x = w * u + w * 0.023 * Math.sin(i * 3 + r.t * 0.35)
      halo(c, x, hy + hy * 0.085 * Math.sin(i * 2.78), h * 0.18, '#96dafa63', 0.16)
    }
  } else {
    const col = hot ? (k === 6 ? '#ff2644' : '#ee265e') : green ? '#0dec9d' : '#9543fe'
    rect(
      c,
      0,
      0,
      w,
      h,
      gradient(c, 0, h, [
        [0, '#070b26a0'],
        [0.26, col + '74'],
        [0.36, col + '40'],
        [0.68, col + '1c'],
        [1, '#06071866'],
      ])
    )
    if (green || hot) {
      const pos = (r.d - r.base) / (r.edge - r.base)
      const y = hy * (green ? 0.89 - pos * 0.45 : 0.42 + pos * 0.43)
      const radius = Math.min(w * 0.25, h * 0.132)
      halo(c, w * 0.5, y, radius * 2.6, col + '9b')
      circle(c, w * 0.5, y, radius, green ? '#55ffc895' : '#d41e42d1')
      btc(c, w * 0.5, y, 0.7 * radius, green ? '#eeffc8d9' : '#ffcf9baf')
      halo(c, w * 0.5, hy, h * 0.4, col + 'bb', 0.48)
      for (let i = 0; i < 42; i++) {
        const f = flakes[i]
        const dx = i % 2 ? -1 : 1
        const x = w * 0.5 + dx * w * (0.086 + f[0] * 0.43)
        const v = (f[1] + r.t * (0.085 + 0.12 * f[3])) % 1
        const yy = hy * (green ? 1 - v : v)
        const m = h * (0.016 + 0.12 * f[2])
        const wide = h * (0.003 + 0.012 * f[3])
        c.globalAlpha = 0.14 + 0.3 * Math.sin(v * PI)
        rect(c, x - wide / 2, yy - m * 0.5, wide, m, col)
        line(c, x, yy - m * 0.82, x, yy + m * 0.88, col + 'cd', wide * 0.146)
      }
      c.globalAlpha = 1
    }
  }
  c.restore()
}

// ---------------------------------------------------------------------------
// Market.atmosphere — drifting particles (snow / embers / confetti).
// ---------------------------------------------------------------------------

function atmosphere(c: CanvasRenderingContext2D, w: number, h: number, r: RunSky, hy: number): void {
  const k = r.zone
  const ice = k === 0 || (k === 6 && r.edge - r.d < 28)
  const hot = k === 2 || k === 6
  const green = k === 4
  if (!motion) return
  const factor = Math.min(1.6, Math.max(0.78, Math.min(w, h) / 660))
  const amount = Math.round((ice ? 180 : hot ? 87 : green ? 116 : 45) * (w < h ? 0.7 : 1))
  c.save()
  for (let i = 0; i < amount; i++) {
    const [u, v, a, b] = flakes[i]
    const x0 = u * w
    if (ice) {
      const tv = r.t * (0.09 + 0.28 * a * a)
      const y = ((v + tv) % 1) * h
      const x = (x0 + Math.sin(2 * u + r.t * 1.3 + 8 * v) * 13 + (r.t * (19 + a * 44) + w)) % w
      const size = factor * (0.78 + 2.72 * a * a)
      c.globalAlpha = 0.44 + 0.55 * b
      if (y > h * 0.37 && Math.abs(x - 0.5 * w) < Math.min(w * 0.4, h * 0.38)) c.globalAlpha *= 0.49
      if (a > 0.83) line(c, x, y, x - size * 0.59, y - size * 1.15, '#ccebff', size * 0.65)
      circle(c, x, y, size, '#e7fbff')
      if (i % 15 === 0) star(c, x, y, size * 2.3, '#fff')
    } else {
      const g = (v + r.t * (0.4 + b * 0.36)) % 1
      const dx = i % 2 ? -1 : 1
      const x = 0.5 * w + dx * w * (0.1 + u * 0.48) * (0.38 + g)
      const y = green ? (1 - g) * h : g * h
      if (Math.abs(x - 0.5 * w) < Math.min(w * 0.34, h * 0.325) && y > hy) continue
      c.globalAlpha = 0.2 + 0.6 * clamp(Math.sin(g * PI))
      const col = hot ? (b > 0.6 ? '#ffbb75' : '#ff315c') : green ? (b > 0.5 ? '#66ffb4' : '#fff393') : '#d9b4ff'
      if (green && r.edge - r.d < 60) {
        c.save()
        c.translate(x, y)
        c.rotate(9 * g + u)
        rect(c, 0, 0, 4 * factor, 9 * factor, col)
        c.restore()
      } else line(c, x, y, x - dx * 3, h * (green ? 1 - g - 0.038 * a : g - 0.032 * a), col, factor * (0.85 + b))
    }
  }
  c.restore()
}

// ---------------------------------------------------------------------------
// Road — the perspective road with dashes, guard rails and billboards.
// ---------------------------------------------------------------------------

const flyers = [
  'HYPERLIQUID', 'GM', 'HODL', 'BTFD', '₿', '1 BTC = 1 BTC', 'GN', 'NGMI', 'DEGEN', 'FUNDS SAFU',
  '21M MAX', 'ZOOM OUT', 'WAGMI', 'ETH', 'SER', 'NO FUD', 'WEN LAMBO', 'SEND IT', 'HALVING', 'STILL HERE',
]

const words: string[][] = [
  ['HODL', 'STILL HERE', 'BRRR', '-90%', 'DOWN ONLY', 'GM', '1 BTC = 1 BTC', 'BEARISH', 'DCA', 'NGMI'],
  [],
  ['MARGIN CALL', '50x', 'CLOSE LONG', 'SL HIT', '10x', 'LIQUIDATED', 'NO BID', '100x', 'GOING TO $0', 'DELEVERAGE'],
  [],
  ['BULL TRAP?', 'STILL SHORT', 'ZOOM OUT', 'V RECOVERY', 'HIGHER', 'HATE RALLY', 'HFSP', 'BTFD', 'WEN LAMBO', 'FLIP BULLISH'],
  [],
  ['TOP IS IN', 'BULL TRAP', 'MARGIN CALL', 'RUGGED', 'BLOOD', 'DELEVERAGE', 'SELL', 'NO BID', 'EXIT LIQUIDITY', 'MAX PAIN'],
]

function zoneWord(zone: number, id: number, regular: string): string {
  const pool = words[zone]
  return pool && pool.length && id % 4 !== 0 ? pool[(id * 7) % pool.length] : regular
}

function road(
  c: CanvasRenderingContext2D,
  g: Geom,
  d: number,
  pan: number,
  pow: boolean,
  curve: (f: number) => number,
  zone: number
): void {
  const { w, h, hy, front, mid, L, span, far } = g
  const height = front - hy
  const projF = (z: number) => g.fp / (g.fp + Math.max(-g.fp + 0.01, z))

  const P = (x: number, y: number, f: number): [number, number] => [
    mid + f * (x * L + pan) + curve(f),
    hy + f * (height - L * y),
  ]

  const quad = (
    x1: number, x2: number, y1: number, y2: number,
    p: number, q: number, col: string | CanvasGradient
  ): void => {
    if (zone !== 4 || q - p < 0.11 || p > 1) {
      poly(c, [...P(x1, y1, p), ...P(x2, y2, p), ...P(x2, y2, q), ...P(x1, y1, q)], col)
      return
    }
    const path: number[] = []
    for (let v = p; v < Math.min(1, q); v += 0.055) path.push(...P(x1, y1, v))
    path.push(...P(x1, y1, q), ...P(x2, y2, q))
    for (let v = Math.min(1, q); v > p; v -= 0.055) path.push(...P(x2, y2, v))
    path.push(...P(x2, y2, p))
    poly(c, path, col)
  }

  const teal = pow ? '#36fddc' : zone === 2 || zone === 6 ? '#ff5763' : zone === 4 ? '#42ffc6' : '#29caff'

  if (zone >= 0) {
    const fill = zone === 0 ? '#83ccff38' : zone === 4 ? '#22bd9333' : '#de123936'
    quad(-1.49, 1.49, 0, 0, 0, far, fill)
  }

  for (const side of [-1, 1]) {
    const reach = side * 1.585
    const shoulder =
      zone === 0
        ? gradient(c, hy, h, [[0, '#09143700'], [0.13, '#16294b9e'], [0.34, '#0a112cdf'], [1, '#0a0d28ed']])
        : gradient(c, hy, h, [[0, '#0a081f00'], [0.21, '#0a081fc4'], [1, '#0a081fe8']])
    quad(reach, side * 240, 0, 0, 0, far, shoulder)
    quad(reach, side * 240, 0.22, 0.22, 0, far + 3, '#130c2925')
    quad(side * 1.49, side * 1.57, 0, 0, 0, far, '#170e32')
    quad(side * 1.455, side * 1.464, 0, 0, 0, far, pow ? '#8affea' : '#bda1df')
    quad(side * 0.498, side * 0.505, 0, 0, 0, far, '#a796de59')
    quad(side * 1.49, side * 1.51, 0, 0, 0, far, '#ed668d')
    quad(reach, reach, 0.0, 0.12, 0, far + 2, '#2d184d')
    quad(reach, side * 1.685, 0.12, 0.12, 0, far + 2, '#875697')
    quad(side * 1.67, side * 1.67, 0.12, 0.27, 0, far + 2, '#190d34')
    const tint = side === -1 ? teal : zone === 0 ? '#bbf0ff' : zone === 4 ? '#ffe173' : '#ff376e'
    for (const k of [0, 0.12, 0.26]) {
      const xx = side * (k === 0.26 ? 1.67 : 1.59)
      quad(xx, xx, k, k + 0.025, 0, far + 2, tint + '33')
      quad(xx, xx, k + 0.005, k + 0.015, 0, far + 2, k === 0 ? '#feb175' : tint)
      quad(xx, xx, k + 0.006, k + 0.009, 0, far + 2, '#ffefff')
    }
    for (let j = 17; j >= -1; j--) {
      const z = j * 4.2 - (d % 4.2)
      const q = projF(z)
      const p = projF(z + 2.3)
      if (p > far + 1.4) continue
      quad(side * 0.488, side * 0.514, 0, 0, p, q, '#e7dbffbe')
      quad(side * 1.41, side * 1.439, 0, 0, projF(z + 3.5), q, side < 0 ? '#4eb8ddaa' : '#f54c8e99')
      quad(reach, reach, 0.036, 0.086, projF(z + 3.8), q, j % 2 === 0 ? '#e9b6ea' : '#ddd0ffad')
      quad(reach, reach, 0.034, 0.09, projF(z + 1), q, tint)
      quad(side * 1.67, side * 1.67, 0.12, 0.31, projF(z + 0.35), q, '#080723')
      quad(side * 1.67, side * 1.67, 0.32, 0.34, projF(z + 0.28), q, '#fff')
      if (side === 1) quad(-1.5, 1.5, 0, 0, projF(z + 1.67), projF(z + 1.645), '#9689dc4a')
    }
    if (zone === 0) {
      quad(side * 1.54, side * 1.705, 0.275, 0.275, 0.01, far, '#d2f7ff')
      for (let j = 22; j >= -1; j--) {
        const z = j * 4.5 - (d % 4.5)
        const f = projF(z)
        if (f > 1.54) continue
        const key = Math.abs(j + Math.floor(d / 4.5) + side * 45)
        const x = side * (2.65 + 0.87 * Math.sin(key * 6.554))
        const a = 0.33 + 0.6 * Math.abs(Math.sin(key * 7.35))
        const v = P(x, 0, f)
        const t = P(x + side * 0.29, a, f)
        const b = P(x + side * 0.37, 0, f)
        poly(c, [...v, ...t, ...b, ...P(x - 0.22 * side, 0.119, f)], '#87d6f6ad')
        poly(c, [...v, ...t, ...P(x + 0.07 * side, 0.34 * a, f)], '#f2feff')
        poly(c, [...b, ...t, ...P(x + 0.24 * side, 0.24 * a, f)], '#1e7dd9bb')
      }
    }
    for (let j = 17; j >= -1; j--) {
      const z = j * 8 - (d % 8)
      const f = projF(z)
      const id = (j + Math.floor(d / 8)) * 2 + (side === 1 ? 1 : 0)
      if (f > 1.5 || z > 114) continue
      const x = mid + (side * 2.17 * L + pan) * f + curve(f)
      const y = hy + (height - 0.17 * L) * f
      const wx = L * f
      if (x < -wx || x > w + wx) continue
      c.save()
      c.globalAlpha = clamp((114 - z) / 51)
      // heroMode === false → roadside billboards with ticker words.
      const code = Math.abs(id + 16)
      const dir = zone === 2 || zone === 6 ? code % 7 === 0 : zone === 4 ? code % 9 !== 0 : code % 5 <= 2
      const color = dir ? '#21efb8' : '#ff316a'
      const k = 0.35 + ((Math.sin(code * 19.318) + 1) * 0.69)
      line(c, x, y - k * wx - wx * 0.24, x, y + wx * 0.25, color, Math.max(1, 0.018 * wx))
      rect(c, x - 0.068 * wx, y - k * wx, wx * 0.136, k * wx, color)
      rect(c, x - 0.05 * wx, y - k * wx + 0.02 * wx, wx * 0.09, k * wx - 0.04 * wx, '#180c2e8f')
      halo(c, x, y - k * wx, wx * 0.24, color + '55')
      if (code % 5 === 1 || code % 7 === 0) {
        const t = zoneWord(zone, code, flyers[(code * 7) % flyers.length])
        const xx = x - side * wx * 0.12
        const yy = y - (0.67 + k * 0.5) * wx
        line(c, xx, yy, xx, y + 0.12 * wx, '#0d0929', wx * 0.04)
        rect(c, xx - wx * 0.466, yy - wx * 0.24, wx * 0.932, wx * 0.48, '#120b24')
        rect(c, xx - wx * 0.45, yy - wx * 0.225, wx * 0.9, wx * 0.45, color)
        rect(c, xx - wx * 0.44, yy - wx * 0.215, wx * 0.88, wx * 0.43, '#120b2e')
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.font = wx * 0.233 + 'px Cond,Impact'
        c.fillStyle = '#fff0cc'
        if (t === '₿') btc(c, xx, yy, wx * 0.22, '#fca741')
        else if (t === 'ETH') eth(c, xx, yy, wx * 0.19, '#b2b2ff')
        else c.fillText(t, xx, yy + 0.01 * wx, wx * 0.8)
      }
      c.restore()
    }
  }
  halo(c, mid + curve(0), hy, w * 0.12, zone === 0 ? '#b5e4ffdb' : zone === 4 ? '#6affc7c6' : '#ffa56d94', 0.18)
}

// ---------------------------------------------------------------------------
// Obstacles — reference item art (posts, gates, liquidations, waves, coins).
// ---------------------------------------------------------------------------

const tweetCache = new Map<number, HTMLCanvasElement>()

function drawPost(
  c: CanvasRenderingContext2D, g: Geom, x: number, y: number, bw: number, z: number, id: number
): void {
  const tw = bw * 0.94
  const th = tw * 0.568
  const base = y - 0.125 * g.hc * proj(g, z)
  if (z < 26) halo(c, x, y, tw * 0.98, '#ff165764', 0.29)
  const sCol = '#ff3152'
  for (const side of [-1, 1]) {
    const x1 = x + side * tw * 0.373
    line(c, x1, base - th * 0.27, x1, y, '#320f28', bw * 0.042)
    line(c, x1, base - th * 0.02, x1, y, sCol, bw * 0.018)
  }
  rect(c, x - tw * 0.5, y - bw * 0.028, tw, bw * 0.042, '#922141')
  neon(c, x - tw * 0.5, y - bw * 0.02, x + tw * 0.5, y - bw * 0.02, sCol, bw * 0.015)
  const key = id % POSTS.length
  if (!tweetCache.has(key)) {
    const [name, body] = POSTS[key].slice(0, 2) as [string, string]
    tweetCache.set(key, tweet(name, body, key))
  }
  c.drawImage(tweetCache.get(key)!, x - tw / 2, base - th, tw, th)
  if (z < 21) {
    for (let m = 0; m < 3; m++) {
      const k = bw * 0.069
      const y1 = y - proj(g, z) * g.hc * 0.065
      const dx = x + k * (m - 1) * 0.79
      let sg = id % 2 === 1 ? -1 : 1
      poly(
        c,
        [dx, y1 - k / 2, dx + sg * k * 0.42, y1, dx, y1 + k / 2, dx - sg * k * 0.29, y1 + k / 2,
         dx + sg * k * 0.13, y1, dx - sg * k * 0.29, y1 - k / 2],
        '#ff9ca0'
      )
    }
  }
}

function drawGate(
  c: CanvasRenderingContext2D, g: Geom, x: number, y: number, bw: number, id: number
): void {
  const f = bw / g.L
  const gh = g.hc * f * 0.345
  const gw = g.L * 2.96 * f
  halo(c, x, y, gw * 0.63, '#ff65194a', 0.17)
  rect(c, x - gw * 0.5, y - gh, gw, gh, '#1d0c22')
  for (let i = 0; i < 19; i++) {
    const xx = x - gw * 0.49 + i * gw * 0.051
    poly(c, [xx, y - gh * 0.04, xx + gw * 0.022, y - gh * 0.04, xx + gw * 0.05, y - gh * 0.96, xx + gw * 0.028, y - gh * 0.96], '#f07415')
  }
  const panelW = Math.min(gw * 0.62, gh * 4.55)
  rect(c, x - panelW / 2, y - gh, panelW, gh, '#331528')
  neon(c, x - gw / 2, y - gh, x + gw / 2, y - gh, '#ff8036', gh * 0.075)
  rect(c, x - gw / 2, y - gh * 0.064, gw, gh * 0.06, '#ff9c23')
  text(c, GATES[id % GATES.length][0], x, y - gh * 0.45, gh * 0.63, panelW * 0.9, '#ffeb9d')
  for (const i of [-1, 0, 1]) {
    const b = x + gw * 0.304 * i
    const v = y - gh * 1.24
    const k = gh * 0.6
    poly(c, [b - k / 2, v, b, v - 0.42 * k, b + k / 2, v, b + k / 2, v + 0.28 * k, b, v - 0.14 * k, b - k / 2, v + 0.28 * k], '#ffdf83')
  }
}

function drawLiquidation(
  c: CanvasRenderingContext2D, g: Geom, o: Obstacle, x: number, y: number, bw: number, z: number, r: RunSky, speed: number
): void {
  const t = z / speed
  const isShort = o.id % 2 === 0
  const leverage = [10, 25, 50, 100, 125][Math.min(4, o.id % 5)]
  const col = isShort ? '#1cf9ad' : '#ff234f'
  const dark = isShort ? '#0b805d' : '#9e1242'
  const pale = isShort ? '#baffdf' : '#ffd8b8'
  const q = clamp((0.987 - t) / 0.55)
  const k = isShort ? 1 - (1 - q) ** 2 : q * q
  const s = bw * 0.86
  const h = bw * 0.92
  const t0 = r.t * 9 + o.lane * 2
  halo(c, x, y, bw * 0.74, '#ff124fd5', 0.245)
  neon(c, x - s * 0.5, y, x + s * 0.5, y, '#ff4362', bw * 0.03)
  if (t > 1.01) {
    if (t > 1.53) return
    const a = bw * (0.4 + Math.sin(t0) * 0.05)
    const dy = y - 0.42 * bw
    poly(c, [x, dy - a * 0.97, x - a * 0.86, dy + a * 0.44, x + a * 0.86, dy + a * 0.44], '#ff3057')
    c.fillStyle = '#fff'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = a * 1.01 + 'px Cond'
    c.fillText('!', x, dy - a * 0.062)
    return
  }
  c.save()
  const Y = y - (isShort ? 0 : 1 - k) * bw * 1.8
  const H = h * (isShort ? 0.08 + 0.92 * k : 1)
  if (k < 1) c.globalAlpha *= 0.52 + 0.48 * k
  halo(c, x, Y - H * 0.44, bw * 0.97, col + '88')
  line(c, x, Y - H * 1.37, x, Y, col, bw * 0.049)
  poly(
    c,
    [x - 0.39 * s, Y, x - 0.39 * s, Y - H, x - 0.26 * s, Y - H - bw * 0.08, x + 0.47 * s, Y - H - bw * 0.08,
     x + 0.47 * s, Y - 0.08 * bw, x + 0.36 * s, Y],
    dark
  )
  rect(c, x - 0.39 * s, Y - H, 0.75 * s, H, gradient(c, Y - H, Y, [[0, col], [0.9, dark], [1, col]]))
  poly(
    c,
    [x - 0.39 * s, Y - H, x - 0.26 * s, Y - H - bw * 0.08, x + 0.47 * s, Y - H - bw * 0.08, x + 0.36 * s, Y - H],
    pale
  )
  line(c, x - 0.39 * s, Y - H, x - 0.39 * s, Y, '#ffefbe', bw * 0.018)
  if (H > 0.49 * bw) {
    rect(c, x - 0.405 * s, Y - H * 0.76, 0.8 * s, H * 0.55, '#170820e8')
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = pale
    c.font = 0.132 * bw + 'px Cond'
    c.fillText((isShort ? 'SHORT' : 'LONG') + ' ' + leverage + 'x', x, Y - H * 0.595, 0.63 * s)
    c.font = 0.211 * bw + 'px Cond'
    c.fillStyle = '#fff'
    c.fillText('REKT', x, Y - H * 0.365, 0.63 * s)
  }
  if (t < 0.46 && t > 0 && motion) {
    for (let i = 0; i < 10; i++) {
      const a = i % 2 === 0 ? 1 : -1
      const tt = 0.46 - t
      const u = x + a * bw * (0.21 + tt * (1 + Math.sin(i) * 0.3))
      const v = y - bw * tt * (2.4 + (i % 3) * 0.55 - tt * 5.5)
      line(c, u, v, u - a * 0.061 * bw, v + 0.035 * bw, i % 3 ? pale : col, bw * 0.018)
    }
  }
  c.restore()
  void g
}

function drawWave(
  c: CanvasRenderingContext2D, x: number, y: number, bw: number, t: number
): void {
  const b = bw * 1.52
  const k = bw * 0.4
  halo(c, x, y, b * 1.27, '#00d5ff8c', 0.29)
  const fill = gradient(c, y - k * 1.22, y, [[0, '#dbffff'], [0.37, '#00ddfc'], [0.94, '#28377e']])
  for (let j = 0; j < 32; j++) {
    const xx = x - b + (j * b) / 16
    const v = 0.68 + 0.13 * Math.sin(j * 0.52 + t * 8) + 0.084 * Math.sin(j * 1.84 + t * 12)
    rect(c, xx, y - k * v, b / 16 + 1, k * v, fill)
    circle(c, xx, y - k * v, k * 0.135, '#a5f6ff')
    if (j % 2 === 1) circle(c, xx + k * 0.15, y - k * (v + 0.26 + 0.15 * Math.cos(j + t * 9)), k * 0.044, '#bbfdff')
  }
  rect(c, x - 0.71 * b, y - k * 0.84, b * 1.42, k * 0.81, '#051733', k * 0.076)
  neon(c, x - b, y, x + b, y, '#60ddff', k * 0.062)
  text(c, 'WAVE   /   JUMP!', x, y - 0.45 * k, k * 0.52, b * 1.34, '#d2fdff')
}

// ---------------------------------------------------------------------------
// SceneRun — the slice of game state the renderer needs.
// ---------------------------------------------------------------------------

export interface SceneRun {
  d: number // metres run
  t: number // seconds
  zone: number
  base: number
  edge: number
  x: number // lane (-1..1, continuous while changing)
  y: number // vertical px (0 = ground, negative = airborne)
  power: boolean
  flash: number // 0..1 hit flash
  speed: number // m/s
  anim: RunnerState // full runner state for sprite frame selection
  lean: number // lane-change lean, -1..1 (reference run.side)
}

export function drawScene(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  run: SceneRun,
  obstacles: Obstacle[]
): void {
  const g = geom(w, h)
  const { hy, front, mid, L, hc, small } = g
  const pan = -run.x * L * (small ? 0.116 : 0.235)
  const bend =
    motion && run.zone === 4 ? Math.sin((run.d - run.base) * 0.047) * L * (small ? 0.38 : 0.77) : 0
  const curve = bend ? (f: number) => bend * Math.max(0, 1 - f) ** 2 : () => 0

  c.clearRect(0, 0, w, h)
  c.save()
  if (motion && run.flash > 0.11) {
    c.translate(Math.sin(run.t * 119) * run.flash * 11, Math.cos(run.t * 87) * run.flash * 7)
  }

  marketSky(c, w, h, run, hy)
  road(c, g, run.d, pan, run.power, curve, run.zone)
  atmosphere(c, w, h, run, hy)

  if (run.power) halo(c, mid, hy, g.H * 0.47, '#33fff66a', 0.5)

  // Speed dust streaming past the camera.
  for (const [s, y, speed, rnd] of dust) {
    if (!run.power && speed < 0.53) continue
    const f = (((run.d / 23) * (speed + 0.1) + y) % 1) ** 2
    const x = (s > 0.5 ? 1 : -1) * (0.39 + rnd * 0.59) * w
    const y0 = (speed - 0.34) * h
    const k = 1 + (run.power ? 0.31 : 0.11)
    line(
      c,
      mid + x * f, hy + y0 * f,
      mid + x * f * k, hy + y0 * f * k,
      run.power ? '#62ffe6a0' : '#ffbd9c7a',
      h * 0.002 * f
    )
  }

  // Items — far to near, exactly like the reference's visible filter.
  const visible = obstacles
    .filter((o) => o.x - run.d < 72 && o.x - run.d > -4.3)
    .sort((a, b) => b.x - a.x)

  for (const o of visible) {
    const z = o.x - run.d
    const f = proj(g, z)
    const x = mid + (o.lane * L + pan) * f + curve(f)
    const y = hy + (front - hy) * f
    const bw = L * f
    if (x < -bw || x > w + bw || z < -2.9) continue
    c.save()
    c.globalAlpha = clamp((72 - z) / 30) * clamp((z + 2.5) / 2.25)
    switch (o.type) {
      case 'coin': {
        const cy = y - hc * 0.32 * f
        const r = hc * f * 0.118
        halo(c, x, y, r, '#fe961b70', 0.25)
        coin(c, x, cy, r, Math.sin(run.t * 3.3 + o.x * 0.37) * 1.125, 0.13 * Math.sin(o.x + 0.4 * run.t))
        if (Math.sin(o.x + run.t * 6) > 0.76) star(c, x + 0.27 * r, cy - 0.78 * r, r * 0.35)
        break
      }
      case 'fud':
        drawPost(c, g, x, y, bw, z, o.id)
        break
      case 'barrier':
        drawLiquidation(c, g, o, x, y, bw, z, run, run.speed)
        break
      case 'beam':
        drawGate(c, g, x, y, bw, o.id)
        break
      case 'wave':
        drawWave(c, x, y, bw, run.t)
        break
    }
    c.restore()
  }

  // ---- player ------------------------------------------------------------
  const playerX = mid + run.x * L + pan
  const feetY = front + run.y
  const lift = clamp(-run.y / (hc * 0.49))

  halo(c, playerX, front, hc * (0.4 - 0.066 * lift), '#040419fb', 0.23)
  halo(c, playerX, front, hc * 0.22, '#02021dc6', 0.16)

  if (run.power) {
    halo(c, playerX, feetY - hc * 0.5, hc * 0.68, '#36ffe0b8')
    c.save()
    c.translate(playerX, feetY - hc * 0.5)
    c.scale(0.6, 1)
    c.lineWidth = hc * 0.009
    c.strokeStyle = '#48ffe2c2'
    c.beginPath()
    c.arc(0, 0, hc * (0.589 + 0.01 * Math.sin(8 * run.t)), 0, TAU)
    c.stroke()
    c.restore()
  }

  // Lean into lane changes like the reference's run.side rotation.
  c.save()
  c.translate(playerX, feetY - hc * 0.5)
  c.rotate(run.lean * 0.19)
  if (run.flash > 0.11) c.globalAlpha = 0.71 + 0.29 * Math.cos(run.t * 35)
  const drawn = drawSpriteRunner(c, 0, hc * 0.5, hc, run.anim)
  if (!drawn) {
    c.globalAlpha = 1
    drawRunner(c, -run.x * 80, hc * 0.5, run.x, Math.floor(run.t * 60), run.y < 0, 'neutral')
  }
  c.restore()

  // Hit / power vignette.
  if (run.flash > 0 || run.power) {
    const red = run.flash > 0
    const grad = c.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.52)
    grad.addColorStop(0.12, '#ffffff00')
    grad.addColorStop(1, red ? '#ff123b' : '#43ffe1')
    c.globalAlpha = red ? Math.min(1, run.flash * 1.91) : 0.9
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
    c.globalAlpha = 1
  }

  c.restore()
}

