'use client'

import { useEffect, useRef, useState } from 'react'
import { useGame } from '../GameProvider'
import { formatDistance, formatSats } from '../engine/score'
import { CoinIcon } from './icons'

const CYCLE_METERS = 1600

export function HUD() {
  const { score, asset } = useGame()
  const unit = asset === 'btc' ? 'SATS' : 'ETH'

  const moodRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<HTMLCanvasElement>(null)
  const [banner, setBanner] = useState<string | null>(null)
  const lastStageRef = useRef(score.stage)

  // Stage announcements — same punchy banner the reference shows mid-run.
  useEffect(() => {
    if (score.stage === lastStageRef.current) return
    lastStageRef.current = score.stage
    setBanner(score.stage)
    const t = setTimeout(() => setBanner(null), 1800)
    return () => clearTimeout(t)
  }, [score.stage])

  // Portrait face (the reference blits it from faces.webp; we draw it).
  useEffect(() => {
    const canvas = moodRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const S = canvas.width
    const cx = S / 2
    const cy = S / 2 + 8
    const hurt = score.lives < 3

    ctx.clearRect(0, 0, S, S)

    // Head
    ctx.fillStyle = '#ffe0b2'
    ctx.beginPath()
    ctx.arc(cx, cy, S * 0.3, 0, Math.PI * 2)
    ctx.fill()
    ctx.lineWidth = 7
    ctx.strokeStyle = '#0b0924'
    ctx.stroke()

    // Eyes
    ctx.fillStyle = '#0b0924'
    ctx.beginPath()
    ctx.arc(cx - S * 0.11, cy - S * 0.04, S * 0.045, 0, Math.PI * 2)
    ctx.arc(cx + S * 0.11, cy - S * 0.04, S * 0.045, 0, Math.PI * 2)
    ctx.fill()

    // Mouth
    ctx.lineWidth = 6
    ctx.strokeStyle = '#0b0924'
    ctx.lineCap = 'round'
    ctx.beginPath()
    if (hurt) {
      ctx.arc(cx, cy + S * 0.14, S * 0.09, Math.PI * 1.15, Math.PI * 1.85)
    } else {
      ctx.arc(cx, cy + S * 0.07, S * 0.11, Math.PI * 0.15, Math.PI * 0.85)
    }
    ctx.stroke()
  }, [score.lives])

  // Market-cycle sparkline under the stage label.
  useEffect(() => {
    const canvas = chartRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const w = canvas.width
    const h = canvas.height

    ctx.clearRect(0, 0, w, h)

    ctx.strokeStyle = '#ffd042'
    ctx.lineWidth = 3
    ctx.lineJoin = 'round'
    ctx.beginPath()
    for (let x = 0; x <= w; x += 4) {
      const t = (x + score.distance * 6) / 46
      const y =
        h / 2 +
        Math.sin(t) * h * 0.3 +
        Math.sin(t * 0.37 + 2) * h * 0.18
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }, [score.distance])

  const progress = ((score.distance % CYCLE_METERS) / CYCLE_METERS) * 100

  return (
    <>
      <div id="hud" aria-label="Score">
        <div id="portrait" data-mood={score.lives < 3 ? '2' : undefined}>
          <canvas width="234" height="234" id="mood" ref={moodRef} aria-hidden="true" />
        </div>
        <div className="health">
          <div className="label">Conviction</div>
          <div id="hearts">
            {Array.from({ length: 3 }).map((_, i) => (
              <i key={i} className={i >= score.lives ? 'lost' : ''}></i>
            ))}
          </div>
        </div>
        <div className="distance">
          <div>
            <span id="meters">{formatDistance(score.distance)}</span>
            <small>m</small>
          </div>
          <div id="stage">{score.stage}</div>
          <div
            id="goal"
            style={{ '--progress': `${progress}%` } as React.CSSProperties}
            aria-hidden="true"
          ></div>
          <canvas id="cycleChart" width="420" height="56" ref={chartRef} aria-hidden="true" />
        </div>
        <div className="stash">
          <CoinIcon size={26} />
          <strong id="sats">{formatSats(score.sats)}</strong>
          <small id="unit">{unit}</small>
          <div id="charge"><i style={{ width: `${score.powerCharge * 100}%` }}></i></div>
        </div>
        <div id="multi">{score.multiplier}x</div>
        <div id="boss" hidden>
          <span></span><i></i>
        </div>
      </div>
      {banner ? (
        <div id="banner" className="pop" role="status">
          {banner}
        </div>
      ) : null}
    </>
  )
}
