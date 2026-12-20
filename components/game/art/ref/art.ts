/**
 * TypeScript port of the reference site's art.js — the shared drawing kit
 * (gradients, shapes, glows, the city backdrop, tweet cards, coins).
 * Source: https://fudrun.vercel.app/art.js
 */

export const PI = Math.PI
export const TAU = PI * 2

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))

export function seed(n: number): () => number {
  let s = n >>> 0
  return () => {
    s = (1664525 * s + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function canvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

export function ramp(g: CanvasGradient, a: Array<[number, string]>): CanvasGradient {
  a.forEach(([p, k]) => g.addColorStop(p, k))
  return g
}

export function gradient(
  c: CanvasRenderingContext2D,
  y0: number,
  y1: number,
  a: Array<[number, string]>
): CanvasGradient {
  return ramp(c.createLinearGradient(0, y0, 0, y1), a)
}

export function rect(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  k: string | CanvasGradient,
  r = 0
): void {
  if (!w || !h) return
  c.fillStyle = k
  if (!r) c.fillRect(x, y, w, h)
  else {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.fill()
  }
}

export function circle(c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string | CanvasGradient): void {
  c.fillStyle = k
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  c.fill()
}

export function poly(c: CanvasRenderingContext2D, pts: number[], k: string | CanvasGradient): void {
  c.beginPath()
  for (let i = 0; i < pts.length; i += 2) {
    if (i) c.lineTo(pts[i], pts[i + 1])
    else c.moveTo(pts[i], pts[i + 1])
  }
  c.closePath()
  c.fillStyle = k
  c.fill()
}

export function line(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  k: string | CanvasGradient,
  sz = 1
): void {
  c.strokeStyle = k
  c.lineWidth = sz
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.stroke()
}

/** Soft radial glow (the reference keeps 8-digit hex colors, e.g. '#ff92798a'). */
export function halo(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  col: string,
  ay = 1
): void {
  c.save()
  c.translate(x, y)
  c.scale(1, ay)
  const grad = c.createRadialGradient(0, 0, 0, 0, 0, r)
  grad.addColorStop(0, col)
  grad.addColorStop(1, col.slice(0, 7) + '00')
  rect(c, -r, -r, 2 * r, 2 * r, grad)
  c.restore()
}

/** Additive neon glow line. */
export function neon(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  xx: number,
  yy: number,
  color: string,
  t: number
): void {
  c.save()
  c.globalCompositeOperation = 'lighter'
  line(c, x, y, xx, yy, color + '23', t * 5)
  line(c, x, y, xx, yy, color + '44', t * 2.5)
  line(c, x, y, xx, yy, color, t)
  line(c, x, y, xx, yy, '#fff9', t * 0.35)
  c.restore()
}

export function star(c: CanvasRenderingContext2D, x: number, y: number, s: number, col = '#fff5cb'): void {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  poly(
    c,
    [0, -1, 0.11, -0.1, 0.68, 0, 0.1, 0.1, 0, 1, -0.1, 0.1, -0.68, 0, -0.11, -0.1],
    col
  )
  c.restore()
}

const BTC_PATH =
  'M-53 -65H-26V-88H-12V-65H1V-88H15V-64Q55-62 55-32Q55-11 36-5Q64 1 64 27Q64 62 15 64V88H1V65H-12V88H-26V65H-55L-50 46H-40Q-33 46-33 38V-39Q-33-46-42-46H-53ZM-7-46V-10Q24-10 24-29Q24-46-7-46ZM-7 7V46Q33 46 33 26Q33 7-7 7Z'
let btcPath: Path2D | null = null

export function btc(c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string | CanvasGradient): void {
  c.save()
  c.translate(x, y)
  c.scale(r / 100, r / 100)
  c.rotate(0.22)
  c.fillStyle = k
  if (!btcPath) btcPath = new Path2D(BTC_PATH)
  c.fill(btcPath, 'evenodd')
  c.restore()
}

export function eth(c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string): void {
  c.save()
  c.translate(x, y)
  c.scale(r, r)
  poly(c, [0, -1, 0.6, 0, 0, 0.34, -0.6, 0], k)
  poly(c, [0.6, 0.11, 0, 0.48, -0.6, 0.11, 0, 1], k)
  poly(c, [0, -1, 0.6, 0, 0, 0.34], '#17075566')
  c.restore()
}

/** Mini candlestick chart used on billboard signs. */
export function candles(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rng: () => number,
  opaque = 1
): void {
  c.save()
  c.translate(x, y)
  c.globalAlpha *= opaque
  const n = 15
  const dx = w / n
  let t = h * 0.7
  for (let i = 0; i < n; i++) {
    const b = clamp(t + (rng() - 0.56) * h * 0.58, h * 0.08, h * 0.92)
    const hi = Math.min(t, b)
    const lo = Math.max(t, b)
    const k = b > t ? '#ff305f' : '#29fac5'
    line(c, (i + 0.5) * dx, hi - rng() * h * 0.11, (i + 0.5) * dx, lo + rng() * h * 0.11, k, dx * 0.085)
    rect(c, (i + 0.18) * dx, hi, dx * 0.64, Math.max(dx * 0.21, lo - hi), k)
    t = b
  }
  c.restore()
}

/**
 * The retro-sunset city backdrop (sky gradient, sun, skyline, mountains).
 * Painted once into the #sky canvas — mirrors Art.city() from the reference.
 */
export function city(
  c: CanvasRenderingContext2D,
  W: number,
  H: number,
  cx: number,
  hy: number,
  home: boolean,
  portrait: boolean
): void {
  const rng = seed(3776)
  const scale = Math.max(H / 880, 0.48)
  const sun = H * (home ? portrait ? 0.167 : 0.215 : portrait ? 0.103 : 0.14)
  const sy = hy - sun * (home ? 0.99 : 0.87)

  c.save()
  rect(c, 0, 0, W, H, gradient(c, 0, hy, [
    [0, '#090722'],
    [0.22, '#21134d'],
    [0.43, '#592392'],
    [0.63, '#c13e99'],
    [0.87, '#ff7553'],
    [1, '#ff944e'],
  ]))
  halo(c, cx, sy, sun * 2.5, '#fe503da9', 1)
  halo(c, cx, sy, sun * 1.4, '#ff9526be', 1.07)

  for (let i = 0; i < 410; i++) {
    const x = W * rng()
    const y = hy * 0.84 * rng()
    const v = rng()
    if (v > 0.972) star(c, x, y, scale * (2 + 4 * rng()), '#fff0d6bc')
    else
      rect(
        c,
        x,
        y,
        rng() * 1.3 * scale + 0.35,
        1.4 * scale,
        '#dedbff' + Math.floor((rng() * 0.7 + 0.2) * 200).toString(16)
      )
  }

  // Light rays from the sun
  for (let i = 0; i < 8; i++) {
    const x = rng() * W
    const y = rng() * hy * 0.6
    const l = (0.04 + 0.2 * rng()) * H
    const g = ramp(c.createLinearGradient(x, y, x + l, y - 0.32 * l), [
      [0, '#fff9e4a8'],
      [0.17, '#fdd1efa0'],
      [1, '#ecabff00'],
    ])
    poly(c, [x, y, x + l, y - 0.32 * l, x + 1, y + scale * 0.9], g)
  }

  // Banded sun
  const sg = gradient(c, sy - sun, sy + sun, [
    [0, '#fff2ac'],
    [0.3, '#ffca63'],
    [0.64, '#ff7547'],
    [1, '#ff315c'],
  ])
  c.save()
  c.beginPath()
  c.arc(cx, sy, sun, 0, TAU)
  c.clip()
  rect(c, cx - sun, sy - sun, 2 * sun, 1.01 * sun, sg)
  for (let i = 0; i < 9; i++) {
    rect(c, cx - sun, sy + sun * (0.024 + i * 0.12), 2 * sun, sun * (0.106 - 0.008 * i), sg)
  }
  c.restore()

  // Distant ridge silhouettes
  for (let i = 0; i < 70; i++) {
    const x = rng() * W
    const y = hy * (0.36 + rng() * 0.55)
    const sz = (0.02 + rng() * 0.32) * H
    const k = rng() > 0.5 ? '#ffb3a22a' : '#ff90a045'
    poly(
      c,
      [x - sz, y, x - 0.21 * sz, y - 0.007 * H * rng(), x + 0.42 * sz, y - 0.004 * H * rng(), x + sz, y, x + 0.03 * sz, y + 0.003 * H],
      k
    )
  }

  // Mountain ridges
  for (let q = 0; q < 3; q++) {
    const yp = hy - H * (0.055 - q * 0.027)
    const pts: number[] = [0, H]
    for (let x = -20 * scale; x <= W + 40 * scale; x += 20 * scale) {
      pts.push(x, yp - Math.abs(x - cx) * 0.024 - rng() * 0.03 * H - 0.025 * H * Math.sin((22 * x) / H))
    }
    pts.push(W, H)
    poly(c, pts, ['#a93a83', '#83367f', '#673275'][q])
  }

  // City blocks, far to near
  const schemes = [
    ['#742d77', '#b14489', '#ff99ab', '#ee70a0'],
    ['#44215f', '#79307d', '#dd589c', '#6a65c0'],
    ['#211548', '#401b69', '#d646b4', '#5751bc'],
    ['#100e2e', '#211446', '#e94b8c', '#4140aa'],
    ['#090b1e', '#151236', '#d13a96', '#383594'],
  ]
  for (let layer = 0; layer < 5; layer++) {
    const [black, purple, red, blue] = schemes[layer]
    const sz = (0.45 + layer * 0.46) * scale
    for (const side of [-1, 1]) {
      let off = H * [0.015, 0.055, 0.143, 0.265, 0.47][layer]
      while (side === 1 ? cx + off < W : cx - off > 0) {
        const bw = (21 + rng() * 44) * sz
        const axis = cx + side * (off + bw / 2)
        const x = axis - bw / 2
        let bh =
          H * (0.025 + 0.032 * layer + rng() * (0.076 + layer * 0.044)) +
          off * (layer + 1) * 0.055
        if (layer > 1 && rng() > 0.71) bh *= 1.39
        bh *= clamp((off / H) * 2.2 + 0.39, 0.54, 1.3)
        const y = hy - bh
        const x1 = x + bw * 0.19
        const x2 = x + bw * 0.81
        const tone = rng() > 0.45 ? red : blue
        if (rng() < 0.77) {
          const th = sz * (4 + rng() * 11)
          rect(c, x1, y - th, x2 - x1, th + 1, black)
          rect(c, x1, y - th, x2 - x1, sz * 0.9, tone)
          if (rng() > 0.49) {
            const top = y - sz * (15 + 40 * rng())
            line(c, axis, top, axis, y, black, sz * 1.41)
            line(c, axis, top, axis, y - th, tone, sz * 0.33)
            circle(c, axis, top, 1.2 * sz, '#ff795e')
            halo(c, axis, top, 7 * sz, '#ff603482')
          }
        }
        const gw = side === 1 ? bw * 0.23 : bw * 0.74
        rect(c, x, y, bw, bh + 0.15 * H, black)
        rect(c, side === 1 ? x : x + gw, y, side === 1 ? gw : bw - gw, bh + 0.15 * H, purple)
        rect(c, x, y, bw, 1 * sz, tone)
        for (let j = 4 * sz; j < bh; j += 5.3 * sz) {
          const chance = rng()
          const row = rng() > 0.86
          for (let k = 2 * sz; k < bw - sz; k += 4.8 * sz) {
            if (rng() < chance * 0.69) {
              const col = rng() > 0.94 ? '#ffb970' : rng() > 0.37 ? tone : blue
              rect(c, x + k, y + j, sz * 2.1, sz * (row ? 2.8 : 1.35), col + (rng() > 0.3 ? '6a' : 'dc'))
            }
          }
        }
        if (layer > 1) {
          if (rng() > 0.37) {
            neon(
              c,
              x + gw,
              y + sz * 2,
              x + gw,
              y + bh * (0.3 + rng() * 0.65),
              rng() > 0.53 ? '#ef3a92' : '#3c71ff',
              sz * 0.85
            )
          }
          if (rng() > 0.53) {
            for (let m = 0; m < 3; m++) rect(c, x, y + sz * (4 + 3 * m), bw, sz * 1.1, tone)
          }
          if (layer >= 3 && rng() > 0.22) {
            const bx = x + bw * 0.09
            const by = y + bh * (0.07 + rng() * 0.33)
            const fw = bw * 0.82
            const fh = fw * (rng() * 0.42 + 0.62)
            const symbol = rng()
            const glow = rng() > 0.48 ? '#ff9d40' : '#59e0ff'
            rect(c, bx, by, fw, fh, '#100a2c')
            if (symbol < 0.38) candles(c, bx, by, fw, fh, rng)
            else {
              const rad = Math.min(fh, fw) * 0.4
              halo(c, axis, by + fh * 0.5, rad * 1.6, glow + '63')
              if (symbol > 0.76) eth(c, axis, by + fh * 0.5, rad, glow)
              else if (symbol > 0.61) {
                c.textAlign = 'center'
                c.fillStyle = glow
                c.font = fw * 0.61 + 'px Cond'
                c.fillText('GM', axis, by + fh * 0.5 + fw * 0.25, fw * 0.87)
              } else btc(c, axis, by + fh * 0.5, rad, glow)
            }
            rect(c, bx, by + fh, fw, 1.3 * sz, tone)
          }
        }
        off += bw + sz * (rng() * 7 - 2)
      }
    }
    if (layer === 1) halo(c, cx, hy, H * 0.36, '#ff7435ad', 0.44)
  }
  halo(c, cx, hy, H * 0.36, '#ff4a7978', 0.32)
  c.restore()
}

/** Outlined condensed caption (used on gates, waves, liquidation columns). */
export function text(
  c: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  size: number,
  maxW: number,
  color: string
): void {
  c.save()
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = size + 'px Cond,Impact'
  c.lineJoin = 'round'
  c.strokeStyle = '#051733'
  c.lineWidth = Math.max(1, size * 0.16)
  c.strokeText(str, x, y, maxW)
  c.fillStyle = color
  c.fillText(str, x, y, maxW)
  c.restore()
}

// ---------------------------------------------------------------------------
// Coins (BTC gold / ETH pearl), pre-rendered once like the reference.
// ---------------------------------------------------------------------------

let asset: 'BTC' | 'ETH' = 'BTC'
export function setCoinAsset(a: 'BTC' | 'ETH'): void {
  asset = a === 'ETH' ? 'ETH' : 'BTC'
}

function coinArt(): HTMLCanvasElement {
  const v = canvas(290, 290)
  const c = v.getContext('2d')!
  c.translate(145, 145)
  const gold = gradient(c, -142, 142, [
    [0, '#fffada'],
    [0.15, '#ffce37'],
    [0.47, '#ff9214'],
    [0.66, '#fff677'],
    [1, '#db520c'],
  ])
  circle(c, 0, 0, 144, '#ba4c07')
  circle(c, 0, 0, 141, gold)
  circle(c, 0, 0, 129, '#fff7a1')
  circle(c, 0, 0, 125, '#c85500')
  circle(
    c,
    0,
    0,
    120,
    gradient(c, -113, 120, [
      [0, '#ffa50a'],
      [0.58, '#ff7503'],
      [1, '#ffc827'],
    ])
  )
  for (let i = 0; i < 54; i++) {
    c.rotate(TAU / 54)
    rect(c, -2, -117, 4, 9, '#ffde65', 2)
  }
  c.rotate(-TAU)
  btc(c, 1, 5, 110, '#ba4504')
  btc(c, 0, 0, 110, '#fff876')
  btc(
    c,
    0,
    -3,
    110,
    gradient(c, -90, 90, [
      [0, '#fffce3'],
      [0.5, '#ffe572'],
      [1, '#ffdb45'],
    ])
  )
  return v
}

function pearlArt(): HTMLCanvasElement {
  const v = canvas(290, 290)
  const c = v.getContext('2d')!
  c.translate(145, 145)
  circle(c, 0, 0, 144, '#22245e')
  circle(
    c,
    0,
    0,
    141,
    gradient(c, -142, 142, [
      [0, '#f5fcff'],
      [0.24, '#78afff'],
      [0.52, '#6554d0'],
      [0.82, '#e1d9ff'],
      [1, '#8461ff'],
    ])
  )
  circle(c, 0, 0, 129, '#dde4ff')
  circle(c, 0, 0, 125, '#242383')
  circle(
    c,
    0,
    0,
    120,
    gradient(c, -110, 118, [
      [0, '#7d64ed'],
      [0.58, '#453db4'],
      [1, '#928dff'],
    ])
  )
  for (let j = 0; j < 54; j++) {
    c.rotate(TAU / 54)
    rect(c, -2, -117, 4, 9, '#c8c0ff', 2)
  }
  eth(c, 2, 4, 99, '#221e78')
  eth(c, 0, -1, 99, '#ffffff')
  poly(c, [0, -100, 59.4, -1, 0, -31], '#a4c9ff')
  poly(c, [0, -31, 0, 32, -59.4, -1], '#d2d7ff')
  return v
}

let token: HTMLCanvasElement | null = null
let pearl: HTMLCanvasElement | null = null

/** Spinning 3D coin — mirrors Art.coin(). */
export function coin(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  phase = 0,
  tilt = 0
): void {
  if (!token) token = coinArt()
  if (!pearl) pearl = pearlArt()
  c.save()
  c.translate(x, y)
  c.rotate(tilt)
  const scale = Math.abs(Math.cos(phase))
  const d = Math.sin(phase) * 0.29 * r
  halo(c, 0, 0, r * 1.65, asset === 'ETH' ? '#a076ffae' : '#ff9b1b66')
  c.save()
  c.scale(Math.max(0.04, scale), 1)
  if (Math.abs(d) > 1) {
    let x1 = -d / scale
    x1 = clamp(x1, -r * 6, r * 6)
    const metal =
      asset === 'ETH'
        ? gradient(c, -r, r, [
            [0, '#c5ecff'],
            [0.55, '#2c238c'],
            [1, '#adacff'],
          ])
        : gradient(c, -r, r, [
            [0, '#ffed80'],
            [0.32, '#f68f0c'],
            [0.55, '#a53b06'],
            [0.87, '#e7670a'],
            [1, '#ffbb14'],
          ])
    circle(c, x1, 0, r, metal)
    rect(c, Math.min(x1, 0), -r, Math.abs(x1), r * 2, metal)
    if (r > 15) {
      for (let i = -0.93; i < 0.94; i += 0.12) {
        rect(
          c,
          -Math.sign(d) * Math.sqrt(1 - i * i) * r + Math.min(x1, 0),
          i * r,
          Math.abs(x1),
          r * 0.033,
          '#62200783'
        )
      }
    }
  }
  c.drawImage(asset === 'ETH' ? pearl : token, -r, -r, r * 2, r * 2)
  c.restore()
  c.restore()
}

// ---------------------------------------------------------------------------
// Tweet cards (the reference's FUD-post obstacles are cached tweet() canvases)
// ---------------------------------------------------------------------------

export const POSTS: Array<[string, string, string]> = [
  ['@perma_bear', 'BTC IS DEAD', 'Bitcoin died again. See you at ATH.'],
  ['@paper_hands', 'SELL IT ALL', 'You sold. It pumped. Classic.'],
  ['@zeroSoon', 'GOING TO $0', "He's been waiting for $12k since 2020."],
  ['@4h_guru', 'TOP IS IN', 'Called 17 of the last 2 tops.'],
  ['@exit_liquidity', "IT'S OVER", 'It was over for exactly 3 minutes.'],
  ['@jpeg_police', 'NFTS ARE DEAD', 'He saved your JPEG. You still own the ape.'],
  ['@weekly_close', 'LOWER SOON', 'Bro zoomed in on the 1s chart.'],
  ['@eth_obituary', 'ETH TO ZERO', 'His entire net worth is in gas fees.'],
  ['@spot_only', 'SHORT IT', 'Spot only. Except for that 100x short.'],
  ['@bearish_af', 'NO BOUNCE', 'He deleted the tweet. You kept the receipt.'],
]

export const GATES: Array<[string, string]> = [
  ['RUG PULL', 'The dev is still typing.'],
  ['100x LONG', 'Your position lasted one candle.'],
  ['GAS FEES', 'Swapped $3. Paid $84 in gas.'],
  ['MARGIN CALL', 'Have you tried adding more collateral?'],
  ['WRONG CHAIN', 'Your funds are on a spiritual journey.'],
  ['FAT FINGER', 'You meant to sell 0.1, right?'],
  ['BAD BRIDGE', 'Estimated arrival time. soon™.'],
  ['SEED LEAK', 'Support will never DM you first.'],
]

function avatar(c: CanvasRenderingContext2D, x: number, y: number, r: number, kind = 0): void {
  c.save()
  c.translate(x, y)
  c.scale(r / 20, r / 20)
  circle(c, 0, 0, 20, ['#482635', '#353864', '#603431', '#0e505b'][kind % 4])
  for (const i of [-1, 1]) {
    circle(c, i * 10, -9, 5, '#cf8053')
    circle(c, i * 10, -9, 2.8, '#73342b')
  }
  circle(c, 0, 1, 13.4, '#bd6d42')
  circle(c, 0, 6, 7, '#f4bc8f')
  for (const i of [-1, 1]) {
    circle(c, i * 6, -0.5, 1.8, '#281523')
    line(c, i * 9, -4, i * 3, -2, '#381527', 1.9)
  }
  circle(c, 0, 4, 2.7, '#291321')
  line(c, -3, 9, 3, 9, '#2a1720', 1.4)
  c.restore()
}

/** Renders a 564×320 FUD tweet card (used as the `post` obstacle art). */
export function tweet(name: string, body: string, kind = 0, cover = false): HTMLCanvasElement {
  const v = canvas(564, 320)
  const c = v.getContext('2d')!
  rect(c, 3, 3, 558, 314, '#ff345f', 28)
  rect(
    c,
    8,
    8,
    548,
    304,
    gradient(c, 0, 320, [
      [0, '#301937'],
      [1, '#180d25'],
    ]),
    24
  )
  rect(c, 25, 285, 514, 5, '#fa3456', 2)
  avatar(c, 68, 63, 37, kind)
  c.textAlign = 'left'
  c.fillStyle = '#fff3ec'
  c.font = '700 29px Grotesk,Arial'
  c.fillText(name, 121, 74, 325)
  for (let i = 0; i < 3; i++) circle(c, 476 + i * 17, 62, 4, '#ccb6d8')
  c.fillStyle = '#fff'
  c.font = cover ? '700 62px Grotesk,Arial' : '78px Cond,Impact'
  c.fillText(body, 35, 199, 496)
  c.strokeStyle = '#c395ab'
  c.lineWidth = 3
  c.beginPath()
  c.arc(52, 248, 13, 2.1, PI * 2 + 1.7)
  c.lineTo(42, 265)
  c.closePath()
  c.stroke()
  c.font = '700 22px Grotesk,Arial'
  c.fillStyle = '#d1adc4'
  c.fillText('69', 80, 256)
  c.stroke(new Path2D('M201 259V239L194 246M201 239L208 246M201 259H220M229 238H213M229 238V259L222 252M229 259L236 252'))
  c.fillText('420', 247, 256)
  c.fillStyle = '#ff4463'
  c.fill(new Path2D('M390 261C386 256 365 243 378 235Q384 231 390 239Q396 231 403 235C416 243 395 256 390 261'))
  c.fillStyle = '#f6b5c3'
  c.fillText('1.2k', 419, 256)
  return v
}
