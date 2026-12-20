'use client'

import { useEffect, useRef } from 'react'
import { useGame } from '../GameProvider'
import { PlayIcon, XIcon } from '../ui/icons'
import { formatDistance, formatSats } from '../engine/score'
import { tr as tr0 } from '@/lib/i18n'
import { get } from '@/lib/storage'

export function ResultScene() {
  const { scene, setScene, score, restart, best, lang } = useGame()
  const imageRef = useRef<HTMLCanvasElement>(null)

  // Paint the share card (the reference draws it on #scoreImage too).
  useEffect(() => {
    if (scene !== 'over') return
    const canvas = imageRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let cancelled = false

    const paint = () => {
      if (cancelled) return
      const W = canvas.width
      const H = canvas.height

      const bg = ctx.createLinearGradient(0, 0, 0, H)
      bg.addColorStop(0, '#0e0c32')
      bg.addColorStop(0.4, '#412277')
      bg.addColorStop(0.6, '#fc7557')
      bg.addColorStop(1, '#120e34')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      ctx.fillStyle = 'rgba(255, 255, 255, 0.07)'
      for (let i = 0; i < 160; i++) {
        ctx.fillRect((i * 97) % W, (i * 53) % H, 3, 3)
      }

      ctx.textAlign = 'center'
      ctx.fillStyle = '#fffcf5'
      ctx.font = 'italic 800 150px Race, Impact, sans-serif'
      ctx.fillText('FUD RUN', W / 2, 195)

      ctx.font = 'italic 800 44px Race, Impact, sans-serif'
      ctx.fillStyle = '#ffd042'
      ctx.fillText('DODGE THE FUD. KEEP THE FAITH.', W / 2, 265)

      const stats: Array<[string, string]> = [
        ['DISTANCE', `${formatDistance(score.distance)} m`],
        ['SATS', formatSats(score.sats)],
        ['BEST', `${best} m`],
      ]
      const colW = W / 3
      stats.forEach(([label, value], i) => {
        const cx = colW * i + colW / 2
        if (i > 0) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(colW * i, 400)
          ctx.lineTo(colW * i, 620)
          ctx.stroke()
        }
        ctx.font = '700 34px Grotesk, Arial, sans-serif'
        ctx.fillStyle = '#b9b4da'
        ctx.fillText(label, cx, 460)
        ctx.font = 'italic 800 110px Race, Impact, sans-serif'
        ctx.fillStyle = '#fff2ba'
        ctx.fillText(value, cx, 580)
      })

      ctx.font = '700 40px Grotesk, Arial, sans-serif'
      ctx.fillStyle = '#e1dff6'
      ctx.fillText('FUD RUN', W / 2, H - 70)
    }

    paint()
    if (document.fonts?.ready) document.fonts.ready.then(paint)

    return () => {
      cancelled = true
    }
  }, [scene, score.distance, score.sats, best])

  if (scene !== 'over') return null

  const showAgain = score.lives <= 0

  const saveCard = () => {
    const canvas = imageRef.current
    if (!canvas) return
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'fud-run.png'
      a.click()
      URL.revokeObjectURL(url)
    }, 'image/png')
  }

  // Local leaderboard from storage
  const leaderboard = [
    { name: 'YOU', distance: Math.floor(score.distance), sats: Math.floor(score.sats) },
    { name: 'BEST', distance: best, sats: 0 },
  ]

  return (
    <div id="veil">
      <section role="dialog" id="card" aria-modal="true" aria-labelledby="heading">
        <button id="close" className="chip" aria-label="Close" onClick={() => setScene('menu')}>
          <XIcon size={20} />
        </button>
        <div id="kicker">FUD RUN</div>
        <h2 id="heading">{showAgain ? (lang === 'fr' ? 'REKT' : 'RUN OVER') : lang === 'fr' ? 'COURSE TERMINÉE' : 'RUN COMPLETE'}</h2>
        <div id="result">
          <p id="verdict">
            {showAgain
              ? lang === 'fr'
                ? 'Tu as été liquidé.'
                : 'You got liquidated.'
              : lang === 'fr'
                ? 'Course terminée.'
                : 'Run complete.'}
          </p>
          <canvas width="1440" height="810" role="img" id="scoreImage" ref={imageRef} />
          <button id="ranking" className="link" hidden>
            {tr0('best', lang)}
          </button>
          <div id="recap">{`${formatDistance(score.distance)} m • ${formatSats(score.sats)} sats`}</div>
          <div className="stats">
            <div>
              <small>Distance</small>
              <b id="lastRun">{formatDistance(score.distance)} m</b>
            </div>
            <div>
              <small>Sats</small>
              <b id="lastSats">{formatSats(score.sats)}</b>
            </div>
            <div>
              <small>Best</small>
              <b id="lastBest">{best.toLocaleString()} m</b>
            </div>
          </div>
        </div>
        <div className="options">
          <button id="mainAction" className="primary" onClick={restart}>
            <span>
              <PlayIcon size={26} />
              <b>{showAgain ? tr0('again', lang) : tr0('start', lang)}</b>
            </span>
          </button>
          <button id="again" className="link" onClick={restart} data-t="again">
            {tr0('again', lang)}
          </button>
          <button id="home" className="link" onClick={() => setScene('menu')} data-t="menu">
            {tr0('menu', lang)}
          </button>
          <a
            id="twitter"
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={false}
            className="link"
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              `I ran ${formatDistance(score.distance)}m in FUD RUN`
            )}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" stroke="none" d="M2 2h6.1l5.1 6.8L19.3 2h2.1l-7.2 8 8 12h-6l-5.7-7.9L3.4 22H1.3l8.2-9.2zm3 1.5L17 20.4h2L7.3 3.5z" />
            </svg>
            Post on Twitter
          </a>
          <button id="saveCard" className="link" data-t="saveCard" onClick={saveCard}>
            {tr0('saveCard', lang)}
          </button>
          <p id="shareTip" aria-live="polite"></p>
        </div>
      </section>
    </div>
  )
}
